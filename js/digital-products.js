/**
 * YSN Works — Digital Products: 3D Interactive Bookshelf
 * Isolated module strictly scoped to #products.
 */
(function () {
  'use strict';

  function initDigitalProducts() {
    var section = document.getElementById('products');
    var booksRow = document.getElementById('dpBooksRow');
    var infoPanel = document.getElementById('dpInfoPanel');
    var shelfStage = document.getElementById('dpShelfStage');

    var previewModal = document.getElementById('dpPreviewModal');
    var previewImg = document.getElementById('dpPreviewImg');
    var previewTitle = document.getElementById('dpPreviewTitle');
    var previewClose = document.getElementById('dpPreviewClose');

    if (!section || !booksRow || !infoPanel) return;

    var products = Array.isArray(window.YSN_PRODUCTS) ? window.YSN_PRODUCTS : [];
    var utils = window.YSN.utils;
    var nav = window.YSN.navigation;

    if (!products.length) return;

    var selectedId = null;
    var revealedId = null;
    var slotsById = {};
    var lastFocusedBeforePreview = null;

    function buildBuyDestination(product) {
      if (product.buyUrl && product.buyUrl.trim()) {
        return product.buyUrl.trim();
      }
      var lines = [
        'Hello YSN Works! I would like to purchase the following e-book:',
        '',
        '*Product:* ' + product.title,
        '*Category:* ' + product.category,
        '*Author:* ' + product.author,
        '*Language:* ' + product.language,
        '*Price:* ' + product.price,
        '',
        'Please share the payment and download details.'
      ];
      return utils.buildWhatsAppUrl(lines.join('\n'));
    }

    function openPreviewModal(product) {
      if (!previewModal || !product || !product.previewImage) return;
      lastFocusedBeforePreview = document.activeElement;
      if (previewImg) {
        previewImg.src = product.previewImage;
        previewImg.alt = product.title + ' — Edition Preview';
      }
      if (previewTitle) previewTitle.textContent = product.title;

      previewModal.classList.add('is-open');
      previewModal.setAttribute('aria-hidden', 'false');
      if (nav && nav.lockScroll) nav.lockScroll();
      if (previewClose) previewClose.focus();
    }

    function closePreviewModal() {
      if (!previewModal || !previewModal.classList.contains('is-open')) return;
      previewModal.classList.remove('is-open');
      previewModal.setAttribute('aria-hidden', 'true');
      if (nav && nav.unlockScroll) nav.unlockScroll();
      if (lastFocusedBeforePreview && lastFocusedBeforePreview.focus) {
        lastFocusedBeforePreview.focus();
      }
    }

    if (previewClose) previewClose.addEventListener('click', closePreviewModal);
    if (previewModal) {
      previewModal.querySelectorAll('[data-dp-preview-close]').forEach(function (el) {
        el.addEventListener('click', closePreviewModal);
      });
    }

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && previewModal && previewModal.classList.contains('is-open')) {
        closePreviewModal();
      }
    });

    function renderTeaserPanel(primaryProduct) {
      infoPanel.classList.remove('is-active');
      infoPanel.innerHTML =
        '<div class="dp-teaser">' +
          '<span class="dp-teaser__status">Featured Edition &bull; ' + utils.escapeHtml(primaryProduct.category) + '</span>' +
          '<h3 class="dp-teaser__title">' + utils.escapeHtml(primaryProduct.title) + '</h3>' +
          '<p class="dp-teaser__copy">' + utils.escapeHtml(primaryProduct.description) + '</p>' +
          '<div class="dp-teaser__footer">' +
            '<div>' +
              '<span class="dp-meta-item__label">Price</span>' +
              '<span class="dp-price-tag">' + utils.escapeHtml(primaryProduct.price) + '</span>' +
            '</div>' +
            '<button type="button" class="btn btn--primary" id="dpInspectBtn">' +
              '<span>Inspect Book</span>' +
              '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 5l7 7-7 7"/></svg>' +
            '</button>' +
          '</div>' +
        '</div>';

      var inspectBtn = document.getElementById('dpInspectBtn');
      if (inspectBtn) {
        inspectBtn.addEventListener('click', function () {
          selectBook(primaryProduct.id);
        });
      }
    }

    function renderSelectedPanel(product) {
      var buyHref = buildBuyDestination(product);
      var hasPreview = Boolean(product.previewImage);

      infoPanel.classList.add('is-active');
      infoPanel.innerHTML =
        '<div class="dp-details">' +
          '<div class="dp-details__top">' +
            '<img src="' + utils.escapeHtml(product.coverImage) + '" alt="' + utils.escapeHtml(product.title) + ' cover" class="dp-details__thumb" loading="lazy">' +
            '<div>' +
              '<span class="dp-details__cat">' + utils.escapeHtml(product.category) + '</span>' +
              '<h3 class="dp-details__title">' + utils.escapeHtml(product.title) + '</h3>' +
            '</div>' +
          '</div>' +

          '<p class="dp-details__desc">' + utils.escapeHtml(product.description) + '</p>' +

          '<div class="dp-meta-grid">' +
            '<div>' +
              '<span class="dp-meta-item__label">Author</span>' +
              '<strong class="dp-meta-item__value">' + utils.escapeHtml(product.author) + '</strong>' +
            '</div>' +
            '<div>' +
              '<span class="dp-meta-item__label">Language</span>' +
              '<strong class="dp-meta-item__value">' + utils.escapeHtml(product.language) + '</strong>' +
            '</div>' +
            '<div>' +
              '<span class="dp-meta-item__label">Category</span>' +
              '<strong class="dp-meta-item__value">' + utils.escapeHtml(product.category) + '</strong>' +
            '</div>' +
            '<div>' +
              '<span class="dp-meta-item__label">Price</span>' +
              '<strong class="dp-meta-item__value text-crimson">' + utils.escapeHtml(product.price) + '</strong>' +
            '</div>' +
          '</div>' +

          '<div class="dp-details__purchase">' +
            '<div class="dp-details__actions">' +
              '<a href="' + utils.escapeHtml(buyHref) + '" target="_blank" rel="noopener noreferrer" class="btn btn--primary btn--crimson-glow" id="dpBuyNowBtn">' +
                '<span>Buy Now &bull; ' + utils.escapeHtml(product.price) + '</span>' +
                '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7M7 7h10v10"/></svg>' +
              '</a>' +
              (hasPreview
                ? '<button type="button" class="btn btn--glass" id="dpPreviewBtn">Preview</button>'
                : '') +
              '<button type="button" class="btn btn--glass" id="dpReturnShelfBtn" aria-label="Return book to shelf">Return to Shelf</button>' +
            '</div>' +
          '</div>' +
          '<p class="dp-details__note">Instant WhatsApp order checkout with YSN Works. Direct payment link ready.</p>' +
        '</div>';

      var previewBtn = document.getElementById('dpPreviewBtn');
      if (previewBtn) {
        previewBtn.addEventListener('click', function () {
          openPreviewModal(product);
        });
      }

      var returnBtn = document.getElementById('dpReturnShelfBtn');
      if (returnBtn) {
        returnBtn.addEventListener('click', function () {
          deselectBook();
        });
      }
    }

    function syncBookStates() {
      Object.keys(slotsById).forEach(function (id) {
        var slot = slotsById[id];
        var isSel = id === selectedId;
        var isRev = id === revealedId;
        slot.classList.toggle('is-selected', isSel);
        slot.classList.toggle('is-revealed', isRev && !isSel);
        slot.setAttribute('aria-pressed', String(isSel));
      });
    }

    function selectBook(id) {
      var product = products.find(function (p) {
        return p.id === id;
      });
      if (!product) return;

      selectedId = id;
      revealedId = id;
      syncBookStates();
      renderSelectedPanel(product);
    }

    function deselectBook() {
      selectedId = null;
      revealedId = null;
      syncBookStates();
      renderTeaserPanel(products[0]);
    }

    function attachCursorTilt(slot) {
      var rafPending = false;
      var nextTiltX = 0;
      var nextTiltY = 0;
      var nextSheenX = 50;
      var nextSheenY = 35;

      function commitTilt() {
        rafPending = false;
        slot.style.setProperty('--tilt-x', nextTiltX.toFixed(2) + 'deg');
        slot.style.setProperty('--tilt-y', nextTiltY.toFixed(2) + 'deg');
        slot.style.setProperty('--sheen-x', nextSheenX.toFixed(1) + '%');
        slot.style.setProperty('--sheen-y', nextSheenY.toFixed(1) + '%');
      }

      slot.addEventListener('pointermove', function (e) {
        if (utils.isMobileViewport() || utils.prefersReducedMotion() || e.pointerType === 'touch') {
          return;
        }
        var rect = slot.getBoundingClientRect();
        var nx = (e.clientX - rect.left) / rect.width - 0.5;
        var ny = (e.clientY - rect.top) / rect.height - 0.5;

        nextTiltY = nx * 14;
        nextTiltX = -ny * 10;
        nextSheenX = (nx + 0.5) * 100;
        nextSheenY = (ny + 0.5) * 100;

        if (!rafPending) {
          rafPending = true;
          requestAnimationFrame(commitTilt);
        }
      });

      slot.addEventListener('pointerleave', function () {
        slot.style.setProperty('--tilt-x', '0deg');
        slot.style.setProperty('--tilt-y', '0deg');
        slot.style.setProperty('--sheen-x', '50%');
        slot.style.setProperty('--sheen-y', '35%');
      });
    }

    // Build 3D Bookshelf Slots from data/products.js
    products.forEach(function (product) {
      var slot = document.createElement('div');
      slot.className = 'dp-book-slot';
      slot.setAttribute('role', 'button');
      slot.setAttribute('tabindex', '0');
      slot.setAttribute('aria-pressed', 'false');
      slot.setAttribute('aria-label', product.title + ' — ' + product.price + '. Activate to inspect details.');

      slot.innerHTML =
        '<div class="dp-book-shadow" aria-hidden="true"></div>' +
        '<div class="dp-book">' +
          '<div class="dp-book__face dp-book__front">' +
            '<img src="' + utils.escapeHtml(product.coverImage) + '" alt="' + utils.escapeHtml(product.title) + ' front cover" class="dp-book__cover-img" loading="eager">' +
            '<div class="dp-book__crease" aria-hidden="true"></div>' +
            '<div class="dp-book__sheen" aria-hidden="true"></div>' +
          '</div>' +
          '<div class="dp-book__face dp-book__spine" aria-hidden="true">' +
            '<span class="dp-book__spine-brand">YSN WORKS</span>' +
            '<span class="dp-book__spine-title">' + utils.escapeHtml(product.spineTitle || product.title) + '</span>' +
            '<span class="dp-book__spine-band"></span>' +
          '</div>' +
          '<div class="dp-book__face dp-book__back" aria-hidden="true"></div>' +
          '<div class="dp-book__face dp-book__pages-right" aria-hidden="true"></div>' +
          '<div class="dp-book__face dp-book__pages-top" aria-hidden="true"></div>' +
          '<div class="dp-book__face dp-book__pages-bottom" aria-hidden="true"></div>' +
        '</div>';

      attachCursorTilt(slot);

      function handleActivate(isTouch) {
        if (isTouch || utils.isMobileViewport()) {
          // Two-tap mobile flow: 1st tap reveals cover, 2nd tap opens details
          if (revealedId !== product.id && selectedId !== product.id) {
            revealedId = product.id;
            syncBookStates();
            return;
          }
          if (selectedId === product.id) {
            deselectBook();
            return;
          }
          selectBook(product.id);
          return;
        }

        if (selectedId === product.id) {
          deselectBook();
        } else {
          selectBook(product.id);
        }
      }

      slot.addEventListener('click', function (e) {
        var isTouch = e.pointerType === 'touch' || utils.isMobileViewport();
        handleActivate(isTouch);
      });

      slot.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleActivate(false);
        }
      });

      booksRow.appendChild(slot);
      slotsById[product.id] = slot;
    });

    // Initial Panel State
    renderTeaserPanel(products[0]);

    // Section Entrance Animation via IntersectionObserver + GSAP (scoped only to #products)
    function playEntranceAnimation() {
      if (utils.prefersReducedMotion() || typeof window.gsap === 'undefined') return;
      var gsap = window.gsap;

      gsap.fromTo(
        section.querySelectorAll('[data-dp-reveal]'),
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.78,
          stagger: 0.12,
          ease: 'power3.out',
          clearProps: 'transform,opacity'
        }
      );

      gsap.fromTo(
        infoPanel,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          delay: 0.2,
          ease: 'power3.out',
          clearProps: 'transform,opacity'
        }
      );
    }

    if ('IntersectionObserver' in window) {
      var hasAnimated = false;
      var io = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting && !hasAnimated) {
              hasAnimated = true;
              playEntranceAnimation();
              io.disconnect();
            }
          });
        },
        { threshold: 0.18 }
      );
      io.observe(section);
    }

  }

  window.YSN = window.YSN || {};
  window.YSN.digitalProducts = {
    init: initDigitalProducts
  };
})();
