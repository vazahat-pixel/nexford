import { useEffect } from 'react';

const TARGET = 'main .pop-hover, main .surface, main [data-tilt]';

/** Site-wide 3D tilt: the card under the pointer leans towards it. One listener covers every page. */
export function Tilt3D() {
  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let el = null; let raf = 0; let ev = null;
    const drop = () => {
      if (!el) return;
      const old = el; el = null;
      old.style.transition = 'transform 0.45s cubic-bezier(0.34, 1.56, 0.64, 1)';
      old.style.transform = '';
      setTimeout(() => { if (old !== el) { old.style.transition = ''; } }, 460);
    };
    const paint = () => {
      raf = 0;
      if (!el || !ev) return;
      const r = el.getBoundingClientRect();
      const x = Math.min(1, Math.max(-1, ((ev.clientX - r.left) / r.width) * 2 - 1));
      const y = Math.min(1, Math.max(-1, ((ev.clientY - r.top) / r.height) * 2 - 1));
      const max = Math.min(12, 2600 / Math.max(r.width, r.height)); // big panels lean less
      el.style.transform = `perspective(900px) rotateX(${(-y * max).toFixed(2)}deg) rotateY(${(x * max).toFixed(2)}deg) translateZ(14px)`;
    };
    const move = (e) => {
      ev = e;
      const hit = e.target instanceof Element ? e.target.closest(TARGET) : null;
      if (hit !== el) { drop(); el = hit; if (el) el.style.transition = 'transform 0.14s ease-out, box-shadow 0.18s ease-out'; }
      if (el && !raf) raf = requestAnimationFrame(paint);
    };
    document.addEventListener('pointermove', move, { passive: true });
    document.documentElement.addEventListener('pointerleave', drop);
    return () => { document.removeEventListener('pointermove', move); document.documentElement.removeEventListener('pointerleave', drop); cancelAnimationFrame(raf); drop(); };
  }, []);
  return null;
}
