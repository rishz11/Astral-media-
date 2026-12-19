/*
  ASTRAL MEDIA — QUICK CONTACT SETUP
  1) Replace the example email below with your real business email.
  2) Optionally add your WhatsApp number in international format, digits only (e.g. 919876543210).
  3) Save and upload the updated script.js to GitHub.
*/
const ASTRAL_CONTACT = {
  email: "ADD_YOUR_BUSINESS_EMAIL",
  whatsapp: "ADD_YOUR_WHATSAPP_NUMBER"
};

const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.main-nav');

if (menuButton && navigation) {
  menuButton.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
    navigation.classList.toggle('open', !isOpen);
  });

  navigation.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Open navigation');
      navigation.classList.remove('open');
    });
  });
}

const emailLink = document.getElementById('email-link');
const contactNote = document.getElementById('contact-note');
const cleanEmail = typeof ASTRAL_CONTACT.email === 'string' ? ASTRAL_CONTACT.email.trim() : '';
const cleanWhatsApp = typeof ASTRAL_CONTACT.whatsapp === 'string' ? ASTRAL_CONTACT.whatsapp.replace(/\D/g, '') : '';

if (emailLink && cleanEmail && !cleanEmail.startsWith('ADD_') && cleanEmail.includes('@')) {
  emailLink.href = `mailto:${cleanEmail}?subject=${encodeURIComponent('Project enquiry — Astral Media')}`;
  if (contactNote) contactNote.textContent = `Email us at ${cleanEmail} to start a project conversation.`;
} else if (emailLink && cleanWhatsApp && !cleanWhatsApp.startsWith('ADD')) {
  emailLink.href = `https://wa.me/${cleanWhatsApp}`;
  emailLink.target = '_blank';
  emailLink.rel = 'noopener noreferrer';
  if (contactNote) contactNote.textContent = 'Start your project conversation with Astral Media on WhatsApp.';
} else if (contactNote) {
  contactNote.textContent = 'Before publishing, add your real business email or WhatsApp number in script.js. See README.md for the two-minute setup.';
}

const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

const revealTargets = document.querySelectorAll('.work-card, .service-row, .process-card, .about-copy, .about-visual, .contact-panel');
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver((entries, activeObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        activeObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealTargets.forEach((element) => {
    element.classList.add('reveal');
    observer.observe(element);
  });
}
