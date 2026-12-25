import React, { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Material-style ripple for every `.btn-tactile` or `[data-ripple]` element.
 * One delegated listener for the whole page; the ripple takes the element's text
 * colour, so it is white on dark buttons and soft grey on light chips.
 */
export function ClickEffects() {
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onDown = (e) => {
      if (reduce.matches || e.button !== 0) return;
      const host = e.target.closest?.('.btn-tactile, [data-ripple]');
      if (!host) return;
      const r = host.getBoundingClientRect();
      const size = Math.max(r.width, r.height) * 2.2;
      const dot = document.createElement('span');
      dot.className = 'ripple';
      dot.setAttribute('aria-hidden', 'true');
      dot.style.width = `${size}px`;
      dot.style.height = `${size}px`;
      dot.style.left = `${e.clientX - r.left - size / 2}px`;
      dot.style.top = `${e.clientY - r.top - size / 2}px`;
      host.appendChild(dot);
      const remove = () => dot.remove();
      dot.addEventListener('animationend', remove, { once: true });
      setTimeout(remove, 1000);
    };
    document.addEventListener('pointerdown', onDown, { passive: true });
    return () => document.removeEventListener('pointerdown', onDown);
  }, []);
  return null;
}

/** Thin gradient bar across the top on every page change, so a click always shows a response. */
export function RouteProgress() {
  const { pathname } = useLocation();
  const first = useRef(true);
  const [run, setRun] = useState(0);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    setRun((n) => n + 1);
  }, [pathname]);
  return run ? <div key={run} className="route-progress" aria-hidden="true" /> : null;
}

/** Shown only while a page's code is still downloading. */
export function PageFallback() {
  return (
    <div className="min-h-[70vh]" role="status" aria-label="Loading page">
      <div className="route-progress route-progress--wait" aria-hidden="true" />
    </div>
  );
}
