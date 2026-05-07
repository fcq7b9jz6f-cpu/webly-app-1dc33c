import React from 'react';
import { ui } from '../lib/theme';
import ArabicTypographyHeader from '../components/ArabicTypographyHeader';
import { MapPin } from 'lucide-react';

const tours = [
  { city: "باريس", venue: "مسرح الأولمبيا", year: "1967" },
  { city: "بغداد", venue: "سينما رويال", year: "1932" },
  { city: "دمشق", venue: "معرض دمشق الدولي", year: "1958" },
  { city: "تونس", venue: "الملعب البلدي", year: "1968" },
];

const Tours = () => {
  return (
    <div className="pt-24 min-h-screen">
      <section className={ui.section}>
        <div className={ui.container}>
          <ArabicTypographyHeader 
            title="الرحلات الخارجية" 
            subtitle="حفلات المجهود الحربي والجولات التي طافت بها العالم العربي والغربي"
          />
          <div className="mt-12 space-y-4">
            {tours.map((tour, i) => (
              <div key={i} className={`${ui.card} flex justify-between items-center`}>
                <div className="flex items-center gap-4">
                  <MapPin className="text-[var(--accent-1)]" />
                  <div>
                    <h3 className="text-xl font-bold font-cairo">{tour.city}</h3>
                    <p className="text-[var(--text-muted)]">{tour.venue}</p>
                  </div>
                </div>
                <div className="text-[var(--accent-1)] font-bold text-lg">{tour.year}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Tours;
