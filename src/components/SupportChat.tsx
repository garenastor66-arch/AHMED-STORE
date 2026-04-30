import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageCircle, X, Send } from 'lucide-react';
import { generateChatResponse } from '../services/geminiService';

interface SupportChatProps {
  orders?: any[];
  depositRequests?: any[];
}

export default function SupportChat({ orders = [], depositRequests = [] }: SupportChatProps) {
  const [isOpen, setIsOpen] = React.useState(false);
  const [messages, setMessages] = React.useState<{role: 'user' | 'assistant', content: string}[]>([]);
  const [input, setInput] = React.useState('');
  const [loading, setLoading] = React.useState(false);
  const chatEndRef = React.useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  React.useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setLoading(true);

    try {
      const chatContext = {
        orders: orders.map(o => ({ status: o.status, game: o.gameId, product: o.productName, date: o.createdAt })),
        depositRequests: depositRequests.map(d => ({ status: d.status, amount: d.amount, date: d.createdAt })),
        history: messages.slice(-3)
      };
      const response = await generateChatResponse(userMessage, chatContext);
      setMessages(prev => [...prev, { role: 'assistant', content: response }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'assistant', content: 'عذراً، حدث خطأ في النظام. يرجى المحاولة لاحقاً.' }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 left-6 z-[100] arabic-font text-right">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20, x: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0, x: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20, x: -20 }}
            className="absolute bottom-20 left-0 w-[330px] sm:w-[400px] h-[500px] bg-[#1a1a2e]/60 backdrop-blur-3xl border border-white/10 rounded-[2.5rem] shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="p-6 bg-white/5 border-b border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative">
                   <div className="w-10 h-10 bg-indigo-600 rounded-2xl flex items-center justify-center text-white font-black text-xs shadow-lg shadow-indigo-600/20">AS</div>
                   <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-emerald-500 rounded-full border-2 border-[#1a1a2e] animate-pulse"></div>
                </div>
                <div>
                  <h3 className="font-black text-white leading-none">مساعد أحمد ستور</h3>
                  <p className="text-[10px] text-emerald-400 mt-1 font-bold italic">متصل الآن - ذكاء اصطناعي</p>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-2 bg-white/5 rounded-xl text-neutral-400 hover:text-white transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4 custom-scrollbar">
              {messages.length === 0 && (
                <div className="text-center py-12 space-y-4">
                   <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto text-indigo-400">
                      <MessageCircle size={32} strokeWidth={1.5} />
                   </div>
                   <p className="text-xs text-neutral-400 font-bold max-w-[200px] mx-auto leading-relaxed">أهلاً بك! كيف يمكنني مساعدتك اليوم في شحن ألعابك؟</p>
                </div>
              )}
              {messages.map((m, idx) => (
                <div key={idx} className={`flex ${m.role === 'user' ? 'justify-start' : 'justify-end'}`}>
                  <div className={`max-w-[85%] p-4 rounded-2xl text-sm font-medium leading-relaxed ${
                    m.role === 'user' 
                      ? 'bg-indigo-600 text-white rounded-bl-none shadow-lg shadow-indigo-600/10' 
                      : 'bg-white/10 text-white border border-white/10 rounded-br-none'
                  }`}>
                    {m.content}
                  </div>
                </div>
              ))}
              {loading && (
                <div className="flex justify-end">
                   <div className="bg-white/10 p-4 rounded-2xl rounded-br-none border border-white/10 flex gap-1">
                      <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce"></div>
                      <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                      <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce [animation-delay:0.4s]"></div>
                   </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Input */}
            <div className="p-6 bg-white/5 border-t border-white/5">
              <form 
                onSubmit={(e) => { e.preventDefault(); handleSend(); }}
                className="relative"
              >
                <input 
                  type="text"
                  placeholder="اكتب سؤالك هنا..."
                  className="w-full pr-6 pl-12 py-4 bg-white/5 border border-white/10 rounded-2xl text-white text-sm font-medium outline-none focus:border-indigo-500 transition-all placeholder:text-neutral-500"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  disabled={loading}
                />
                <button 
                  type="submit"
                  disabled={!input || loading}
                  className="absolute left-2 top-1/2 -translate-y-1/2 p-2 bg-indigo-600 text-white rounded-xl shadow-lg shadow-indigo-600/20 disabled:opacity-30 transition-all hover:bg-indigo-500"
                >
                  <Send size={18} />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-16 h-16 bg-indigo-600 text-white rounded-2xl shadow-2xl flex items-center justify-center hover:bg-indigo-500 transition-all active:scale-90 relative group"
      >
        <div className="absolute inset-0 bg-indigo-600 rounded-2xl blur-xl opacity-40 group-hover:opacity-60 transition-opacity"></div>
        {isOpen ? <X size={28} className="relative z-10" /> : <MessageCircle size={28} className="relative z-10" />}
      </button>
    </div>
  );
}
