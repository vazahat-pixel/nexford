import { useState } from 'react';

let cached = null;

export function detectWebGL() {
  if (cached !== null) return cached;
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    cached = Boolean(gl);
    gl?.getExtension('WEBGL_lose_context')?.loseContext();
  } catch {
    cached = false;
  }
  return cached;
}

/**
 * Heuristic for devices that should get the static hero instead of a live scene:
 * data-saver on, very few cores, or little memory. Unknown values count as capable.
 */
export function isLowPowerDevice() {
  if (typeof navigator === 'undefined') return true;
  const conn = navigator.connection;
  if (conn?.saveData) return true;
  if (conn?.effectiveType && /(^|-)2g$/.test(conn.effectiveType)) return true;
  if (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2) return true;
  if (navigator.deviceMemory && navigator.deviceMemory <= 2) return true;
  return false;
}

export function useWebGLSupport() {
  const [supported] = useState(() => (typeof window === 'undefined' ? false : detectWebGL()));
  return supported;
}
