/* =============================================
   MILESTONE GLOBAL IT — MAIN JAVASCRIPT
   ============================================= */

'use strict';

/* ─── NAVBAR ─────────────────────────────────── */
const navbar    = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
}, { passive: true });

hamburger.addEventListener('click', () => {
  const open = hamburger.classList.toggle('open');
  navLinks.classList.toggle('mobile-open', open);
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('mobile-open');
  });
});

/* ─── HERO CANVAS PARTICLE NETWORK ───────────── */
(function initCanvas() {
  const canvas = document.getElementById('heroCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let particles = [];
  let raf;

  function resize() {
    canvas.width  = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  }

  function makeParticles() {
    particles = [];
    const n = Math.floor((canvas.width * canvas.height) / 11000);
    for (let i = 0; i < n; i++) {
      particles.push({
        x:  Math.random() * canvas.width,
        y:  Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        r:  Math.random() * 1.8 + 0.8
      });
    }
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let i = 0; i < particles.length; i++) {
      const a = particles[i];
      for (let j = i + 1; j < particles.length; j++) {
        const b = particles[j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const d  = Math.sqrt(dx * dx + dy * dy);
        if (d < 130) {
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = `rgba(96,165,250,${0.28 * (1 - d / 130)})`;
          ctx.lineWidth   = 0.8;
          ctx.stroke();
        }
      }
    }

    particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(147,197,253,0.65)';
      ctx.fill();

      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > canvas.width)  p.vx *= -1;
      if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
    });

    raf = requestAnimationFrame(draw);
  }

  window.addEventListener('resize', () => { resize(); makeParticles(); }, { passive: true });
  resize();
  makeParticles();
  draw();

  /* Pause animation when tab is hidden to save resources */
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      cancelAnimationFrame(raf);
    } else {
      draw();
    }
  });
})();

/* ─── COUNTER ANIMATION ──────────────────────── */
function animateCount(el, target, duration) {
  const start   = performance.now();
  const initial = 0;

  function step(now) {
    const elapsed  = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased    = 1 - Math.pow(1 - progress, 3); // ease-out-cubic
    el.textContent = Math.round(initial + (target - initial) * eased);
    if (progress < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

/* Hero stat counters */
let heroCountsDone = false;
const heroStatsEl  = document.querySelector('.hero-stats');

/* ─── ABOUT STAT COUNTERS ────────────────────── */
const astatNums = document.querySelectorAll('.astat-num');
const astatSeen = new Set();

/* ─── INTERSECTION OBSERVER ─────────────────── */
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el = entry.target;

    /* Stagger delay from data-delay attribute */
    const delay = parseInt(el.getAttribute('data-delay') || '0', 10);
    setTimeout(() => el.classList.add('revealed'), delay);

    /* Hero counters */
    if (el === heroStatsEl && !heroCountsDone) {
      heroCountsDone = true;
      el.querySelectorAll('.count').forEach(span => {
        animateCount(span, parseInt(span.dataset.target, 10), 1800);
      });
    }

    revealObs.unobserve(el);
  });
}, { threshold: 0.12 });

document.querySelectorAll('[data-reveal]').forEach(el => revealObs.observe(el));

/* Observer for hero-stats (not data-reveal itself) */
if (heroStatsEl) {
  const statsObs = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting && !heroCountsDone) {
      heroCountsDone = true;
      heroStatsEl.querySelectorAll('.count').forEach(span => {
        animateCount(span, parseInt(span.dataset.target, 10), 1800);
      });
      statsObs.disconnect();
    }
  }, { threshold: 0.5 });
  statsObs.observe(heroStatsEl);
}

/* About stat counters */
const aboutObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    if (astatSeen.has(el)) return;
    astatSeen.add(el);

    const raw    = el.getAttribute('data-val') || el.textContent;
    const num    = parseInt(raw.replace(/\D/g, ''), 10);
    const suffix = raw.replace(/\d/g, '');
    if (!num) return;

    let start = performance.now();
    function tick(now) {
      const t = Math.min((now - start) / 1600, 1);
      const e = 1 - Math.pow(1 - t, 3);
      el.textContent = Math.round(num * e) + suffix;
      if (t < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
    aboutObs.unobserve(el);
  });
}, { threshold: 0.5 });

astatNums.forEach(el => aboutObs.observe(el));

/* ─── FAQ ACCORDION ──────────────────────────── */
document.querySelectorAll('.faq-q').forEach(btn => {
  btn.addEventListener('click', () => {
    const item   = btn.closest('.faq-item');
    const isOpen = item.classList.contains('open');

    /* Close all */
    document.querySelectorAll('.faq-item.open').forEach(i => i.classList.remove('open'));

    /* Open clicked if it was closed */
    if (!isOpen) item.classList.add('open');
  });
});

/* ─── CONTACT FORM ───────────────────────────── */
const contactForm = document.getElementById('contactForm');
const formSuccess  = document.getElementById('formSuccess');

if (contactForm) {
  contactForm.addEventListener('submit', e => {
    e.preventDefault();
    const btn     = contactForm.querySelector('button[type="submit"]');
    const origTxt = btn.innerHTML;

    btn.innerHTML  = 'Sending…';
    btn.disabled   = true;

    /* Simulate async send (replace with real fetch in production) */
    setTimeout(() => {
      btn.style.display = 'none';
      formSuccess.classList.add('show');
      contactForm.reset();

      /* Re-enable after 8 s in case user wants to send again */
      setTimeout(() => {
        formSuccess.classList.remove('show');
        btn.style.display = '';
        btn.innerHTML      = origTxt;
        btn.disabled       = false;
      }, 8000);
    }, 1400);
  });
}

/* ─── SMOOTH SCROLL ──────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href === '#' || href === '#!') return;
    const target = document.querySelector(href);
    if (!target) return;
    e.preventDefault();
    const offset = navbar.offsetHeight + 8;
    const top    = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

/* ─── ACTIVE NAV LINK HIGHLIGHT ─────────────── */
(function trackSections() {
  const sections = document.querySelectorAll('section[id]');
  const links    = navLinks.querySelectorAll('a[href^="#"]');

  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        links.forEach(l => l.classList.remove('nav-active'));
        const active = navLinks.querySelector(`a[href="#${entry.target.id}"]`);
        if (active) active.classList.add('nav-active');
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });

  sections.forEach(s => io.observe(s));
})();
