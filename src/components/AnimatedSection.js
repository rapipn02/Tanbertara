'use client';

import { motion } from 'framer-motion';

export default function AnimatedSection({ children, className = '', delay = 0, style = {}, direction = 'up', scale = 1 }) {
  const getInitial = () => {
    switch (direction) {
      case 'up': return { opacity: 0, y: 50, scale };
      case 'down': return { opacity: 0, y: -50, scale };
      case 'left': return { opacity: 0, x: 50, scale };
      case 'right': return { opacity: 0, x: -50, scale };
      case 'none': return { opacity: 0, scale };
      default: return { opacity: 0, y: 50, scale };
    }
  };

  return (
    <motion.div
      initial={getInitial()}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.7, delay: delay, ease: [0.25, 0.1, 0.25, 1] }}
      className={className}
      style={style}
    >
      {children}
    </motion.div>
  );
}
