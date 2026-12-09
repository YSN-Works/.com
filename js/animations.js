/**
 * YSN Works — GSAP, ScrollTrigger, Kinetic Typography, Portrait Parallax & Liquid Morphing
 */
(function () {
  'use strict';

  function splitKineticWords(el) {
    if (!el || el.dataset.kineticSplit === 'true') return;
    el.dataset.kineticSplit = 'true';

    // Animate direct child spans cleanly without breaking inline HTML tags
    var children = Array.prototype.slice.call(el.children);
    if (children.length) {
      children.forEach(function (child) {
        child.classList.add('kinetic-line-item');
      });
    }
  }

  function initPortraitParallax() {
    // Intentionally kept lightweight: no heavy pointermove 3D tilt or blur repaints on hero portrait
  }

  function playHeroEntrance() {
    var utils = window.YSN.utils;
    if (utils.prefersReducedMotion() || typeof window.gsap === 'undefined') return;

    var gsap = window.gsap;
    var tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    tl.fromTo(
      '.hero__eyebrow',
      { y: 18, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.55, clearProps: 'transform,opacity' }
    )
      .fromTo(
        '.hero__intro-line, .hero__brand-line, .hero__swoosh',
        { y: 26, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, stagger: 0.08, clearProps: 'transform,opacity' },
        '-=0.35'
      )
      .fromTo(
        '.hero__description, .hero__actions, .hero__facts-card',
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.65, stagger: 0.08, clearProps: 'transform,opacity' },
        '-=0.45'
      )
      .fromTo(
        '.hero__visual',
        { scale: 0.94, y: 24, opacity: 0 },
        { scale: 1, y: 0, opacity: 1, duration: 0.85, clearProps: 'transform,opacity' },
        '-=0.65'
      );
  }

  function initScrollAnimations() {
    var utils = window.YSN.utils;
    if (utils.prefersReducedMotion() || typeof window.gsap === 'undefined') return;

    var gsap = window.gsap;
    if (window.ScrollTrigger) {
      gsap.registerPlugin(window.ScrollTrigger);
    }

    document.querySelectorAll('[data-kinetic]').forEach(splitKineticWords);

    if (!window.ScrollTrigger) return;

    // Staggered Scroll Reveals (using fromTo with safe clearProps so elements never stay hidden)
    gsap.utils.toArray('[data-scroll-reveal]').forEach(function (el) {
      gsap.fromTo(
        el,
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.72,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true
          }
        }
      );
    });

    // Tech tiles stagger
    var techTiles = gsap.utils.toArray('.tech-tile');
    if (techTiles.length) {
      gsap.fromTo(
        techTiles,
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.06,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.tech-grid',
            start: 'top 86%',
            once: true
          }
        }
      );
    }

    // SVG Liquid Morphing Dividers on Scroll
    gsap.utils.toArray('.liquid-divider__path').forEach(function (pathEl) {
      var targetD = pathEl.getAttribute('data-morph-target');
      if (!targetD) return;

      gsap.to(pathEl, {
        attr: { d: targetD },
        ease: 'none',
        scrollTrigger: {
          trigger: pathEl.closest('.liquid-divider'),
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.8
        }
      });
    });

    // Subtle Desktop Scroll Parallax on Hero Portrait
    if (!utils.isMobileViewport()) {
      gsap.to('#heroPortraitStage', {
        y: -28,
        ease: 'none',
        scrollTrigger: {
          trigger: '#home',
          start: 'top top',
          end: 'bottom top',
          scrub: true
        }
      });
    }
  }

  function initAnimations() {
    initPortraitParallax();
    initScrollAnimations();
  }

  window.YSN = window.YSN || {};
  window.YSN.animations = {
    init: initAnimations,
    playHeroEntrance: playHeroEntrance
  };
})();
