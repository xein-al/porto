/**
 * fardan-studio-v2 — Vanilla JS App
 * Lenis smooth scroll + GSAP ScrollTrigger (dissolve reveals)
 * Works filter, Modal case study, Copy email toast, Mobile nav
 */
(() => {
  'use strict';

  /* ========================================
     CONFIG & STATE
     ======================================== */
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let lenis = null;

  /* ========================================
     DOM REFERENCES
     ======================================== */
  const nav = document.querySelector('.nav');
  const navToggle = document.getElementById('nav-toggle');
  const navMobile = document.getElementById('nav-mobile');
  const filterContainer = document.querySelector('.filter');
  const workCards = document.querySelectorAll('[data-category]');
  const emptyState = document.getElementById('empty-state');
  const heroReveals = document.querySelectorAll('#top .reveal');
  const heroImage = document.querySelector('#top .image-reveal');
  const modal = document.getElementById('modal-case-study');
  const toast = document.getElementById('toast');

  /* ========================================
     LENIS SMOOTH SCROLL INIT
     ======================================== */
  function initLenis() {
    if (prefersReducedMotion || typeof Lenis === 'undefined' || typeof gsap === 'undefined') return null;

    lenis = new Lenis({
      autoRaf: false,
      lerp: 0.095,
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.3,
      normalizeWheel: true,
    });

    lenis.on('scroll', ({ scroll }) => {
      if (typeof ScrollTrigger !== 'undefined') ScrollTrigger.update();
      // Nav scroll state
      if (nav) {
        if (scroll > 100) nav.classList.add('nav--scrolled');
        else nav.classList.remove('nav--scrolled');
      }
    });

    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);

    // Smooth anchor scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', (e) => {
        const targetId = anchor.getAttribute('href');
        if (targetId === '#') return;
        const target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          lenis.scrollTo(target, {
            offset: -80,
            duration: 0.95,
            easing: (t) => 1 - Math.pow(1 - t, 3), // easeOutCubic
          });
          closeMobileMenu();
          closeModal();
        }
      });
    });

    return lenis;
  }

  /* ========================================
     FALLBACK: NATIVE SMOOTH SCROLL
     ======================================== */
  function initNativeSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', (e) => {
        const targetId = anchor.getAttribute('href');
        if (targetId === '#') return;
        const target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          closeMobileMenu();
          closeModal();
        }
      });
    });
    // Nav scroll state with native scroll
    if (nav) {
      window.addEventListener('scroll', () => {
        if (window.scrollY > 100) nav.classList.add('nav--scrolled');
        else nav.classList.remove('nav--scrolled');
      }, { passive: true });
    }
  }

  /* ========================================
     GSAP SCROLLTRIGGER REVEALS (PURE DISSOLVE)
     ======================================== */
  function initScrollReveals() {
    if (prefersReducedMotion) {
      document.querySelectorAll('.reveal').forEach((el) => el.classList.add('reveal--visible'));
      document.querySelectorAll('.image-reveal').forEach((el) => el.classList.add('image-reveal--visible'));
      return;
    }

    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
      document.querySelectorAll('.reveal').forEach((el) => el.classList.add('reveal--visible'));
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const revealEase = 'power1.out'; // dissolve ease

    // Section reveals only (hero handled directly on init to prevent double animation)
    document.querySelectorAll('main .reveal:not(.reveal--visible)').forEach((el) => {
      gsap.to(el, {
        opacity: 1,
        duration: 1.0,
        ease: revealEase,
        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
          toggleClass: { targets: el, className: 'reveal--visible' },
          once: true,
        }
      });
    });

    // Image scale reveal — from 1.05 to 1
    document.querySelectorAll('main .image-reveal:not(.image-reveal--visible)').forEach((container) => {
      const img = container.querySelector('img, div');
      if (img) {
        gsap.fromTo(img,
          { scale: 1.05 },
          {
            scale: 1,
            duration: 1.2,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: container,
              start: 'top 90%',
              toggleClass: { targets: container, className: 'image-reveal--visible' },
              once: true,
            }
          }
        );
      }
    });

    // Hero parallax (subtle)
    const heroBg = document.querySelector('.hero__bg');
    if (heroBg) {
      gsap.to(heroBg, {
        yPercent: 12,
        ease: 'none',
        scrollTrigger: { trigger: '#top', start: 'top top', end: 'bottom top', scrub: 0.6 }
      });
    }
    const heroPhoto = document.querySelector('.hero__avatar');
    if (heroPhoto) {
      gsap.to(heroPhoto, {
        yPercent: 6,
        ease: 'none',
        scrollTrigger: { trigger: '#top', start: 'top top', end: 'bottom top', scrub: 0.8 }
      });
    }

    ScrollTrigger.refresh();
  }

  /* ========================================
     INITIAL HERO REVEAL (runs immediately, no load race)
     ======================================== */
  function initHeroLoadReveal() {
    if (prefersReducedMotion || typeof gsap === 'undefined') {
      heroReveals.forEach((el) => el.classList.add('reveal--visible'));
      if (heroImage) heroImage.classList.add('image-reveal--visible');
      return;
    }

    heroReveals.forEach((el, i) => {
      gsap.to(el, {
        opacity: 1,
        duration: 0.9,
        ease: 'power1.out',
        delay: i * 0.08,
        onComplete: () => el.classList.add('reveal--visible')
      });
    });

    if (heroImage) {
      heroImage.classList.add('image-reveal--visible');
      const img = heroImage.querySelector('img');
      if (img) gsap.fromTo(img, { scale: 1.04 }, { scale: 1, duration: 1.1, ease: 'power2.out' });
    }
  }

  /* ========================================
     MOBILE MENU TOGGLE
     ======================================== */
  function openMobileMenu() {
    navMobile.classList.add('nav__mobile--open');
    navToggle.setAttribute('aria-expanded', 'true');
    navToggle.innerHTML = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>`;
    document.body.style.overflow = 'hidden';
  }

  function closeMobileMenu() {
    navMobile.classList.remove('nav__mobile--open');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.innerHTML = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>`;
    document.body.style.overflow = '';
  }

  function initMobileMenu() {
    if (!navToggle || !navMobile) return;

    navToggle.addEventListener('click', () => {
      const isOpen = navToggle.getAttribute('aria-expanded') === 'true';
      isOpen ? closeMobileMenu() : openMobileMenu();
    });

    navMobile.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', closeMobileMenu);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeMobileMenu();
    });
  }

  /* ========================================
     WORKS FILTER (Event Delegation + Keyboard)
     ======================================== */
  function initWorksFilter() {
    if (!filterContainer) return;

    filterContainer.addEventListener('click', (e) => {
      const btn = e.target.closest('.filter__btn');
      if (!btn) return;
      applyFilter(btn.dataset.filter);
    });

    // Keyboard navigation for tabs
    filterContainer.addEventListener('keydown', (e) => {
      const btns = Array.from(filterContainer.querySelectorAll('.filter__btn'));
      const activeIndex = btns.findIndex(b => b.classList.contains('filter__btn--active'));
      let newIndex = activeIndex;

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        newIndex = (activeIndex + 1) % btns.length;
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        newIndex = (activeIndex - 1 + btns.length) % btns.length;
      } else if (e.key === 'Home') {
        e.preventDefault();
        newIndex = 0;
      } else if (e.key === 'End') {
        e.preventDefault();
        newIndex = btns.length - 1;
      }

      if (newIndex !== activeIndex) {
        btns[newIndex].focus();
        applyFilter(btns[newIndex].dataset.filter);
      }
    });

    function applyFilter(filter) {
      const hasGsap = typeof gsap !== 'undefined';

      // Update active button
      filterContainer.querySelectorAll('.filter__btn').forEach(b => {
        b.classList.remove('filter__btn--active');
        b.setAttribute('aria-selected', 'false');
      });
      const activeBtn = filterContainer.querySelector(`[data-filter="${filter}"]`);
      if (activeBtn) {
        activeBtn.classList.add('filter__btn--active');
        activeBtn.setAttribute('aria-selected', 'true');
      }

      // Filter cards with stagger
      let visibleCount = 0;
      workCards.forEach((card) => {
        const category = card.dataset.category;
        const shouldShow = filter === 'all' || category === filter;

        if (shouldShow) {
          card.style.display = '';
          card.setAttribute('aria-hidden', 'false');
          card.tabIndex = 0;
          if (hasGsap) {
            gsap.fromTo(card,
              { opacity: 0, y: 20 },
              { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out', delay: visibleCount * 0.06 }
            );
          } else {
            card.style.opacity = '1';
            card.style.transform = 'none';
          }
          visibleCount++;
        } else {
          if (hasGsap) {
            gsap.to(card, {
              opacity: 0, y: -10, duration: 0.25, ease: 'power2.in',
              onComplete: () => {
                card.style.display = 'none';
                card.setAttribute('aria-hidden', 'true');
                card.tabIndex = -1;
              }
            });
          } else {
            card.style.display = 'none';
            card.setAttribute('aria-hidden', 'true');
            card.tabIndex = -1;
          }
        }
      });

      // Toggle empty state
      if (visibleCount === 0) {
        emptyState.classList.add('empty-state--visible');
      } else {
        emptyState.classList.remove('empty-state--visible');
      }

      if (hasGsap && typeof ScrollTrigger !== 'undefined') {
        setTimeout(() => ScrollTrigger.refresh(), 300);
      }
    }
  }

  /* ========================================
     MODAL — CASE STUDY DETAIL
     ======================================== */
  const caseStudies = {
    'inventory': {
      category: 'Web Development',
      title: 'IT Inventory Management System',
      image: 'gradient--web-1',
      desc: 'Aplikasi web manajemen inventaris berbasis arsitektur PHP 7.4 MVC kustom dan MySQL. Fitur lengkap CRUD modal untuk aset, kategori, lokasi, dan riwayat mutasi. Mendukung impor/ekspor CSV untuk migrasi data massal. Antarmuka admin dengan pagination, search, dan filter real-time.',
      meta: [
        { label: 'Peran', value: 'Full-Stack Developer' },
        { label: 'Stack', value: 'PHP 7.4 · MySQL · MVC Kustom · Vanilla JS' },
        { label: 'Tahun', value: '2024' },
        { label: 'Repository', value: 'github.com/xein-al/inventaris_app' }
      ],
      links: [
        { label: 'Lihat Kode', url: 'https://github.com/xein-al/inventaris_app', primary: true }
      ]
    },
    'magang': {
      category: 'Web Development',
      title: 'Sistem Manajemen Magang PKL',
      image: 'gradient--web-2',
      desc: 'Platform web berbasis Laravel untuk mengelola administrasi, pendataan peserta, dan operasional harian selama program magang di CV. Nusa Indo Technology. Fitur: multi-role (admin, koordinator, peserta), dashboard analitik, generate surat otomatis, dan notifikasi email.',
      meta: [
        { label: 'Peran', value: 'Full-Stack Developer' },
        { label: 'Stack', value: 'Laravel 10 · PHP 8.2 · MySQL · Blade · Tailwind' },
        { label: 'Tahun', value: '2024' },
        { label: 'Repository', value: 'github.com/xein-al' }
      ],
      links: [
        { label: 'Lihat Repository', url: 'https://github.com/xein-al', primary: true }
      ]
    },
    'stockaja': {
      category: 'UI/UX Design',
      title: 'Desain Antarmuka Aplikasi Kasir Stock Aja',
      image: 'gradient--uiux-1',
      desc: 'Perancangan wireframe dan sistem antarmuka aplikasi Point-of-Sale serta pelacakan stok barang di Figma sebelum diimplementasikan ke aplikasi desktop. Fokus pada alur kasir cepat (≤3 tap), manajemen varian produk, dan laporan penjualan harian/bulanan. Design system konsisten dengan token warna, tipografi, dan komponen reusable.',
      meta: [
        { label: 'Peran', value: 'UI/UX Designer' },
        { label: 'Tools', value: 'Figma · Design System · Prototyping' },
        { label: 'Tahun', value: '2024' },
        { label: 'Figma', value: 'Link privat (request akses)' }
      ],
      links: [
        { label: 'Minta Akses Figma', url: 'mailto:gachasus13@gmail.com?subject=Figma%20Access%3A%20Stock%20Aja', primary: true }
      ]
    },
    'magang-ui': {
      category: 'UI/UX Design',
      title: 'UI Flow Dashboard Sistem Manajemen Magang',
      image: 'gradient--uiux-2',
      desc: 'Desain tata letak dasbor admin dan alur pengguna di Figma untuk menyederhanakan pencatatan data peserta magang. Termasuk: information architecture, user flow mapping, high-fidelity mockup, dan handoff spec untuk developer (Auto Layout, constraints, design tokens).',
      meta: [
        { label: 'Peran', value: 'UI/UX Designer' },
        { label: 'Tools', value: 'Figma · User Flow · Design Tokens' },
        { label: 'Tahun', value: '2024' },
        { label: 'Figma', value: 'Link privat (request akses)' }
      ],
      links: [
        { label: 'Minta Akses Figma', url: 'mailto:gachasus13@gmail.com?subject=Figma%20Access%3A%20Magang%20Dashboard', primary: true }
      ]
    }
  };

  function openModal(key) {
    const data = caseStudies[key];
    if (!data || !modal) return;

    modal.querySelector('.modal__category').textContent = data.category;
    modal.querySelector('.modal__title').textContent = data.title;
    modal.querySelector('.modal__desc').textContent = data.desc;

    // Image
    const imgContainer = modal.querySelector('.modal__image');
    imgContainer.innerHTML = `<div class="${data.image}" style="width:100%;height:100%;"></div>`;

    // Meta
    const metaContainer = modal.querySelector('.modal__meta');
    metaContainer.innerHTML = data.meta.map(m => `
      <div class="modal__meta-item">
        <span class="modal__meta-label">${m.label}</span>
        <span class="modal__meta-value">${m.value}</span>
      </div>
    `).join('');

    // Actions
    const actionsContainer = modal.querySelector('.modal__actions');
    actionsContainer.innerHTML = data.links.map(l => `
      <a href="${l.url}" target="${l.url.startsWith('mailto:') ? '_self' : '_blank'}" rel="${l.url.startsWith('mailto:') ? '' : 'noopener noreferrer'}" class="btn ${l.primary ? 'btn--primary' : 'btn--outline'}">${l.label}</a>
    `).join('');

    modal.classList.add('modal--open');
    document.body.style.overflow = 'hidden';
    modal.querySelector('.modal__close').focus();

    // Trap focus
    trapFocus(modal);
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove('modal--open');
    document.body.style.overflow = '';
  }

  function initModal() {
    if (!modal) return;

    // Open from work cards
    workCards.forEach(card => {
      card.addEventListener('click', (e) => {
        // Don't open if clicking the overlay link
        if (e.target.closest('.work-card__link')) return;
        const key = card.dataset.caseKey;
        if (key) openModal(key);
      });
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          const key = card.dataset.caseKey;
          if (key) openModal(key);
        }
      });
    });

    // Close handlers
    modal.querySelector('.modal__close').addEventListener('click', closeModal);
    modal.querySelector('.modal__backdrop').addEventListener('click', closeModal);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('modal--open')) closeModal();
    });
  }

  // Focus trap for modal
  function trapFocus(element) {
    const focusableElements = element.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    element.addEventListener('keydown', function handleTab(e) {
      if (e.key !== 'Tab') return;
      if (e.shiftKey) {
        if (document.activeElement === firstElement) {
          e.preventDefault();
          lastElement.focus();
        }
      } else {
        if (document.activeElement === lastElement) {
          e.preventDefault();
          firstElement.focus();
        }
      }
    });
  }

  /* ========================================
     COPY EMAIL TOAST
     ======================================== */
  function initCopyEmail() {
    const copyBtn = document.getElementById('copy-email');
    if (!copyBtn || !toast) return;

    copyBtn.addEventListener('click', async () => {
      const email = 'gachasus13@gmail.com';
      try {
        await navigator.clipboard.writeText(email);
        showToast(`Email disalin: ${email}`);
      } catch (err) {
        // Fallback for older browsers
        const textarea = document.createElement('textarea');
        textarea.value = email;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        showToast(`Email disalin: ${email}`);
      }
    });
  }

  function showToast(message) {
    if (!toast) return;
    toast.querySelector('.toast__message').textContent = message;
    toast.classList.add('toast--visible');
    setTimeout(() => {
      toast.classList.remove('toast--visible');
    }, 3000);
  }

  /* ========================================
     PERFORMANCE: PAUSE ANIMATIONS WHEN TAB HIDDEN
     ======================================== */
  function initVisibilityPause() {
    document.addEventListener('visibilitychange', () => {
      if (typeof gsap !== 'undefined' && gsap.globalTimeline) {
        if (document.hidden) gsap.globalTimeline.pause();
        else gsap.globalTimeline.resume();
      }
    });
  }

  /* ========================================
     INIT ALL
     ======================================== */
  function init() {
    // Initialize scroll — requires GSAP for raf ticker binding
    const gsapReady = typeof gsap !== 'undefined';
    if (!prefersReducedMotion && typeof Lenis !== 'undefined' && gsapReady) {
      initLenis();
    } else {
      initNativeSmoothScroll();
    }

    // Initialize features
    initMobileMenu();
    initWorksFilter();
    initModal();
    initCopyEmail();
    initVisibilityPause();

    // GSAP reveals (direct execution + graceful fallback if CDN unavailable)
    if (gsapReady) {
      initHeroLoadReveal();
      initScrollReveals();
    } else {
      document.querySelectorAll('.reveal').forEach((el) => el.classList.add('reveal--visible'));
      document.querySelectorAll('.image-reveal').forEach((el) => el.classList.add('image-reveal--visible'));
    }
  }

  // Start when DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();