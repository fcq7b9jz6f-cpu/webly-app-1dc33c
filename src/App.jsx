import React, { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import NavbarClassic from './components/NavbarClassic';
import FooterOrnate from './components/FooterOrnate';

const Home = lazy(() => import('./pages/Home'));
const Legacy = lazy(() => import('./pages/Legacy'));
const Discography = lazy(() => import('./pages/Discography'));
const Gallery = lazy(() => import('./pages/Gallery'));
const Tours = lazy(() => import('./pages/Tours'));
const Contact = lazy(() => import('./pages/Contact'));

const LoadingFallback = () => (
  <div className="w-full h-screen flex items-center justify-center bg-[var(--bg)] text-[var(--accent-1)]">
    <p className="text-2xl font-cairo animate-pulse">جاري تحميل تراث كوكب الشرق...</p>
  </div>
);

function App() {
  return (
    <div className="bg-[var(--bg)] min-h-screen text-[var(--text)]">
      <NavbarClassic />
      <main>
        <Suspense fallback={<LoadingFallback />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/legacy" element={<Legacy />} />
            <Route path="/discography" element={<Discography />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/tours" element={<Tours />} />
            <Route path="/contact" element={<Contact />} />
            {/* Add 404 Page Later */}
            <Route path="*" element={<div>الصفحة غير موجودة</div>} />
          </Routes>
        </Suspense>
      </main>
      <FooterOrnate />
    </div>
  );
}

export default App;
