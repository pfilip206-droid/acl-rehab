import { useCallback } from 'react';
import type { Options } from 'canvas-confetti';

const DEFAULTS: Options = {
  particleCount: 80,
  spread: 70,
  origin: { y: 0.7 },
};

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function useConfetti() {
  const fire = useCallback(async (options?: Options) => {
    if (prefersReducedMotion()) return;
    const mod = await import('canvas-confetti');
    mod.default({ ...DEFAULTS, ...options });
  }, []);
  return fire;
}
