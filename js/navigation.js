/**
 * YSN Works — Smooth Scrolling (Lenis), Floating Navbar, Mobile Drawer & Active Section Tracking
 */
(function () {
  'use strict';

  var lenisInstance = null;
  var scrollLockDepth = 0;

  function lockScroll() {
    scrollLockDepth += 1;
    document.body.style.overflow = 'hidden';
    if (lenisInstance) lenisInstance.stop();
  }

  function unlockScroll() {
    scrollLockDepth = Math.max(0, scrollLockDepth - 1);
    if (scrollLockDepth === 0) {
      document.body.style.overflow = '';
      if (lenisInstance) lenisInstance.start();
    }
  }

  function scrollToTarget(targetIdOrEl) {
    var target =
      typeof targetIdOrEl === 'string'
        ? document.getElementById(targetIdOrEl.replace(/^#/, ''))
        : targetIdOrEl;
    if (!target) return;

    if (lenisInstance) {
      lenisInstance.scrollTo(target, { offset: -24, duration: 1.1 });
    } else {
      target.scrollIntoView({
        behavior: window.YSN.utils.prefersReducedMotion() ? 'auto' : 'smooth',
        block: 'start'
      });
    }
  }

  function initLenis() {
    var utils = window.YSN.utils;
    if (utils.prefersReducedMotion() || typeof window.Lenis === 'undefined') {
      return null;
    }

    lenisInstance = new window.Lenis({
      duration: 1.15,
      easing: function (t) {
        return Math.min(1, 1.001 - Math.pow(2, -10 * t));
      },
      smoothWheel: true,
      touchMultiplier: 1.5
    });

    if (window.gsap && window.ScrollTrigger) {
      lenisInstance.on('scroll', window.ScrollTrigger.update);
      window.gsap.ticker.add(function (time) {
        if (lenisInstance) lenisInstance.raf(time * 1000);
      });
      window.gsap.ticker.lagSmoothing(0);
    } else {
      var raf = function (time) {
        if (lenisInstance) lenisInstance.raf(time);
        requestAnimationFrame(raf);
      };
      requestAnimationFrame(raf);
    }

    return lenisInstance;
  }

  function initNavigation() {
    initLenis();

    var navbar = document.getElementById('navbar');
    var progressBar = document.getElementById('scrollProgressBar');
    var navLinks = Array.prototype.slice.call(document.querySelectorAll('.navbar__link'));
    var drawerLinks = Array.prototype.slice.call(document.querySelectorAll('.mobile-drawer__link'));
    var sections = Array.prototype.slice.call(document.querySelectorAll('main > section[id]'));

    // Mobile drawer controls
    var menuBtn = document.getElementById('mobileMenuBtn');
    var drawer = document.getElementById('mobileDrawer');
    var drawerBackdrop = document.getElementById('mobileDrawerBackdrop');
    var drawerClose = document.getElementById('mobileDrawerClose');

    function setActiveSection(id) {
      navLinks.forEach(function (link) {
        link.classList.toggle('is-active', link.dataset.section === id);
      });
      drawerLinks.forEach(function (link) {
        link.classList.toggle('is-active', link.dataset.section === id);
      });
    }

    function openDrawer() {
      if (!drawer || !menuBtn) return;
      drawer.classList.add('is-open');
      drawer.setAttribute('aria-hidden', 'false');
      menuBtn.classList.add('is-open');
      menuBtn.setAttribute('aria-expanded', 'true');
      lockScroll();
      if (drawerClose) drawerClose.focus();
    }

    function closeDrawer() {
      if (!drawer || !menuBtn || !drawer.classList.contains('is-open')) return;
      drawer.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
      menuBtn.classList.remove('is-open');
      menuBtn.setAttribute('aria-expanded', 'false');
      unlockScroll();
      menuBtn.focus();
    }

    if (menuBtn) {
      menuBtn.addEventListener('click', function () {
        if (drawer && drawer.classList.contains('is-open')) closeDrawer();
        else openDrawer();
      });
    }
    if (drawerBackdrop) drawerBackdrop.addEventListener('click', closeDrawer);
    if (drawerClose) drawerClose.addEventListener('click', closeDrawer);

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && drawer && drawer.classList.contains('is-open')) {
        closeDrawer();
      }
    });

    // Anchor clicks across navbar, drawer, hero CTAs, and footer
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
      anchor.addEventListener('click', function (e) {
        var href = anchor.getAttribute('href');
        if (!href || href === '#') return;
        var target = document.getElementById(href.slice(1));
        if (!target) return;

        e.preventDefault();
        if (drawer && drawer.classList.contains('is-open')) {
          closeDrawer();
        }
        scrollToTarget(target);
      });
    });

    // Back to top
    var backToTop = document.getElementById('backToTop');
    if (backToTop) {
      backToTop.addEventListener('click', function () {
        if (lenisInstance) {
          lenisInstance.scrollTo(0, { duration: 1.15 });
        } else {
          window.scrollTo({
            top: 0,
            behavior: window.YSN.utils.prefersReducedMotion() ? 'auto' : 'smooth'
          });
        }
      });
    }

    // Scroll progress & navbar compact state
    function updateScrollUI() {
      var scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
      var docHeight = document.documentElement.scrollHeight - window.innerHeight;
      var ratio = docHeight > 0 ? Math.min(Math.max(scrollTop / docHeight, 0), 1) : 0;

      if (progressBar) {
        progressBar.style.transform = 'scaleX(' + ratio + ')';
      }
      if (navbar) {
        navbar.classList.toggle('is-scrolled', scrollTop > 40);
      }
    }

    window.addEventListener('scroll', updateScrollUI, { passive: true });
    updateScrollUI();

    // Active Section Scroll-Spy
    if ('IntersectionObserver' in window && sections.length) {
      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              setActiveSection(entry.target.id);
            }
          });
        },
        {
          rootMargin: '-38% 0px -48% 0px',
          threshold: 0
        }
      );

      sections.forEach(function (sec) {
        observer.observe(sec);
      });
    }
  }

  window.YSN = window.YSN || {};
  window.YSN.navigation = {
    init: initNavigation,
    scrollTo: scrollToTarget,
    lockScroll: lockScroll,
    unlockScroll: unlockScroll
  };
})();
