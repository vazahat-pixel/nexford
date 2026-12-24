// Lenis smooth scroll as a module-level singleton, driven by the GSAP ticker so
// ScrollTrigger and Lenis share one frame loop. Native scroll keeps working when it is off.
import Lenis from 'lenis';
import { gsap, ScrollTrigger } from './gsap';

let instance = null;
let tick = null;
let locks = 0;

export function startLenis() {
  if (instance) return instance;
  instance = new Lenis({ lerp: 0.12, smoothWheel: true, syncTouch: false, autoRaf: false });
  instance.on('scroll', ScrollTrigger.update);
  tick = (time) => instance?.raf(time * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);
  if (locks > 0) instance.stop();
  return instance;
}

export function stopLenis() {
  if (!instance) return;
  gsap.ticker.remove(tick);
  gsap.ticker.lagSmoothing(500, 33);
  instance.destroy();
  instance = null;
  tick = null;
}

export const getLenis = () => instance;

export function scrollToTop() {
  if (instance) instance.scrollTo(0, { immediate: true, force: true });
  else window.scrollTo(0, 0);
}

export function scrollToElement(el, { offset = -88, immediate = false } = {}) {
  if (!el) return;
  if (instance) {
    instance.scrollTo(el, { offset, immediate, force: true });
    return;
  }
  const top = el.getBoundingClientRect().top + window.scrollY + offset;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({ top, behavior: immediate || reduced ? 'auto' : 'smooth' });
}

// Ref-counted so nested dialogs (palette over mobile menu) unlock correctly.
export function lockScroll(lock) {
  locks = Math.max(0, locks + (lock ? 1 : -1));
  const locked = locks > 0;
  if (instance) (locked ? instance.stop() : instance.start());
  document.documentElement.style.overflow = locked ? 'hidden' : '';
}
