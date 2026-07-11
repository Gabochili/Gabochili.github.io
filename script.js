document.getElementById('year').textContent = new Date().getFullYear();

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Header scroll state ---------- */
const header = document.getElementById('siteHeader');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

/* ---------- Mobile nav ---------- */
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
navToggle.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', open);
});
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.setAttribute('aria-expanded', false);
  });
});

/* ---------- Scroll reveal ---------- */
const revealEls = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

revealEls.forEach((el, i) => {
  el.style.transitionDelay = `${Math.min(i % 6, 5) * 60}ms`;
  observer.observe(el);
});

/* ---------- Cinematic parallax on hero photo ---------- */
if (!reduceMotion) {
  const heroMedia = document.getElementById('heroMedia');
  const heroPhoto = heroMedia ? heroMedia.querySelector('.hero-photo') : null;
  let ticking = false;

  function updateParallax() {
    const y = window.scrollY;
    const heroHeight = window.innerHeight;
    if (y < heroHeight * 1.2 && heroPhoto) {
      heroPhoto.style.transform = `translateY(${y * 0.28}px) scale(1.08)`;
    }
    ticking = false;
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(updateParallax);
      ticking = true;
    }
  }, { passive: true });

  updateParallax();
}

/* ---------- Theme toggle (dark / light) ---------- */
const themeToggle = document.getElementById('themeToggle');
function currentTheme() {
  return document.documentElement.getAttribute('data-theme') || 'dark';
}
themeToggle.addEventListener('click', () => {
  const next = currentTheme() === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('gca-theme', next);
});

/* ---------- Language toggle (EN / ES) ---------- */
const langToggle = document.getElementById('langToggle');

function applyLanguage(lang) {
  const dict = window.I18N[lang] || window.I18N.en;
  document.documentElement.setAttribute('lang', lang);
  document.body.classList.toggle('lang-es', lang === 'es');

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key] !== undefined) el.textContent = dict[key];
  });
  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const key = el.getAttribute('data-i18n-html');
    if (dict[key] !== undefined) el.innerHTML = dict[key];
  });

  // Update cert gallery captions (title/date come from data-* keys already tagged with data-i18n above,
  // but re-sync the aria labels for accessibility)
  document.querySelectorAll('.cert-card').forEach(card => {
    const titleKey = card.getAttribute('data-cert-title-key');
    const dateKey = card.getAttribute('data-cert-date-key');
    const title = dict[titleKey] || '';
    const date = dict[dateKey] || '';
    card.setAttribute('aria-label', `${dict['gallery.viewLabel'] || 'View Certificate'}: ${title} — ${date}`);
  });

  localStorage.setItem('gca-lang', lang);
}

langToggle.addEventListener('click', () => {
  const next = (document.documentElement.getAttribute('lang') || 'en') === 'en' ? 'es' : 'en';
  applyLanguage(next);
});

const savedLang = localStorage.getItem('gca-lang') || 'en';
applyLanguage(savedLang);

/* ---------- Certificate lightbox ---------- */
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCaption = document.getElementById('lightboxCaption');
const lightboxClose = document.getElementById('lightboxClose');

function openLightbox(src, title, date) {
  lightboxImg.src = src;
  lightboxImg.alt = title;
  lightboxCaption.textContent = date ? `${title} — ${date}` : title;
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  lightboxImg.src = '';
}

document.querySelectorAll('.cert-card').forEach(card => {
  card.addEventListener('click', () => {
    const dict = window.I18N[document.documentElement.getAttribute('lang') || 'en'];
    const titleKey = card.getAttribute('data-cert-title-key');
    const dateKey = card.getAttribute('data-cert-date-key');
    const title = dict[titleKey] || '';
    const date = dict[dateKey] || '';
    openLightbox(card.getAttribute('data-cert'), title, date);
  });
});

lightboxClose.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) closeLightbox();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && lightbox.classList.contains('open')) closeLightbox();
});
