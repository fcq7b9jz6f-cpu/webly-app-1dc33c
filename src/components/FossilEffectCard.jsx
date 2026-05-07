import React from 'react';
import { motion } from 'framer-motion';
import { ui } from '../lib/theme';

const FossilEffectCard = ({ icon, title, children, delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.7, delay: delay * 0.2 }}
    viewport={{ once: true }}
    className={`${ui.card} ${ui.cardHover} text-center flex flex-col`}
  >
    <div className="flex-grow">
      <div className="flex justify-center mb-5">
        <div className="p-4 bg-[var(--surface-2)] rounded-full border border-[var(--border)] text-[var(--accent-1)]">
          {icon}
        </div>
      </div>
      <h3 className={`${ui.h3} mb-3`}>{title}</h3>
      <p className={`${ui.arabicText} text-sm text-[var(--text-muted)]`}>{children}</p>
    </div>
  </motion.div>
);

export default FossilEffectCard;
