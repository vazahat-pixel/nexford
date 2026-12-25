// Scroll helpers. Smooth-scroll (Lenis) was removed for speed: native scrolling is
// faster on low-end phones and keeps GSAP/Lenis out of the first page load.
// The function names are kept so existing imports keep working.

let locks = 0;

export const getLenis = () => null;

export function scrollToTop() {
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
}

export function scrollToElement(el, { offset = -88, immediate = false } = {}) {
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY + offset;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({ top, behavior: immediate || reduced ? 'auto' : 'smooth' });
}

// Ref-counted so nested dialogs (palette over mobile menu) unlock correctly.
export function lockScroll(lock) {
  locks = Math.max(0, locks + (lock ? 1 : -1));
  document.documentElement.style.overflow = locks > 0 ? 'hidden' : '';
}
