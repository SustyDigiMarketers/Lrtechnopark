import React from 'react';

interface TechBadgeProps {
  children: React.ReactNode;
  variant?: 'blue' | 'emerald' | 'amber' | 'slate' | 'dark' | 'outline' | 'rose';
  size?: 'sm' | 'md';
  dot?: boolean;
  className?: string;
}

export const TechBadge: React.FC<TechBadgeProps> = ({
  children,
  variant = 'blue',
  size = 'sm',
  dot = false,
  className = ''
}) => {
  const sizeClasses = size === 'sm' ? 'text-[11px] px-2.5 py-0.5' : 'text-xs px-3 py-1';

  const variantClasses = {
    blue: 'bg-[var(--badge-amber-bg)] text-[var(--badge-amber-text)] border-[var(--badge-amber-border)]',
    emerald: 'bg-[var(--badge-emerald-bg)] text-[var(--badge-emerald-text)] border-[var(--badge-emerald-border)]',
    amber: 'bg-[var(--badge-amber-bg)] text-[var(--badge-amber-text)] border-[var(--badge-amber-border)]',
    slate: 'bg-[var(--surface2)] text-[var(--text-soft)] border-[var(--line)]',
    dark: 'bg-[var(--surface)] text-[var(--text)] border-[var(--line)]',
    outline: 'bg-transparent text-[var(--text-soft)] border-[var(--line)]',
    rose: 'bg-rose-500/12 text-rose-500 border-rose-500/30'
  };

  const dotColors = {
    blue: 'bg-[var(--gold)] animate-pulse',
    emerald: 'bg-[var(--badge-emerald-text)] animate-pulse',
    amber: 'bg-[var(--gold)]',
    slate: 'bg-[var(--muted)]',
    dark: 'bg-[var(--gold)]',
    outline: 'bg-[var(--muted)]',
    rose: 'bg-rose-500 animate-pulse'
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 font-mono font-medium rounded-full border tracking-tight whitespace-nowrap select-none ${sizeClasses} ${variantClasses[variant]} ${className}`}
    >
      {dot && <span className={`w-1.5 h-1.5 rounded-full ${dotColors[variant]}`} />}
      {children}
    </span>
  );
};
