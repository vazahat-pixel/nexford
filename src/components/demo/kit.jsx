// Shared building blocks for the animated product demos ("clips").
// Every demo is plain React + SVG drawn with sample data: no third-party
// screenshots, brand assets or client data.
import React, { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { usePageVisible } from '@/hooks/useInView';
import { cn } from '@/lib/utils';

/* ------------------------------------------------------------------ */
/* Clip clock: advances a step counter only while the demo is visible */
/* ------------------------------------------------------------------ */
export function useClip(count, ms = 2800, { autoplay = true, initial = 0 } = {}) {
  const ref = useRef(null);
  const [step, setStep] = useState(initial % count);
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(false);
  const reduced = useReducedMotion();
  const pageVisible = usePageVisible();

  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) {
      setVisible(true);
      return undefined;
    }
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const running = autoplay && visible && pageVisible && !reduced && !paused;

  useEffect(() => {
    if (!running) return undefined;
    const id = setTimeout(() => setStep((s) => (s + 1) % count), ms);
    return () => clearTimeout(id);
  }, [running, step, count, ms]);

  return { ref, step, setStep, running, paused, setPaused, ms };
}

/**
 * True while the element is on screen or within `margin` of it. Demos use it to
 * mount only when near the viewport and unmount again when scrolled far away,
 * so a page with 40 demos only ever runs a handful at once.
 */
export function useNear(margin = '300px 0px', eager = false) {
  const ref = useRef(null);
  const [near, setNear] = useState(eager);
  useEffect(() => {
    if (eager) return undefined;
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) {
      setNear(true);
      return undefined;
    }
    const io = new IntersectionObserver(([e]) => setNear(e.isIntersecting), { rootMargin: margin });
    io.observe(el);
    return () => io.disconnect();
  }, [margin, eager]);
  return [ref, near];
}

