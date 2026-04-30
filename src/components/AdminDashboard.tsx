import React from 'react';
import { motion } from 'motion/react';
import { Check, X, Clock, User, DollarSign, Image as ImageIcon, Send, ShieldCheck } from 'lucide-react';
import { db } from '../lib/firebase';
import { collection, query, where, onSnapshot, doc, updateDoc, addDoc, runTransaction, getDocs } from 'firebase/firestore';

export default function AdminDashboard() {
  const [deposits, setDeposits] = React.useState<any[]>([]);
  const [orders, setOrders] = React.useState<any[]>([]);
  const [loading, setLoading] = React.useState<{ [key: string]: boolean }>({});

  React.useEffect(() => {
    const qDep = query(collection(db, 'depositRequests'), where('status', '==', 'pending'));
    const unsubDep = onSnapshot(qDep, (snap) => {
      setDeposits(snap.docs.map(d => ({ id: d.id, ...d.data() })));
    });

    const qOrd = query(collection(db, 'orders'), where('status', '==', 'pending'));
    const unsubOrd = onSnapshot(qOrd, (snap) => {
      setOrders(snap.docs.map(d => ({ id: d.id, ...d.data() })));
    });

    return () => {
      unsubDep();
      unsubOrd();
    };
  }, []);

  const approveDeposit = async (dep: any) => {
    setLoading(prev => ({ ...prev, [dep.id]: true }));
    try {
      const chargeCode = 'AHMED-' + Math.random().toString(36).substring(2, 8).toUpperCase();
      
      // Update deposit status
      await updateDoc(doc(db, 'depositRequests', dep.id), { status: 'completed' });
      
      // Create charge code
      await addDoc(collection(db, 'chargeCodes'), {
        code: chargeCode,
        amount: dep.amount,
        isUsed: false,
        createdAt: new Date().toISOString()
      });

      // Send notification to user
      await addDoc(collection(db, 'notifications'), {
        userId: dep.userId,
        title: 'تمت الموافقة على طلب الشحن',
        message: `تمت مراجعة طلبك لمبلغ ${dep.amount} ج.س. استخدم الكود التالي لشحن محفظتك.`,
        chargeCode: chargeCode,
        isRead: false,
        createdAt: new Date().toISOString()
      });

      alert('تمت الموافقة وإرسال الكود للمستخدم!');
    } catch (e) {
      console.error(e);
      alert('خطأ في العملية');
    } finally {
      setLoading(prev => ({ ...prev, [dep.id]: false }));
    }
  };

  const rejectDeposit = async (id: string) => {
    if (!confirm('هل تريد رفض هذا الطلب؟')) return;
    await updateDoc(doc(db, 'depositRequests', id), { status: 'failed' });
  };

  const completeOrder = async (orderId: string) => {
    await updateDoc(doc(db, 'orders', orderId), { status: 'completed' });
    alert('تم تمييز الطلب كمكتمل');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-20 arabic-font text-right min-h-screen">
      <div className="flex items-center gap-3 mb-10">
         <ShieldCheck className="text-indigo-400" size={32} />
         <h1 className="text-3xl font-black text-white">لوحة تحكم المسؤول</h1>
      </div>

      <div className="grid lg:grid-cols-2 gap-12">
        {/* Deposit Requests */}
        <div className="space-y-6">
           <div className="flex items-center justify-between">
              <span className="bg-orange-500/10 text-orange-400 px-3 py-1 rounded-full text-xs font-black">{deposits.length} طلبات</span>
              <h2 className="text-xl font-black text-white flex items-center gap-2">
                 <Clock size={20} className="text-orange-400" />
                 طلبات تغذية المحفظة
              </h2>
           </div>

           <div className="space-y-4">
              {deposits.length === 0 && <p className="text-neutral-500 py-10 text-center">لا توجد طلبات معلقة</p>}
              {deposits.map(dep => (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} key={dep.id} className="bg-white/5 border border-white/10 rounded-3xl p-6 space-y-4">
                   <div className="flex justify-between items-start">
                      <div className="bg-indigo-600 px-4 py-1 rounded-xl text-xs font-black text-white">
                        {dep.amount} ج.س
                      </div>
                      <div className="text-right">
                         <p className="font-bold text-white mb-1">{dep.userEmail}</p>
                         {dep.userPhone && <p className="text-xs text-indigo-400 font-mono mb-1">{dep.userPhone}</p>}
                         <p className="text-[10px] text-neutral-500">{new Date(dep.createdAt).toLocaleString('ar-SA')}</p>
                      </div>
                   </div>
                   
                   <a href={dep.receiptUrl} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-indigo-400 text-xs font-bold hover:underline">
                      <ImageIcon size={14} />
                      عرض إيصال التحويل
                   </a>

                   <div className="flex gap-2 pt-2">
                      <button 
                        onClick={() => approveDeposit(dep)}
                        disabled={loading[dep.id]}
                        className="flex-1 py-3 bg-emerald-600 text-white rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-emerald-500 transition-all shadow-lg shadow-emerald-600/20"
                      >
                        {loading[dep.id] ? 'جاري...' : <><Check size={18} /> موافقة</>}
                      </button>
                      <button 
                        onClick={() => rejectDeposit(dep.id)}
                        className="p-3 bg-red-600 text-white rounded-xl hover:bg-red-500 transition-all shadow-lg shadow-red-600/20"
                      >
                        <X size={18} />
                      </button>
                   </div>
                </motion.div>
              ))}
           </div>
        </div>

        {/* Game Orders */}
        <div className="space-y-6">
           <div className="flex items-center justify-between">
              <span className="bg-indigo-500/10 text-indigo-400 px-3 py-1 rounded-full text-xs font-black">{orders.length} طلبات</span>
              <h2 className="text-xl font-black text-white flex items-center gap-2">
                 <Send size={20} className="text-indigo-400" />
                 طلبات شحن الألعاب
              </h2>
           </div>

           <div className="space-y-4">
              {orders.length === 0 && <p className="text-neutral-500 py-10 text-center">لا توجد طلبات معلقة</p>}
              {orders.map(order => (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} key={order.id} className="bg-white/5 border border-white/10 rounded-3xl p-6 space-y-4">
                   <div className="flex justify-between items-start">
                      <div className="bg-neutral-800 border border-white/10 px-3 py-1 rounded-xl text-[10px] font-bold text-neutral-400">
                        {order.gameId}
                      </div>
                      <div className="text-right">
                         <p className="font-black text-white text-lg mb-1">{order.productName}</p>
                         <p className="text-sm text-indigo-400 font-bold mb-2">ID: {order.playerTag}</p>
                         <div className="flex flex-col items-end gap-1">
                            <span className="text-[10px] text-neutral-500 font-bold">{order.userEmail}</span>
                            {order.userPhone && <span className="text-[10px] text-indigo-400 font-mono font-bold">{order.userPhone}</span>}
                            <span className="text-[10px] text-neutral-400">{new Date(order.createdAt).toLocaleString('ar-SA')}</span>
                         </div>
                      </div>
                   </div>

                   <button 
                     onClick={() => completeOrder(order.id)}
                     className="w-full py-3 bg-indigo-600 text-white rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-indigo-500 transition-all shadow-lg shadow-indigo-600/20"
                   >
                     <Check size={18} /> تم الشحن بنجاح
                   </button>
                </motion.div>
              ))}
           </div>
        </div>
      </div>
    </div>
  );
}
