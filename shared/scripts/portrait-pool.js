(function () {
  'use strict';

  var scriptEl = document.currentScript;

  function detectBase() {
    var src = (scriptEl && scriptEl.getAttribute('src')) || '';
    var normalized = src.replace(/\\/g, '/');
    var marker = 'shared/scripts/portrait-pool.js';
    var index = normalized.indexOf(marker);
    return index >= 0 ? normalized.slice(0, index) : '';
  }

  var BASE = detectBase();

  var COLORS = [
    ['#0f2137', '#f2c14e'],
    ['#12372a', '#d8f3dc'],
    ['#3a0ca3', '#e0aaff'],
    ['#7f1d1d', '#fee2e2'],
    ['#0b4f6c', '#bde0fe'],
    ['#4a3b1f', '#ffe8a3']
  ];

  function hash(value) {
    var result = 0;
    var text = String(value || '');
    for (var index = 0; index < text.length; index += 1) {
      result = ((result << 5) - result) + text.charCodeAt(index);
      result |= 0;
    }
    return result >>> 0;
  }

  function escapeXml(value) {
    return String(value).replace(/[&<>"']/g, function (character) {
      return {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
      }[character];
    });
  }

  function initials(value) {
    var words = String(value || '').trim().split(/\s+/).filter(Boolean);
    if (!words.length) return 'E';
    if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
    return (words[0].charAt(0) + words[words.length - 1].charAt(0)).toUpperCase();
  }

  function avatar(name, variant) {
    var seed = String(name || '') + '|' + String(variant || 'person');
    var colors = COLORS[hash(seed) % COLORS.length];
    var background = colors[0];
    var foreground = colors[1];
    var label = initials(name);
    var fontSize = label.length > 1 ? 54 : 64;

    var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160" viewBox="0 0 160 160" role="img">' +
      '<rect width="160" height="160" fill="' + background + '"/>' +
      '<circle cx="80" cy="80" r="62" fill="' + foreground + '" opacity="0.12"/>' +
      '<circle cx="80" cy="80" r="46" fill="none" stroke="' + foreground + '" stroke-opacity="0.2" stroke-width="2"/>' +
      '<text x="80" y="84" text-anchor="middle" dominant-baseline="middle" ' +
        'font-family="Arial, Helvetica, sans-serif" font-size="' + fontSize + '" font-weight="700" ' +
        'letter-spacing="1" fill="' + foreground + '">' + escapeXml(label) + '</text>' +
    '</svg>';

    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }

  function make(variant) {
    return function (name) {
      return avatar(name, variant);
    };
  }

  window.EthanPortraits = {
    base: BASE,
    person: make('person'),
    learner: make('learner'),
    staff: make('staff'),
    player: make('player'),
    team: make('team'),
    club: make('club'),
    classPhoto: make('class'),
    event: make('event'),
    house: make('house'),
    school: make('school')
  };
})();
