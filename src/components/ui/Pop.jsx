import React, { useMemo, useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { cn } from '@/lib/utils';

const ease = [0.16, 1, 0.3, 1];

/** Highlighter box behind a phrase. It pops in the first time it scrolls into view. */
export function Hl({ children, color, delay = 0.2, className }) {
  const ref = useRef(null);
  const seen = useInView(ref, { once: true, margin: '-40px' });
  return (
    <span
      ref={ref}
      className={cn('hl', seen ? 'hl-in' : 'hl-wait', className)}
      style={{ ...(color ? { '--hl': color } : null), '--hl-delay': `${delay}s` }}
    >
      {children}
    </span>
  );
}

/** Words rise into place one after another. Text stays readable for screen readers. */
export function WordsReveal({ text, className, delay = 0, stagger = 0.06 }) {
  const reduce = useReducedMotion();
  const words = text.split(' ');
  if (reduce) return <span className={className}>{text}</span>;
  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      {words.map((w, i) => (
        <span key={`${w}-${i}`} className="inline-block overflow-hidden align-bottom pb-[0.08em] -mb-[0.08em]" aria-hidden="true">
          <motion.span
            className="inline-block"
            initial={{ y: '105%' }}
            animate={{ y: 0 }}
            transition={{ duration: 0.6, delay: delay + i * stagger, ease }}
          >
            {w}
          </motion.span>
          {i < words.length - 1 ? '\u00A0' : ''}
        </span>
      ))}
    </span>
  );
}

/** Hand-drawn underline that draws itself under a word. */
export function Scribble({ children, color = 'rgb(var(--accent-rgb))', className }) {
  return (
    <span className={cn('scribble', className)}>
      {children}
      <svg viewBox="0 0 200 20" preserveAspectRatio="none" aria-hidden="true">
        <path d="M3 13 C 40 4, 80 4, 118 10 S 175 16, 197 7" pathLength="1" fill="none" stroke={color} strokeWidth="5" strokeLinecap="round" />
      </svg>
    </span>
  );
}

const BITS = ['#FF5A1F', '#FFC93C', '#6A4BFF', '#16C08C', '#FF5C8A', '#3B8CFF', '#FFFFFF'];

/** One-shot confetti burst from the centre of its parent, fired when the parent scrolls into view. */
export function Confetti({ count = 14, spread = 120, className }) {
  const ref = useRef(null);
  const seen = useInView(ref, { once: true, margin: '-60px' });
  const reduce = useReducedMotion();
  const bits = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => {
        const a = (i / count) * Math.PI * 2 + (i % 3) * 0.35;
        const d = spread * (0.55 + ((i * 37) % 45) / 100);
        return {
          x: `${Math.round(Math.cos(a) * d)}px`,
          y: `${Math.round(Math.sin(a) * d * 0.7)}px`,
          r: `${((i * 73) % 300) - 150}deg`,
          d: `${(i % 5) * 0.03}s`,
          c: BITS[i % BITS.length],
          round: i % 3 === 0,
        };
      }),
    [count, spread],
  );
  return (
    <span ref={ref} className={cn('pointer-events-none absolute inset-0 overflow-visible', className)} aria-hidden="true">
      {seen && !reduce && bits.map((b, i) => (
        <span key={i} className="confetti-bit" style={{ '--x': b.x, '--y': b.y, '--r': b.r, '--d': b.d, background: b.c, borderRadius: b.round ? '999px' : '2px' }} />
      ))}
    </span>
  );
}

/** Section kicker + title with a highlighted phrase. Works on light and dark bands. */
export function PopHead({ kicker, title, accent, accentColor, body, action, dark = false, center = false }) {
  return (
    <div className={cn('flex flex-col gap-5', center ? 'items-center text-center' : 'md:flex-row md:items-end justify-between')}>
      <div className={cn('space-y-3.5', center ? 'max-w-3xl' : 'max-w-2xl')}>
        {kicker && <div className="pop-kicker">{kicker}</div>}
        <h2 className={cn('font-display text-[1.75rem] sm:text-4xl lg:text-[2.6rem] font-semibold tracking-tight leading-[1.12]', dark ? 'text-white' : 'text-ink')}>
          {title} {accent && <Hl color={accentColor}>{accent}</Hl>}
        </h2>
        {body && <p className={cn('text-[15px] sm:text-base leading-relaxed', dark ? 'text-white/75' : 'text-muted')}>{body}</p>}
      </div>
      {action}
    </div>
  );
}

/** Sticky row of sticker chips used to filter a listing. */
export function FilterBar({ items, value, onChange, label }) {
  return (
    <div className="sticky top-[var(--nav-h)] z-30 bg-bg/95 border-b-2 border-plum">
      <div className="shell py-2.5 flex gap-2 overflow-x-auto no-scrollbar" role="tablist" aria-label={label}>
        {items.map((c) => {
          const on = value === c.id;
          return (
            <button
              key={c.id}
              type="button"
              role="tab"
              aria-selected={on}
              onClick={() => onChange(c.id)}
              className={cn('pop-chip shrink-0 px-3 py-1.5 text-xs', on && 'is-on')}
            >
              {c.color && <span className="w-2.5 h-2.5 rounded-full border border-plum" style={{ background: c.color }} />}
              {c.label}
              <span className={cn('tabular-nums', on ? 'text-sun' : 'text-faint')}>{c.count}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/** Small sticker stat used in page heroes. */
export function StatSticker({ icon: I, value, label, className, tilt }) {
  return (
    <div className={cn('relative rounded-[14px] pop-sm px-3 py-2.5 flex items-center gap-2.5', tilt && 'rotate-[-1.5deg]', className)}>
      <span className="hidden sm:flex w-9 h-9 shrink-0 rounded-full bg-white border-2 border-plum items-center justify-center"><I className="w-4 h-4 text-ink" /></span>
      <div className="min-w-0">
        <div className="text-xl font-jakarta font-extrabold text-ink tabular-nums leading-tight">{value}</div>
        <div className="text-[11px] font-semibold text-ink/70 leading-tight line-clamp-2">{label}</div>
      </div>
    </div>
  );
}
