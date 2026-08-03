import { motion } from 'motion/react';
import React from 'react';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  className?: string;
  subtitleStyle?: React.CSSProperties;
}

export function SectionHeading({ title, subtitle, align = 'center', className = '', subtitleStyle }: SectionHeadingProps) {
  return (
    <div className={`mb-12 md:mb-16 ${align === 'center' ? 'text-center' : 'text-left'} ${className}`}>
      {subtitle && (
        <motion.span 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="block text-sm font-semibold tracking-widest uppercase text-[#99761B] dark:text-gold-400 mb-3"
          style={subtitleStyle}
        >
          {subtitle}
        </motion.span>
      )}
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="text-3xl md:text-4xl lg:text-5xl font-serif text-[#1C1410] dark:text-[#F9F6EE] text-balance"
      >
        {title}
      </motion.h2>
    </div>
  );
}
