/* ============================================================
   SCRIPT.JS — WALIMA INVITATION v2.0
   Interactive Opening Experience, Animations & Motion Design
   ============================================================ */

'use strict';

document.addEventListener('DOMContentLoaded', () => {

  /* ──────────────────────────────────────
     1. INITIALIZATION & REVEAL
  ────────────────────────────────────── */
  const pageLoader = document.getElementById('page-loader');
  const invScreen = document.getElementById('invitation-screen');
  const hero = document.getElementById('hero');

  function initApp() {
    if (pageLoader) pageLoader.classList.add('hidden');
    if (hero) hero.classList.add('revealed');
    
    // Start card floating animation
    const invCard = document.getElementById('inv-card');
    if (invCard) invCard.classList.add('floating');
    
    initBokeh();
    initParticles();
    initAOS();
  }

  // Run initialization instantly
  initApp();
  window.addEventListener('load', initApp);

  /* ──────────────────────────────────────
     2. BOKEH PARTICLES (Opening Screen)
  ────────────────────────────────────── */
  function initBokeh() {
    const container = document.getElementById('inv-bokeh');
    if (!container || container.childElementCount > 0) return;
    const count = 18;
    for (let i = 0; i < count; i++) {
      const dot = document.createElement('div');
      dot.className = 'bokeh-dot';
      const size = Math.random() * 40 + 15;
      dot.style.width = size + 'px';
      dot.style.height = size + 'px';
      dot.style.left = Math.random() * 100 + '%';
      dot.style.animationDuration = (Math.random() * 8 + 6) + 's';
      dot.style.animationDelay = (Math.random() * 5) + 's';
      container.appendChild(dot);
    }
  }

  /* ──────────────────────────────────────
     3. INVITATION OPENING EXPERIENCE
  ────────────────────────────────────── */
  const invOpenBtn = document.getElementById('inv-open-btn');
  const invScene = document.getElementById('inv-scene');
  const curtainLeft = document.getElementById('curtain-left');
  const curtainRight = document.getElementById('curtain-right');

  if (invOpenBtn) {
    invOpenBtn.addEventListener('click', (e) => {
      // Ripple effect
      const ripple = document.createElement('span');
      ripple.className = 'ripple-el';
      const rect = invOpenBtn.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      ripple.style.width = ripple.style.height = size + 'px';
      ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
      ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
      invOpenBtn.appendChild(ripple);

      // Trigger card opening sequence
      if (invScene) invScene.classList.add('exiting');
      
      setTimeout(() => {
        if (curtainLeft) curtainLeft.classList.add('open');
        if (curtainRight) curtainRight.classList.add('open');
      }, 400);

      setTimeout(() => {
        if (invScreen) invScreen.classList.add('exiting');
        if (hero) hero.classList.add('revealed');

        // Re-refresh AOS after layout reveal
        if (typeof AOS !== 'undefined') AOS.refresh();
      }, 1100);

      setTimeout(() => {
        if (invScreen) invScreen.style.display = 'none';
        if (curtainLeft) curtainLeft.style.display = 'none';
        if (curtainRight) curtainRight.style.display = 'none';
      }, 2000);
    });
  }

  /* ──────────────────────────────────────
     4. MOUSE GLOW & PARALLAX (Desktop)
  ────────────────────────────────────── */
  const mouseGlow = document.getElementById('mouse-glow');
  const heroGlow = document.getElementById('hero-glow');

  if (window.matchMedia('(pointer: fine)').matches) {
    window.addEventListener('mousemove', (e) => {
      if (mouseGlow) {
        mouseGlow.style.left = e.clientX + 'px';
        mouseGlow.style.top = e.clientY + 'px';
      }
      if (heroGlow) {
        const xPct = (e.clientX / window.innerWidth) * 100;
        const yPct = (e.clientY / window.innerHeight) * 100;
        heroGlow.style.setProperty('--mx', xPct + '%');
        heroGlow.style.setProperty('--my', yPct + '%');
      }
    }, { passive: true });
  }

  /* ──────────────────────────────────────
     5. HERO CANVAS PARTICLES
  ────────────────────────────────────── */
  function initParticles() {
    const canvas = document.getElementById('hero-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let W, H, particles = [];

    function resize() {
      W = canvas.width = canvas.offsetWidth;
      H = canvas.height = canvas.offsetHeight;
    }

    function Particle() {
      this.x = Math.random() * W;
      this.y = Math.random() * H;
      this.size = Math.random() * 2 + 0.5;
      this.speedX = (Math.random() - 0.5) * 0.3;
      this.speedY = -(Math.random() * 0.4 + 0.15);
      this.opacity = Math.random() * 0.5 + 0.15;
      this.life = Math.random() * 200;
      this.maxLife = 200 + Math.random() * 100;
    }

    Particle.prototype.update = function() {
      this.x += this.speedX;
      this.y += this.speedY;
      this.life++;
      if (this.life >= this.maxLife || this.y < -10) {
        this.x = Math.random() * W;
        this.y = H + 10;
        this.life = 0;
      }
    };

    Particle.prototype.draw = function() {
      const alpha = Math.min(this.life, this.maxLife - this.life) / 40 * this.opacity;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(201, 169, 110, ${Math.max(0, Math.min(alpha, this.opacity))})`;
      ctx.fill();
    };

    function setup() {
      resize();
      particles = [];
      const count = Math.min(60, Math.floor((W * H) / 14000));
      for (let i = 0; i < count; i++) particles.push(new Particle());
    }

    function loop() {
      ctx.clearRect(0, 0, W, H);
      particles.forEach(p => { p.update(); p.draw(); });
      requestAnimationFrame(loop);
    }

    setup();
    loop();
    window.addEventListener('resize', setup);
  }

  /* ──────────────────────────────────────
     6. SCROLL PROGRESS
  ────────────────────────────────────── */
  const progressBar = document.getElementById('scroll-progress');
  const backToTop = document.getElementById('back-to-top');

  window.addEventListener('scroll', () => {
    const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (totalHeight > 0 && progressBar) {
      const progress = (window.scrollY / totalHeight) * 100;
      progressBar.style.width = progress + '%';
    }

    if (backToTop) {
      if (window.scrollY > 500) backToTop.classList.add('visible');
      else backToTop.classList.remove('visible');
    }
  }, { passive: true });

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ──────────────────────────────────────
     8. COUNTDOWN TIMER
  ────────────────────────────────────── */
  const targetDate = new Date('2026-08-29T21:00:00+05:00').getTime();

  const countDays = document.getElementById('count-days');
  const countHours = document.getElementById('count-hours');
  const countMinutes = document.getElementById('count-minutes');
  const countSeconds = document.getElementById('count-seconds');

  function pad(num) { return String(num).padStart(2, '0'); }

  function updateValue(el, val) {
    if (!el) return;
    if (el.textContent !== val) {
      el.textContent = val;
      el.classList.remove('tick');
      void el.offsetWidth;
      el.classList.add('tick');
    }
  }

  function runCountdown() {
    const now = Date.now();
    const diff = targetDate - now;

    if (diff <= 0) {
      const grid = document.querySelector('.countdown-grid');
      if (grid) grid.innerHTML = '<p style="font-family:var(--font-heading);font-size:24px;color:var(--champagne);font-style:italic;">The Celebration Has Begun ✦</p>';
      return;
    }

    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const s = Math.floor((diff % (1000 * 60)) / 1000);

    updateValue(countDays, pad(d));
    updateValue(countHours, pad(h));
    updateValue(countMinutes, pad(m));
    updateValue(countSeconds, pad(s));
  }

  runCountdown();
  setInterval(runCountdown, 1000);

  /* ──────────────────────────────────────
     9. RSVP FORM SUBMISSION
  ────────────────────────────────────── */
  const rsvpForm = document.getElementById('rsvp-form');
  if (rsvpForm) {
    rsvpForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const submitBtn = document.getElementById('rsvp-submit');
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.querySelector('span').textContent = 'Sending...';
      }

      setTimeout(() => {
        rsvpForm.style.display = 'none';
        const success = document.querySelector('.form-success');
        if (success) success.classList.add('visible');
      }, 1400);
    });
  }

  /* ──────────────────────────────────────
     10. AOS & GSAP INITIALIZATION
  ────────────────────────────────────── */
  function initAOS() {
    if (typeof AOS !== 'undefined') {
      AOS.init({
        duration: 900,
        easing: 'ease-out-quad',
        once: true,
        offset: 50
      });
    }
  }

  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);

    gsap.utils.toArray('.detail-card').forEach((card, i) => {
      gsap.fromTo(card,
        { y: 30, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: { trigger: card, start: 'top 88%', once: true }
        }
      );
    });
  }

  /* ──────────────────────────────────────
     11. SCROLL HINT CLICK
  ────────────────────────────────────── */
  const scrollHint = document.getElementById('scroll-hint');
  if (scrollHint) {
    scrollHint.addEventListener('click', () => {
      const couple = document.getElementById('couple');
      if (couple) couple.scrollIntoView({ behavior: 'smooth' });
    });
  }

});
