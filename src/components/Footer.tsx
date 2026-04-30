import { ShoppingBag } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative z-10 mt-20 border-t border-white/5 bg-[#0c0c14]/50 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-2 space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-gradient-to-tr from-indigo-500 to-purple-500 rounded-xl flex items-center justify-center text-white font-bold">AS</div>
              <span className="text-xl font-bold text-white arabic-font">أحمد ستور</span>
            </div>
            <p className="text-sm text-neutral-400 arabic-font leading-relaxed max-w-sm">
              أفضل الأسعار، أسرع خدمة شحن، وأمان تام لجميع ألعابك وخدماتك الرقمية المفضلة. نحن خيارك الأول دائماً.
            </p>
          </div>
          
          <div>
            <h4 className="text-sm font-black text-white uppercase tracking-widest mb-6 arabic-font">تواصل معنا</h4>
            <ul className="space-y-4 text-sm text-neutral-400 font-bold arabic-font">
              <li>
                <a href="https://wa.me/249925605381" target="_blank" rel="noreferrer" className="hover:text-emerald-400 transition-colors flex items-center gap-2">
                  <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
                  واتساب: 0925605381
                </a>
              </li>
              <li>
                <a href="mailto:ahmedhafiz7799@gmail.com?subject=إبلاغ عن مشكلة فنية او شكر وتقدير للموقع" className="hover:text-indigo-400 transition-colors block">
                  البريد: ahmedhafiz7799@gmail.com
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-black text-white uppercase tracking-widest mb-6 arabic-font">الدعم والمساعدة</h4>
            <ul className="space-y-4 text-sm text-neutral-400 font-bold arabic-font">
              <li><a href="#" className="hover:text-indigo-400 transition-colors uppercase">الأسئلة الشائعة</a></li>
              <li><a href="#" className="hover:text-indigo-400 transition-colors uppercase">سياسة الاسترجاع</a></li>
              <li><a href="#" className="hover:text-indigo-400 transition-colors uppercase">اتصل بنا</a></li>
              <li className="pt-2">
                <span className="inline-flex items-center gap-2 text-emerald-400 text-xs font-black uppercase">
                  <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
                  حالة النظام: مستقر
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] text-neutral-500 font-black uppercase tracking-widest mb-6">
          <p className="arabic-font uppercase">جميع الحقوق محفوظة © 2026 لأحمد ستور</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">الشروط والأحكام</a>
            <a href="#" className="hover:text-white transition-colors">سياسة الخصوصية</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
