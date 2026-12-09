/* Meitar Group — lead capture: campaign tracking, forms -> /api/lead -> CRM, mobile action bar, exit popup, counters. */
(function () {
  'use strict';

  // ===== measurement IDs: fill these in and the codes load on every page =====
  var CONFIG = {
    GA4_ID: '',          // e.g. 'G-XXXXXXXXXX'
    META_PIXEL_ID: '',   // e.g. '123456789012345'
    PHONE: '0549406666',
    PHONE_DISPLAY: '054-940-6666',
    WHATSAPP: 'https://wa.link/fh7lgw',
    THANK_YOU: '/thank-you/',
    ENDPOINT: '/api/lead'
  };
  window.MEITAR = CONFIG;

  // ===== measurement =====
  function loadScript(src) { var s = document.createElement('script'); s.async = true; s.src = src; document.head.appendChild(s); }
  if (CONFIG.GA4_ID) {
    loadScript('https://www.googletagmanager.com/gtag/js?id=' + CONFIG.GA4_ID);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', CONFIG.GA4_ID);
  }
  if (CONFIG.META_PIXEL_ID) {
    /* eslint-disable */
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
    /* eslint-enable */
    window.fbq('init', CONFIG.META_PIXEL_ID);
    window.fbq('track', 'PageView');
  }
  function track(event, params) {
    try {
      if (window.gtag) window.gtag('event', event, params || {});
      if (window.fbq) {
        var std = { generate_lead: 'Lead', contact: 'Contact', view_lead_magnet: 'ViewContent' };
        if (std[event]) window.fbq('track', std[event], params || {});
        else window.fbq('trackCustom', event, params || {});
      }
    } catch (e) { /* measurement never breaks the page */ }
  }
  window.meitarTrack = track;

  // ===== where the visitor came from (kept for the whole visit) =====
  var TRACK_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'fbclid', 'gclid'];
  var attribution = {};
  try { attribution = JSON.parse(sessionStorage.getItem('meitar-attr') || '{}'); } catch (e) { attribution = {}; }
  var params = new URLSearchParams(location.search);
  var fresh = false;
  TRACK_KEYS.forEach(function (k) { if (params.get(k)) { attribution[k] = params.get(k); fresh = true; } });
  if (!attribution.landing) { attribution.landing = location.href; fresh = true; }
  if (!attribution.referrer && document.referrer && document.referrer.indexOf(location.host) === -1) { attribution.referrer = document.referrer; fresh = true; }
  if (fresh) { try { sessionStorage.setItem('meitar-attr', JSON.stringify(attribution)); } catch (e) {} }

  function sourceName() {
    var s = (attribution.utm_source || '').toLowerCase();
    if (attribution.fbclid || /facebook|fb|instagram|ig|meta/.test(s)) return 'אתר מיתר — פייסבוק';
    if (attribution.gclid || /google/.test(s)) return 'אתר מיתר — גוגל';
    if (s) return 'אתר מיתר — ' + attribution.utm_source;
    return 'אתר מיתר';
  }

  // ===== forms =====
  function setStatus(form, text, isError) {
    var box = form.querySelector('.form-status');
    if (!box) { box = document.createElement('p'); box.className = 'form-status'; box.setAttribute('role', 'status'); form.appendChild(box); }
    box.textContent = text;
    box.classList.toggle('is-error', !!isError);
  }

  function failMessage(form) {
    var box = form.querySelector('.form-status') || document.createElement('p');
    box.className = 'form-status is-error';
    box.innerHTML = 'משהו השתבש בשליחה. אפשר לפנות אלינו ישירות: <a href="tel:' + CONFIG.PHONE + '">' + CONFIG.PHONE_DISPLAY + '</a> או <a href="' + CONFIG.WHATSAPP + '" target="_blank" rel="noopener">בוואטסאפ</a>';
    form.appendChild(box);
  }

  function handleSubmit(e) {
    var form = e.currentTarget;
    e.preventDefault();
    if (form.dataset.sending === '1') return;
    var phoneInput = form.querySelector('[name=phone]');
    if (phoneInput && phoneInput.value.replace(/\D/g, '').length < 9) {
      setStatus(form, 'נא להזין מספר טלפון תקין', true);
      phoneInput.focus();
      return;
    }
    var data = {};
    new FormData(form).forEach(function (v, k) { data[k] = v; });
    var checkbox = form.querySelector('[name=consent]');
    if (checkbox) data.consent = checkbox.checked ? 'true' : 'false';
    data.project = data.project || form.dataset.project || '';
    data.form = form.dataset.form || data.project || document.title;
    data.page = location.href.split('#')[0];
    data.source = form.dataset.source || sourceName();
    TRACK_KEYS.forEach(function (k) { if (attribution[k]) data[k] = attribution[k]; });
    if (attribution.referrer) data.referrer = attribution.referrer;
    if (attribution.utm_campaign) data.campaign = attribution.utm_campaign;

    form.dataset.sending = '1';
    var btn = form.querySelector('[type=submit]');
    if (btn) { btn.disabled = true; btn.dataset.label = btn.textContent; btn.textContent = 'שולח…'; }
    setStatus(form, '');

    fetch(CONFIG.ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return { ok: r.ok && j.ok !== false, error: j.error }; }); })
      .then(function (res) {
        if (!res.ok) throw new Error(res.error || 'failed');
        track('generate_lead', { form: data.form, project: data.project });
        try { sessionStorage.setItem('meitar-lead', JSON.stringify({ name: (data.name || '').split(' ')[0], project: data.project })); } catch (err) {}
        location.href = CONFIG.THANK_YOU + (data.project ? '?p=' + encodeURIComponent(data.project) : '');
      })
      .catch(function () {
        form.dataset.sending = '';
        if (btn) { btn.disabled = false; btn.textContent = btn.dataset.label; }
        failMessage(form);
      });
  }

  // ===== the lead box placed after each project: <div class="lead-box" data-project="..." data-title="..."></div> =====
  var formCount = 0;
  function leadFormHTML(opts) {
    var n = ++formCount;
    return '' +
      '<form class="lead-form" data-lead-form data-project="' + (opts.project || '') + '" data-form="' + (opts.form || '') + '" novalidate>' +
        '<div class="lead-fields">' +
          '<label class="sr-only" for="lf-name-' + n + '">שם מלא</label>' +
          '<input id="lf-name-' + n + '" name="name" type="text" placeholder="שם מלא" autocomplete="name" required>' +
          '<label class="sr-only" for="lf-phone-' + n + '">טלפון</label>' +
          '<input id="lf-phone-' + n + '" name="phone" type="tel" inputmode="tel" placeholder="טלפון נייד" autocomplete="tel" required>' +
          '<button type="submit" class="btn btn-cta">' + (opts.button || 'שלחו לי את תיק ההשקעה') + '</button>' +
        '</div>' +
        '<input type="text" name="website" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true">' +
        '<label class="consent-row"><input type="checkbox" name="consent"> אני מאשר/ת קבלת עדכונים ודיוור מקבוצת מיתר</label>' +
      '</form>';
  }
  window.meitarLeadFormHTML = leadFormHTML;

  // ===== mobile action bar =====
  function actionBar() {
    if (document.querySelector('.mobile-cta-bar')) return;
    var bar = document.createElement('div');
    bar.className = 'mobile-cta-bar';
    bar.innerHTML =
      '<a href="tel:' + CONFIG.PHONE + '" data-track="contact" data-channel="phone"><span aria-hidden="true">📞</span>התקשרו</a>' +
      '<a href="' + CONFIG.WHATSAPP + '" target="_blank" rel="noopener" data-track="contact" data-channel="whatsapp"><span aria-hidden="true">💬</span>וואטסאפ</a>' +
      '<a href="#" class="is-cta" data-open-popup><span aria-hidden="true">📄</span>קבלו תיק השקעה</a>';
    document.body.appendChild(bar);
    document.body.classList.add('has-mobile-bar');
  }

  // ===== popup: opens on leaving intent (desktop), or from any [data-open-popup] =====
  var popup;
  function buildPopup() {
    popup = document.createElement('div');
    popup.className = 'lead-popup';
    popup.setAttribute('role', 'dialog');
    popup.setAttribute('aria-modal', 'true');
    popup.setAttribute('aria-labelledby', 'lead-popup-title');
    popup.hidden = true;
    var proj = document.body.dataset.project || '';
    popup.innerHTML =
      '<div class="lead-popup-card">' +
        '<button type="button" class="lead-popup-close" aria-label="סגירה">✕</button>' +
        '<span class="eyebrow">ללא עלות וללא התחייבות</span>' +
        '<h2 id="lead-popup-title">קבלו את תיק ההשקעה המלא</h2>' +
        '<p>שמאות לפי תקן 22, מצב תכנוני, לוחות זמנים ותחשיב לדוגמה. יועץ השקעות יחזור אליכם לשיחה קצרה.</p>' +
        leadFormHTML({ project: proj, form: 'חלון קופץ', button: 'שלחו לי את התיק' }) +
      '</div>';
    document.body.appendChild(popup);
    popup.addEventListener('click', function (e) { if (e.target === popup || e.target.closest('.lead-popup-close')) closePopup(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && popup && !popup.hidden) closePopup(); });
    wireForms(popup);
  }
  var lastFocus;
  function openPopup(reason) {
    if (!popup) buildPopup();
    popup.querySelector('#lead-popup-title').textContent = reason === 'exit' ? 'רגע לפני שהולכים — קבלו את תיק ההשקעה המלא' : 'קבלו את תיק ההשקעה המלא';
    lastFocus = document.activeElement;
    popup.hidden = false;
    document.documentElement.classList.add('popup-open');
    var first = popup.querySelector('input');
    if (first) setTimeout(function () { first.focus(); }, 50);
    track('view_lead_magnet', { place: 'popup' });
  }
  function closePopup() {
    popup.hidden = true;
    document.documentElement.classList.remove('popup-open');
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  window.meitarOpenPopup = openPopup;

  function exitIntent() {
    if (document.body.dataset.noPopup !== undefined) return;
    var shown = false;
    try { shown = sessionStorage.getItem('meitar-popup') === '1'; } catch (e) {}
    if (shown || !window.matchMedia('(min-width: 861px)').matches) return;
    var armed = false;
    setTimeout(function () { armed = true; }, 12000); // not in the first seconds of the visit
    document.addEventListener('mouseout', function onOut(e) {
      if (!armed || e.relatedTarget || e.clientY > 8) return;
      document.removeEventListener('mouseout', onOut);
      try { sessionStorage.setItem('meitar-popup', '1'); } catch (err) {}
      openPopup('exit');
    });
  }

  // ===== count-up numbers: <span data-count="4.7" data-decimals="1">4.7</span> =====
  function counters() {
    var els = document.querySelectorAll('[data-count]');
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!els.length || reduce || !('IntersectionObserver' in window)) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        io.unobserve(en.target);
        var el = en.target, end = parseFloat(el.dataset.count), dec = parseInt(el.dataset.decimals || '0', 10);
        if (!isFinite(end)) return; // keep the number written in the HTML
        var start = performance.now(), dur = 1400;
        (function step(now) {
          var t = Math.min(1, (now - start) / dur), eased = 1 - Math.pow(1 - t, 3);
          el.textContent = (end * eased).toLocaleString('he-IL', { minimumFractionDigits: dec, maximumFractionDigits: dec });
          if (t < 1) requestAnimationFrame(step);
        })(start);
      });
    }, { threshold: 0.4 });
    els.forEach(function (el) { io.observe(el); });
  }

  function wireForms(root) {
    (root || document).querySelectorAll('form[data-lead-form]').forEach(function (f) {
      if (f.dataset.wired) return;
      f.dataset.wired = '1';
      f.setAttribute('novalidate', '');
      f.addEventListener('submit', handleSubmit);
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('.lead-box[data-project]').forEach(function (box) {
      var slot = box.querySelector('.lead-box-form');
      if (slot) slot.innerHTML = leadFormHTML({ project: box.dataset.project, form: box.dataset.form || box.dataset.project, button: box.dataset.button });
    });
    wireForms();
    actionBar();
    exitIntent();
    counters();
    document.addEventListener('click', function (e) {
      var opener = e.target.closest('[data-open-popup]');
      if (opener) { e.preventDefault(); openPopup(); return; }
      var t = e.target.closest('[data-track]');
      if (t) track(t.dataset.track, { channel: t.dataset.channel || '' });
      var tel = e.target.closest('a[href^="tel:"], a[href*="wa.link"], a[href*="wa.me"]');
      if (tel && !t) track('contact', { channel: tel.href.indexOf('tel:') === 0 ? 'phone' : 'whatsapp' });
    });
  });
})();
