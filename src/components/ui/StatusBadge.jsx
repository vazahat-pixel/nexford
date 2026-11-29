import React from 'react';
import { statusMeta } from '@/content/status';
import { cn } from '@/lib/utils';

export function StatusBadge({ status, className }) {
  const meta = statusMeta(status);

  const toneClasses = {
    success: 'bg-emerald-50 text-emerald-800 border-emerald-200/80',
    accent: 'bg-indigo-50 text-indigo-700 border-indigo-200/80',
    ice: 'bg-sky-50 text-sky-800 border-sky-200/80',
    warning: 'bg-amber-50 text-amber-900 border-amber-200/80',
    outline: 'bg-surface-2 text-muted border-line',
    pending: 'bg-surface-2 text-faint border-line border-dashed',
  };

  const dotClasses = {
    success: 'bg-emerald-600 animate-pulse-dot',
    accent: 'bg-indigo-600',
    ice: 'bg-sky-600',
    warning: 'bg-amber-600',
    outline: 'bg-faint',
    pending: 'bg-faint opacity-50',
  };

  const tone = toneClasses[meta.tone] || toneClasses.outline;
  const dot = dotClasses[meta.tone] || dotClasses.outline;

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-mono font-medium border transition-colors shadow-2xs',
        tone,
        className,
      )}
      title={meta.description}
    >
      <span className={cn('w-1.5 h-1.5 rounded-full', dot)} aria-hidden="true" />
      {meta.label}
    </span>
  );
}
