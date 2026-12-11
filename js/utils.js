/**
 * YSN Works — Shared Utilities & Namespace
 */
(function () {
  'use strict';

  var WHATSAPP_NUMBER = '923079649008';

  function prefersReducedMotion() {
    return Boolean(
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
  }

  function isMobileViewport() {
    return window.innerWidth <= 920;
  }

  function isSmallMobile() {
    return window.innerWidth <= 640;
  }

  function isTouchDevice() {
    return (
      'ontouchstart' in window ||
      (navigator.maxTouchPoints && navigator.maxTouchPoints > 0)
    );
  }

  function clamp(value, min, max) {
    return Math.min(Math.max(value, min), max);
  }

  function debounce(fn, wait) {
    var timer = null;
    return function () {
      var ctx = this;
      var args = arguments;
      clearTimeout(timer);
      timer = setTimeout(function () {
        fn.apply(ctx, args);
      }, wait);
    };
  }

  function buildWhatsAppUrl(message) {
    return 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(message);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  window.YSN = window.YSN || {};
  window.YSN.config = {
    whatsappNumber: WHATSAPP_NUMBER
  };
  window.YSN.utils = {
    prefersReducedMotion: prefersReducedMotion,
    isMobileViewport: isMobileViewport,
    isSmallMobile: isSmallMobile,
    isTouchDevice: isTouchDevice,
    clamp: clamp,
    debounce: debounce,
    buildWhatsAppUrl: buildWhatsAppUrl,
    escapeHtml: escapeHtml
  };
})();
