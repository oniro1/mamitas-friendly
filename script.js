// =====================================================
// MAMITAS BAR CASUAL — Script
// =====================================================

// --- Navbar scroll effect --------------------------
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
}, { passive: true });

// --- Mobile menu -----------------------------------
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
  document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
});

function closeMenu() {
  mobileMenu.classList.remove('open');
  document.body.style.overflow = '';
}

// --- Menu tabs -------------------------------------
function switchTab(panelId, btn) {
  document.querySelectorAll('.menu__panel').forEach(p => p.classList.add('hidden'));
  document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));

  const panel = document.getElementById(panelId);
  if (panel) {
    panel.classList.remove('hidden');
    // Stagger card animation
    panel.querySelectorAll('.menu__card').forEach((card, i) => {
      card.style.opacity = '0';
      card.style.transform = 'translateY(16px)';
      setTimeout(() => {
        card.style.transition = 'opacity .3s ease, transform .3s ease';
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
      }, i * 50);
    });
  }
  btn.classList.add('active');
}

// --- Newsletter subscribe --------------------------
function subscribe(e) {
  e.preventDefault();
  const input = e.target.querySelector('input');
  const btn = e.target.querySelector('button');
  btn.textContent = 'Fatto! 🎉';
  btn.style.background = '#06d6a0';
  input.value = '';
  setTimeout(() => {
    btn.textContent = 'Iscriviti';
    btn.style.background = '';
  }, 3000);
}

// --- Scroll reveal animations ----------------------
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.transition = 'opacity .5s ease, transform .5s ease';
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll(
  '.highlight, .menu__card, .evento__card, .info__card, .about__grid'
).forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  observer.observe(el);
});

// --- Active nav on scroll -------------------------
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 100) current = s.id;
  });
  document.querySelectorAll('.nav__links a').forEach(a => {
    a.style.color = a.getAttribute('href') === `#${current}` ? 'var(--coral)' : '';
  });
}, { passive: true });
