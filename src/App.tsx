import React from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import { doc, onSnapshot, setDoc, updateDoc, collection, addDoc, query, where, orderBy, getDoc, getDocs, runTransaction, Timestamp } from 'firebase/firestore';
import { auth, signIn, signOut, db } from './lib/firebase';
import { UserProfile, Game, Product, Transaction, AppOrder } from './types';
import { GAMES } from './constants';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import GameGrid from './components/GameGrid';
import ProductModal from './components/ProductModal';
import WalletModal from './components/WalletModal';
import SupportChat from './components/SupportChat';
import Footer from './components/Footer';
import AdminDashboard from './components/AdminDashboard';
import BottomNav from './components/BottomNav';
import UserOrdersModal from './components/UserOrdersModal';


enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  }
}

export default function App() {
  const [user, setUser] = React.useState<User | null>(null);
  const [profile, setProfile] = React.useState<UserProfile | null>(null);
  const [transactions, setTransactions] = React.useState<Transaction[]>([]);
  const [notifications, setNotifications] = React.useState<any[]>([]);
  const [userOrders, setUserOrders] = React.useState<any[]>([]);
  const [userDeposits, setUserDeposits] = React.useState<any[]>([]);
  const [selectedGame, setSelectedGame] = React.useState<Game | null>(null);
  const [isWalletOpen, setIsWalletOpen] = React.useState(false);
  const [isOrdersOpen, setIsOrdersOpen] = React.useState(false);
  const [activeTab, setActiveTab] = React.useState<'home' | 'orders' | 'wallet' | 'notifications' | 'profile' | 'admin'>('home');
  const [loading, setLoading] = React.useState(true);

  const handleStartPhoneVerification = async (phoneNumber: string) => {
    if (!user) return;
    try {
      // Direct update without SMS verification
      await updateDoc(doc(db, 'users', user.uid), { 
        phoneNumber,
        isPhoneVerified: true // Set to true by default as requested
      });
      alert('تم تحديث رقم الهاتف بنجاح');
      return true;
    } catch (error: any) {
      console.error('Update phone error:', error);
      alert('حدث خطأ أثناء تحديث رقم الهاتف');
      throw error;
    }
  };

  // Auth Listener
  React.useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      setUser(u);
      if (!u) {
        setProfile(null);
        setTransactions([]);
        setNotifications([]);
        setLoading(false);
      }
    });
    return () => {
      unsubscribe();
    };
  }, []);

  // Profile, Transactions and Notifications Listener
  React.useEffect(() => {
    if (!user) return;

    const handleFirestoreError = (error: unknown, operationType: OperationType, path: string | null) => {
      const errInfo: FirestoreErrorInfo = {
        error: error instanceof Error ? error.message : String(error),
        authInfo: {
          userId: auth.currentUser?.uid,
          email: auth.currentUser?.email,
          emailVerified: auth.currentUser?.emailVerified,
          isAnonymous: auth.currentUser?.isAnonymous,
          tenantId: auth.currentUser?.tenantId,
          providerInfo: auth.currentUser?.providerData?.map(provider => ({
            providerId: provider.providerId,
            email: provider.email,
          })) || []
        },
        operationType,
        path
      };
      console.error('Firestore Error: ', JSON.stringify(errInfo));
    };

    const userRef = doc(db, 'users', user.uid);
    const unsubProfile = onSnapshot(userRef, async (snap) => {
      if (snap.exists()) {
        setProfile(snap.data() as UserProfile);
      } else {
        const newProfile: UserProfile = {
          userId: user.uid,
          email: user.email || '',
          displayName: user.displayName || 'مستخدم جديد',
          walletBalance: 0,
          createdAt: new Date().toISOString()
        };
        try {
          await setDoc(userRef, newProfile);
          setProfile(newProfile);
        } catch (error) {
          handleFirestoreError(error, OperationType.CREATE, `users/${user.uid}`);
        }
      }
      setLoading(false);
    }, (error) => {
      handleFirestoreError(error, OperationType.GET, `users/${user.uid}`);
    });

    const transRef = collection(db, 'transactions');
    const qTrans = query(transRef, where('userId', '==', user.uid), orderBy('createdAt', 'desc'));
    const unsubTrans = onSnapshot(qTrans, (snap) => {
      setTransactions(snap.docs.map(d => ({ id: d.id, ...d.data() } as Transaction)));
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, 'transactions');
    });

    const notifRef = collection(db, 'notifications');
    const qNotif = query(notifRef, where('userId', '==', user.uid), orderBy('createdAt', 'desc'));
    const unsubNotif = onSnapshot(qNotif, (snap) => {
      setNotifications(snap.docs.map(d => ({ id: d.id, ...d.data() })));
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, 'notifications');
    });

    const ordersRef = collection(db, 'orders');
    const qOrders = query(ordersRef, where('userId', '==', user.uid), orderBy('createdAt', 'desc'));
    const unsubOrders = onSnapshot(qOrders, (snap) => {
      setUserOrders(snap.docs.map(d => ({ id: d.id, ...d.data() })));
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, 'orders');
    });

    const depositsRef = collection(db, 'depositRequests');
    const qDeposits = query(depositsRef, where('userId', '==', user.uid), orderBy('createdAt', 'desc'));
    const unsubDeposits = onSnapshot(qDeposits, (snap) => {
      setUserDeposits(snap.docs.map(d => ({ id: d.id, ...d.data() })));
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, 'depositRequests');
    });

    return () => {
      unsubProfile();
      unsubTrans();
      unsubNotif();
      unsubOrders();
      unsubDeposits();
    };
  }, [user]);

  const handleUseCode = async (code: string) => {
    if (!user || !profile) return;
    
    // Check if code exists in chargeCodes collection
    const q = query(collection(db, 'chargeCodes'), where('code', '==', code.trim()));
    const snap = await getDocs(q);
    
    if (snap.empty) throw new Error('Invalid code');
    
    const codeDoc = snap.docs[0];
    const codeData = codeDoc.data();
    
    if (codeData.isUsed) throw new Error('Code already used');

    await runTransaction(db, async (trans) => {
      trans.update(doc(db, 'chargeCodes', codeDoc.id), { isUsed: true, usedBy: user.uid });
      trans.update(doc(db, 'users', user.uid), { 
        walletBalance: (profile.walletBalance || 0) + codeData.amount 
      });
      trans.set(doc(collection(db, 'transactions')), {
        userId: user.uid,
        amount: codeData.amount,
        type: 'deposit',
        status: 'completed',
        createdAt: new Date().toISOString()
      });
    });
  };

  const onSubmitDeposit = async (amount: number, receiptUrl: string) => {
    if (!user) return;
    
    await addDoc(collection(db, 'depositRequests'), {
      userId: user.uid,
      userEmail: user.email,
      userPhone: profile?.phoneNumber || '',
      amount,
      receiptUrl,
      status: 'pending',
      createdAt: new Date().toISOString()
    });
  };

  const handleUpdateProfile = async (data: Partial<UserProfile>) => {
    if (!user) return;
    try {
      await updateDoc(doc(db, 'users', user.uid), data);
    } catch (error) {
      console.error('Error updating profile:', error);
      throw error;
    }
  };

  const handlePurchase = async (product: Product, playerTag: string) => {
    if (!user || !profile) {
      alert('يرجى تسجيل الدخول أولاً');
      return;
    }

    if (profile.walletBalance < product.price) {
      alert('الرصيد غير كافٍ. يرجى شحن المحفظة.');
      setActiveTab('wallet');
      return;
    }

    try {
      await runTransaction(db, async (transaction) => {
        const userRef = doc(db, 'users', user.uid);
        transaction.update(userRef, { 
          walletBalance: profile.walletBalance - product.price 
        });
        
        transaction.set(doc(collection(db, 'orders')), {
          userId: user.uid,
          userEmail: user.email,
          userPhone: profile.phoneNumber || '',
          productId: product.id,
          productName: product.name,
          gameId: product.gameId,
          playerTag: playerTag,
          price: product.price,
          status: 'pending',
          createdAt: new Date().toISOString()
        });

        transaction.set(doc(collection(db, 'transactions')), {
          userId: user.uid,
          amount: product.price,
          type: 'purchase',
          status: 'completed',
          createdAt: new Date().toISOString()
        });
      });

      alert('تمت عملية الشراء بنجاح! سيصلك الشحن خلال دقائق.');
      setSelectedGame(null);
    } catch (e) {
      console.error(e);
      alert('عذراً، حدث خطأ أثناء معالجة الطلب.');
    }
  };

  return (
    <div className="min-h-screen bg-[#0c0c14] relative overflow-x-hidden text-white arabic-font flex flex-col">
      {/* Global Background Blobs */}
      <div className="fixed top-[-10%] left-[-5%] w-[600px] h-[600px] bg-indigo-600/10 rounded-full blur-[150px] -z-10"></div>
      <div className="fixed bottom-[-10%] right-[-5%] w-[800px] h-[800px] bg-purple-600/10 rounded-full blur-[200px] -z-10"></div>

      <Navbar 
        user={user} 
        profile={profile} 
        onSignIn={signIn} 
        onSignOut={signOut} 
        onOpenWallet={() => setIsWalletOpen(true)} 
        onTabChange={(tab) => setActiveTab(tab)}
      />
      
      <main className="flex-grow relative z-10 overflow-y-auto pb-24 md:pb-0">
        {activeTab === 'admin' && (user?.email?.toLowerCase() === 'ahmedhafiz7799@gmail.com' || user?.email?.toLowerCase() === 'bedry312@gmail.com') ? (
          <AdminDashboard />
        ) : (
          <>
            <Hero />
            <GameGrid 
              games={GAMES} 
              onSelectGame={(game) => setSelectedGame(game)} 
            />
          </>
        )}
      </main>

      <Footer />

      <ProductModal 
        isOpen={!!selectedGame}
        game={selectedGame} 
        onClose={() => setSelectedGame(null)} 
        onPurchase={handlePurchase}
        loading={false}
      />

      <WalletModal 
        isOpen={isWalletOpen || activeTab === 'wallet' || activeTab === 'notifications' || activeTab === 'profile'} 
        onClose={() => {
          setIsWalletOpen(false);
          setActiveTab('home');
        }} 
        profile={profile}
        transactions={transactions}
        notifications={notifications}
        onUseCode={handleUseCode}
        onSubmitDeposit={onSubmitDeposit}
        onUpdateProfile={handleUpdateProfile}
        onStartVerification={handleStartPhoneVerification}
        onConfirmVerification={async () => true}
        verificationSent={false}
      />

      <UserOrdersModal 
        isOpen={isOrdersOpen || activeTab === 'orders'}
        onClose={() => {
          setIsOrdersOpen(false);
          setActiveTab('home');
        }}
        orders={userOrders}
        deposits={userDeposits}
      />

      <BottomNav 
        activeTab={activeTab}
        onTabChange={(tab) => setActiveTab(tab)}
        unreadNotifications={notifications.filter(n => !n.isRead).length}
        pendingOrders={userOrders.filter(o => o.status === 'pending').length}
        isAdmin={user?.email?.toLowerCase() === 'ahmedhafiz7799@gmail.com' || user?.email?.toLowerCase() === 'bedry312@gmail.com'}
      />

      <SupportChat 
        orders={userOrders}
        depositRequests={userDeposits}
      />
    </div>
  );
}

