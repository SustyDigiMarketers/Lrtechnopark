import React, { ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface TechCardProps {
  children: ReactNode;
  className?: string;
  hoverEffect?: boolean;
  theme?: 'light' | 'dark' | 'glass';
  cornerAccents?: boolean;
  onClick?: () => void;
}

export const TechCard: React.FC<TechCardProps> = ({
  children,
  className = '',
  hoverEffect = true,
  theme = 'light',
  onClick
}) => {
  const shouldReduceMotion = useReducedMotion();

  const themeStyles = {
    light:
      'bg-[var(--surface)] border border-[var(--line)] shadow-xl hover:border-[var(--card-hover-border)] text-[var(--text)]',
    dark:
      'bg-[var(--bg)] border border-[var(--line)] shadow-2xl text-[var(--text)] hover:border-[var(--card-hover-border)]',
    glass:
      'bg-[var(--surface)]/85 backdrop-blur-xl border border-[var(--line)] shadow-2xl text-[var(--text)] hover:border-[var(--card-hover-border)]'
  };

  const Component = hoverEffect && !shouldReduceMotion ? motion.div : 'div';

  const motionProps =
    hoverEffect && !shouldReduceMotion
      ? {
          whileHover: { y: -3, transition: { duration: 0.22, ease: 'easeOut' } },
          whileTap: onClick ? { scale: 0.99 } : undefined
        }
      : {};

  return (
    <Component
      {...(motionProps as any)}
      onClick={onClick}
      className={`relative rounded-3xl p-6 sm:p-8 transition-all ${themeStyles[theme]} ${
        onClick ? 'cursor-pointer' : ''
      } ${className}`}
    >
      {children}
    </Component>
  );
};
