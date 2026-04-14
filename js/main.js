// ─── View Router ─────────────────────────────

const views = ['home', 'oneai', 'oneaccess', 'usersfirst', 'triply', 'letterbond'];

function showView(id) {
  views.forEach(v => {
    const el = document.getElementById('view-' + v);
    if (el) {
      el.classList.toggle('active', v === id);
    }
  });

  // Show/hide main nav vs project nav
  const nav = document.getElementById('nav');
  nav.style.display = id === 'home' ? 'flex' : 'none';

  window.scrollTo({ top: 0, behavior: 'instant' });

  // Update hash for shareability
  if (id === 'home') {
    history.replaceState(null, '', window.location.pathname);
  } else {
    history.replaceState(null, '', '#' + id);
  }
}

function showProject(id) {
  showView(id);
}

function scrollToWork() {
  setTimeout(() => {
    const work = document.getElementById('work');
    if (work) {
      const offset = 80;
      const top = work.getBoundingClientRect().top + window.pageYOffset - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  }, 50);
}

// ─── Nav scroll effect ────────────────────────

const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.style.borderBottomColor = window.scrollY > 10
    ? 'rgba(0,0,0,0.10)'
    : 'rgba(0,0,0,0.07)';
});

// ─── Handle initial hash ──────────────────────

function handleInitialHash() {
  const hash = window.location.hash.replace('#', '');
  if (hash && views.includes(hash)) {
    showView(hash);
  } else {
    showView('home');
  }
}

document.addEventListener('DOMContentLoaded', () => {
  handleInitialHash();
  initScrollAnimations();
});

window.addEventListener('hashchange', handleInitialHash);

// ─── Scroll-in animations ─────────────────────

function initScrollAnimations() {
  const cards = document.querySelectorAll('.card');
  cards.forEach((card, i) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(24px)';
    card.style.transition = `opacity 0.5s ease ${i * 0.08}s, transform 0.5s ease ${i * 0.08}s`;
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  cards.forEach(card => observer.observe(card));
}
