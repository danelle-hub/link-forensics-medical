// Add JS class to body for CSS fallbacks
document.body.classList.add('js-loaded');

const revealElements = document.querySelectorAll('.reveal');
const parallaxElements = document.querySelectorAll('[data-parallax]');
const progressBar = document.querySelector('.scroll-progress');
const menuToggle = document.querySelector('.menu-toggle');
const siteNav = document.querySelector('.site-nav');
const yearEl = document.getElementById('year');

if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}

if (menuToggle && siteNav) {
  menuToggle.addEventListener('click', () => {
    const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!isExpanded));
    siteNav.classList.toggle('open');
  });

  siteNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      menuToggle.setAttribute('aria-expanded', 'false');
      siteNav.classList.remove('open');
    });
  });
}

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.2,
    rootMargin: '0px 0px -8% 0px'
  }
);

revealElements.forEach((el) => {
  // Check if element is already in viewport on load
  const rect = el.getBoundingClientRect();
  const isVisible = rect.top < window.innerHeight && rect.bottom > 0;
  
  if (isVisible) {
    el.classList.add('is-visible');
  } else {
    revealObserver.observe(el);
  }
});

function onScroll() {
  const scrollTop = window.scrollY;
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;

  if (progressBar && maxScroll > 0) {
    progressBar.style.width = `${(scrollTop / maxScroll) * 100}%`;
  }

  parallaxElements.forEach((el) => {
    const speed = Number(el.getAttribute('data-parallax')) || 0.1;
    el.style.transform = `translate3d(0, ${scrollTop * speed}px, 0)`;
  });
}

window.addEventListener('scroll', onScroll, { passive: true });
window.addEventListener('load', onScroll);
