/**
 * YSN Works — Editorial Preloader with Liquid Morphing Exit
 */
(function () {
  'use strict';

  function initPreloader(onComplete) {
    var preloader = document.getElementById('preloader');
    var fill = document.getElementById('preloaderFill');
    var counter = document.getElementById('preloaderCounter');
    var liquidPath = document.getElementById('preloaderLiquidPath');
    var utils = window.YSN.utils;

    if (!preloader) {
      if (typeof onComplete === 'function') onComplete();
      return;
    }

    if (utils.prefersReducedMotion()) {
      preloader.classList.add('is-done');
      preloader.style.display = 'none';
      if (typeof onComplete === 'function') onComplete();
      return;
    }

    var progress = 0;
    var finished = false;
    var timer = null;

    function finishPreloader() {
      if (finished) return;
      finished = true;
      clearInterval(timer);

      if (fill) fill.style.width = '100%';
      if (counter) counter.textContent = '100%';

      if (window.gsap) {
        var tl = window.gsap.timeline({
          onComplete: function () {
            preloader.classList.add('is-done');
            preloader.style.display = 'none';
            if (typeof onComplete === 'function') onComplete();
          }
        });

        tl.to('.preloader__inner', {
          y: -24,
          opacity: 0,
          duration: 0.35,
          ease: 'power2.in'
        });

        if (liquidPath) {
          tl.to(
            liquidPath,
            {
              attr: { d: 'M0,0 L1440,0 L1440,120 Q720,300 0,120 Z' },
              duration: 0.4,
              ease: 'power2.inOut'
            },
            '-=0.15'
          );
        }

        tl.to(
          preloader,
          {
            yPercent: -110,
            duration: 0.65,
            ease: 'power4.inOut'
          },
          '-=0.25'
        );

        if (liquidPath) {
          tl.to(
            liquidPath,
            {
              attr: { d: 'M0,0 L1440,0 L1440,0 Q720,0 0,0 Z' },
              duration: 0.35,
              ease: 'power2.out'
            },
            '-=0.35'
          );
        }
      } else {
        preloader.style.transition = 'opacity 0.45s ease, transform 0.55s ease';
        preloader.style.opacity = '0';
        preloader.style.transform = 'translateY(-100%)';
        setTimeout(function () {
          preloader.classList.add('is-done');
          preloader.style.display = 'none';
          if (typeof onComplete === 'function') onComplete();
        }, 500);
      }
    }

    timer = setInterval(function () {
      progress = Math.min(progress + 14, 96);
      if (fill) fill.style.width = progress + '%';
      if (counter) counter.textContent = String(progress).padStart(2, '0') + '%';
    }, 48);

    if (document.readyState === 'complete') {
      setTimeout(finishPreloader, 360);
    } else {
      window.addEventListener('load', function () {
        setTimeout(finishPreloader, 260);
      }, { once: true });
      // Hard safety ceiling so content is never delayed beyond 950ms
      setTimeout(finishPreloader, 950);
    }
  }

  window.YSN = window.YSN || {};
  window.YSN.preloader = {
    init: initPreloader
  };
})();
