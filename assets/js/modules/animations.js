export function initAnimations() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // AOS is loaded via CDN script and exposes a global `AOS`.
  // If it's not present (during development without CDN), gracefully skip.
  const _AOS = typeof window !== 'undefined' ? window.AOS : null;
  if (!_AOS || typeof _AOS.init !== 'function') return;

  _AOS.init({
    once: true,
    offset: 64,
    easing: 'ease-out-cubic',
    disable: prefersReducedMotion
  });
}
