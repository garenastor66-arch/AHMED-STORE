import React from 'react';
import { ShoppingBag, Bell, ClipboardList, Wallet, User as UserIcon, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';

interface BottomNavProps {
  activeTab: string;
  onTabChange: (tab: any) => void;
  unreadNotifications: number;
  pendingOrders: number;
  isAdmin?: boolean;
}

export default function BottomNav({ activeTab, onTabChange, unreadNotifications, pendingOrders, isAdmin }: BottomNavProps) {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 px-4 pb-4 md:hidden pointer-events-none">
      <motion.div 
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        className="bg-[#0c0c14]/80 backdrop-blur-2xl border border-white/10 rounded-[2rem] p-2 flex items-center justify-between shadow-2xl pointer-events-auto max-w-lg mx-auto"
      >
        <NavButton 
          active={activeTab === 'home'} 
          onClick={() => onTabChange('home')}
          icon={<ShoppingBag size={22} />}
          label="المتجر"
        />
        
        <NavButton 
          active={activeTab === 'orders'} 
          onClick={() => onTabChange('orders')}
          icon={<ClipboardList size={22} />}
          label="طلباتي"
          badge={pendingOrders > 0 ? pendingOrders : undefined}
        />

        {isAdmin && (
          <NavButton 
            active={activeTab === 'admin'} 
            onClick={() => onTabChange('admin')}
            icon={<ShieldCheck size={22} />}
            label="إدارة"
          />
        )}

        <NavButton 
          active={activeTab === 'wallet' || activeTab === 'profile'} 
          onClick={() => onTabChange('profile')}
          icon={<UserIcon size={22} />}
          label="حسابي"
        />

        <NavButton 
          active={activeTab === 'notifications'} 
          onClick={() => onTabChange('notifications')}
          icon={<Bell size={22} />}
          label="تنبيهات"
          badge={unreadNotifications > 0 ? unreadNotifications : undefined}
        />
      </motion.div>
    </div>
  );
}

function NavButton({ active, onClick, icon, label, badge }: { active: boolean, onClick: () => void, icon: React.ReactNode, label: string, badge?: number }) {
  return (
    <button 
      onClick={onClick}
      className={`relative flex flex-col items-center justify-center flex-1 py-2 rounded-2xl transition-all duration-300 ${active ? 'text-indigo-400 bg-white/5' : 'text-neutral-500 hover:text-white'}`}
    >
      <div className="relative">
        {icon}
        {badge !== undefined && (
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-[8px] font-black rounded-full flex items-center justify-center animate-pulse border border-[#0c0c14]">
            {badge}
          </span>
        )}
      </div>
      <span className="text-[10px] font-bold mt-1 arabic-font">{label}</span>
      {active && (
        <motion.div 
          layoutId="nav-pill"
          className="absolute inset-0 bg-white/5 rounded-2xl -z-10"
        />
      )}
    </button>
  );
}
