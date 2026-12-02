
/**
 * Proactivo Soluciones Financieras — Página Nosotros — Scripts
 * Interactividad: navegación móvil, scroll reveal, contadores animados
 */

(function () {
  'use strict';

  /* ═══════════════════════════════════════════════
     1. Navegación móvil (hamburger toggle)
     ═══════════════════════════════════════════════ */
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!isExpanded));
      navLinks.classList.toggle('active');

      const bars = navToggle.querySelectorAll('span');
      if (!isExpanded) {
        bars[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
        bars[1].style.opacity = '0';
        bars[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
      } else {
        bars[0].style.transform = 'none';
        bars[1].style.opacity = '1';
        bars[2].style.transform = 'none';
      }
    });

    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navToggle.setAttribute('aria-expanded', 'false');
        navLinks.classList.remove('active');
        const bars = navToggle.querySelectorAll('span');
        bars[0].style.transform = 'none';
        bars[1].style.opacity = '1';
        bars[2].style.transform = 'none';
      });
    });
  }

  /* ═══════════════════════════════════════════════
     2. Scroll Reveal (Intersection Observer)
     ═══════════════════════════════════════════════ */
  const revealElements = document.querySelectorAll(
    '.timeline-item, .valor-card, .mision-card, .equipo-card, .section-heading'
  );

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const parent = entry.target.parentElement;
        const siblings = parent ? Array.from(parent.children) : [];
        const delayIndex = siblings.indexOf(entry.target);
        const delayClass = delayIndex >= 0 ? `reveal-delay-${Math.min(delayIndex + 1, 4)}` : '';

        entry.target.classList.add('reveal', delayClass);
        void entry.target.offsetWidth;
        entry.target.classList.add('visible');

        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -40px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));

  /* ═══════════════════════════════════════════════
     3. Contadores animados (Hero Stats)
     ═══════════════════════════════════════════════ */
  const statNumbers = document.querySelectorAll('.hns-number[data-count]');

  const countObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.getAttribute('data-count'), 10);
        const duration = 2000;
        const startTime = performance.now();

        function updateCounter(currentTime) {
          const elapsed = currentTime - startTime;
          const progress = Math.min(elapsed / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = Math.floor(eased * target);
          el.textContent = current.toLocaleString('es-CO');

          if (progress < 1) {
            requestAnimationFrame(updateCounter);
          }
        }

        requestAnimationFrame(updateCounter);
        countObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  statNumbers.forEach(el => countObserver.observe(el));

  /* ═══════════════════════════════════════════════
     4. Navbar scroll effect
     ═══════════════════════════════════════════════ */
  const navbar = document.getElementById('navbar');

  function handleScroll() {
    const currentScroll = window.pageYOffset;
    if (currentScroll > 10) {
      navbar.style.boxShadow = '0 1px 0 rgba(0,0,0,0.05)';
    } else {
      navbar.style.boxShadow = 'none';
    }
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  /* ═══════════════════════════════════════════════
     5. Smooth scroll + URLs limpias (sin hash)
     ═══════════════════════════════════════════════ */
  const NAV_HEIGHT = () => (navbar ? navbar.offsetHeight : 64);

  const scrollToTarget = (target) => {
    const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - NAV_HEIGHT();
    window.scrollTo({ top: targetPosition, behavior: 'smooth' });
  };

  const cleanUrl = () => {
    try {
      history.replaceState(null, '', location.pathname + location.search);
    } catch (err) { /* noop */ }
  };

  const findTarget = (hash) => {
    const id = hash.replace(/^#/, '');
    return id ? document.getElementById(id) : null;
  };

  // Restaurar scroll al navegar entre páginas sin dejar el hash en la URL
  const PENDING_KEY = 'proactivo-scroll';
  let pendingTarget = null;
  try { pendingTarget = sessionStorage.getItem(PENDING_KEY); } catch (err) { /* noop */ }
  if (pendingTarget) {
    try { sessionStorage.removeItem(PENDING_KEY); } catch (err) { /* noop */ }
    const el = findTarget(pendingTarget);
    if (el) requestAnimationFrame(() => scrollToTarget(el));
  }

  // Si se llega con un hash en la URL, hacer scroll y limpiar la barra
  if (location.hash) {
    const el = findTarget(location.hash);
    if (el) {
      requestAnimationFrame(() => {
        scrollToTarget(el);
        cleanUrl();
      });
    }
  }

  const currentPage = location.pathname.split('/').pop() || 'index.html';

  document.querySelectorAll('a[href]').forEach((link) => {
    const raw = link.getAttribute('href');
    if (!raw || link.target === '_blank') return;
    if (/^(https?:)?\/\//i.test(raw) || /^(mailto:|tel:)/i.test(raw)) return;

    // Placeholders (href="#") y logo: evitar que aparezca "#" en la URL
    if (raw === '#') {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        if (link.classList.contains('logo-group')) {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      });
      return;
    }

    // Ancla dentro de la misma página (href="#seccion")
    if (raw.startsWith('#')) {
      const target = findTarget(raw);
      if (target) {
        link.addEventListener('click', (e) => {
          e.preventDefault();
          scrollToTarget(target);
          cleanUrl();
        });
      }
      return;
    }

    // Enlace a otra página con ancla (href="pagina.html#seccion")
    const match = raw.match(/^([^#?]*)#(.+)$/);
    if (match) {
      const page = match[1].split('/').pop() || currentPage;
      const hash = '#' + match[2];
      if (page === currentPage) {
        const target = findTarget(hash);
        if (target) {
          link.addEventListener('click', (e) => {
            e.preventDefault();
            scrollToTarget(target);
            cleanUrl();
          });
        }
      } else {
        link.addEventListener('click', (e) => {
          e.preventDefault();
          try { sessionStorage.setItem(PENDING_KEY, hash); } catch (err) { /* noop */ }
          window.location.href = match[1] || page;
        });
      }
    }
  });

})();

