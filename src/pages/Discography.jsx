import React from 'react';
import { ui } from '../lib/theme';
import ArabicTypographyHeader from '../components/ArabicTypographyHeader';
import { Music } from 'lucide-react';

const songs = [
  { title: "إنت عمري", year: "1964", composer: "محمد عبد الوهاب" },
  { title: "الأطلال", year: "1966", composer: "رياض السنباطي" },
  { title: "ألف ليلة وليلة", year: "1969", composer: "بليغ حمدي" },
  { title: "سيرة الحب", year: "1964", composer: "بليغ حمدي" },
  { title: "حب إيه", year: "1960", composer: "بليغ حمدي" },
  { title: "هجرتك", year: "1959", composer: "رياض السنباطي" },
];

const Discography = () => {
  return (
    <div className="pt-24 min-h-screen">
      <section className={ui.section}>
        <div className={ui.container}>
          <ArabicTypographyHeader 
            title="الأرشيف الغنائي" 
            subtitle="قائمة ببعض الروائع الغنائية التي قدمتها سيدة الغناء العربي"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
            {songs.map((song, i) => (
              <div key={i} className={`${ui.card} ${ui.cardHover} flex items-center gap-4`}>
                <div className="bg-[var(--accent-1)] p-3 rounded-full text-black">
                  <Music size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[var(--accent-3)]">{song.title}</h3>
                  <p className="text-sm text-[var(--text-muted)]">{song.composer} - {song.year}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Discography;