/* ------------------------------------------------------------------ */
/* Fit: renders children at a fixed base size and scales to the width */
/* ------------------------------------------------------------------ */
export function Fit({ baseW, baseH, max = 1, className, children }) {
  const box = useRef(null);
  const [scale, setScale] = useState(0.5);

  useLayoutEffect(() => {
    const el = box.current;
    if (!el) return undefined;
    const update = () => setScale(Math.min(max, el.clientWidth / baseW));
    update();
    if (!('ResizeObserver' in window)) return undefined;
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [baseW, max]);

  return (
    <div ref={box} className={cn('relative w-full', className)} style={{ height: baseH * scale }}>
      <div
        className="absolute top-0 left-1/2 origin-top"
        style={{ width: baseW, height: baseH, transform: `translateX(-50%) scale(${scale})` }}
      >
        {children}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Device frames                                                       */
/* ------------------------------------------------------------------ */
export const PHONE_W = 320;
export const PHONE_H = 600;

function StatusBar({ dark }) {
  const c = dark ? '#fff' : '#111';
  return (
    <div className="absolute top-0 inset-x-0 h-[34px] z-30 flex items-center justify-between px-6 pt-1 text-[12px] font-semibold transition-colors duration-300" style={{ color: c, background: dark ? '#101218' : '#ffffff' }}>
      <span className="tabular-nums">9:41</span>
      <span className="flex items-center gap-1.5">
        <svg width="16" height="10" viewBox="0 0 16 10" fill={c} aria-hidden="true"><rect x="0" y="7" width="3" height="3" rx=".6"/><rect x="4.3" y="5" width="3" height="5" rx=".6"/><rect x="8.6" y="2.6" width="3" height="7.4" rx=".6"/><rect x="12.9" y="0" width="3" height="10" rx=".6"/></svg>
        <svg width="14" height="10" viewBox="0 0 14 10" fill="none" stroke={c} strokeWidth="1.6" aria-hidden="true"><path d="M1 3.6a9 9 0 0 1 12 0M3.2 5.9a5.8 5.8 0 0 1 7.6 0M5.4 8.1a2.6 2.6 0 0 1 3.2 0"/></svg>
        <svg width="24" height="11" viewBox="0 0 24 11" fill="none" aria-hidden="true"><rect x=".5" y=".5" width="20" height="10" rx="3" stroke={c} opacity=".45"/><rect x="2" y="2" width="15" height="7" rx="1.8" fill={c}/><rect x="21.6" y="3.6" width="1.6" height="3.8" rx=".8" fill={c} opacity=".45"/></svg>
      </span>
    </div>
  );
}

export function PhoneFrame({ children, darkStatus = false, os = 'ios', className }) {
  return (
    <div
      className={cn('relative rounded-[50px] p-[11px] shadow-[0_40px_80px_-20px_rgba(0,0,0,0.55),0_0_0_1px_rgba(255,255,255,0.08)_inset]', className)}
      style={{ width: PHONE_W, height: PHONE_H, background: 'linear-gradient(145deg,#2b2c31,#0c0c0f 40%,#1c1d22)' }}
    >
      {/* side keys */}
      <span className="absolute -left-[3px] top-[120px] w-[3px] h-[34px] rounded-l bg-[#26272c]" />
      <span className="absolute -left-[3px] top-[168px] w-[3px] h-[56px] rounded-l bg-[#26272c]" />
      <span className="absolute -right-[3px] top-[150px] w-[3px] h-[80px] rounded-r bg-[#26272c]" />
      <div className="relative w-full h-full rounded-[40px] overflow-hidden bg-white isolate">
        <StatusBar dark={darkStatus} />
        {os === 'ios' ? (
          <div className="absolute top-[9px] left-1/2 -translate-x-1/2 w-[92px] h-[26px] rounded-full bg-black z-40" />
        ) : (
          <div className="absolute top-[11px] left-1/2 -translate-x-1/2 w-[12px] h-[12px] rounded-full bg-black z-40 ring-2 ring-black/20" />
        )}
        {/* Screens are absolutely positioned, so the content box itself starts below the status bar. */}
        <div className="absolute inset-x-0 bottom-0 top-[34px] overflow-hidden text-[#14161b]" style={{ fontFamily: '"Plus Jakarta Sans", "Geist Variable", system-ui, sans-serif' }}>
          {children}
        </div>
        {/* home indicator + glass glare */}
        <div className="absolute bottom-[7px] left-1/2 -translate-x-1/2 w-[112px] h-[4px] rounded-full bg-black/80 z-40" />
        <div className="pointer-events-none absolute inset-0 z-50 bg-[linear-gradient(115deg,rgba(255,255,255,0.14)_0%,transparent_28%,transparent_70%,rgba(255,255,255,0.05)_100%)]" />
      </div>
    </div>
  );
}

export const BROWSER_W = 1120;
export const BROWSER_H = 600;

export function BrowserFrame({ url, children, className }) {
  return (
    <div
      className={cn('relative rounded-[14px] overflow-hidden bg-white shadow-[0_40px_90px_-30px_rgba(0,0,0,0.55)] ring-1 ring-black/10', className)}
      style={{ width: BROWSER_W, height: BROWSER_H }}
    >
      <div className="h-[40px] bg-[#EDEEF1] border-b border-black/10 flex items-center gap-3 px-4">
        <div className="flex gap-1.5">
          <span className="w-3 h-3 rounded-full bg-[#FF5F57]" />
          <span className="w-3 h-3 rounded-full bg-[#FEBC2E]" />
          <span className="w-3 h-3 rounded-full bg-[#28C840]" />
        </div>
        <div className="flex-1 flex justify-center">
          <div className="w-[440px] h-[24px] rounded-md bg-white border border-black/10 text-[12px] text-[#555] flex items-center justify-center gap-1.5">
            <svg width="10" height="12" viewBox="0 0 10 12" fill="#777" aria-hidden="true"><rect x="1" y="5" width="8" height="7" rx="1.5"/><path d="M3 5V3.5a2 2 0 0 1 4 0V5" stroke="#777" strokeWidth="1.3" fill="none"/></svg>
            {url}
          </div>
        </div>
        <div className="w-[52px]" />
      </div>
      <div className="relative h-[560px] overflow-hidden text-[#14161b]" style={{ fontFamily: '"Plus Jakarta Sans", "Geist Variable", system-ui, sans-serif' }}>
        {children}
      </div>
    </div>
  );
}

/* Story-style progress segments, the "clip" timeline under each demo */
export function ClipBar({ count, step, running, ms, onSelect, labels, tone = 'dark' }) {
  return (
    <div className="w-full">
      <div className="flex gap-1.5">
        {Array.from({ length: count }).map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => onSelect?.(i)}
            className={cn('relative h-[4px] flex-1 rounded-full overflow-hidden', tone === 'dark' ? 'bg-white/15' : 'bg-black/10')}
            aria-label={labels?.[i] ? `Show step ${i + 1}: ${labels[i]}` : `Show step ${i + 1}`}
          >
            <span
              key={`${i}-${step}-${running}`}
              className="absolute inset-y-0 left-0 rounded-full"
              style={{
                background: 'var(--g1, #EA580C)',
                width: i <= step ? '100%' : '0%',
                animation: i === step && running ? `clipgrow ${ms}ms linear` : 'none',
              }}
            />
          </button>
        ))}
      </div>
      <style>{'@keyframes clipgrow{from{width:0%}to{width:100%}}'}</style>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Screen atoms                                                        */
/* ------------------------------------------------------------------ */
export const grad = (app, deg = 135) => `linear-gradient(${deg}deg, ${app.g1}, ${app.g2})`;

export function Scene({ k, children, className }) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={k}
        initial={{ opacity: 0, x: 24 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -24 }}
        transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
        className={cn('absolute inset-0', className)}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}

export function AppBar({ app, title, sub, right, back = true, tone = 'light' }) {
  const dark = tone === 'brand';
  return (
    <div
      className={cn('flex items-center gap-2 px-4 h-[48px] relative z-10', dark ? 'text-white' : 'bg-white border-b border-black/5')}
      style={dark ? { background: grad(app) } : undefined}
    >
      {back && (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>
      )}
      <div className="flex-1 min-w-0 leading-tight">
        <div className="text-[13.5px] font-bold truncate">{title}</div>
        {sub && <div className={cn('text-[10px] truncate', dark ? 'text-white/80' : 'text-black/50')}>{sub}</div>}
      </div>
      {right}
    </div>
  );
}

export function BrandMark({ app, size = 26 }) {
  return (
    <span
      className="inline-flex items-center justify-center rounded-[9px] text-white font-extrabold shrink-0"
      style={{ width: size, height: size, background: grad(app), fontSize: size * 0.42 }}
    >
      N
    </span>
  );
}

export function PrimaryBtn({ app, children, className, pulse }) {
  return (
    <div
      className={cn('relative h-[42px] rounded-[14px] text-white text-[13px] font-bold flex items-center justify-center gap-1.5 shadow-lg', className)}
      style={{ background: grad(app, 100), boxShadow: `0 10px 24px -8px ${app.g1}` }}
    >
      {pulse && <span className="absolute inset-0 rounded-[14px] demo-ping" style={{ border: `2px solid ${app.g1}` }} />}
      {children}
    </div>
  );
}

/** Pinned action area at the bottom of a screen (summary line + main button), like a real app's sticky footer. */
export function BottomBar({ children, className }) {
  return (
    <div className={cn('absolute bottom-0 inset-x-0 z-20 bg-white border-t border-black/[0.06] px-3 pt-2.5 pb-4 space-y-2 shadow-[0_-10px_24px_-18px_rgba(0,0,0,0.3)]', className)}>
      {children}
    </div>
  );
}

function OutlineBtn({ children }) {
  return <div className="h-[42px] rounded-[14px] border border-black/10 bg-white text-[12.5px] font-bold flex items-center justify-center gap-1.5">{children}</div>;
}
export { OutlineBtn };

export function Card({ children, className, style }) {
  return (
    <div className={cn('rounded-[16px] bg-white border border-black/[0.06] shadow-[0_4px_14px_-6px_rgba(0,0,0,0.12)]', className)} style={style}>
      {children}
    </div>
  );
}

export function Chip({ app, children, active, className }) {
  return (
    <span
      className={cn('inline-flex items-center gap-1 px-2.5 h-[24px] rounded-full text-[10.5px] font-semibold whitespace-nowrap border', className)}
      style={
        active
          ? { background: app.g1, color: '#fff', borderColor: app.g1 }
          : { background: '#fff', color: '#3b3f46', borderColor: 'rgba(0,0,0,0.08)' }
      }
    >
      {children}
    </span>
  );
}

export function Toast({ show, children }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: -40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -40, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 380, damping: 28, delay: 0.35 }}
          className="absolute top-2 left-3 right-3 z-30 rounded-[14px] bg-[#ECFDF3] border border-[#A6F4C5] text-[#067647] text-[11px] font-semibold px-3 py-2 flex items-center gap-2 shadow-lg"
        >
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{children}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* Typing effect for inputs */
export function TypeText({ text, start = 0.2, speed = 0.035 }) {
  const reduced = useReducedMotion();
  const [n, setN] = useState(reduced ? text.length : 0);
  useEffect(() => {
    if (reduced) return undefined;
    setN(0);
    let i = 0;
    let t;
    const s = setTimeout(function tick() {
      i += 1;
      setN(i);
      if (i < text.length) t = setTimeout(tick, speed * 1000);
    }, start * 1000);
    return () => {
      clearTimeout(s);
      clearTimeout(t);
    };
  }, [text, start, speed, reduced]);
  return (
    <span>
      {text.slice(0, n)}
      {n < text.length && <span className="inline-block w-[1px] h-[11px] bg-current align-middle ml-[1px] animate-pulse" />}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Map: a stylised city map with an optional moving vehicle            */
/* ------------------------------------------------------------------ */
const ROUTES = {
  a: 'M48 300 C 70 250, 110 240, 130 200 S 170 140, 210 130 S 250 90, 262 60',
  b: 'M40 80 C 90 90, 120 130, 150 160 S 200 230, 250 250 S 270 300, 276 320',
  c: 'M30 210 C 80 200, 100 160, 150 150 S 230 170, 280 120',
};

export function MiniMap({ app, height = 300, route = 'a', moving = true, showRoute = true, vehicle = 'car', duration = 7, children, dim, bare }) {
  const d = ROUTES[route] || ROUTES.a;
  const id = `r-${route}-${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  return (
    <div className="relative w-full overflow-hidden" style={{ height }}>
      <svg viewBox="0 0 300 340" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 w-full h-full" aria-hidden="true">
        {!bare && (
          <g>
            <rect width="300" height="340" fill="#EEF0EC" />
            {[...Array(30)].map((_, i) => (
              <rect key={i} x={(i % 6) * 52 + 4} y={Math.floor(i / 6) * 70 + 6} width="40" height="56" rx="5" fill={i % 7 === 3 ? '#D9EDD3' : '#E3E5E0'} />
            ))}
            <path d="M-10 250 C 60 230, 120 270, 310 210" stroke="#BFE1F2" strokeWidth="16" fill="none" />
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <line key={`v${i}`} x1={i * 52} y1="0" x2={i * 52} y2="340" stroke="#fff" strokeWidth="7" />
            ))}
            {[0, 1, 2, 3, 4].map((i) => (
              <line key={`h${i}`} x1="0" y1={i * 70} x2="300" y2={i * 70} stroke="#fff" strokeWidth="7" />
            ))}
            <path d="M0 30 L 300 330" stroke="#FFF6D6" strokeWidth="10" />
          </g>
        )}
        {showRoute && (
          <>
            <path id={id} d={d} stroke={app.g1} strokeOpacity=".22" strokeWidth="11" fill="none" strokeLinecap="round" />
            <path d={d} stroke={app.g1} strokeWidth="4.5" fill="none" strokeLinecap="round" strokeDasharray="10 8" className="demo-dash" />
          </>
        )}
        {showRoute && (
          <>
            <circle cx={d.split(' ')[0].slice(1)} cy={d.split(' ')[1]} r="7" fill="#12B76A" stroke="#fff" strokeWidth="3" />
            <circle cx={d.split(' ').slice(-2)[0]} cy={d.split(' ').slice(-1)[0]} r="7" fill={app.g2} stroke="#fff" strokeWidth="3" />
          </>
        )}
        {moving && showRoute && (
          <g>
            <circle r="14" fill={app.g1} opacity=".18">
              <animateMotion dur={`${duration}s`} repeatCount="indefinite" rotate="auto"><mpath href={`#${id}`} /></animateMotion>
            </circle>
            <g>
              <animateMotion dur={`${duration}s`} repeatCount="indefinite" rotate="auto"><mpath href={`#${id}`} /></animateMotion>
              {vehicle === 'bike' ? (
                <g transform="translate(-7 -4)"><rect width="14" height="8" rx="4" fill="#111" /><circle cx="3" cy="4" r="2.2" fill={app.g1} /></g>
              ) : vehicle === 'truck' ? (
                <g transform="translate(-11 -6)"><rect width="16" height="12" rx="2" fill={app.g1} /><rect x="15" y="2" width="7" height="10" rx="2" fill="#111" /></g>
              ) : vehicle === 'bus' ? (
                <g transform="translate(-12 -6)"><rect width="24" height="12" rx="3" fill="#F5B301" stroke="#111" strokeWidth="1.2" /><rect x="3" y="3" width="5" height="4" fill="#fff" /><rect x="10" y="3" width="5" height="4" fill="#fff" /></g>
              ) : (
                <g transform="translate(-9 -5)"><rect width="18" height="10" rx="3.5" fill="#111" /><rect x="11" y="2" width="4" height="6" rx="1" fill="#9CC9FF" /></g>
              )}
            </g>
          </g>
        )}
      </svg>
      {dim && <div className="absolute inset-0 bg-white/40" />}
      {children}
    </div>
  );
}

export function Avatar({ name, app, size = 34 }) {
  const ini = name.split(' ').map((w) => w[0]).slice(0, 2).join('');
  return (
    <span
      className="inline-flex items-center justify-center rounded-full text-white font-bold shrink-0"
      style={{ width: size, height: size, fontSize: size * 0.36, background: `linear-gradient(135deg, ${app.g2}, ${app.g1})` }}
    >
      {ini}
    </span>
  );
}

export function TabBar({ app, items, active = 0 }) {
  return (
    <div className="absolute bottom-0 inset-x-0 h-[62px] bg-white border-t border-black/5 flex items-start pt-2 px-2 z-20">
      {items.map((it, i) => (
        <div key={it} className="flex-1 flex flex-col items-center gap-1">
          <span className="w-[18px] h-[18px] rounded-[6px]" style={{ background: i === active ? app.g1 : '#D5D8DE' }} />
          <span className="text-[9.5px] font-semibold" style={{ color: i === active ? app.g1 : '#8A8F98' }}>{it}</span>
        </div>
      ))}
    </div>
  );
}

export function Rupee({ children }) {
  return <span className="tabular-nums">{children}</span>;
}
