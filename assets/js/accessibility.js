(function () {
  var STORAGE_KEY = 'meitar-a11y';
  var CLASS_MAP = {
    contrast: 'a11y-high-contrast',
    grayscale: 'a11y-grayscale',
    links: 'a11y-highlight-links',
    font: 'a11y-readable-font',
    spacing: 'a11y-text-spacing',
    stop: 'a11y-stop-animations',
    cursor: 'a11y-big-cursor',
    guide: 'a11y-reading-guide'
  };

  function siteRootPrefix() {
    var scriptEl = document.currentScript || document.querySelector('script[src*="assets/js/accessibility.js"]');
    var src = scriptEl ? scriptEl.getAttribute('src') : '';
    var match = /^((?:\.\.\/)*)assets\/js\/accessibility\.js$/.exec(src || '');
    return match ? match[1] : '';
  }

  function loadSettings() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    } catch (e) {
      return {};
    }
  }

  function saveSettings(settings) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch (e) {}
  }

  var settings = loadSettings();
  var buttons = {};

  function applyFontSize() {
    document.documentElement.style.fontSize = (settings.size || 100) + '%';
  }

  function updateButtonStates() {
    Object.keys(CLASS_MAP).forEach(function (key) {
      if (buttons[key]) {
        var isActive = !!settings[key];
        buttons[key].classList.toggle('active', isActive);
        buttons[key].setAttribute('aria-pressed', String(isActive));
      }
    });
  }

  function toggleFeature(key) {
    settings[key] = !settings[key];
    document.documentElement.classList.toggle(CLASS_MAP[key], settings[key]);
    saveSettings(settings);
    updateButtonStates();
  }

  function changeFontSize(delta) {
    var size = settings.size || 100;
    size = Math.min(150, Math.max(80, size + delta));
    settings.size = size;
    applyFontSize();
    saveSettings(settings);
  }

  function resetAll() {
    settings = {};
    saveSettings(settings);
    Object.keys(CLASS_MAP).forEach(function (key) {
      document.documentElement.classList.remove(CLASS_MAP[key]);
    });
    document.documentElement.style.fontSize = '';
    updateButtonStates();
  }

  function buildFeatureButton(key, icon, label) {
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'a11y-btn';
    btn.setAttribute('aria-pressed', 'false');
    btn.innerHTML = '<span class="icon" aria-hidden="true">' + icon + '</span><span>' + label + '</span>';
    btn.addEventListener('click', function () {
      toggleFeature(key);
    });
    buttons[key] = btn;
    return btn;
  }

  function buildWidget() {
    // Skip-to-content link: the layout already renders one (to #main); add one only on pages without it
    if (!document.querySelector('.skip-link')) {
      var target = document.getElementById('main') || document.querySelector('main') || document.querySelector('header + section');
      if (target) {
        if (!target.id) target.id = 'main';
        var skip = document.createElement('a');
        skip.href = '#' + target.id;
        skip.className = 'skip-link';
        skip.textContent = 'דלג לתוכן הראשי';
        document.body.insertBefore(skip, document.body.firstChild);
      }
    }

    // Reading guide bar
    var guideBar = document.createElement('div');
    guideBar.className = 'a11y-reading-guide-bar';
    guideBar.setAttribute('aria-hidden', 'true');
    document.body.appendChild(guideBar);
    document.addEventListener('mousemove', function (e) {
      if (document.documentElement.classList.contains('a11y-reading-guide')) {
        guideBar.style.top = (e.clientY - 20) + 'px';
      }
    });

    // Toggle button
    var toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'a11y-toggle';
    toggle.setAttribute('aria-label', 'תפריט נגישות');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.innerHTML = '♿';

    // Panel
    var panel = document.createElement('div');
    panel.className = 'a11y-panel';
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-label', 'הגדרות נגישות');

    var closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'a11y-close';
    closeBtn.setAttribute('aria-label', 'סגור תפריט נגישות');
    closeBtn.innerHTML = '✕';
    panel.appendChild(closeBtn);

    var title = document.createElement('h2');
    title.textContent = 'הגדרות נגישות';
    panel.appendChild(title);

    var fontRow = document.createElement('div');
    fontRow.className = 'a11y-font-row';
    var plusBtn = document.createElement('button');
    plusBtn.type = 'button';
    plusBtn.className = 'a11y-font-btn';
    plusBtn.textContent = 'א+';
    plusBtn.setAttribute('aria-label', 'הגדל גופן');
    plusBtn.addEventListener('click', function () { changeFontSize(10); });
    var minusBtn = document.createElement('button');
    minusBtn.type = 'button';
    minusBtn.className = 'a11y-font-btn';
    minusBtn.textContent = 'א-';
    minusBtn.setAttribute('aria-label', 'הקטן גופן');
    minusBtn.addEventListener('click', function () { changeFontSize(-10); });
    fontRow.appendChild(plusBtn);
    fontRow.appendChild(minusBtn);
    panel.appendChild(fontRow);

    var grid = document.createElement('div');
    grid.className = 'a11y-grid';
    grid.appendChild(buildFeatureButton('contrast', '◐', 'ניגודיות גבוהה'));
    grid.appendChild(buildFeatureButton('grayscale', '⬤', 'גווני אפור'));
    grid.appendChild(buildFeatureButton('links', '🔗', 'הדגשת קישורים'));
    grid.appendChild(buildFeatureButton('font', 'Aa', 'פונט קריא'));
    grid.appendChild(buildFeatureButton('spacing', '↔', 'ריווח טקסט'));
    grid.appendChild(buildFeatureButton('stop', '⏸', 'עצירת אנימציה'));
    grid.appendChild(buildFeatureButton('cursor', '➜', 'סמן גדול'));
    grid.appendChild(buildFeatureButton('guide', '—', 'מדריך קריאה'));
    panel.appendChild(grid);

    var resetBtn = document.createElement('button');
    resetBtn.type = 'button';
    resetBtn.className = 'a11y-reset';
    resetBtn.textContent = 'איפוס הגדרות';
    resetBtn.addEventListener('click', resetAll);
    panel.appendChild(resetBtn);

    var statementLink = document.createElement('a');
    statementLink.href = '/accessibility/';
    statementLink.className = 'a11y-statement-link';
    statementLink.textContent = 'הצהרת נגישות';
    panel.appendChild(statementLink);

    function openPanel() {
      panel.classList.add('open');
      toggle.setAttribute('aria-expanded', 'true');
    }
    function closePanel() {
      panel.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.focus();
    }

    toggle.addEventListener('click', function () {
      if (panel.classList.contains('open')) {
        closePanel();
      } else {
        openPanel();
      }
    });
    closeBtn.addEventListener('click', closePanel);

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && panel.classList.contains('open')) {
        closePanel();
      }
    });

    document.addEventListener('click', function (e) {
      if (panel.classList.contains('open') && !panel.contains(e.target) && e.target !== toggle) {
        closePanel();
      }
    });

    document.body.appendChild(panel);
    document.body.appendChild(toggle);

    applyFontSize();
    updateButtonStates();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', buildWidget);
  } else {
    buildWidget();
  }
})();
