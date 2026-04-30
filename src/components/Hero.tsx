import { motion } from 'motion/react';
import { ChevronLeft } from 'lucide-react';

export default function Hero() {
  return (
    <div className="relative overflow-hidden pt-12 pb-20 px-4 sm:px-6 lg:px-8">
      {/* Background Blobs */}
      <div className="absolute top-[-10%] left-[-5%] w-[400px] h-[400px] bg-indigo-600/20 rounded-full blur-[120px] animate-pulse"></div>
      <div className="absolute bottom-[-10%] right-[-5%] w-[400px] h-[400px] bg-purple-600/20 rounded-full blur-[120px] animate-pulse delay-700"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-right"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-500/10 border border-indigo-500/20 rounded-full text-indigo-400 text-sm font-bold mb-6 arabic-font">
              <span className="w-2 h-2 bg-indigo-400 rounded-full animate-pulse"></span>
              خدمة شحن فورية وآمنة 24/7
            </div>
            <h1 className="text-4xl sm:text-6xl font-black text-white arabic-font leading-[1.2] mb-6">
              متجر أحمد ستور <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-l from-indigo-400 to-purple-400">لشحن جواهر فري فاير</span>
            </h1>
            <p className="text-lg text-neutral-400 arabic-font leading-relaxed max-w-xl ml-auto mb-10">
              أسرع خدمة شحن جواهر فري فاير في السودان. 
              أسعار منافسة، تسليم فوري، ودعم فني متواصل عبر الواتساب.
            </p>
            <div className="flex flex-wrap gap-4 justify-end">
              <button 
                onClick={() => document.getElementById('games')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-8 py-4 bg-indigo-600 text-white rounded-2xl font-bold flex items-center gap-2 hover:bg-indigo-500 transition-all shadow-xl shadow-indigo-600/20 active:scale-95 group"
              >
                <span>شحن جواهر الآن</span>
                <ChevronLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
              </button>
              <a 
                href="https://wa.me/249925605381"
                target="_blank"
                rel="noreferrer"
                className="px-8 py-4 bg-white/5 border border-white/10 text-white rounded-2xl font-bold hover:bg-white/10 transition-all active:scale-95 flex items-center gap-2"
              >
                واتساب: 0925605381
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative z-10 grid grid-cols-2 gap-4">
              <div className="space-y-4 pt-12">
                <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-[2.5rem] shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500">
                  <div className="w-12 h-12 bg-red-500/20 rounded-2xl flex items-center justify-center text-red-500 mb-4 font-bold text-xl uppercase">110</div>
                  <h3 className="font-bold text-white mb-1 arabic-font">شحن فوري</h3>
                  <p className="text-[10px] text-neutral-400 italic arabic-font">عبر المعرف (ID)</p>
                </div>
                <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-[2.5rem] shadow-2xl -rotate-2 hover:rotate-0 transition-transform duration-500">
                  <div className="w-12 h-12 bg-emerald-500/20 rounded-2xl flex items-center justify-center text-emerald-500 mb-4 font-bold text-xl">SDG</div>
                  <h3 className="font-bold text-white mb-1 arabic-font">أسعار منافسة</h3>
                  <p className="text-[10px] text-neutral-400 italic arabic-font">أفضل سعر في السودان</p>
                </div>
              </div>
              <div className="space-y-4">
                <div className="bg-indigo-600/40 backdrop-blur-xl border border-indigo-400/20 p-8 rounded-[3rem] shadow-2xl">
                  <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center text-white mb-6 font-bold text-2xl shadow-inner arabic-font">FF</div>
                  <h3 className="text-xl font-black text-white mb-2 leading-tight arabic-font">جواهر فري فاير</h3>
                  <p className="text-xs text-indigo-100 font-medium arabic-font">تسليم تلقائي وفوري لحسابك</p>
                </div>
                <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-[2.5rem] shadow-2xl rotate-6 hover:rotate-0 transition-transform duration-500">
                  <div className="w-12 h-12 bg-purple-500/20 rounded-2xl flex items-center justify-center text-purple-500 mb-4 font-bold text-xl arabic-font">24/7</div>
                  <h3 className="font-bold text-white mb-1 arabic-font">دعم متواصل</h3>
                  <p className="text-[10px] text-neutral-400 italic arabic-font">تواصل معنا أي وقت</p>
                </div>
              </div>
            </div>
            
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-indigo-500/5 blur-[100px] pointer-events-none"></div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
