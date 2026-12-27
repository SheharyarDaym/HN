import React from 'react';
import { motion } from 'framer-motion';

export const AURELLE_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

export const FadeReveal: React.FC<RevealProps> = ({
  children,
  delay = 0,
  y = 22,
  className = '',
}) => (
  <motion.div
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.14 }}
    transition={{ duration: 0.85, delay, ease: AURELLE_EASE }}
    className={className}
  >
    {children}
  </motion.div>
);

export const ImageReveal: React.FC<{
  children: React.ReactNode;
  delay?: number;
  className?: string;
}> = ({ children, delay = 0, className = '' }) => (
  <motion.div
    initial={{ opacity: 0, scale: 1.03 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true, amount: 0.12 }}
    transition={{ duration: 0.95, delay, ease: AURELLE_EASE }}
    className={className}
  >
    {children}
  </motion.div>
);
