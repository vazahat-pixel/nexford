import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { cn } from '@/lib/utils';

export function FlowDiagram({ title, nodes = [], verified = false, className }) {
  if (!nodes || nodes.length === 0) return null;

  return (
    <div className={cn('p-5 rounded-xl border border-line bg-surface-1/80 relative overflow-hidden', className)}>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-accent" />
          <h4 className="text-sm font-semibold tracking-wide text-ink">{title}</h4>
        </div>
        {verified && (
          <span className="inline-flex items-center gap-1 text-[11px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
            <CheckCircle2 className="w-3 h-3" />
            Verified Flow
          </span>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-2 sm:gap-3">
        {nodes.map((node, index) => {
          const isLast = index === nodes.length - 1;
          return (
            <React.Fragment key={index}>
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-surface-2 border border-line hover:border-accent/40 text-xs sm:text-sm font-mono text-ink shadow-sm transition-all group">
                <span className="text-[10px] text-faint group-hover:text-accent-text transition-colors">
                  0{index + 1}
                </span>
                <span>{node}</span>
              </div>
              {!isLast && (
                <ArrowRight className="w-3.5 h-3.5 text-faint shrink-0" />
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}

