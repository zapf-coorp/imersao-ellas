export function initHeaderShadow() {
  const header = document.querySelector('.header');
  if (!header) return;

  function onScroll() {
    header.classList.toggle('scrolled', window.scrollY > 24);
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}
