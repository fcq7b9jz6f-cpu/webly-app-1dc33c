import React from 'react';
import { ui } from '../lib/theme';
import ArabicTypographyHeader from '../components/ArabicTypographyHeader';

const Legacy = () => {
  return (
    <div className="pt-24 min-h-screen">
      <section className={ui.section}>
        <div className={ui.container}>
          <ArabicTypographyHeader 
            title="المسيرة الفنية" 
            subtitle="رحلة كوكب الشرق من قرية طماي الزهايرة إلى عرش الغناء العربي"
          />
          <div className="grid md:grid-cols-2 gap-12 mt-12 items-center">
            <div className={ui.arabicText}>
              <p className="mb-4">بدأت أم كلثوم مسيرتها في سن مبكرة، حيث كانت تنشد التواشيح الدينية مع والدها وأخيها في الموالد والقرى. وبسرعة البرق، لفت صوتها القوي والرخيم أنظار كبار الملحنين والشعراء في القاهرة.</p>
              <p>شهدت الثلاثينيات والأربعينيات قمة نضجها الفني، حيث شكلت ثنائيات تاريخية مع عمالقة مثل أحمد رامي والقصبجي والسنباطي، مما جعلها أيقونة وطنية تتجاوز حدود الغناء لتصبح رمزاً للهوية العربية.</p>
            </div>
            <div className={ui.ornateBorder}>
              <img src="https://images.pexels.com/photos/164745/pexels-photo-164745.jpeg?auto=compress&cs=tinysrgb&w=800" alt="Legacy" className="rounded shadow-xl" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Legacy;
