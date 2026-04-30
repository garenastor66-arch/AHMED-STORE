import React from 'react';
import { ShoppingBag, Wallet, User as UserIcon, LogOut, Menu, X, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { User } from 'firebase/auth';
import { UserProfile } from '@/src/types';

interface NavbarProps {
  user: User | null;
  profile: UserProfile | null;
  onSignIn: () => void;
  onSignOut: () => void;
  onOpenWallet: () => void;
  onTabChange?: (tab: any) => void;
}

export default function Navbar({ user, profile, onSignIn, onSignOut, onOpenWallet, onTabChange }: NavbarProps) {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-[#0c0c14]/50 backdrop-blur-xl border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center gap-4">
            <div className="w-12 h-12 bg-gradient-to-tr from-indigo-500 to-purple-500 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-500/20 font-bold text-xl">
              AS
            </div>
            <div>
              <span className="text-xl font-bold tracking-tight text-white arabic-font block leading-none">أحمد ستور</span>
              <span className="text-[10px] text-indigo-300 font-medium">متجر شحن الألعاب</span>
            </div>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-6">
            {user && (user.email?.toLowerCase() === 'ahmedhafiz7799@gmail.com' || user.email?.toLowerCase() === 'bedry312@gmail.com') && (
              <button 
                onClick={() => onTabChange?.('admin')}
                className="flex items-center gap-2 px-4 py-2.5 bg-white/5 border border-white/10 text-indigo-400 rounded-xl hover:bg-white/10 transition-all font-black text-xs"
              >
                <ShieldCheck size={18} />
                <span>لوحة التحكم</span>
              </button>
            )}
            {user ? (
              <>
                <button 
                  onClick={onOpenWallet}
                  className="flex items-center gap-3 px-4 py-2.5 bg-white/5 border border-white/10 text-white rounded-xl hover:bg-white/10 transition-all font-mono"
                >
                  <Wallet size={16} className="text-indigo-400" />
                  <span className="text-emerald-400 font-bold">{profile?.walletBalance?.toLocaleString() || 0} ج.س</span>
                </button>
                <div className="flex items-center gap-4 border-r border-white/10 pr-6">
                   <div className="text-right">
                      <p className="text-sm font-bold text-white leading-none">{profile?.displayName || user.displayName}</p>
                      <p className="text-[10px] text-neutral-400 mt-1">{user.email}</p>
                   </div>
                   <button 
                     onClick={onSignOut}
                     className="w-10 h-10 bg-white/5 border border-white/10 flex items-center justify-center rounded-xl text-neutral-400 hover:text-red-400 hover:bg-red-400/10 transition-all"
                   >
                     <LogOut size={20} />
                   </button>
                </div>
              </>
            ) : (
              <button 
                onClick={onSignIn}
                className="flex items-center gap-2 px-8 py-3 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-500 transition-all shadow-lg shadow-indigo-600/20 active:scale-95"
              >
                <UserIcon size={18} />
                <span>تسجيل الدخول</span>
              </button>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="p-2 text-neutral-600">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#0c0c14] border-t border-white/5 px-4 py-8"
          >
            {user ? (
              <div className="space-y-6">
                <div className="flex items-center gap-4 p-4 bg-white/5 rounded-2xl border border-white/5">
                  <div className="w-12 h-12 bg-indigo-500/20 rounded-xl flex items-center justify-center text-indigo-400 border border-indigo-400/20">
                    <UserIcon size={24} />
                  </div>
                  <div>
                    <p className="font-bold text-white text-lg">{profile?.displayName || user.displayName}</p>
                    <p className="text-xs text-neutral-500">{user.email}</p>
                  </div>
                </div>

                {(user.email?.toLowerCase() === 'ahmedhafiz7799@gmail.com' || user.email?.toLowerCase() === 'bedry312@gmail.com') && (
                  <button 
                    onClick={() => {
                      onTabChange?.('admin');
                      setIsOpen(false);
                    }}
                    className="w-full flex items-center gap-3 p-5 text-indigo-400 font-bold bg-white/5 border border-white/10 rounded-2xl"
                  >
                    <ShieldCheck size={24} />
                    <span>لوحة تحكم المسؤول</span>
                  </button>
                )}

                <button 
                  onClick={() => { onOpenWallet(); setIsOpen(false); }}
                  className="w-full flex items-center justify-between p-5 bg-gradient-to-r from-indigo-600 to-indigo-800 text-white rounded-2xl font-bold shadow-lg shadow-indigo-600/20"
                >
                  <div className="flex items-center gap-3">
                    <Wallet size={24} />
                    <span className="text-lg">المحفظة الرقمية</span>
                  </div>
                  <span className="text-emerald-400 font-mono text-xl">{profile?.walletBalance?.toLocaleString() || 0}</span>
                </button>
                <button 
                  onClick={onSignOut}
                  className="w-full flex items-center gap-3 p-5 text-neutral-400 font-bold bg-white/5 border border-white/10 rounded-2xl"
                >
                  <LogOut size={24} />
                  <span>تسجيل الخروج</span>
                </button>
              </div>
            ) : (
              <button 
                onClick={onSignIn}
                className="w-full flex items-center justify-center gap-3 p-5 bg-indigo-600 text-white rounded-2xl font-black text-lg"
              >
                <UserIcon size={24} />
                <span>تسجيل الدخول</span>
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
