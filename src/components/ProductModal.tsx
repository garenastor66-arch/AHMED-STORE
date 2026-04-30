import React from 'react';
import { motion } from 'motion/react';
import { X, User, CreditCard, Check } from 'lucide-react';
import { Game, Product } from '../types';

interface ProductModalProps {
  isOpen: boolean;
  onClose: () => void;
  game: Game | null;
  onPurchase: (product: Product, playerTag: string) => void;
  loading: boolean;
}

export default function ProductModal({ isOpen, onClose, game, onPurchase, loading }: ProductModalProps) {
  const [selectedProduct, setSelectedProduct] = React.useState<Product | null>(null);
  const [playerTag, setPlayerTag] = React.useState('');

  if (!isOpen || !game) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-[#0c0c14]/80 backdrop-blur-sm"
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="relative w-full max-w-2xl bg-white/5 backdrop-blur-2xl border border-white/10 rounded-[3rem] shadow-2xl overflow-hidden arabic-font max-h-[90vh] flex flex-col"
      >
        <div className="p-8 md:p-12 overflow-y-auto custom-scrollbar">
          {/* Header */}
          <div className="flex items-center justify-between mb-10">
             <button onClick={onClose} className="p-3 bg-white/5 border border-white/10 rounded-2xl text-neutral-400 hover:text-white hover:bg-white/10 transition-all">
                <X size={24} />
             </button>
             <div className="flex items-center gap-4 text-right">
                <div>
                   <h2 className="text-2xl font-black text-white">{game.nameAr}</h2>
                   <p className="text-sm text-indigo-400 font-bold uppercase tracking-widest">{game.name}</p>
                </div>
                <div className={`w-14 h-14 rounded-2xl ${game.color} flex items-center justify-center text-white font-black text-xl shadow-lg shadow-indigo-500/20`}>
                   {game.shortName}
                </div>
             </div>
          </div>

          <div className="space-y-8">
            <div className="space-y-4 text-right">
              <label className="text-xs font-black text-neutral-500 block mr-1 uppercase tracking-widest">معرف اللاعب (ID)</label>
              <div className="relative">
                 <User className="absolute right-5 top-1/2 -translate-y-1/2 text-neutral-400" size={24} />
                 <input 
                   type="text" 
                   placeholder="123456789"
                   className="w-full pr-14 pl-6 py-5 bg-white/5 border border-white/10 rounded-3xl text-white font-bold outline-none focus:border-indigo-500 focus:bg-white/10 transition-all text-xl"
                   value={playerTag}
                   onChange={(e) => setPlayerTag(e.target.value)}
                 />
              </div>
              <p className="text-[10px] text-neutral-500 mr-2 leading-relaxed font-bold">يرجى التأكد من كتابة الـ ID بشكل صحيح لضمان وصول الشحن بنجاح.</p>
            </div>

            <div className="space-y-4">
              <label className="text-xs font-black text-neutral-500 block text-right mr-1 uppercase tracking-widest">اختر الباقة المناسبة</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-h-64 overflow-y-auto pr-2 custom-scrollbar">
                {game.products.map(product => (
                  <button
                    key={product.id}
                    onClick={() => setSelectedProduct(product)}
                    className={`flex flex-col p-6 rounded-[2rem] border-2 transition-all relative overflow-hidden group ${selectedProduct?.id === product.id ? 'border-indigo-600 bg-indigo-600/10 text-white' : 'border-white/5 bg-white/5 text-neutral-400 hover:border-white/10 hover:bg-white/10'}`}
                  >
                    {selectedProduct?.id === product.id && (
                       <div className="absolute top-0 right-0 p-1 bg-indigo-600 rounded-bl-xl text-white">
                          <Check size={14} />
                       </div>
                    )}
                    <div className="flex items-center justify-between gap-4">
                       <div className="text-right">
                          <span className="text-lg font-black block mb-1 group-hover:scale-105 transition-transform">{product.name}</span>
                          <span className={`text-xl font-mono font-black ${selectedProduct?.id === product.id ? 'text-emerald-400' : 'text-neutral-500'} group-hover:text-emerald-400 transition-colors`}>{product.price} ج.س</span>
                       </div>
                       <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center overflow-hidden flex-shrink-0">
                          <img src={game.imageUrl} className="w-full h-full object-cover" alt="" />
                       </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <button 
              disabled={!selectedProduct || !playerTag || loading}
              onClick={() => selectedProduct && onPurchase(selectedProduct, playerTag)}
              className="w-full py-6 bg-indigo-600 text-white rounded-3xl font-black text-xl shadow-xl shadow-indigo-600/20 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-indigo-500 transition-all active:scale-95 flex items-center justify-center gap-3"
            >
              <CreditCard size={24} />
              <span>{loading ? 'جاري التنفيذ...' : 'تأكيد الشحن'}</span>
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
