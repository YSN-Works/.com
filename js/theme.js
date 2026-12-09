/**
 * YSN Works — Dark / Light Theme Controller
 */
(function () {
  'use strict';

  var STORAGE_KEY = 'ysn-theme';

  function getSavedTheme() {
    try {
      return localStorage.getItem(STORAGE_KEY);
    } catch (e) {
      return null;
    }
  }

  function getPreferredTheme() {
    var saved = getSavedTheme();
    if (saved === 'dark' || saved === 'light') return saved;
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
      return 'light';
    }
    return 'dark';
  }

  function applyTheme(theme, persist) {
    var validTheme = theme === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', validTheme);

    var metaTheme = document.getElementById('metaThemeColor');
    if (metaTheme) {
      metaTheme.setAttribute('content', validTheme === 'light' ? '#F7F6F4' : '#09090B');
    }

    var toggleBtn = document.getElementById('themeToggle');
    if (toggleBtn) {
      var isLight = validTheme === 'light';
      toggleBtn.setAttribute('aria-pressed', String(isLight));
      toggleBtn.setAttribute(
        'aria-label',
        isLight ? 'Switch to dark mode' : 'Switch to light mode'
      );
    }

    if (persist) {
      try {
        localStorage.setItem(STORAGE_KEY, validTheme);
      } catch (e) {
        /* ignore storage errors */
      }
    }

    window.dispatchEvent(
      new CustomEvent('ysn:themechange', { detail: { theme: validTheme } })
    );
  }

  function initTheme() {
    var current = getPreferredTheme();
    applyTheme(current, false);

    var toggleBtn = document.getElementById('themeToggle');
    if (toggleBtn) {
      toggleBtn.addEventListener('click', function () {
        var active = document.documentElement.getAttribute('data-theme');
        var next = active === 'light' ? 'dark' : 'light';
        applyTheme(next, true);
      });
    }

    if (window.matchMedia) {
      var mq = window.matchMedia('(prefers-color-scheme: light)');
      var handleSystemChange = function (e) {
        if (!getSavedTheme()) {
          applyTheme(e.matches ? 'light' : 'dark', false);
        }
      };
      if (mq.addEventListener) {
        mq.addEventListener('change', handleSystemChange);
      } else if (mq.addListener) {
        mq.addListener(handleSystemChange);
      }
    }
  }

  window.YSN = window.YSN || {};
  window.YSN.theme = {
    init: initTheme,
    apply: applyTheme
  };
})();
