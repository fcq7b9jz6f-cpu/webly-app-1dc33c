import React from 'react';
import { ui } from '../lib/theme';
import ArabicTypographyHeader from '../components/ArabicTypographyHeader';

const Contact = () => {
  return (
    <div className="pt-24 min-h-screen">
      <section className={ui.section}>
        <div className={ui.container}>
          <ArabicTypographyHeader 
            title="تواصل معنا" 
            subtitle="للمساهمة في الأرشيف أو طرح الاستفسارات"
          />
          <div className="max-w-2xl mx-auto mt-12 bg-[var(--surface)] p-8 rounded-lg border border-[var(--border)]">
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-[var(--accent-1)] mb-2 font-cairo">الاسم</label>
                <input type="text" className="w-full bg-black/30 border border-[var(--border)] p-3 rounded text-white focus:outline-none focus:border-[var(--accent-1)]" />
              </div>
              <div>
                <label className="block text-[var(--accent-1)] mb-2 font-cairo">البريد الإلكتروني</label>
                <input type="email" className="w-full bg-black/30 border border-[var(--border)] p-3 rounded text-white focus:outline-none focus:border-[var(--accent-1)]" />
              </div>
              <div>
                <label className="block text-[var(--accent-1)] mb-2 font-cairo">الرسالة</label>
                <textarea rows="4" className="w-full bg-black/30 border border-[var(--border)] p-3 rounded text-white focus:outline-none focus:border-[var(--accent-1)]"></textarea>
              </div>
              <button disabled className={`${ui.btnPrimary} w-full justify-center`}>إرسال</button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
