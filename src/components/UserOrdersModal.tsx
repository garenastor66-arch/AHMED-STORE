import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Clock, Trash2, Send, AlertCircle, CheckCircle2, ChevronRight } from 'lucide-react';
import { db } from '../lib/firebase';
import { doc, updateDoc, deleteDoc } from 'firebase/firestore';

interface UserOrdersModalProps {
  isOpen: boolean;
  onClose: () => void;
  orders: any[];
  deposits: any[];
}

export default function UserOrdersModal({ isOpen, onClose, orders, deposits }: UserOrdersModalProps) {
  const [activeTab, setActiveTab] = React.useState<'games' | 'wallet'>('games');

  const cancelOrder = async (id: string) => {
    if (!confirm('هل أنت متأكد من إلغاء هذا الطلب؟')) return;
    try {
      await deleteDoc(doc(db, 'orders', id));
      alert('تم إلغاء الطلب بنجاح');
    } catch (e) {
      alert('لا يمكن إلغاء الطلب حالياً');
    }
  };

  const cancelDeposit = async (id: string) => {
    if (!confirm('هل تريد حذف طلب التغذية هذا؟')) return;
    try {
      await deleteDoc(doc(db, 'depositRequests', id));
      alert('تم حذف الطلب');
    } catch (e) {
      alert('خطأ في العملية');
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center px-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-[#0c0c14]/90 backdrop-blur-md"
            onClick={onClose}
          />

          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-2xl bg-white/5 backdrop-blur-2xl border border-white/10 rounded-[3rem] shadow-2xl overflow-hidden arabic-font max-h-[85vh] flex flex-col"
          >
            <div className="p-8 pb-4">
              <div className="flex items-center justify-between mb-8">
                <button onClick={onClose} className="p-3 bg-white/5 border border-white/10 rounded-2xl text-neutral-400 hover:text-white hover:bg-white/10 transition-all">
                   <X size={24} />
                </button>
                <h2 className="text-2xl font-black text-white">طلباتي المعلقة</h2>
              </div>

              <div className="flex gap-2 p-1 bg-white/5 rounded-2xl mb-6">
                <button 
                  onClick={() => setActiveTab('games')}
                  className={`flex-1 py-3 rounded-xl font-bold transition-all ${activeTab === 'games' ? 'bg-indigo-600 text-white shadow-lg' : 'text-neutral-400 hover:text-white'}`}
                >
                   شحن الألعاب
                </button>
                <button 
                  onClick={() => setActiveTab('wallet')}
                  className={`flex-1 py-3 rounded-xl font-bold transition-all ${activeTab === 'wallet' ? 'bg-indigo-600 text-white shadow-lg' : 'text-neutral-400 hover:text-white'}`}
                >
                   تغذية المحفظة
                </button>
              </div>
            </div>

            <div className="flex-grow overflow-y-auto px-8 pb-8 custom-scrollbar">
              {activeTab === 'games' ? (
                <div className="space-y-4">
                  {orders.filter(o => o.status === 'pending').length === 0 && (
                    <div className="text-center py-20">
                      <Clock className="text-neutral-600 mx-auto mb-4" size={48} strokeWidth={1} />
                      <p className="text-neutral-500 font-bold mb-6">لا توجد طلبات شحن معلقة حالياً</p>
                      <button 
                        onClick={onClose}
                        className="px-8 py-3 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-500 transition-all shadow-lg shadow-indigo-600/20"
                      >
                        اذهب للمتجر واشحن الآن
                      </button>
                    </div>
                  )}
                  {orders.filter(o => o.status === 'pending').map(order => (
                    <div key={order.id} className="bg-white/5 border border-white/10 rounded-3xl p-5 flex items-center justify-between group">
                       <div className="flex items-center gap-4">
                         <div className="w-12 h-12 bg-indigo-600/20 rounded-2xl flex items-center justify-center text-indigo-400">
                           <Send size={20} />
                         </div>
                         <div className="text-right">
                           <h4 className="font-bold text-white mb-0.5">{order.productName}</h4>
                           <p className="text-[10px] text-indigo-300 font-mono">ID: {order.playerTag}</p>
                         </div>
                       </div>
                       <button 
                        onClick={() => cancelOrder(order.id)}
                        className="p-3 bg-red-500/10 text-red-400 rounded-xl opacity-0 group-hover:opacity-100 transition-all hover:bg-red-500 hover:text-white"
                       >
                         <Trash2 size={18} />
                       </button>
                    </div>
                  ))}
                  
                  {orders.filter(o => o.status === 'completed').length > 0 && (
                    <div className="pt-8">
                       <h3 className="text-sm font-black text-neutral-500 mb-4 uppercase tracking-widest">مكتملة مؤخراً</h3>
                       <div className="space-y-4">
                        {orders.filter(o => o.status === 'completed').slice(0, 3).map(order => (
                          <div key={order.id} className="bg-emerald-500/5 border border-emerald-500/10 rounded-3xl p-5 flex items-center justify-between">
                            <div className="flex items-center gap-4">
                              <div className="w-10 h-10 bg-emerald-500/20 rounded-xl flex items-center justify-center text-emerald-500">
                                <CheckCircle2 size={18} />
                              </div>
                              <div className="text-right">
                                <h4 className="font-bold text-white text-sm">{order.productName}</h4>
                                <p className="text-[10px] text-emerald-400 font-bold italic">تم الشحن بنجاح</p>
                              </div>
                            </div>
                            <span className="text-[10px] text-neutral-500 font-mono">{new Date(order.createdAt).toLocaleDateString('ar-SA')}</span>
                          </div>
                        ))}
                       </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="space-y-4">
                  {deposits.filter(d => d.status === 'pending').length === 0 && (
                    <div className="text-center py-20">
                      <AlertCircle className="text-neutral-600 mx-auto mb-4" size={48} strokeWidth={1} />
                      <p className="text-neutral-500 font-bold">لا توجد طلبات تغذية معلقة</p>
                    </div>
                  )}
                  {deposits.filter(d => d.status === 'pending').map(dep => (
                    <div key={dep.id} className="bg-white/5 border border-white/10 rounded-3xl p-5 flex items-center justify-between group">
                       <div className="flex items-center gap-4">
                         <div className="w-12 h-12 bg-orange-500/20 rounded-2xl flex items-center justify-center text-orange-400 font-black">
                           {dep.amount}
                         </div>
                         <div className="text-right">
                           <h4 className="font-bold text-white mb-0.5">طلب تغذية محفظة</h4>
                           <p className="text-[10px] text-neutral-500">{new Date(dep.createdAt).toLocaleString('ar-SA')}</p>
                         </div>
                       </div>
                       <button 
                        onClick={() => cancelDeposit(dep.id)}
                        className="p-3 bg-red-500/10 text-red-400 rounded-xl opacity-0 group-hover:opacity-100 transition-all hover:bg-red-500 hover:text-white"
                       >
                         <Trash2 size={18} />
                       </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
