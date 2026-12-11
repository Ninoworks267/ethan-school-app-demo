(function () {
  'use strict';

  var scriptEl = document.currentScript;

  function detectBase() {
    var src = (scriptEl && scriptEl.getAttribute('src')) || '';
    var normalized = src.replace(/\\/g, '/');
    var marker = 'shared/scripts/nav.js';
    var index = normalized.indexOf(marker);
    return index >= 0 ? normalized.slice(0, index) : '';
  }

  var DEFAULT_BASE = detectBase();

  var VARIANTS = {
    public: [
      { label: 'Home', href: 'index.html' },
      { label: 'View Schools', href: 'public/pages/schools.html' },
      { label: 'Shamisai', href: 'public/pages/shamisai.html' },
      { label: 'School Arena', href: 'public/pages/school-arena.html' },
      { label: 'Fixtures', href: 'public/pages/fixture-planner.html' },
      { label: 'Clubs & Teams', href: 'public/pages/clubs-sports-teams-signup.html' },
      { label: 'View Demo', href: 'demo/index.html' }
    ],
    private: [
      { label: 'Home', href: 'index.html' },
      { label: 'Demo Hub', href: 'demo/index.html' },
      { label: 'School Houses', href: 'private/portals/school-houses.html' },
      { label: 'All Screens', href: 'tools/all-screens.html' },
      { label: 'Public Site', href: 'public/pages/schools.html' }
    ]
  };

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, function (character) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[character];
    });
  }

  function isCurrent(base, href) {
    try {
      var target = new URL(base + href, window.location.href);
      var normalize = function (pathname) {
        return pathname.replace(/\/index\.html$/, '/').replace(/\/+$/, '').toLowerCase();
      };
      return normalize(target.pathname) === normalize(window.location.pathname);
    } catch (error) {
      return false;
    }
  }

  function renderNav(element) {
    var variant = element.getAttribute('data-variant') === 'private' ? 'private' : 'public';
    var base = element.hasAttribute('data-base') ? element.getAttribute('data-base') : DEFAULT_BASE;
    var links = VARIANTS[variant] || VARIANTS.public;

    var linkMarkup = links.map(function (link) {
      var current = isCurrent(base, link.href);
      return '<a href="' + escapeHtml(base + link.href) + '"' +
        (current ? ' aria-current="page"' : '') + '>' +
        escapeHtml(link.label) + '</a>';
    }).join('');

    element.innerHTML =
      '<header class="site-header">' +
        '<div class="container site-header__inner">' +
          '<a class="brand" href="' + escapeHtml(base + 'index.html') + '">' +
            '<span class="brand__mark" aria-hidden="true">E</span>' +
            '<span class="brand__text"><strong>Ethan English Medium</strong><small>School App</small></span>' +
          '</a>' +
          '<nav class="site-nav" aria-label="Primary">' + linkMarkup + '</nav>' +
        '</div>' +
      '</header>';
  }

  function renderBreadcrumb(element, items) {
    var list = (items || []).map(function (item) {
      var content = item.href
        ? '<a href="' + escapeHtml(item.href) + '">' + escapeHtml(item.label) + '</a>'
        : '<span aria-current="page">' + escapeHtml(item.label) + '</span>';
      return '<li>' + content + '</li>';
    }).join('');
    element.innerHTML = '<nav class="breadcrumb" aria-label="Breadcrumb"><ol>' + list + '</ol></nav>';
  }

  function init() {
    var targets = document.querySelectorAll('[data-site-nav]');
    for (var i = 0; i < targets.length; i += 1) {
      renderNav(targets[i]);
    }
  }

  window.EthanNav = {
    render: renderNav,
    breadcrumb: renderBreadcrumb,
    base: DEFAULT_BASE
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
