// Mobile navigation
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.innerHTML = isOpen ? '<i data-lucide="x"></i>' : '<i data-lucide="menu"></i>';
  if (window.lucide) lucide.createIcons();
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.innerHTML = '<i data-lucide="menu"></i>';
    if (window.lucide) lucide.createIcons();
  });
});

// Dark / light theme toggle (dark is the default)
const themeToggle = document.getElementById('themeToggle');
const savedTheme = localStorage.getItem('nayan-portfolio-theme');
if (savedTheme === 'light') document.body.classList.add('light-theme');

function updateThemeButton() {
  const isLight = document.body.classList.contains('light-theme');
  themeToggle.innerHTML = isLight ? '<i data-lucide="moon"></i>' : '<i data-lucide="sun"></i>';
  themeToggle.setAttribute('aria-label', isLight ? 'Switch to dark theme' : 'Switch to light theme');
  if (window.lucide) lucide.createIcons();
}
updateThemeButton();
themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('light-theme');
  localStorage.setItem('nayan-portfolio-theme', document.body.classList.contains('light-theme') ? 'light' : 'dark');
  updateThemeButton();
});

// Simple typing effect
const typedText = document.getElementById('typedText');
const words = ['web', 'backend', 'software'];
let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeWords() {
  const currentWord = words[wordIndex];
  typedText.textContent = currentWord.substring(0, charIndex);
  if (!deleting && charIndex < currentWord.length) {
    charIndex++;
    setTimeout(typeWords, 115);
  } else if (deleting && charIndex > 0) {
    charIndex--;
    setTimeout(typeWords, 65);
  } else {
    deleting = !deleting;
    if (!deleting) wordIndex = (wordIndex + 1) % words.length;
    setTimeout(typeWords, deleting ? 1100 : 250);
  }
}
typeWords();

// Reveal sections as they enter the viewport
const revealTargets = document.querySelectorAll('.section-heading, .about-text, .stat-card, .skill-panel, .project-card, .timeline-item, .contact-card');
revealTargets.forEach(item => item.classList.add('reveal'));

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealTargets.forEach(item => observer.observe(item));
} else {
  revealTargets.forEach(item => item.classList.add('visible'));
}

// Copy email address
const copyEmailButton = document.getElementById('copyEmail');
const toast = document.getElementById('toast');
let toastTimer;

copyEmailButton.addEventListener('click', async () => {
  const email = copyEmailButton.dataset.email;
  try {
    await navigator.clipboard.writeText(email);
    toast.textContent = 'Email address copied!';
  } catch (error) {
    toast.textContent = `Email: ${email}`;
  }
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
});

// Current year and icon rendering
document.getElementById('year').textContent = new Date().getFullYear();
if (window.lucide) lucide.createIcons();

// Highlight current navigation item
const sections = document.querySelectorAll('main section[id]');
if ('IntersectionObserver' in window) {
  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        document.querySelectorAll('.nav-links a[href^="#"]').forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
        });
      }
    });
  }, { rootMargin: '-35% 0px -55% 0px' });
  sections.forEach(section => sectionObserver.observe(section));
}
