/**
 * YSN Works — Portfolio 3D Infinite Coverflow Carousel, Case Study Modal,
 *             & Dynamic Digital Products Storefront
 */
(function () {
  'use strict';

  /* ============================================================
     PORTFOLIO 3D COVERFLOW CAROUSEL + CASE STUDY MODAL
     ============================================================ */
  function initPortfolioCarousel() {
    var projects = Array.isArray(window.YSN_PROJECTS) ? window.YSN_PROJECTS : [];
    var track = document.getElementById('coverflowTrack');
    var stage = document.getElementById('coverflowStage');
    var dotsWrap = document.getElementById('coverflowDots');
    var currentEl = document.getElementById('coverflowCurrent');
    var totalEl = document.getElementById('coverflowTotal');
    var prevBtn = document.getElementById('coverflowPrev');
    var nextBtn = document.getElementById('coverflowNext');

    var modal = document.getElementById('projectModal');
    var modalImg = document.getElementById('modalProjectImage');
    var modalCat = document.getElementById('modalProjectCategory');
    var modalTitle = document.getElementById('modalProjectTitle');
    var modalDesc = document.getElementById('modalProjectDesc');
    var modalDetails = document.getElementById('modalProjectDetails');
    var modalTech = document.getElementById('modalProjectTech');
    var modalLink = document.getElementById('modalProjectLink');
    var modalCloseBtn = document.getElementById('projectModalClose');

    if (!track || !stage || !projects.length) return;

    var utils = window.YSN.utils;
    var activeIndex = 0;
    var cards = [];
    var dots = [];
    var lastFocusedBeforeModal = null;

    if (totalEl) totalEl.textContent = String(projects.length).padStart(2, '0');

    // Render cards dynamically from data/projects.js
    projects.forEach(function (proj, index) {
      var card = document.createElement('article');
      card.className = 'coverflow-card';
      card.setAttribute('role', 'group');
      card.setAttribute('aria-roledescription', 'slide');
      card.setAttribute('aria-label', proj.title + ' (' + (index + 1) + ' of ' + projects.length + ')');
      card.dataset.index = String(index);

      var techBadges = (proj.technologies || [])
        .slice(0, 3)
        .map(function (t) {
          return '<span class="tech-pill">' + utils.escapeHtml(t) + '</span>';
        })
        .join('');

      card.innerHTML =
        '<div class="coverflow-card__media">' +
          '<img src="' + utils.escapeHtml(proj.image) + '" alt="' + utils.escapeHtml(proj.title) + ' website preview" class="coverflow-card__img" loading="lazy">' +
          '<span class="coverflow-card__badge">' + utils.escapeHtml(proj.category) + '</span>' +
        '</div>' +
        '<div class="coverflow-card__body">' +
          '<div class="coverflow-card__head">' +
            '<h3 class="coverflow-card__title">' + utils.escapeHtml(proj.title) + '</h3>' +
          '</div>' +
          '<p class="coverflow-card__desc">' + utils.escapeHtml(proj.description) + '</p>' +
          '<div class="coverflow-card__footer">' +
            '<div class="coverflow-card__tags">' + techBadges + '</div>' +
            '<span class="coverflow-card__cta">View Case Study &rarr;</span>' +
          '</div>' +
        '</div>';

      card.addEventListener('click', function () {
        if (dragMoved) return;
        if (index === activeIndex) {
          openProjectModal(proj);
        } else {
          goTo(index);
        }
      });

      track.appendChild(card);
      cards.push(card);

      if (dotsWrap) {
        var dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'coverflow-dot';
        dot.setAttribute('aria-label', 'Show project ' + (index + 1) + ': ' + proj.title);
        dot.addEventListener('click', function () {
          goTo(index);
        });
        dotsWrap.appendChild(dot);
        dots.push(dot);
      }
    });

    function getCircularDelta(index, current, length) {
      var delta = index - current;
      var half = length / 2;
      while (delta > half) delta -= length;
      while (delta < -half) delta += length;
      return delta;
    }

    function updatePositions(dragOffsetPx) {
      var offsetDrag = dragOffsetPx || 0;
      var isMobile = utils.isSmallMobile();
      var spacing = isMobile ? Math.min(window.innerWidth * 0.72, 270) : Math.min(window.innerWidth * 0.34, 410);
      var dragSteps = offsetDrag / spacing;

      cards.forEach(function (card, index) {
        var delta = getCircularDelta(index, activeIndex, projects.length) + dragSteps;
        var absDelta = Math.abs(delta);

        // Position from left (smaller) -> center (largest) -> right (shrinking)
        var translateX = delta * spacing;
        var scale = Math.max(0.66, 1 - absDelta * 0.17);
        var translateZ = -absDelta * (isMobile ? 120 : 180);
        var rotateY = utils.clamp(-delta * (isMobile ? 16 : 22), -36, 36);
        var opacity = absDelta > 2.2 ? 0 : Math.max(0.28, 1 - absDelta * 0.32);
        var zIndex = Math.round(50 - absDelta * 10);

        card.style.transform =
          'translate3d(calc(-50% + ' +
          translateX.toFixed(1) +
          'px), -50%, ' +
          translateZ.toFixed(1) +
          'px) rotateY(' +
          rotateY.toFixed(2) +
          'deg) scale(' +
          scale.toFixed(3) +
          ')';
        card.style.opacity = opacity.toFixed(2);
        card.style.zIndex = String(zIndex);
        card.classList.toggle('is-center', absDelta < 0.35);
      });

      dots.forEach(function (dot, i) {
        var active = i === activeIndex;
        dot.classList.toggle('is-active', active);
        dot.setAttribute('aria-selected', String(active));
      });

      if (currentEl) {
        currentEl.textContent = String(activeIndex + 1).padStart(2, '0');
      }
    }

    function goTo(index) {
      var len = projects.length;
      activeIndex = ((index % len) + len) % len;
      updatePositions(0);
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        goTo(activeIndex - 1);
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        goTo(activeIndex + 1);
      });
    }

    // Keyboard navigation
    stage.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goTo(activeIndex - 1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        goTo(activeIndex + 1);
      } else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openProjectModal(projects[activeIndex]);
      }
    });

    // Mouse Drag & Touch Swipe
    var isDragging = false;
    var startX = 0;
    var currentDeltaX = 0;
    var dragMoved = false;

    function onPointerDown(e) {
      if (e.button !== undefined && e.button !== 0) return;
      isDragging = true;
      dragMoved = false;
      startX = e.clientX;
      currentDeltaX = 0;
      cards.forEach(function (c) {
        c.classList.add('is-dragging');
      });
    }

    function onPointerMove(e) {
      if (!isDragging) return;
      currentDeltaX = e.clientX - startX;
      if (Math.abs(currentDeltaX) > 8) dragMoved = true;
      updatePositions(currentDeltaX * 0.8);
    }

    function onPointerUp() {
      if (!isDragging) return;
      isDragging = false;
      cards.forEach(function (c) {
        c.classList.remove('is-dragging');
      });

      if (currentDeltaX < -52) {
        goTo(activeIndex + 1);
      } else if (currentDeltaX > 52) {
        goTo(activeIndex - 1);
      } else {
        updatePositions(0);
      }

      setTimeout(function () {
        dragMoved = false;
      }, 60);
    }

    stage.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerUp);

    window.addEventListener(
      'resize',
      utils.debounce(function () {
        updatePositions(0);
      }, 120)
    );

    // Case Study Modal
    function openProjectModal(project) {
      if (!modal || !project) return;
      lastFocusedBeforeModal = document.activeElement;

      if (modalImg) {
        modalImg.src = project.image;
        modalImg.alt = project.title + ' preview';
      }
      if (modalCat) modalCat.textContent = project.category;
      if (modalTitle) modalTitle.textContent = project.title;
      if (modalDesc) modalDesc.textContent = project.description;
      if (modalDetails) modalDetails.textContent = project.details || '';
      if (modalLink) modalLink.href = project.websiteUrl;

      if (modalTech) {
        modalTech.innerHTML = (project.technologies || [])
          .map(function (t) {
            return '<span class="tech-pill">' + utils.escapeHtml(t) + '</span>';
          })
          .join('');
      }

      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      window.YSN.navigation.lockScroll();
      if (modalCloseBtn) modalCloseBtn.focus();
    }

    function closeProjectModal() {
      if (!modal || !modal.classList.contains('is-open')) return;
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      window.YSN.navigation.unlockScroll();
      if (lastFocusedBeforeModal && lastFocusedBeforeModal.focus) {
        lastFocusedBeforeModal.focus();
      }
    }

    if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeProjectModal);
    if (modal) {
      modal.querySelectorAll('[data-modal-close]').forEach(function (el) {
        el.addEventListener('click', closeProjectModal);
      });
    }

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && modal && modal.classList.contains('is-open')) {
        closeProjectModal();
      }
    });

    goTo(0);
  }

  /* ============================================================
     DIGITAL PRODUCTS STOREFRONT & WHATSAPP ORDERING
     ============================================================ */
  function initDigitalProducts() {
    var categories = Array.isArray(window.YSN_PRODUCT_CATEGORIES)
      ? window.YSN_PRODUCT_CATEGORIES
      : [];
    var products = Array.isArray(window.YSN_PRODUCTS) ? window.YSN_PRODUCTS : [];
    var filtersWrap = document.getElementById('productFilters');
    var region = document.getElementById('productsDynamicRegion');
    var utils = window.YSN.utils;

    var modal = document.getElementById('productModal');
    var modalImg = document.getElementById('modalProductImage');
    var modalCat = document.getElementById('modalProductCategory');
    var modalTitle = document.getElementById('modalProductTitle');
    var modalPrice = document.getElementById('modalProductPrice');
    var modalDesc = document.getElementById('modalProductDesc');
    var modalDetails = document.getElementById('modalProductDetails');
    var modalOrderBtn = document.getElementById('modalProductOrderBtn');
    var modalCloseBtn = document.getElementById('productModalClose');

    if (!region) return;

    var activeCategory = 'All';
    var lastFocused = null;

    function buildProductOrderUrl(product) {
      var lines = [
        'Hello YSN Works! I would like to order a digital product:',
        '',
        '*Product:* ' + product.title,
        '*Category:* ' + product.category
      ];
      if (product.price) lines.push('*Price:* ' + product.price);
      if (product.orderDetails) lines.push('*Details:* ' + product.orderDetails);
      lines.push('', 'Please share the next steps to complete the order.');
      return utils.buildWhatsAppUrl(lines.join('\n'));
    }

    function openProductModal(product) {
      if (!modal || !product) return;
      lastFocused = document.activeElement;
      if (modalImg) {
        modalImg.src = product.image || '';
        modalImg.alt = product.title;
      }
      if (modalCat) modalCat.textContent = product.category;
      if (modalTitle) modalTitle.textContent = product.title;
      if (modalPrice) modalPrice.textContent = product.price || '';
      if (modalDesc) modalDesc.textContent = product.description || '';
      if (modalDetails) modalDetails.textContent = product.orderDetails || '';
      if (modalOrderBtn) modalOrderBtn.href = buildProductOrderUrl(product);

      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      window.YSN.navigation.lockScroll();
      if (modalCloseBtn) modalCloseBtn.focus();
    }

    function closeProductModal() {
      if (!modal || !modal.classList.contains('is-open')) return;
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      window.YSN.navigation.unlockScroll();
      if (lastFocused && lastFocused.focus) lastFocused.focus();
    }

    if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeProductModal);
    if (modal) {
      modal.querySelectorAll('[data-product-modal-close]').forEach(function (el) {
        el.addEventListener('click', closeProductModal);
      });
    }
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && modal && modal.classList.contains('is-open')) {
        closeProductModal();
      }
    });

    function renderFilters() {
      if (!filtersWrap) return;
      var allCats = ['All'].concat(categories);
      filtersWrap.innerHTML = '';

      allCats.forEach(function (cat) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'filter-pill' + (cat === activeCategory ? ' is-active' : '');
        btn.textContent = cat;
        btn.setAttribute('role', 'tab');
        btn.setAttribute('aria-selected', String(cat === activeCategory));

        btn.addEventListener('click', function () {
          activeCategory = cat;
          renderFilters();
          renderProductsState();
        });

        filtersWrap.appendChild(btn);
      });
    }

    function createProductCard(product) {
      var card = document.createElement('article');
      card.className = 'product-card';
      var waHref = buildProductOrderUrl(product);

      card.innerHTML =
        (product.image
          ? '<div class="product-card__media"><img src="' +
            utils.escapeHtml(product.image) +
            '" alt="' +
            utils.escapeHtml(product.title) +
            '" class="product-card__img" loading="lazy"></div>'
          : '') +
        '<div class="product-card__body">' +
          '<div class="product-card__top">' +
            '<span class="product-card__cat">' + utils.escapeHtml(product.category) + '</span>' +
            (product.price
              ? '<span class="product-card__price">' + utils.escapeHtml(product.price) + '</span>'
              : '') +
          '</div>' +
          '<h3 class="product-card__title">' + utils.escapeHtml(product.title) + '</h3>' +
          '<p class="product-card__desc">' + utils.escapeHtml(product.description) + '</p>' +
          '<div class="product-card__actions">' +
            '<a href="' + utils.escapeHtml(waHref) + '" target="_blank" rel="noopener noreferrer" class="btn btn--primary btn--sm">Order Now</a>' +
            '<button type="button" class="btn btn--glass btn--sm js-product-details">Details</button>' +
          '</div>' +
        '</div>';

      var detailsBtn = card.querySelector('.js-product-details');
      if (detailsBtn) {
        detailsBtn.addEventListener('click', function () {
          openProductModal(product);
        });
      }

      return card;
    }

    function renderProductsState() {
      region.innerHTML = '';

      if (!products.length) {
        var catHtml = categories
          .map(function (c) {
            var highlighted = activeCategory === c;
            return (
              '<div class="category-preview" style="' +
              (highlighted ? 'border-color: var(--crimson); color: var(--text-primary);' : '') +
              '">' +
                '<span class="category-preview__dot" aria-hidden="true"></span>' +
                '<span>' + utils.escapeHtml(c) + '</span>' +
              '</div>'
            );
          })
          .join('');

        region.innerHTML =
          '<div class="products-empty">' +
            '<div>' +
              '<span class="products-empty__badge">Curating Collection</span>' +
              '<h3 class="products-empty__title">New digital products are coming soon.</h3>' +
              '<p class="products-empty__desc">Templates, UI kits, spreadsheet systems, and digital guides are currently being crafted with the same precision as client builds. Need a custom template or system right now? Reach out directly.</p>' +
              '<a href="#contact" class="btn btn--primary" data-scroll-to="contact">' +
                '<span>Request a Custom Product</span>' +
                '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 5l7 7-7 7"/></svg>' +
              '</a>' +
            '</div>' +
            '<div class="products-empty__categories">' + catHtml + '</div>' +
          '</div>';

        var reqLink = region.querySelector('[data-scroll-to="contact"]');
        if (reqLink) {
          reqLink.addEventListener('click', function (e) {
            e.preventDefault();
            window.YSN.navigation.scrollTo('contact');
          });
        }
        return;
      }

      var filtered =
        activeCategory === 'All'
          ? products
          : products.filter(function (p) {
              return p.category === activeCategory;
            });

      var featured = products.filter(function (p) {
        return Boolean(p.featured);
      });

      if (featured.length && activeCategory === 'All') {
        var featWrap = document.createElement('div');
        featWrap.className = 'products-featured';
        featWrap.innerHTML =
          '<div class="products-featured__head"><span class="section-eyebrow" style="margin-bottom:0;">Featured Releases</span></div>' +
          '<div class="products-featured__track"></div>';
        var featTrack = featWrap.querySelector('.products-featured__track');
        featured.forEach(function (item) {
          featTrack.appendChild(createProductCard(item));
        });
        region.appendChild(featWrap);
      }

      if (!filtered.length) {
        var emptyFilter = document.createElement('div');
        emptyFilter.className = 'products-empty';
        emptyFilter.innerHTML =
          '<div>' +
            '<span class="products-empty__badge">' + utils.escapeHtml(activeCategory) + '</span>' +
            '<h3 class="products-empty__title">No releases in this category yet.</h3>' +
            '<p class="products-empty__desc">Switch to All categories or inquire for a custom asset.</p>' +
          '</div>';
        region.appendChild(emptyFilter);
        return;
      }

      var grid = document.createElement('div');
      grid.className = 'products-grid';
      filtered.forEach(function (item) {
        grid.appendChild(createProductCard(item));
      });
      region.appendChild(grid);
    }

    renderFilters();
    renderProductsState();
  }

  window.YSN = window.YSN || {};
  window.YSN.carousel = {
    initPortfolio: initPortfolioCarousel,
    initProducts: initDigitalProducts
  };
})();
