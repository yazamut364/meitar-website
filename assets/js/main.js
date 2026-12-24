// Measurement helper: pushes to dataLayer (GTM), GA4 and the Meta Pixel when present.
function track(name, params) {
  params = params || {};
  try {
    (window.dataLayer = window.dataLayer || []).push(Object.assign({ event: name }, params));
    if (window.gtag && !window.google_tag_manager) window.gtag('event', name, params);
    if (window.fbq) {
      if (name === 'lead_submit') window.fbq('track', 'Lead', params);
      else if (name === 'whatsapp_click' || name === 'phone_click') window.fbq('track', 'Contact', params);
      else window.fbq('trackCustom', name, params);
    }
  } catch (e) {}
}
document.addEventListener('click', function (e) {
  var a = e.target.closest && e.target.closest('a[href]');
  if (!a) return;
  var h = a.getAttribute('href');
  if (/wa\.me|whatsapp/.test(h)) track('whatsapp_click', { page: location.pathname });
  else if (h.indexOf('tel:') === 0) track('phone_click', { page: location.pathname });
  else if (h.indexOf('mailto:') === 0) track('email_click', { page: location.pathname });
});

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
      // Extra fields (e.g. the land-review form) are folded into the message
      var extra = [];
      form.querySelectorAll('[data-label]').forEach(function (el) {
        if (el.value.trim()) extra.push(el.dataset.label + ': ' + el.value.trim());
        delete data[el.name];
      });
      if (extra.length) data.message = extra.join('\n') + (data.message ? '\n\n' + data.message : '');
      var params = new URLSearchParams(location.search);
      ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'].forEach(function (k) { if (params.get(k)) data[k] = params.get(k); });
      // Two routes, in parallel: the server sends the lead to the CRM (/api/lead), and the browser emails it to
      // Dror through FormSubmit (it accepts browser submissions only, and can take ~25s to answer).
      function showFallback() {
          // Delivery failed: never lose the lead. Offer a one-tap WhatsApp message with the details already filled in.
          var lines = ['שלום, השארתי פרטים באתר:', 'שם: ' + (data.name || ''), 'טלפון: ' + (data.phone || '')];
          if (data.email) lines.push('דוא״ל: ' + data.email);
          if (data.project) lines.push('נושא: ' + data.project);
          if (data.message) lines.push('', data.message);
          var wa = 'https://wa.me/972522353744?text=' + encodeURIComponent(lines.join('\n'));
          var mail = 'mailto:' + (form.dataset.mailto || 'dror@meitargroup.co.il') + '?subject=' + encodeURIComponent(form.dataset.mailSubject || 'פנייה מהאתר') + '&body=' + encodeURIComponent(lines.join('\n'));
          status.innerHTML = 'לא הצלחנו לשלוח את הטופס. כדי שהפרטים יגיעו אלינו מיד: <a class="btn btn-gold form-wa" href="' + wa + '" target="_blank" rel="noopener">שליחת הפרטים בוואטסאפ</a> <span class="form-alt">או <a href="' + mail + '">במייל</a>, או בטלפון <a href="tel:+972522353744" dir="ltr">052-235-3744</a>.</span>';
          status.classList.add('err');
          track('lead_failed', { form_source: data.source || '', page: location.pathname });
      }
      var crm = fetch('/api/lead', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
        .then(function (r) { if (!r.ok) throw new Error(r.status); return 'crm'; });
      var L = { name: 'שם', phone: 'טלפון', email: 'דוא״ל', project: 'נושא / פרויקט', message: 'הודעה', source: 'מקור', page: 'עמוד', utm_source: 'utm_source', utm_medium: 'utm_medium', utm_campaign: 'utm_campaign' };
      var fs = { _subject: 'ליד חדש מהאתר: ' + data.name + (data.project ? ' — ' + data.project : ''), _template: 'table', _captcha: 'false' };
      Object.keys(L).forEach(function (k) { if (data[k]) fs[L[k]] = data[k]; });
      if (data.email) fs._replyto = data.email;
      var mail = fetch('https://formsubmit.co/ajax/dror@meitargroup.co.il', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(fs) })
        .then(function (r) { return r.json(); }).then(function (j) { if (String(j.success) !== 'true') throw new Error('formsubmit'); return 'mail'; });
      var anyOk = function (ps) { return new Promise(function (res, rej) { var n = ps.length; ps.forEach(function (p) { p.then(res, function () { if (--n === 0) rej(new Error('none')); }); }); }); };
      // The details reach FormSubmit within a couple of seconds; its answer can take a minute. Thank the visitor
      // once the email request has been in flight for 4s without an error, and correct the message if it fails later.
      var mailFailed = false; mail.catch(function () { mailFailed = true; });
      var inFlight = new Promise(function (res, rej) { setTimeout(function () { mailFailed ? rej(new Error('mail')) : res('sent'); }, 4000); });
      var late = function () {
        anyOk([crm, mail]).catch(function () { status.className = 'form-status'; showFallback(); });
      };
      anyOk([crm, mail, inFlight])
        .then(function (via) { if (via === 'sent') late(); return via; })
        .then(function () {
          form.reset();
          if (pageField) pageField.value = location.pathname;
          status.textContent = 'תודה, הפרטים התקבלו. נחזור אליכם בהקדם.';
          status.classList.add('ok');
          track('lead_submit', { form_source: data.source || '', page: location.pathname });
        })
        .catch(function () { showFallback(); })
        .then(function () { btn.disabled = false; });
    });
  });

  // Financing benefit calculator
  document.querySelectorAll('[data-finance-calc]').forEach(function (box) {
    var f = function (n) { return box.querySelector('[name=' + n + ']'); };
    var fmt = function (x) { return Math.round(x).toLocaleString('he-IL') + ' ש״ח'; };
    var out = function (k, v) { box.querySelector('[data-out=' + k + ']').textContent = v; };
    function calc() {
      var price = parseFloat(f('price').value.replace(/[^\d.]/g, '')) || 0;
      var pct = +f('pct').value, months = +f('months').value;
      var rate = (+f('rate').value || 0) / 100, cpi = (+f('cpi').value || 0) / 100;
      f('pctOut').value = pct + '%'; f('monthsOut').value = months;
      var loan = price * pct / 100;
      var i = ((1 + rate) * (1 + cpi) - 1) / 12;
      var alt = i > 0 ? loan * i / (1 - Math.pow(1 + i, -months)) : loan / months;
      out('loan', fmt(loan)); out('monthly', fmt(loan / months));
      out('altMonthly', fmt(alt)); out('saving', fmt(alt * months - loan));
    }
    var used = false;
    box.addEventListener('input', function () { calc(); if (!used) { used = true; track('calculator_use', { page: location.pathname }); } });
    f('price').addEventListener('blur', function () {
      var v = parseFloat(this.value.replace(/[^\d.]/g, '')) || 0; this.value = v.toLocaleString('he-IL');
    });
    calc();
  });
});
