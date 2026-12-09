/**
 * YSN Works — Application Bootstrapper
 */
(function () {
  'use strict';

  function bootstrap() {
    var YSN = window.YSN || {};

    var yearEl = document.getElementById('footerYear');
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }

    if (YSN.theme) YSN.theme.init();
    if (YSN.navigation) YSN.navigation.init();
    if (YSN.carousel) {
      YSN.carousel.initPortfolio();
      YSN.carousel.initProducts();
    }
    if (YSN.contact) YSN.contact.init();
    if (YSN.threeScene) YSN.threeScene.init();
    if (YSN.animations) YSN.animations.init();

    if (YSN.preloader) {
      YSN.preloader.init(function () {
        if (YSN.animations) YSN.animations.playHeroEntrance();
        if (window.ScrollTrigger) window.ScrollTrigger.refresh();
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootstrap);
  } else {
    bootstrap();
  }
})();
