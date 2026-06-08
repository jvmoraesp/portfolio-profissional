// ===== TYPING EFFECT =====
const phrases = [
  'Estudante de Ciência da Computação',
  'Desenvolvedor Python',
  'Entusiasta de Tecnologia',
  'Orgulhosamente Recifense 🦀',
];

let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typingEl = document.getElementById('typingText');

function type() {
  if (!typingEl) return;

  const current = phrases[phraseIndex];

  if (isDeleting) {
    typingEl.textContent = current.substring(0, charIndex - 1);
    charIndex--;
  } else {
    typingEl.textContent = current.substring(0, charIndex + 1);
    charIndex++;
  }

  let delay = isDeleting ? 50 : 90;

  if (!isDeleting && charIndex === current.length) {
    delay = 2000;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    phraseIndex = (phraseIndex + 1) % phrases.length;
    delay = 400;
  }

  setTimeout(type, delay);
}

// ===== SKILL BARS ANIMATION =====
function animateSkills() {
  const fills = document.querySelectorAll('.skill-fill');
  fills.forEach((fill) => {
    const target = fill.getAttribute('data-width');
    fill.style.width = target;
  });
}

// ===== SCROLL FADE IN =====
function initFadeIn() {
  const elements = document.querySelectorAll(
    '.about-card, .skill-item, .contact-card, .insp-card, .place-card, .recife-stat, .section-title'
  );
  elements.forEach((el) => el.classList.add('fade-in'));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');

          // Anima skill bars quando ficam visíveis
          if (entry.target.classList.contains('skill-item')) {
            const fill = entry.target.querySelector('.skill-fill');
            if (fill) fill.style.width = fill.getAttribute('data-width');
          }
        }
      });
    },
    { threshold: 0.12 }
  );

  elements.forEach((el) => observer.observe(el));
}

// ===== HAMBURGER MENU =====
function initHamburger() {
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.querySelector('.nav-links');

  if (!hamburger || !navLinks) return;

  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });

  // Fecha ao clicar em link
  navLinks.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => navLinks.classList.remove('open'));
  });
}

// ===== NAVBAR SCROLL SHADOW =====
function initNavbarScroll() {
  const navbar = document.querySelector('.navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 30) {
      navbar.style.boxShadow = '0 4px 30px rgba(0,0,0,0.4)';
    } else {
      navbar.style.boxShadow = 'none';
    }
  });
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  type();
  initFadeIn();
  initHamburger();
  initNavbarScroll();
});