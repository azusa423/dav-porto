// ===== LOADER =====
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  // small delay so animation visible
  setTimeout(() => loader.classList.add('hidden'), 2000);
});

// ===== MOBILE MENU (simple) =====
const menuBtn = document.getElementById('menuToggle');
menuBtn?.addEventListener('click', () => {
  const expanded = menuBtn.getAttribute('aria-expanded') === 'true';
  menuBtn.setAttribute('aria-expanded', String(!expanded));
  let mobileNav = document.getElementById('mobileNav');
  if (!mobileNav) {
    mobileNav = document.createElement('div');
    mobileNav.id = 'mobileNav';
    mobileNav.style.position = 'fixed';
    mobileNav.style.right = '12px';
    mobileNav.style.top = '72px';
    mobileNav.style.background = 'linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01))';
    mobileNav.style.padding = '12px';
    mobileNav.style.borderRadius = '12px';
    mobileNav.style.boxShadow = '0 10px 30px rgba(2,6,23,0.6)';
    mobileNav.innerHTML = '<a href="#home" style="display:block;padding:8px 10px">Home</a><a href="#projects" style="display:block;padding:8px 10px">Projects</a><a href="#about" style="display:block;padding:8px 10px">About</a><a href="#contact" style="display:block;padding:8px 10px">Contact</a>';
    document.body.appendChild(mobileNav);
  } else {
    mobileNav.remove();
  }
});

// ===== SCROLL REVEAL (IntersectionObserver) =====
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// ===== NAV HIDE ON SCROLL (minor effect) =====
let lastScroll = 0;
window.addEventListener('scroll', () => {
  const header = document.querySelector('header');
  const current = window.pageYOffset;
  if (current > lastScroll && current > 80) { header.style.transform = 'translateY(-14px)'; } else { header.style.transform = 'translateY(0)'; }
  lastScroll = current;
});

// ===== PARALLAX HERO =====
const heroCard = document.querySelector('.hero-card');
document.addEventListener('mousemove', (e) => {
  const x = (e.clientX - window.innerWidth / 2) / (window.innerWidth / 2);
  const y = (e.clientY - window.innerHeight / 2) / (window.innerHeight / 2);
  if (heroCard) heroCard.style.transform = `translate3d(${x * 6}px, ${y * 4}px, 0)`;
});
