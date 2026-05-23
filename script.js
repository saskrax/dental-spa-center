/* ════════════════════════════════════════════════════════
   DENTAL SPA CENTER — SCRIPT
   GSAP scroll animations · Mobile menu · WhatsApp · Smooth scroll
   ════════════════════════════════════════════════════════ */

(function () {
  'use strict';

  // ─────────────────────────────────────────────────────
  // 0) MARCAR BODY COMO JS-READY (activa animaciones reveal)
  // ─────────────────────────────────────────────────────
  document.documentElement.classList.add('js-ready');

  // ─────────────────────────────────────────────────────
  // 1) NAVBAR — fondo al hacer scroll
  // ─────────────────────────────────────────────────────
  const nav = document.getElementById('nav');
  const onScroll = () => {
    if (window.scrollY > 30) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ─────────────────────────────────────────────────────
  // 2) MENÚ MÓVIL
  // ─────────────────────────────────────────────────────
  const burger = document.getElementById('navBurger');
  const links = document.querySelector('.nav__links');

  if (burger && links) {
    burger.addEventListener('click', () => {
      const isOpen = burger.getAttribute('aria-expanded') === 'true';
      burger.setAttribute('aria-expanded', !isOpen);
      links.classList.toggle('is-open', !isOpen);
    });

    // Cerrar menú al hacer clic en un link
    links.querySelectorAll('a').forEach((a) =>
      a.addEventListener('click', () => {
        burger.setAttribute('aria-expanded', 'false');
        links.classList.remove('is-open');
      })
    );
  }

  // ─────────────────────────────────────────────────────
  // 3) SMOOTH SCROLL en anchors internos
  // ─────────────────────────────────────────────────────
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId.length <= 1) return;
      const target = document.querySelector(targetId);
      if (!target) return;
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

  // ─────────────────────────────────────────────────────
  // 4) REVEAL ON SCROLL (GSAP + ScrollTrigger si está, fallback con IntersectionObserver)
  // ─────────────────────────────────────────────────────
  const reveals = document.querySelectorAll('.reveal');

  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);

    reveals.forEach((el, i) => {
      gsap.fromTo(
        el,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: 'power2.out',
          delay: (i % 3) * 0.06,
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
          onComplete: () => el.classList.add('is-visible'),
        }
      );
    });
  } else {
    // Fallback con IntersectionObserver
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -10% 0px' }
    );
    reveals.forEach((el) => io.observe(el));
  }

  // ─────────────────────────────────────────────────────
  // 5) WHATSAPP LINK BUILDER — agrega contexto de origen
  // ─────────────────────────────────────────────────────
  const WA_BASE = 'https://wa.me/5216681764710';
  const WA_DEFAULT_MSG =
    'Hola, me gustaría agendar una consulta en Dental Spa Center.';

  document.querySelectorAll('a[href*="wa.me"]').forEach((link) => {
    link.addEventListener('click', () => {
      try {
        if ('gtag' in window) {
          window.gtag('event', 'whatsapp_click', {
            event_category: 'engagement',
            event_label: link.textContent.trim(),
          });
        }
      } catch (_) {}
    });
  });

  // ─────────────────────────────────────────────────────
  // 6) PARALLAX SUTIL EN HERO IMAGE
  // ─────────────────────────────────────────────────────
  const heroImage = document.querySelector('.hero__image-wrap');
  if (heroImage && window.matchMedia('(min-width: 1024px)').matches) {
    if (window.gsap && window.ScrollTrigger) {
      gsap.to(heroImage, {
        y: -40,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero',
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      });
    }
  }

  // ─────────────────────────────────────────────────────
  // 7) ANIMACIÓN ESPECIAL EN CARDS DE SERVICIOS (stagger)
  // ─────────────────────────────────────────────────────
  if (window.gsap && window.ScrollTrigger) {
    const cards = document.querySelectorAll('.service-card');
    if (cards.length) {
      gsap.fromTo(
        cards,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: 'power2.out',
          stagger: 0.08,
          scrollTrigger: {
            trigger: '.services__grid',
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        }
      );
    }

    const steps = document.querySelectorAll('.step');
    if (steps.length) {
      gsap.fromTo(
        steps,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: 'power2.out',
          stagger: 0.12,
          scrollTrigger: {
            trigger: '.process__grid',
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        }
      );
    }
  }

  // ─────────────────────────────────────────────────────
  // 8) PROTECCIÓN — Si no hay imagen hero, mostrar placeholder elegante
  // ─────────────────────────────────────────────────────
  const heroImg = document.querySelector('.hero__image');
  if (heroImg) {
    heroImg.addEventListener('error', () => {
      const wrap = heroImg.parentElement;
      if (!wrap) return;
      heroImg.style.display = 'none';
      wrap.style.background =
        'linear-gradient(135deg, #1F4E5F 0%, #2c6677 100%)';
      const placeholder = document.createElement('div');
      placeholder.style.cssText = `
        position:absolute; inset:0; display:flex; align-items:center;
        justify-content:center; color:rgba(255,255,255,0.4);
        font-family:'Cormorant Garamond',serif; font-style:italic;
        font-size:18px; padding:24px; text-align:center;`;
      placeholder.textContent = 'Coloca aquí la foto del especialista';
      wrap.appendChild(placeholder);
    });
  }

  // ─────────────────────────────────────────────────────
  // 9) RESPETAR PREFERENCIA DE MOVIMIENTO REDUCIDO
  // ─────────────────────────────────────────────────────
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    reveals.forEach((el) => el.classList.add('is-visible'));
  }

  // ─────────────────────────────────────────────────────
  // 9b) SAFETY NET — si en 1.5s algo no se animó, forzarlo visible
  // ─────────────────────────────────────────────────────
  setTimeout(() => {
    document.querySelectorAll('.reveal:not(.is-visible)').forEach((el) => {
      el.classList.add('is-visible');
    });
  }, 1500);

  // ─────────────────────────────────────────────────────
  // 10) MEJORA DE PERFORMANCE — preload Cormorant en idle
  // ─────────────────────────────────────────────────────
  if ('requestIdleCallback' in window) {
    requestIdleCallback(() => {
      const link = document.createElement('link');
      link.rel = 'preload';
      link.as = 'font';
      link.type = 'font/woff2';
      link.crossOrigin = 'anonymous';
    });
  }
})();
