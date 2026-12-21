document.addEventListener('DOMContentLoaded', function () {
  var body = document.body;

  // Header: solid once the page scrolls past the hero
  if (body.classList.contains('has-hero')) {
    var onScroll = function () { body.classList.toggle('scrolled', window.scrollY > 40 || (nav && nav.classList.contains('open'))); };
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  // Mobile menu
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.main-nav');
  if (onScroll) onScroll();
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open);
      toggle.textContent = open ? '✕' : '☰';
      if (onScroll) onScroll();
      document.documentElement.style.overflow = open ? 'hidden' : '';
    });
  }

  // Scroll reveal (legacy content gets it automatically)
  var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('.legacy .card-grid, .legacy .listing-grid, .legacy .markets-grid, .legacy .stat-row').forEach(function (el) { el.classList.add('reveal-stagger'); });
  document.querySelectorAll('.legacy .section > .container > h2, .legacy .timeline-step, .legacy .table-scroll').forEach(function (el) { el.classList.add('reveal'); });
  var revealEls = document.querySelectorAll('.reveal, .reveal-stagger');
  if (reducedMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach(function (el) { el.classList.add('in-view'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add('in-view'); io.unobserve(entry.target); }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  }

  // Articles: filter by category
  var grid = document.querySelector('.filterable');
  var filterBtns = document.querySelectorAll('.filter-bar button');
  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var cat = btn.getAttribute('data-filter');
      filterBtns.forEach(function (b) { b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'); });
      grid.querySelectorAll('.article-card').forEach(function (card) {
        card.hidden = !!cat && card.getAttribute('data-cat') !== cat;
      });
    });
  });

  // FAQ: search
  var search = document.getElementById('faq-search');
  if (search) {
    var items = document.querySelectorAll('.faq-group .faq-item');
    var empty = document.querySelector('.faq-empty');
    search.addEventListener('input', function () {
      var q = search.value.trim();
      var shown = 0;
      items.forEach(function (item) {
        var match = !q || item.textContent.indexOf(q) !== -1;
        item.hidden = !match;
        if (match) shown++;
        item.open = !!q && match;
      });
      document.querySelectorAll('.faq-group').forEach(function (g) {
        g.hidden = !g.querySelector('.faq-item:not([hidden])');
      });
      if (empty) empty.hidden = shown > 0;
    });
  }

  // Lead forms: send to /api/lead, which passes the lead on to the CRM
  document.querySelectorAll('.lead-form').forEach(function (form) {
    var status = form.querySelector('.form-status');
    var pageField = form.querySelector('[name=page]');
    if (pageField) pageField.value = location.pathname;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = form.elements.name.value.trim();
      var phone = form.elements.phone.value.replace(/[^\d+]/g, '');
      status.className = 'form-status';
      if (!name || phone.length < 9) {
        status.textContent = 'נא למלא שם ומספר טלפון תקין.';
        status.classList.add('err');
        return;
      }
      var btn = form.querySelector('button[type=submit]');
      btn.disabled = true;
      status.textContent = 'שולח…';
      var data = {};
      new FormData(form).forEach(function (v, k) { data[k] = v; });
      var params = new URLSearchParams(location.search);
      ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'].forEach(function (k) { if (params.get(k)) data[k] = params.get(k); });
      fetch('/api/lead', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
        .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
        .then(function () {
          form.reset();
          if (pageField) pageField.value = location.pathname;
          status.textContent = 'תודה, הפרטים התקבלו. נחזור אליכם בהקדם.';
          status.classList.add('ok');
          if (window.dataLayer) window.dataLayer.push({ event: 'lead_submit' });
        })
        .catch(function () {
          status.innerHTML = 'השליחה לא הצליחה. אפשר להתקשר ל-<a href="tel:+972549406666" dir="ltr">054-940-6666</a> או <a href="https://wa.me/972522353744" target="_blank" rel="noopener">לשלוח וואטסאפ</a>.';
          status.classList.add('err');
        })
        .then(function () { btn.disabled = false; });
    });
  });
});
