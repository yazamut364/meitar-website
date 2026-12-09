document.addEventListener('DOMContentLoaded', function () {
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.main-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      nav.classList.toggle('open');
    });
  }

  var detailsToggles = document.querySelectorAll('.details-toggle');
  detailsToggles.forEach(function (detailsToggle) {
    var detailsWrapper = document.getElementById(detailsToggle.getAttribute('aria-controls'));
    var projectName = detailsToggle.getAttribute('data-project') || '';
    if (!detailsWrapper) return;
    detailsToggle.addEventListener('click', function () {
      var isOpen = detailsWrapper.classList.toggle('open');
      detailsToggle.textContent = isOpen
        ? 'הסתר פרטים על ' + projectName
        : 'לפרטים נוספים על ' + projectName + ' לחץ כאן';
      detailsToggle.setAttribute('aria-expanded', isOpen);
      if (!isOpen) {
        detailsToggle.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });
  });

  var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var staggerSelectors = '.card-grid, .listing-grid, .markets-grid, .team-grid, .news-grid, .stat-row';
  var singleSelectors = '.section > .container > h2, .timeline-step, .table-scroll, .section .container > img';

  document.querySelectorAll(staggerSelectors).forEach(function (el) {
    if (!el.closest('.hero')) el.classList.add('reveal-stagger');
  });
  document.querySelectorAll(singleSelectors).forEach(function (el) {
    if (!el.closest('.hero')) el.classList.add('reveal');
  });

  var revealEls = document.querySelectorAll('.reveal, .reveal-stagger');

  if (reducedMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach(function (el) { el.classList.add('in-view'); });
  } else {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });

    revealEls.forEach(function (el) { revealObserver.observe(el); });
  }
});
