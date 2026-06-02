import { initHeaderShadow } from './modules/headerShadow.js';
import { initMobileMenu } from './modules/mobileMenu.js';
import { initActiveNavOnScroll } from './modules/activeNav.js';
import { initSmoothScrollAnchors } from './modules/smoothScroll.js';
import { initAnimations } from './modules/animations.js';
import { initTabs } from './modules/tabs.js';

function bootstrap() {
  initHeaderShadow();
  initMobileMenu();
  initActiveNavOnScroll();
  initSmoothScrollAnchors();
  initAnimations();
  initTabs();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootstrap, { once: true });
} else {
  bootstrap();
}
