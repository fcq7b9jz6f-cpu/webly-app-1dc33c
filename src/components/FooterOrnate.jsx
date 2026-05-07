import React from 'react';
import { Link } from 'react-router-dom';
import { ui } from '../lib/theme';
import { Music, Film, Mic, Award } from 'lucide-react';

const FooterOrnate = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={`${ui.section} bg-black/50 border-t-2 border-double border-[var(--border)]`}>
      <div className={`${ui.container}`}>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 text-center md:text-right">
          
          <div className="md:col-span-1 flex flex-col items-center md:items-start">
            <h3 className="text-2xl font-cairo font-bold text-[var(--accent-1)] mb-4 tracking-wider">كوكب الشرق</h3>
            <p className={`${ui.arabicText} text-sm max-w-sm`}>
              الموقع الأرشيفي الشامل لسيدة الغناء العربي، أم كلثوم. رحلة فنية وثقافية خالدة.
            </p>
            <img src="https://raw.githubusercontent.com/msmtr/kawkab-site/main/assets/signature.png" alt="Umm Kulthum Signature" className="w-32 mt-4 filter invert opacity-70" />
          </div>

          <div>
            <h4 className={`${ui.h3} mb-4`}>أقسام الموقع</h4>
            <ul className="space-y-3">
              <li><Link to="/legacy" className="text-[var(--text-muted)] hover:text-[var(--accent-1)] transition-colors">المسيرة</Link></li>
              <li><Link to="/discography" className="text-[var(--text-muted)] hover:text-[var(--accent-1)] transition-colors">الأرشيف</Link></li>
              <li><Link to="/gallery" className="text-[var(--text-muted)] hover:text-[var(--accent-1)] transition-colors">الصور</Link></li>
               <li><Link to="/tours" className="text-[var(--text-muted)] hover:text-[var(--accent-1)] transition-colors">الرحلات</Link></li>
            </ul>
          </div>

          <div>
             <h4 className={`${ui.h3} mb-4`}>محتويات</h4>
            <ul className="space-y-3">
              <li className="flex items-center justify-center md:justify-start gap-2"><Mic size={18} className="text-[var(--accent-1)]"/><span className="text-[var(--text-muted)]">أغاني خالدة</span></li>
              <li className="flex items-center justify-center md:justify-start gap-2"><Film size={18} className="text-[var(--accent-1)]"/><span className="text-[var(--text-muted)]">أفلام سينمائية</span></li>
              <li className="flex items-center justify-center md:justify-start gap-2"><Award size={18} className="text-[var(--accent-1)]"/><span className="text-[var(--text-muted)]">أوسمة وجوائز</span></li>
              <li className="flex items-center justify-center md:justify-start gap-2"><Music size={18} className="text-[var(--accent-1)]"/><span className="text-[var(--text-muted)]">حفلات نادرة</span></li>
            </ul>
          </div>

          <div>
            <h4 className={`${ui.h3} mb-4`}>تواصل</h4>
            <p className="text-[var(--text-muted)] mb-4">للمساهمة في الأرشيف أو للإبلاغ عن خطأ.</p>
            <Link to="/contact" className={`${ui.btnGhost} w-full md:w-auto`}>تواصل معنا</Link>
          </div>
        </div>

        <div className="text-center text-[var(--text-muted)] pt-12 mt-12 border-t border-[var(--border)]">
          <p>&copy; {currentYear} موقع كوكب الشرق. كل الحقوق محفوظة.</p>
          <p className="text-sm mt-2">تم تطويره بواسطة Webly AI بحب وتقدير لتراث أم كلثوم.</p>
        </div>
      </div>
    </footer>
  );
};

export default FooterOrnate;
