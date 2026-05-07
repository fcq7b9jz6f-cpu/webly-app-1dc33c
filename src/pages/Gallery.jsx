import React from 'react';
import { ui } from '../lib/theme';
import ArabicTypographyHeader from '../components/ArabicTypographyHeader';

const images = [
  "https://images.pexels.com/photos/595699/pexels-photo-595699.jpeg",
  "https://images.pexels.com/photos/164745/pexels-photo-164745.jpeg",
  "https://images.pexels.com/photos/29895393/pexels-photo-29895393.jpeg",
  "https://images.pexels.com/photos/4038337/pexels-photo-4038337.jpeg",
];

const Gallery = () => {
  return (
    <div className="pt-24 min-h-screen">
      <section className={ui.section}>
        <div className={ui.container}>
          <ArabicTypographyHeader 
            title="معرض الصور" 
            subtitle="لقطات نادرة من حياة وحفلات كوكب الشرق"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-12">
            {images.map((img, i) => (
              <div key={i} className="overflow-hidden rounded-lg border border-[var(--border)] group">
                <img 
                  src={img} 
                  alt="Umm Kulthum" 
                  className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110" 
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Gallery;
