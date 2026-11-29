import { useMediaQuery } from './useMediaQuery';

/** Mirrors the OS "reduce motion" setting and updates live when it changes. */
export function useReducedMotion() {
  return useMediaQuery('(prefers-reduced-motion: reduce)');
}
