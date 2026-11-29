import React from 'react';
import { cn } from '@/lib/utils';

export function Tag({ children, active = false, variant = 'default', className, onClick }) {
  const Component = onClick ? 'button' : 'span';
  return (
    <Component
      onClick={onClick}
      className={cn(
        'inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-mono transition-all',
        variant === 'default' && (
          active
            ? 'bg-accent/10 text-accent-text border border-accent/30 font-semibold shadow-xs'
            : 'bg-surface-2 text-muted border border-line hover:text-ink hover:border-line-strong'
        ),
        variant === 'subtle' && 'bg-surface-2 text-faint border border-line/60',
        onClick && 'btn-tactile cursor-pointer select-none',
        className,
      )}
    >
      {children}
    </Component>
  );
}
