/* ═══════════════════════════════════════════════════════════════
   FacePrepCampus × Takshashila University — app.js
   Loader 1-100, scroll animations, counter, navbar, particles, mobile nav
   ═══════════════════════════════════════════════════════════════ */
'use strict';
// ── LOADER 1 → 100 ───────────────────────────────────────────
(function initLoader() {
  const screen  = document.getElementById('loader-screen');
  const barFill = document.getElementById('loader-bar-fill');
  const percent = document.getElementById('loader-percent');
  const status  = document.getElementById('loader-status');
  if (!screen) return;
  const messages = [
    { at: 0,   text: 'Initializing dashboards...' },
    { at: 15,  text: 'Loading data modules...' },
    { at: 30,  text: 'Building chart engines...' },
    { at: 50,  text: 'Connecting to Excel sources...' },
    { at: 70,  text: 'Rendering visualizations...' },
    { at: 88,  text: 'Applying FacePrep styles...' },
    { at: 97,  text: 'Almost ready...' },
    { at: 100, text: 'Welcome to FacePrepCampus!' },
  ];
  let current = 0;
  // Total duration ~2.4s
  const TOTAL_MS = 2400;
  const STEP_MS  = TOTAL_MS / 100;
  function updateMessage(val) {
    for (let i = messages.length - 1; i >= 0; i--) {
      if (val >= messages[i].at) {
        status.textContent = messages[i].text;
        break;
      }
    }
  }
  function tick() {
    if (current > 100) {
      // Done — dismiss loader
      setTimeout(() => {
        screen.classList.add('done');
        setTimeout(() => screen.remove(), 700);
        initPage();
      }, 250);
      return;
    }
    barFill.style.width = current + '%';
    percent.textContent = current + '%';
    updateMessage(current);
    current++;
    // Vary speed slightly for realism
    const delay = current < 30 ? STEP_MS * 0.8
                : current < 70 ? STEP_MS * 1.1
                : current < 95 ? STEP_MS * 0.9
                : STEP_MS * 1.6;
    setTimeout(tick, delay);
  }
  tick();
})();
// ── All page logic (runs after loader finishes) ───────────────
function initPage() {
  // ── Navbar scroll effect ─────────────────────────────────
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
  }, { passive: true });
  // ── Mobile nav ───────────────────────────────────────────
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('nav-links');
  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });
  navLinks.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => navLinks.classList.remove('open'));
  });
  // ── Scroll animations ────────────────────────────────────
  const animatedEls = document.querySelectorAll('[data-animate]');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = parseInt(entry.target.dataset.delay || 0);
        setTimeout(() => entry.target.classList.add('visible'), delay);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  animatedEls.forEach(el => observer.observe(el));
  // Trigger immediately-visible elements
  animatedEls.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.95) {
      const delay = parseInt(el.dataset.delay || 0);
      setTimeout(() => el.classList.add('visible'), delay);
    }
  });
  // ── Counter animation ────────────────────────────────────
  function animateCounter(el, target, duration = 1200) {
    const decimals = parseInt(el.dataset.decimals || 0);
    let start = 0;
    const step = target / (duration / 16);
    const tick = () => {
      start += step;
      if (start < target) {
        el.textContent = decimals ? start.toFixed(decimals) : Math.floor(start);
        requestAnimationFrame(tick);
      } else {
        el.textContent = decimals ? target.toFixed(decimals) : target;
      }
    };
    requestAnimationFrame(tick);
  }
  const counterEls = document.querySelectorAll('.stat-number[data-count]');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target, parseFloat(entry.target.dataset.count));
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  counterEls.forEach(el => counterObserver.observe(el));
  // ── Hero particle canvas ──────────────────────────────────
  (function initParticles() {
    const canvas = document.createElement('canvas');
    canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:1;opacity:0.6;';
    const container = document.getElementById('hero-bg-canvas');
    if (!container) return;
    container.appendChild(canvas);
    const ctx = canvas.getContext('2d');
    const COLORS = ['#38bdf8', '#818cf8', '#c084fc', '#34d399', '#f59e0b'];
    let W, H, particles;
    function resize() {
      W = canvas.width  = container.offsetWidth;
      H = canvas.height = container.offsetHeight;
    }
    function createParticles() {
      return Array.from({ length: 55 }, () => ({
        x: Math.random() * W, y: Math.random() * H,
        r: Math.random() * 1.8 + 0.4,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        alpha: Math.random() * 0.5 + 0.2,
      }));
    }
    function drawConnections() {
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 130) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(129,140,248,${(1 - dist / 130) * 0.15})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }
    }
    function render() {
      ctx.clearRect(0, 0, W, H);
      drawConnections();
      particles.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0) p.x = W; if (p.x > W) p.x = 0;
        if (p.y < 0) p.y = H; if (p.y > H) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.fill();
        ctx.globalAlpha = 1;
      });
      requestAnimationFrame(render);
    }
    resize();
    particles = createParticles();
    render();
    window.addEventListener('resize', () => { resize(); particles = createParticles(); }, { passive: true });
  })();
  // ── Active nav highlight ──────────────────────────────────
  const sections = document.querySelectorAll('section[id]');
  const navLinkEls = document.querySelectorAll('.nav-link');
  window.addEventListener('scroll', () => {
    let currentId = '';
    sections.forEach(sec => { if (window.scrollY >= sec.offsetTop - 120) currentId = sec.id; });
    navLinkEls.forEach(link => {
      link.style.color = link.getAttribute('href') === `#${currentId}` ? 'var(--blue)' : '';
    });
  }, { passive: true });
  // ── Sheet card glow + progress bar tint ───────────────────
  document.querySelectorAll('.sheet-card').forEach(card => {
    const iconWrap = card.querySelector('.sheet-icon-wrap');
    const glow = card.querySelector('.sheet-card-glow');
    const progressFill = card.querySelector('.sheet-progress-fill');
    if (iconWrap) {
      const iconColor = getComputedStyle(iconWrap).getPropertyValue('--icon-color').trim();
      if (glow) glow.style.background = iconColor;
      if (progressFill) progressFill.style.background = `linear-gradient(90deg, ${iconColor}, var(--indigo))`;
    }
  });
  // ── Test results modals ───────────────────────────────────
  document.querySelectorAll('[data-modal-target]').forEach(btn => {
    btn.addEventListener('click', () => {
      const modal = document.getElementById(btn.dataset.modalTarget);
      if (!modal) return;
      modal.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });
  function closeAllModals() {
    document.querySelectorAll('.test-modal.open').forEach(m => m.classList.remove('open'));
    document.body.style.overflow = '';
  }
  document.querySelectorAll('.test-modal').forEach(modal => {
    modal.querySelector('.modal-close')?.addEventListener('click', closeAllModals);
    modal.querySelector('.modal-overlay-bg')?.addEventListener('click', closeAllModals);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAllModals();
  });
  // ── Modal candidate search ────────────────────────────────
  document.querySelectorAll('.modal-search').forEach(input => {
    input.addEventListener('input', () => {
      const term = input.value.trim().toLowerCase();
      const modal = input.closest('.test-modal');
      if (!modal) return;
      modal.querySelectorAll('.modal-table tbody tr').forEach(tr => {
        const email = tr.dataset.email || '';
        tr.style.display = email.includes(term) ? '' : 'none';
      });
    });
  });
  // ── Leaderboard "show all" toggle ─────────────────────────
  const lbToggleBtn = document.getElementById('lb-toggle-btn');
  const lbTableWrap = document.getElementById('lb-table-wrap');
  if (lbToggleBtn && lbTableWrap) {
    const defaultLabel = lbToggleBtn.textContent;
    lbToggleBtn.addEventListener('click', () => {
      const expanded = lbTableWrap.classList.toggle('expanded');
      lbToggleBtn.textContent = expanded ? 'Show Fewer Candidates' : defaultLabel;
    });
  }
  // ── Hero parallax (no opacity fade) ──────────────────────
  const heroContent = document.querySelector('.hero-content');
  if (heroContent) {
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      if (y < 600) {
        heroContent.style.transform = `translateY(${y * 0.04}px)`;
      } else {
        heroContent.style.transform = '';
      }
    }, { passive: true });
  }
}