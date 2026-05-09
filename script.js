// ===== SCROLL REVEAL =====
const revealEls = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 80);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
revealEls.forEach(el => observer.observe(el));

// ===== NAVBAR SCROLL EFFECT =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.style.boxShadow = window.scrollY > 40
    ? '0 4px 24px rgba(26,58,42,0.12)' : 'none';
});

// ===== WAITLIST FORM =====
function handleWaitlist(e) {
  e.preventDefault();
  document.getElementById('waitlist-form').classList.add('hidden');
  document.getElementById('form-success').classList.remove('hidden');
}

// ===== SMOOTH NAV ACTIVE STATE =====
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
  });
  navLinks.forEach(link => {
    link.style.color = link.getAttribute('href') === `#${current}` ? '#1a3a2a' : '';
    link.style.fontWeight = link.getAttribute('href') === `#${current}` ? '600' : '';
  });
});

// ===== MAP PIN PULSE ANIMATION =====
const pins = document.querySelectorAll('.map-pin');
pins.forEach((pin, i) => {
  pin.style.animation = `pinFloat ${2.5 + i * 0.4}s ease-in-out ${i * 0.3}s infinite alternate`;
});
const style = document.createElement('style');
style.textContent = `@keyframes pinFloat { from { transform: translateY(0); } to { transform: translateY(-6px); } }`;
document.head.appendChild(style);
