/**
 * e2e Cyber Solutions - Shared interactions
 * - Sticky header shrink on scroll
 * - Mobile menu toggle
 * - Mobile services accordion
 * - Desktop mega menu accessibility helpers
 * - Signature scroll-drawn line
 */
(function () {
  'use strict';

  const header = document.querySelector('.site-header');
  const menuToggle = document.querySelector('.menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  const servicesToggle = document.querySelector('.mobile-accordion-trigger');
  const servicesPanel = document.getElementById('mobile-services-panel');

  /* -----------------------------
     Header shrink on scroll
  ----------------------------- */
  function handleHeaderScroll() {
    if (!header) return;
    const scrolled = window.scrollY > 20;
    header.classList.toggle('scrolled', scrolled);
  }

  window.addEventListener('scroll', handleHeaderScroll, { passive: true });
  handleHeaderScroll();

  /* -----------------------------
     Mobile menu
  ----------------------------- */
  function openMobileNav() {
    if (!menuToggle || !mobileNav) return;
    menuToggle.classList.add('is-open');
    mobileNav.classList.add('is-open');
    menuToggle.setAttribute('aria-expanded', 'true');
    menuToggle.setAttribute('aria-label', 'Close menu');
    mobileNav.setAttribute('aria-hidden', 'false');
    document.body.classList.add('nav-open');
  }

  function closeMobileNav() {
    if (!menuToggle || !mobileNav) return;
    menuToggle.classList.remove('is-open');
    mobileNav.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open menu');
    mobileNav.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('nav-open');
  }

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', function () {
      const isOpen = menuToggle.classList.contains('is-open');
      if (isOpen) {
        closeMobileNav();
      } else {
        openMobileNav();
      }
    });

    // Close menu when clicking a normal link
    mobileNav.querySelectorAll('a.mobile-nav-link, a.mobile-mega-link').forEach(function (link) {
      link.addEventListener('click', function () {
        closeMobileNav();
      });
    });

    // Close on Escape
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menuToggle.classList.contains('is-open')) {
        closeMobileNav();
        menuToggle.focus();
      }
    });

    // Reset mobile nav state when resizing to desktop
    let resizeTimer;
    window.addEventListener('resize', function () {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(function () {
        if (window.innerWidth > 1120) {
          closeMobileNav();
          if (servicesToggle && servicesPanel) {
            servicesToggle.setAttribute('aria-expanded', 'false');
            servicesPanel.classList.remove('is-open');
          }
        }
      }, 100);
    });
  }

  /* -----------------------------
     Mobile services accordion
  ----------------------------- */
  if (servicesToggle && servicesPanel) {
    servicesToggle.addEventListener('click', function () {
      const expanded = servicesToggle.getAttribute('aria-expanded') === 'true';
      servicesToggle.setAttribute('aria-expanded', String(!expanded));
      servicesPanel.classList.toggle('is-open', !expanded);
    });
  }

  /* -----------------------------
     Desktop mega menu accessibility
     (keep open on focus within, close on Escape)
  ----------------------------- */
  const megaItems = document.querySelectorAll('.nav-item.has-mega');

  function setMegaOpen(item, open) {
    item.classList.toggle('is-open', open);
    const trigger = item.querySelector('.nav-link[aria-haspopup]');
    if (trigger) trigger.setAttribute('aria-expanded', String(open));
  }

  megaItems.forEach(function (item) {
    const trigger = item.querySelector('.nav-link');
    const menu = item.querySelector('.mega-menu');
    if (!trigger || !menu) return;

    trigger.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        setMegaOpen(item, false);
        trigger.blur();
      }
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setMegaOpen(item, true);
        const firstLink = menu.querySelector('a');
        if (firstLink) firstLink.focus();
      }
    });

    menu.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        setMegaOpen(item, false);
        trigger.focus();
      }
    });

    item.addEventListener('focusout', function () {
      setTimeout(function () {
        if (!item.contains(document.activeElement)) {
          setMegaOpen(item, false);
        }
      }, 0);
    });

    item.addEventListener('focusin', function () {
      setMegaOpen(item, true);
    });

    item.addEventListener('mouseenter', function () {
      setMegaOpen(item, true);
    });

    item.addEventListener('mouseleave', function () {
      if (!item.contains(document.activeElement)) {
        setMegaOpen(item, false);
      }
    });
  });

  /* -----------------------------
     Signature scroll-drawn line
     A single orange-to-green line that
     draws itself through the page sections
     as the visitor scrolls.
  ----------------------------- */
  const linePaths = Array.from(document.querySelectorAll('.scroll-line-path[data-draw="scroll"]'));
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)');

  function initScrollLines() {
    linePaths.forEach(function (path) {
      let length;
      try {
        length = path.getTotalLength();
      } catch (e) {
        return;
      }
      path._lineLength = length;
      path.style.strokeDasharray = length;
      path.style.strokeDashoffset = length;
    });
  }

  function updateScrollLines() {
    if (prefersReduced.matches) {
      linePaths.forEach(function (path) {
        path.style.strokeDashoffset = 0;
      });
      return;
    }

    const viewportH = window.innerHeight;

    linePaths.forEach(function (path) {
      const length = path._lineLength;
      if (!length) return;

      const svg = path.ownerSVGElement;
      if (!svg) return;
      const rect = svg.getBoundingClientRect();
      const pageProgress = svg.classList.contains('scroll-line-page');

      let progress;
      if (pageProgress) {
        // Continuous progress from when the page region enters the
        // viewport until its bottom reaches the viewport bottom.
        const scrollable = Math.max(1, rect.height - viewportH * 0.4);
        progress = (viewportH * 0.6 - rect.top) / scrollable;
      } else {
        const start = viewportH * 0.9;
        const end = -rect.height * 0.2;
        progress = (start - rect.top) / (start - end);
      }
      progress = Math.max(0, Math.min(1, progress));

      path.style.strokeDashoffset = length * (1 - progress);
    });
  }

  if (linePaths.length > 0) {
    initScrollLines();
    updateScrollLines();
    window.addEventListener('scroll', updateScrollLines, { passive: true });
    window.addEventListener('resize', function () {
      initScrollLines();
      updateScrollLines();
    });
    // Recalculate after fonts/images load
    window.addEventListener('load', function () {
      initScrollLines();
      updateScrollLines();
    });
  }

  /* -----------------------------
     Hero interactive point network
     Orange and green nodes drift
     and respond to the mouse.
  ----------------------------- */
  function initHeroNetwork() {
    const canvas = document.getElementById('hero-network');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const hero = canvas.closest('.home-hero') || canvas.parentElement;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ORANGE = '#F26B1D';
    const GREEN = '#0F3D2E';
    const LEAF = '#2FA36B';
    const LINK_DIST = 145;
    const MOUSE_DIST = 190;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let points = [];
    let rafId = null;
    let visible = true;
    const mouse = { x: -9999, y: -9999, active: false };

    function buildPoints() {
      const count = Math.max(38, Math.min(92, Math.round((width * height) / 17000)));
      points = [];
      for (let i = 0; i < count; i++) {
        const tone = i % 5 === 0 ? GREEN : (i % 3 === 0 ? LEAF : ORANGE);
        points.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.28,
          vy: (Math.random() - 0.5) * 0.28,
          baseX: 0,
          baseY: 0,
          radius: tone === ORANGE ? 2.6 : 2.2,
          color: tone,
          push: 0
        });
      }
    }

    function resize() {
      const rect = hero.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildPoints();
      draw();
    }

    function draw() {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < points.length; i++) {
        const a = points[i];

        if (!reduced) {
          a.x += a.vx;
          a.y += a.vy;
          if (a.x < -20) a.x = width + 20;
          if (a.x > width + 20) a.x = -20;
          if (a.y < -20) a.y = height + 20;
          if (a.y > height + 20) a.y = -20;
        }

        if (mouse.active) {
          const dx = a.x - mouse.x;
          const dy = a.y - mouse.y;
          const dist = Math.hypot(dx, dy);
          if (dist > 0.1 && dist < MOUSE_DIST) {
            const force = (1 - dist / MOUSE_DIST) * 1.6;
            a.x += (dx / dist) * force;
            a.y += (dy / dist) * force;
            a.push = Math.max(a.push, 1 - dist / MOUSE_DIST);
          } else {
            a.push *= 0.9;
          }
        } else {
          a.push *= 0.9;
        }

        for (let j = i + 1; j < points.length; j++) {
          const b = points[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < LINK_DIST) {
            const alpha = (1 - d / LINK_DIST) * 0.2;
            const boost = Math.max(a.push, b.push) * 0.35;
            ctx.strokeStyle = 'rgba(15, 61, 46,' + Math.min(0.5, alpha + boost).toFixed(3) + ')';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        if (mouse.active) {
          const md = Math.hypot(a.x - mouse.x, a.y - mouse.y);
          if (md < MOUSE_DIST) {
            const alpha = (1 - md / MOUSE_DIST) * 0.35;
            ctx.strokeStyle = (a.color === ORANGE ? 'rgba(242,107,29,' : 'rgba(47,163,107,') + alpha.toFixed(3) + ')';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();
          }
        }

        ctx.globalAlpha = 0.55 + a.push * 0.45;
        ctx.fillStyle = a.color;
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.radius + a.push * 2.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      }
    }

    function loop() {
      draw();
      if (!reduced && visible) {
        rafId = window.requestAnimationFrame(loop);
      }
    }

    hero.addEventListener('pointermove', function (e) {
      const rect = hero.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active = true;
    });

    hero.addEventListener('pointerleave', function () {
      mouse.active = false;
      mouse.x = -9999;
      mouse.y = -9999;
    });

    let resizeTimer;
    window.addEventListener('resize', function () {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(resize, 120);
    });

    if ('IntersectionObserver' in window && !reduced) {
      new IntersectionObserver(function (entries) {
        visible = entries[0].isIntersecting;
        if (visible && rafId === null) {
          loop();
        } else if (!visible && rafId !== null) {
          window.cancelAnimationFrame(rafId);
          rafId = null;
        }
      }, { threshold: 0 }).observe(hero);
    }

    resize();
    if (!reduced) loop();
  }

  initHeroNetwork();

  /* -----------------------------
     Process timeline step reveal
  ----------------------------- */
  const processSteps = document.querySelectorAll('.process-step');
  if (processSteps.length > 0) {
    if ('IntersectionObserver' in window && !prefersReduced.matches) {
      const stepObserver = new IntersectionObserver(function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.25 });
      processSteps.forEach(function (step) { stepObserver.observe(step); });
    } else {
      processSteps.forEach(function (step) { step.classList.add('is-visible'); });
    }
  }

  /* -----------------------------
     Before / after sample slider
  ----------------------------- */
  document.querySelectorAll('.ba-slider').forEach(function (slider) {
    const range = slider.querySelector('.ba-range');
    if (!range) return;
    function sync() {
      slider.style.setProperty('--pos', range.value + '%');
    }
    range.addEventListener('input', sync);
    sync();
  });

  /* -----------------------------
     Active nav link (basic)
  ----------------------------- */
  function setActiveNav() {
    const path = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('[data-nav]').forEach(function (link) {
      const target = link.getAttribute('data-nav');
      if (target === path) {
        link.classList.add('active');
      }
    });
  }

  setActiveNav();
})();
