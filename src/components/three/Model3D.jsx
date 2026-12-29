import React, { useEffect, useRef, useState } from 'react';
import { detectWebGL, isLowPowerDevice } from '@/hooks/useWebGLSupport';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { cn } from '@/lib/utils';

/** Decorative 3D model. Loads three.js only when it is close to the screen and stops drawing off-screen. */
export function Model3D({ name, className }) {
  const ref = useRef(null);
  const [on, setOn] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const box = ref.current;
    if (!box || reduce || isLowPowerDevice() || !detectWebGL()) return undefined;
    let view = null; let dead = false; let visible = false; let loading = false;
    const canvas = document.createElement('canvas');
    canvas.className = 'absolute inset-0 w-full h-full';
    const ro = new ResizeObserver(() => view?.resize(box.clientWidth || 1, box.clientHeight || 1));
    const move = (e) => view?.pointer((e.clientX / window.innerWidth) * 2 - 1, (e.clientY / window.innerHeight) * 2 - 1);
    const io = new IntersectionObserver(([en]) => {
      visible = en.isIntersecting;
      if (view) { if (visible) view.start(); else view.stop(); return; }
      if (!visible || loading) return;
      loading = true;
      import('@/three/modelView').then(({ createModelView }) => {
        if (dead) return;
        box.appendChild(canvas);
        view = createModelView(canvas, name);
        ro.observe(box);
        view.resize(box.clientWidth || 1, box.clientHeight || 1);
        if (visible) view.start();
        setOn(true);
      }).catch(() => {});
    }, { rootMargin: '120px' });
    io.observe(box);
    window.addEventListener('pointermove', move, { passive: true });
    return () => { dead = true; io.disconnect(); ro.disconnect(); window.removeEventListener('pointermove', move); view?.dispose(); canvas.remove(); };
  }, [name, reduce]);

  return <div ref={ref} className={cn(!/(^|\s)absolute/.test(className || '') && 'relative', 'pointer-events-none no-print transition-opacity duration-300', on ? 'opacity-100' : 'opacity-0', className)} aria-hidden="true" />;
}
