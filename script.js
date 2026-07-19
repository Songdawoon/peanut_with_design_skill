/* ============================================================
   The Pure Peanut — interactions (vanilla, no build)
   ============================================================ */
(function () {
  'use strict';

  var prefersReduced =
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Header: scroll state + fullscreen menu ---------- */
  function initHeader() {
    var header = document.querySelector('[data-header]');
    if (!header) return;

    var menuBtn = header.querySelector('[data-menu-toggle]');
    var menu = document.querySelector('[data-fsmenu]');
    var overCover = header.hasAttribute('data-over-cover');
    var isOpen = false;

    function applyLight() {
      // light content when: menu open, OR at top of a page with a dark cover
      var light = isOpen || (overCover && window.scrollY <= 24);
      header.classList.toggle('is-light', light);
    }

    function onScroll() {
      header.classList.toggle('is-scrolled', window.scrollY > 24);
      applyLight();
    }

    function setOpen(next) {
      isOpen = next;
      header.classList.toggle('is-open', isOpen);
      if (menu) menu.classList.toggle('is-open', isOpen);
      document.body.classList.toggle('no-scroll', isOpen);
      if (menuBtn) {
        menuBtn.setAttribute('aria-expanded', String(isOpen));
        menuBtn.setAttribute('aria-label', isOpen ? '메뉴 닫기' : '메뉴 열기');
      }
      applyLight();
    }

    if (menuBtn) {
      menuBtn.addEventListener('click', function () {
        setOpen(!isOpen);
      });
    }
    // close menu when a link inside it is clicked
    if (menu) {
      menu.addEventListener('click', function (e) {
        if (e.target.closest('a')) setOpen(false);
      });
    }
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && isOpen) setOpen(false);
    });

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---------- Reveal on scroll ---------- */
  function initReveal() {
    var items = document.querySelectorAll('.reveal');
    if (!items.length) return;

    if (prefersReduced || !('IntersectionObserver' in window)) {
      items.forEach(function (el) {
        el.classList.add('is-visible');
      });
      return;
    }

    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -12% 0px' }
    );

    items.forEach(function (el) {
      // per-group stagger via data-reveal-index
      var idx = parseInt(el.getAttribute('data-reveal-index') || '0', 10);
      if (idx) el.style.setProperty('--reveal-delay', idx * 0.12 + 's');
      io.observe(el);
    });
  }

  /* ---------- Fullscreen-menu item stagger ---------- */
  function initMenuStagger() {
    var menu = document.querySelector('[data-fsmenu]');
    if (!menu) return;
    var staggered = menu.querySelectorAll('[data-stagger-index]');
    staggered.forEach(function (el) {
      var i = parseInt(el.getAttribute('data-stagger-index') || '0', 10);
      el.style.setProperty('--stagger', 0.12 + i * 0.06 + 's');
    });
  }

  /* ---------- Cover parallax ---------- */
  function initCover() {
    var cover = document.querySelector('[data-cover]');
    if (!cover || prefersReduced) return;
    var photo = cover.querySelector('[data-cover-photo]');
    var title = cover.querySelector('[data-cover-title]');

    var ticking = false;
    function update() {
      var rect = cover.getBoundingClientRect();
      var h = rect.height || 1;
      // progress 0 (top aligned) → 1 (scrolled one viewport)
      var progress = Math.min(Math.max(-rect.top / h, 0), 1);
      if (photo) {
        photo.style.transform =
          'translateY(' + progress * 18 + '%) scale(' + (1 + progress * 0.12) + ')';
      }
      if (title) {
        title.style.transform = 'translateY(' + progress * -40 + '%)';
        title.style.opacity = String(1 - progress * 0.8);
      }
      ticking = false;
    }
    function onScroll() {
      if (!ticking) {
        window.requestAnimationFrame(update);
        ticking = true;
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    update();
  }

  /* ---------- Image frame fallback ---------- */
  function initFrames() {
    var imgs = document.querySelectorAll('.frame__img');
    imgs.forEach(function (img) {
      if (!img.getAttribute('src')) {
        img.closest('.frame__box').classList.add('is-failed');
        return;
      }
      img.addEventListener('error', function () {
        img.closest('.frame__box').classList.add('is-failed');
      });
      // already-broken cached images
      if (img.complete && img.naturalWidth === 0) {
        img.closest('.frame__box').classList.add('is-failed');
      }
    });
    // cover image
    var coverImg = document.querySelector('[data-cover-img]');
    if (coverImg) {
      coverImg.addEventListener('error', function () {
        coverImg.style.display = 'none';
      });
    }
  }

  /* ---------- Donut composition chart ---------- */
  function initDonut() {
    var donut = document.querySelector('[data-donut]');
    if (!donut) return;
    var arcs = donut.querySelectorAll('[data-arc]');

    function draw() {
      arcs.forEach(function (arc) {
        var target = arc.getAttribute('data-dash');
        arc.style.strokeDasharray = target;
      });
    }
    if (prefersReduced || !('IntersectionObserver' in window)) {
      draw();
      return;
    }
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            draw();
            io.disconnect();
          }
        });
      },
      { threshold: 0.3 }
    );
    io.observe(donut);
  }

  /* ---------- Purchase panel ---------- */
  function initPurchase() {
    var panel = document.querySelector('[data-purchase]');
    if (!panel) return;

    var price = parseInt(panel.getAttribute('data-price') || '0', 10);
    var subDiscount = 0.1;

    var modeBtns = panel.querySelectorAll('[data-mode]');
    var cadenceWrap = panel.querySelector('[data-cadence-wrap]');
    var cadenceBtns = panel.querySelectorAll('[data-cadence]');
    var qtyVal = panel.querySelector('[data-qty]');
    var minus = panel.querySelector('[data-qty-minus]');
    var plus = panel.querySelector('[data-qty-plus]');
    var totalEl = panel.querySelector('[data-total]');
    var deliveryEl = panel.querySelector('[data-delivery]');
    var ctaEl = panel.querySelector('[data-cta]');
    var noteEl = panel.querySelector('[data-panel-note]');
    var cadenceLabels = { '2w': '2주마다', '4w': '4주마다', '8w': '8주마다' };

    var mode = 'once';
    var cadence = '4w';
    var qty = 1;

    function krw(n) {
      return '₩' + n.toLocaleString('ko-KR');
    }

    function render() {
      var unit = mode === 'subscribe' ? Math.round(price * (1 - subDiscount)) : price;
      var total = unit * qty;
      totalEl.textContent = krw(total);
      qtyVal.textContent = String(qty);

      modeBtns.forEach(function (b) {
        b.classList.toggle('is-active', b.getAttribute('data-mode') === mode);
      });

      var subscribe = mode === 'subscribe';
      cadenceWrap.classList.toggle('is-open', subscribe);
      deliveryEl.textContent = subscribe ? cadenceLabels[cadence] + ' 배송' : '단품';
      ctaEl.textContent = subscribe
        ? '나만의 속도로 즐기는 정기구독 신청하기'
        : '장바구니에 담기';
      noteEl.textContent = subscribe
        ? '언제든 일시정지·해지 가능 · 첫 배송 무료'
        : '3만원 이상 무료배송 · 새벽 로스팅 후 발송';

      cadenceBtns.forEach(function (b) {
        b.classList.toggle('is-active', b.getAttribute('data-cadence') === cadence);
      });
    }

    modeBtns.forEach(function (b) {
      b.addEventListener('click', function () {
        mode = b.getAttribute('data-mode');
        render();
      });
    });
    cadenceBtns.forEach(function (b) {
      b.addEventListener('click', function () {
        cadence = b.getAttribute('data-cadence');
        render();
      });
    });
    if (minus)
      minus.addEventListener('click', function () {
        qty = Math.max(1, qty - 1);
        render();
      });
    if (plus)
      plus.addEventListener('click', function () {
        qty = Math.min(9, qty + 1);
        render();
      });

    render();
  }

  /* ---------- Year in footer ---------- */
  function initYear() {
    var el = document.querySelector('[data-year]');
    if (el) el.textContent = String(new Date().getFullYear());
  }

  document.addEventListener('DOMContentLoaded', function () {
    initHeader();
    initMenuStagger();
    initReveal();
    initCover();
    initFrames();
    initDonut();
    initPurchase();
    initYear();
  });
})();
