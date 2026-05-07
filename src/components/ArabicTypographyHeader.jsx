import React from 'react';
import { ui } from '../lib/theme';

const ArabicTypographyHeader = ({ title, subtitle, level = 'h2' }) => {
  const Tag = level;
  const a11y = {
    h1: ui.h1,
    h2: ui.h2,
    h3: ui.h3,
  }
  return (
    <div className="text-center mb-12 sm:mb-16">
      <Tag className={`${a11y[level]} text-[var(--accent-1)]`}>{title}</Tag>
      {subtitle && <p className={`text-lg sm:text-xl ${ui.arabicText} text-[var(--text-muted)] mt-4 max-w-4xl mx-auto`}>{subtitle}</p>}
    </div>
  );
};

export default ArabicTypographyHeader;
