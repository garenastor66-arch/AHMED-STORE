import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Wallet, Tag, CreditCard, History, ChevronLeft, CheckCircle2, Bell, User as UserIcon, Phone, ShieldCheck } from 'lucide-react';
import { UserProfile, Transaction } from '../types';

interface WalletModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: UserProfile | null;
  transactions: Transaction[];
  notifications: any[];
  onUseCode: (code: string) => Promise<void>;
  onSubmitDeposit: (amount: number, receiptUrl: string) => Promise<void>;
  onUpdateProfile?: (data: Partial<UserProfile>) => Promise<void>;
  onStartVerification?: (phone: string) => Promise<boolean>;
}

export default function WalletModal({ 
  isOpen, onClose, profile, transactions, notifications, onUseCode, onSubmitDeposit, onUpdateProfile,
  onStartVerification
}: WalletModalProps) {
  const [code, setCode] = React.useState('');
  const [activeTab, setActiveTab] = React.useState<'charge' | 'history' | 'notifications' | 'profile'>('profile');
  const [loading, setLoading] = React.useState(false);
  const [message, setMessage] = React.useState<{type: 'success' | 'error', text: string} | null>(null);

  // Profile Form
  const [phone, setPhone] = React.useState(profile?.phoneNumber || '');

  React.useEffect(() => {
    if (profile?.phoneNumber) setPhone(profile.phoneNumber);
  }, [profile]);

  const handleAddPhone = async () => {
    if (!onStartVerification || !phone) return;
    setLoading(true);
    try {
      await onStartVerification(phone);
      setMessage({ type: 'success', text: 'تم تحديث رقم الهاتف بنجاح!' });
    } catch (e) {
      setMessage({ type: 'error', text: 'فشل تحديث الرقم. حاول مرة أخرى.' });
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateProfile = async () => {
    if (!onUpdateProfile) return;
    setLoading(true);
    try {
      await onUpdateProfile({ phoneNumber: phone });
      setMessage({ type: 'success', text: 'تم تحديث البيانات بنجاح!' });
    } catch (e) {
      setMessage({ type: 'error', text: 'حدث خطأ أثناء التحديث.' });
    } finally {
      setLoading(false);
    }
  };

  // My Cash Deposit Flow State
  const [depositStep, setDepositStep] = React.useState(1);
  const [selectedDepositAmount, setSelectedDepositAmount] = React.useState<number | null>(null);
  const depositAmounts = [1000, 5000, 10000, 20000, 30000, 40000, 50000];

  const handleCharge = async () => {
    if (!code) return;
    setLoading(true);
    setMessage(null);
    try {
      await onUseCode(code);
      setMessage({ type: 'success', text: 'تم شحن الرصيد بنجاح! شكراً لك.' });
      setCode('');
    } catch (e) {
      setMessage({ type: 'error', text: 'كود الشحن غير صحيح أو مستخدم مسبقاً.' });
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitMyCash = async () => {
    if (!selectedDepositAmount) return;
    setLoading(true);
    try {
      await onSubmitDeposit(selectedDepositAmount, 'https://via.placeholder.com/150?text=Receipt');
      setMessage({ type: 'success', text: 'تم إرسال طلب الشحن بنجاح! يرجى الانتظار للمراجعة.' });
      setDepositStep(1);
      setSelectedDepositAmount(null);
    } catch (e) {
      setMessage({ type: 'error', text: 'حدث خطأ أثناء إرسال الطلب.' });
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-[#0c0c14]/90 backdrop-blur-md"
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="relative w-full max-w-2xl bg-white/5 backdrop-blur-2xl border border-white/10 rounded-[3rem] shadow-2xl overflow-hidden arabic-font max-h-[90vh] flex flex-col"
      >
        <div className="overflow-y-auto custom-scrollbar flex-grow">
          {/* Header Section */}
          <div className="p-8 md:p-10 border-b border-white/5">
          <div className="flex items-center justify-between mb-8">
             <button onClick={onClose} className="p-3 bg-white/5 border border-white/10 rounded-2xl text-neutral-400 hover:text-white hover:bg-white/10 transition-all">
                <X size={24} />
             </button>
             <h2 className="text-2xl font-black text-white flex items-center gap-3">
               <Wallet className="text-indigo-400" />
               المحفظة الرقمية
             </h2>
          </div>

          <div className="bg-gradient-to-l from-indigo-600 to-purple-600 p-8 rounded-[2.5rem] shadow-2xl relative overflow-hidden group">
            <div className="relative z-10">
               <div className="flex justify-between items-start mb-4">
                 <div>
                   <p className="text-indigo-100/70 text-sm font-bold mb-2 tracking-widest uppercase">رصيدك الحالي</p>
                   <h1 className="text-5xl font-black text-white flex items-baseline gap-2">
                     <span>{profile?.walletBalance?.toLocaleString() || 0}</span>
                     <span className="text-xl text-indigo-200">ج.س</span>
                   </h1>
                 </div>
                 <div className="text-right">
                   <p className="text-indigo-100/70 text-[10px] font-black uppercase tracking-widest mb-1">رقم المحفظة</p>
                   <p className="text-xs font-mono font-bold text-white bg-black/20 px-3 py-1 rounded-lg border border-white/10 uppercase">
                     {profile?.userId?.slice(-8) || '---'}
                   </p>
                 </div>
               </div>
            </div>
            {/* Background elements */}
            <div className="absolute top-0 left-0 w-32 h-32 bg-white/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute bottom-0 right-0 w-48 h-48 bg-purple-500/20 rounded-full blur-3xl translate-x-1/4 translate-y-1/4"></div>
            <Wallet size={120} className="absolute -left-10 bottom-0 text-white/5 -rotate-12 transition-transform group-hover:scale-110" />
          </div>
        </div>

        <div className="p-8 md:p-10">
          {/* Custom Tabs */}
          <div className="flex bg-white/5 p-2 rounded-2xl border border-white/5 mb-8">
             <button 
               onClick={() => setActiveTab('charge')}
               className={`flex-1 py-4 text-xs font-black rounded-xl transition-all ${activeTab === 'charge' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20' : 'text-neutral-400 hover:bg-white/5'}`}
             >
               الشحن
             </button>
             <button 
               onClick={() => setActiveTab('history')}
               className={`flex-1 py-4 text-xs font-black rounded-xl transition-all ${activeTab === 'history' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20' : 'text-neutral-400 hover:bg-white/5'}`}
             >
               العمليات
             </button>
             <button 
               onClick={() => setActiveTab('profile')}
               className={`flex-1 py-4 text-xs font-black rounded-xl transition-all ${activeTab === 'profile' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20' : 'text-neutral-400 hover:bg-white/5'}`}
             >
               حسابي
             </button>
             <button 
               onClick={() => setActiveTab('notifications')}
               className={`flex-1 py-4 text-xs font-black rounded-xl transition-all flex items-center justify-center gap-2 ${activeTab === 'notifications' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20' : 'text-neutral-400 hover:bg-white/5'}`}
             >
               {notifications.some(n => !n.isRead) && <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></span>}
               تنبيهات
             </button>
          </div>

          <div className="min-h-[400px]">
            {activeTab === 'charge' ? (
              <div className="space-y-8">
                 {depositStep === 1 ? (
                   <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-8">
                     <div className="space-y-4">
                        <label className="text-xs font-black text-neutral-500 block mr-1 uppercase tracking-widest text-right">اختر مبلغ الشحن (ماي كاشي)</label>
                        <div className="grid grid-cols-3 md:grid-cols-4 gap-3">
                           {depositAmounts.map(amt => (
                             <button
                               key={amt}
                               onClick={() => setSelectedDepositAmount(amt)}
                               className={`py-4 rounded-xl border-2 font-mono font-black transition-all ${selectedDepositAmount === amt ? 'border-indigo-600 bg-indigo-600/10 text-white' : 'border-white/5 bg-white/5 text-neutral-500'}`}
                             >
                               {amt}
                             </button>
                           ))}
                        </div>
                     </div>
                     <button 
                       disabled={!selectedDepositAmount}
                       onClick={() => setDepositStep(2)}
                       className="w-full py-5 bg-indigo-600 text-white rounded-2xl font-black shadow-lg shadow-indigo-600/20 disabled:opacity-30 flex items-center justify-center gap-2 group transition-all"
                     >
                       <span>متابعة لبيانات التحويل</span>
                       <ChevronLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
                     </button>
                     
                     <div className="relative flex items-center py-4">
                        <div className="flex-grow border-t border-white/5"></div>
                        <span className="flex-shrink mx-4 text-neutral-500 text-[10px] font-black uppercase tracking-widest">أو استخدم كود شحن</span>
                        <div className="flex-grow border-t border-white/5"></div>
                     </div>

                     <div className="relative">
                       <Tag size={20} className="absolute right-5 top-1/2 -translate-y-1/2 text-neutral-400" />
                       <input 
                         type="text" 
                         placeholder="أدخل الكود هنا"
                         className="w-full pr-14 pl-6 py-5 bg-white/5 border border-white/10 rounded-2xl text-white font-mono font-black outline-none focus:border-indigo-500 transition-all uppercase tracking-widest"
                         value={code}
                         onChange={(e) => setCode(e.target.value)}
                       />
                       <button 
                         onClick={handleCharge}
                         disabled={!code || loading}
                         className="absolute left-2 top-1/2 -translate-y-1/2 bg-indigo-600 text-white px-5 py-3 rounded-xl text-xs font-black hover:bg-indigo-500 transition-all shadow-lg"
                       >
                         تفعيل
                       </button>
                    </div>
                   </motion.div>
                 ) : (
                   <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="space-y-8">
                      <button onClick={() => setDepositStep(1)} className="text-sm font-black text-indigo-400 flex items-center gap-1 hover:text-indigo-300 transition-colors">
                         <ChevronLeft className="rotate-180" size={18} />
                         العودة لاختيار المبلغ
                      </button>
                      <div className="p-8 bg-white/5 border border-white/10 rounded-[2.5rem] space-y-6">
                         <div className="text-center pb-6 border-b border-white/5">
                            <p className="text-xs text-neutral-500 mb-2 uppercase tracking-widest font-black">رقم حساب ماي كاشي</p>
                            <p className="text-4xl font-mono font-black text-white glow-text">400703232</p>
                            <p className="text-sm font-bold text-indigo-400 mt-2">أحمد حافظ نورين إبراهيم</p>
                         </div>
                         <div>
                            <p className="text-xs text-neutral-500 mb-4 uppercase tracking-widest font-black text-right">إرفاق إشعار التحويل</p>
                            <label className="w-full aspect-[2/1] bg-white/5 border-2 border-dashed border-white/10 rounded-[2rem] flex flex-col items-center justify-center cursor-pointer hover:border-indigo-500 transition-all group overflow-hidden">
                               <input type="file" className="hidden" />
                               <div className="p-4 bg-indigo-500/10 rounded-full text-indigo-400 mb-3 group-hover:scale-110 transition-transform">
                                  <CreditCard size={32} />
                               </div>
                               <span className="text-xs font-black text-neutral-400 group-hover:text-white transition-colors">اضغط لتحميل الصورة</span>
                            </label>
                         </div>
                      </div>
                      <button 
                        onClick={handleSubmitMyCash}
                        disabled={loading}
                        className="w-full py-6 bg-indigo-600 text-white rounded-[2rem] font-black shadow-xl shadow-indigo-600/20 text-lg hover:bg-indigo-500 transition-all flex items-center justify-center gap-2"
                      >
                        <CheckCircle2 size={24} />
                        <span>{loading ? 'جاري الإرسال...' : 'تأكيد وإرسال الطلب'}</span>
                      </button>
                   </motion.div>
                 )}
                 {message && (
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className={`p-4 rounded-2xl text-center text-sm font-black border ${message.type === 'success' ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' : 'bg-red-500/10 border-red-500/20 text-red-400'}`}>
                       {message.text}
                    </motion.div>
                 )}
              </div>
            ) : activeTab === 'history' ? (
              <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                 {transactions.length > 0 ? transactions.map((t) => (
                    <div key={t.id} className="flex items-center justify-between p-6 bg-white/5 border border-white/5 rounded-[2rem] group hover:border-white/10 transition-all">
                       <div className="flex items-center gap-4">
                          <div className={`w-12 h-12 rounded-2xl flex items-center justify-center border font-bold ${t.type === 'deposit' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20'}`}>
                             {t.type === 'deposit' ? '+' : '-'}
                          </div>
                          <div className="text-right">
                             <p className="font-black text-white">{t.type === 'deposit' ? 'شحن رصيد' : 'شراء باقة'}</p>
                             <p className="text-[10px] text-neutral-500 mt-1">{new Date(t.createdAt).toLocaleDateString('ar-SA')}</p>
                          </div>
                       </div>
                       <span className={`font-mono font-black text-lg ${t.type === 'deposit' ? 'text-emerald-400' : 'text-white'}`}>
                          {t.amount} ج.س
                       </span>
                    </div>
                 )) : (
                    <div className="py-20 text-center text-neutral-500 space-y-4">
                       <History size={64} className="mx-auto opacity-10" />
                       <p className="font-black">لا توجد عمليات سابقة</p>
                    </div>
                 )}
              </div>
            ) : activeTab === 'profile' ? (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
                 <div className="flex flex-col items-center mb-10">
                    <div className="w-24 h-24 bg-indigo-600/20 rounded-full flex items-center justify-center text-indigo-400 border-2 border-indigo-500/20 mb-4 shadow-2xl relative overflow-hidden group">
                       <UserIcon size={40} />
                       <div className="absolute inset-0 bg-indigo-600/10 translate-y-full group-hover:translate-y-0 transition-transform"></div>
                    </div>
                    <div className="text-center">
                        <h3 className="text-xl font-black text-white">{profile?.displayName}</h3>
                        <p className="text-neutral-500 text-xs font-bold mt-1 tracking-widest">{profile?.email}</p>
                    </div>
                 </div>

                 <div className="space-y-6 px-2">
                    <div className="space-y-3">
                       <label className="text-[10px] font-black text-neutral-500 uppercase tracking-widest mr-1 block text-right">رقم الهاتف لتعزيز الأمان</label>
                       <div className="relative">
                          <Phone size={18} className="absolute right-5 top-1/2 -translate-y-1/2 text-neutral-500" />
                          <input 
                            type="tel"
                            placeholder="مثال: 0912345678"
                            className="w-full pr-14 pl-6 py-5 bg-white/5 border border-white/10 rounded-2xl text-white font-mono font-black outline-none focus:border-indigo-500 transition-all tracking-[0.2em]"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                          />
                          {profile?.isPhoneVerified && phone === profile?.phoneNumber && (
                             <CheckCircle2 size={20} className="absolute left-5 top-1/2 -translate-y-1/2 text-emerald-400" />
                          )}
                       </div>
                    </div>

                    <button 
                        onClick={handleAddPhone}
                        disabled={loading || !phone || phone.length < 10}
                        className="w-full py-5 bg-indigo-600 text-white rounded-2xl font-black shadow-xl shadow-indigo-600/20 hover:bg-indigo-500 transition-all disabled:opacity-30"
                    >
                        {loading ? 'جاري الحفظ...' : 'حفظ رقم الهاتف'}
                    </button>

                    <div className="bg-indigo-500/5 border border-indigo-500/10 p-5 rounded-2xl flex items-start gap-4">
                        <ShieldCheck className="text-indigo-400 mt-1 flex-shrink-0" size={20} />
                        <div className="text-right">
                            <h4 className="text-xs font-black text-white mb-1">توثيق الحساب</h4>
                            <p className="text-[10px] text-neutral-400 leading-relaxed">سيتم ربط رقم هاتفك بحسابك لسهولة التواصل وضمان أمان عمليات الشحن.</p>
                        </div>
                    </div>
                 </div>

                 {message && (
                    <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className={`p-4 rounded-xl text-center text-[10px] font-black border ${message.type === 'success' ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' : 'bg-red-500/10 border-red-500/20 text-red-400'}`}>
                        {message.text}
                    </motion.div>
                 )}
              </motion.div>
            ) : (
              <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                 {notifications.length > 0 ? notifications.map((n) => (
                    <div key={n.id} className="p-6 bg-white/5 border border-white/5 rounded-[2.5rem] relative overflow-hidden group hover:border-indigo-500/20 transition-all">
                       {!n.isRead && <div className="absolute top-0 right-0 p-1 bg-emerald-500 text-[#0c0c14] text-[8px] px-3 rounded-bl-xl font-black uppercase tracking-widest">جديد</div>}
                       <div className="flex gap-4">
                          <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center flex-shrink-0 text-indigo-400 border border-white/5">
                             <Bell size={24} />
                          </div>
                          <div className="flex-1 text-right">
                             <h5 className="font-black text-white mb-1">{n.title}</h5>
                             <p className="text-xs text-neutral-400 leading-relaxed mb-4">{n.message}</p>
                             {n.chargeCode && (
                                <div className="p-4 bg-white/5 rounded-2xl border border-indigo-500/20 flex items-center justify-between">
                                   <span className="font-mono font-black text-indigo-400 tracking-wider text-lg">{n.chargeCode}</span>
                                   <button 
                                     onClick={() => { setCode(n.chargeCode); setActiveTab('charge'); setDepositStep(1); }}
                                     className="text-xs font-black text-white bg-indigo-600 px-4 py-2 rounded-xl shadow-lg hover:bg-indigo-500 transition-all"
                                   >
                                     نسخ وبدء التفعيل
                                   </button>
                                </div>
                             )}
                             <p className="text-[9px] text-neutral-600 mt-4 font-bold">{new Date(n.createdAt).toLocaleString('ar-SA')}</p>
                          </div>
                       </div>
                    </div>
                 )) : (
                   <div className="py-20 text-center text-neutral-500 space-y-4">
                      <Bell size={64} className="mx-auto opacity-10" />
                      <p className="font-black">لا توجد تنبيهات حالياً</p>
                   </div>
                 )}
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  </div>
  );
}
