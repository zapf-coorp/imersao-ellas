export function initActiveNavOnScroll() {
  const navLinks = document.querySelectorAll('.nav__link');
  const sections = document.querySelectorAll('section[id], header[id]');

  if (!navLinks.length || !sections.length) return;

  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;

        navLinks.forEach(function (link) {
          const href = link.getAttribute('href');
          link.classList.toggle('is-active', href === '#' + entry.target.id);
        });
      });
    },
    { rootMargin: '-35% 0px -60% 0px', threshold: 0 }
  );

  sections.forEach(function (section) {
    observer.observe(section);
  });
}
