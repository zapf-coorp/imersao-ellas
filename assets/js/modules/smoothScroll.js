function getHeaderOffset() {
  return parseInt(
    getComputedStyle(document.documentElement).getPropertyValue('--header-h') || '72',
    10
  );
}

function getTargetScrollTop(target) {
  const offset = getHeaderOffset();
  let top = 0;
  let el = target;

  while (el) {
    top += el.offsetTop;
    el = el.offsetParent;
  }

  return Math.max(0, top - offset);
}

function closeMobileMenu() {
  const navList = document.getElementById('nav-list');
  const navToggle = document.getElementById('nav-toggle');

  if (!navList?.classList.contains('is-open')) return false;

  navList.classList.remove('is-open');
  navToggle?.classList.remove('is-open');
  navToggle?.setAttribute('aria-expanded', 'false');
  return true;
}

function scrollToTarget(target) {
  window.scrollTo({ top: getTargetScrollTop(target), behavior: 'smooth' });
}

export function initSmoothScrollAnchors() {
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (event) {
      const href = this.getAttribute('href');
      const targetId = href === '#' ? 'home' : href.slice(1);
      if (!targetId) return;

      const target = document.getElementById(targetId);
      if (!target) return;

      event.preventDefault();

      const menuWasOpen = closeMobileMenu();

      if (menuWasOpen) {
        requestAnimationFrame(function () {
          requestAnimationFrame(function () {
            scrollToTarget(target);
          });
        });
      } else {
        scrollToTarget(target);
      }
    });
  });
}
