const storageKey = 'prototype-theme';
const themeToggle = document.querySelector('[data-theme-toggle]');
const navToggle = document.querySelector('[data-nav-toggle]');
const siteNavigation = document.querySelector('.site-nav');
const yearNode = document.querySelector('[data-year]');

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  if (themeToggle) {
    themeToggle.textContent = theme === 'dark' ? '☀️ Light mode' : '🌙 Dark mode';
    themeToggle.setAttribute('aria-pressed', String(theme === 'dark'));
  }
  localStorage.setItem(storageKey, theme);
}

function getPreferredTheme() {
  const savedTheme = localStorage.getItem(storageKey);
  if (savedTheme === 'light' || savedTheme === 'dark') {
    return savedTheme;
  }

  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

if (yearNode) {
  yearNode.textContent = new Date().getFullYear();
}

const initialTheme = getPreferredTheme();
applyTheme(initialTheme);

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const nextTheme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(nextTheme);
  });
}

window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (event) => {
  if (!localStorage.getItem(storageKey)) {
    applyTheme(event.matches ? 'dark' : 'light');
  }
});

const gallery = document.querySelector('[data-gallery]');
const lightbox = document.querySelector('[data-gallery-lightbox]');

if (gallery && lightbox) {
  const thumbnails = [...gallery.querySelectorAll('[data-gallery-image]')];
  const lightboxImage = lightbox.querySelector('[data-lightbox-image]');
  const closeButton = lightbox.querySelector('[data-lightbox-close]');
  const previousButton = lightbox.querySelector('[data-lightbox-previous]');
  const nextButton = lightbox.querySelector('[data-lightbox-next]');
  let activeIndex = 0;

  function showImage(index) {
    activeIndex = (index + thumbnails.length) % thumbnails.length;
    const image = thumbnails[activeIndex].querySelector('img');
    lightboxImage.src = image.currentSrc || image.src;
    lightboxImage.alt = image.alt;
  }

  function openLightbox(index) {
    showImage(index);
    lightbox.showModal();
    closeButton.focus();
  }

  thumbnails.forEach((thumbnail, index) => {
    thumbnail.addEventListener('click', () => openLightbox(index));
  });

  closeButton.addEventListener('click', () => lightbox.close());
  previousButton.addEventListener('click', () => showImage(activeIndex - 1));
  nextButton.addEventListener('click', () => showImage(activeIndex + 1));

  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) {
      lightbox.close();
    }
  });

  lightbox.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') {
      showImage(activeIndex - 1);
    }
    if (event.key === 'ArrowRight') {
      showImage(activeIndex + 1);
    }
  });
}

if (navToggle && siteNavigation) {
  const desktopBreakpoint = window.matchMedia('(min-width: 681px)');
  const closeNavigation = () => {
    siteNavigation.hidden = true;
    navToggle.setAttribute('aria-expanded', 'false');
  };

  if (desktopBreakpoint.matches) {
    siteNavigation.hidden = false;
  } else {
    closeNavigation();
  }

  navToggle.addEventListener('click', () => {
    const isOpen = navToggle.getAttribute('aria-expanded') === 'true';
    siteNavigation.hidden = isOpen;
    navToggle.setAttribute('aria-expanded', String(!isOpen));
  });

  siteNavigation.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeNavigation);
  });

  desktopBreakpoint.addEventListener('change', (event) => {
    if (event.matches) {
      siteNavigation.hidden = false;
      navToggle.setAttribute('aria-expanded', 'false');
    } else {
      closeNavigation();
    }
  });
}
