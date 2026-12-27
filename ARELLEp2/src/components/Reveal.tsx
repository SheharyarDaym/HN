import React from 'react';
import { motion } from 'framer-motion';

export const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const Reveal: React.FC<{
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}> = ({ children, delay = 0, y = 26, className = '' }) => (
  <motion.div
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.14 }}
    transition={{ duration: 0.85, delay, ease: LUXURY_EASE }}
    className={className}
  >
    {children}
  </motion.div>
);

/**
 * Exact aurelle.framer.ai word-by-word blur-to-sharp editorial heading reveal
 */
export const BlurTextReveal: React.FC<{
  text: string;
  className?: string;
  as?: 'h1' | 'h2' | 'h3';
}> = ({ text, className = '', as = 'h2' }) => {
  const words = text.split(' ');
  const Tag = as;

  return (
    <Tag className={className}>
      {words.map((word, idx) => (
        <motion.span
          key={`${word}-${idx}`}
          initial={{ opacity: 0, y: 12, filter: 'blur(10px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{
            duration: 0.75,
            delay: idx * 0.055,
            ease: LUXURY_EASE,
          }}
          className="inline-block"
        >
          {word}
          {idx < words.length - 1 ? '\u00A0' : ''}
        </motion.span>
      ))}
    </Tag>
  );
};
