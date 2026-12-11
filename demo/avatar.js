(function () {
  'use strict';

  var SKIN = ['#f3d3b8', '#e8b98f', '#d69a6a', '#b97745', '#8d5524', '#6b3f22'];
  var HAIR = ['#1c1a19', '#2f2117', '#4a2f1d', '#5b3a29', '#1f2937', '#7a4a2a'];
  var SHIRT = ['#0f2137', '#1f5d3a', '#7b2233', '#3a0ca3', '#0b4f6c', '#c8a44a', '#4b2e21'];
  var BACKGROUND = ['#e7edf4', '#e6f1ea', '#f8f0d8', '#f6e6e9', '#ede9f7', '#eef4f7'];

  function hash(value) {
    var result = 0;
    var text = String(value || 'Unknown');
    for (var index = 0; index < text.length; index += 1) {
      result = ((result << 5) - result) + text.charCodeAt(index);
      result |= 0;
    }
    return result >>> 0;
  }

  function pick(list, seed, salt) {
    return list[(seed + (salt * 37)) % list.length];
  }

  function avatar(name, size) {
    var seed = hash(name);
    var skin = pick(SKIN, seed, 1);
    var hair = pick(HAIR, seed, 2);
    var shirt = pick(SHIRT, seed, 3);
    var background = pick(BACKGROUND, seed, 4);
    var style = (seed >>> 3) % 5;
    var dimension = Number(size) || 200;

    var hairBack = '';
    var hairFront = '';
    var cap = '<path d="M56 92c0-30 19-50 44-50s44 20 44 50c-5-10-14-16-24-18-8-2-14-6-20-6s-12 4-20 6c-10 2-19 8-24 18z" fill="' + hair + '"/>';

    if (style === 0) {
      hairFront = cap;
    } else if (style === 1) {
      hairBack = '<circle cx="100" cy="70" r="48" fill="' + hair + '"/>' +
        '<circle cx="62" cy="84" r="24" fill="' + hair + '"/>' +
        '<circle cx="138" cy="84" r="24" fill="' + hair + '"/>';
      hairFront = cap;
    } else if (style === 2) {
      hairBack = '<path d="M50 92c0-34 22-56 50-56s50 22 50 56v82c-11-8-17-20-19-36-3-21-14-31-31-31s-28 10-31 31c-2 16-8 28-19 36z" fill="' + hair + '"/>';
      hairFront = cap;
    } else if (style === 3) {
      hairBack = '<circle cx="100" cy="48" r="20" fill="' + hair + '"/>';
      hairFront = cap;
    } else {
      hairFront = '<path d="M58 94c-2-32 18-52 45-52 20 0 36 10 42 27-10-4-21-5-33-3-18 3-32 12-39 28-3 7-7 9-15 9z" fill="' + hair + '"/>';
    }

    var svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="' + dimension + '" height="' + dimension + '" role="img">' +
      '<rect width="200" height="200" fill="' + background + '"/>' +
      '<circle cx="100" cy="100" r="92" fill="#ffffff" opacity="0.28"/>' +
      '<path d="M22 200c0-46 35-78 78-78s78 32 78 78z" fill="' + shirt + '"/>' +
      '<path d="M78 150l22 18 22-18" fill="none" stroke="#ffffff" stroke-opacity="0.65" stroke-width="5"/>' +
      '<rect x="84" y="116" width="32" height="44" rx="14" fill="' + skin + '"/>' +
      hairBack +
      '<circle cx="54" cy="94" r="9" fill="' + skin + '"/>' +
      '<circle cx="146" cy="94" r="9" fill="' + skin + '"/>' +
      '<circle cx="100" cy="91" r="44" fill="' + skin + '"/>' +
      hairFront +
      '<circle cx="84" cy="92" r="4" fill="#2a1b12"/>' +
      '<circle cx="116" cy="92" r="4" fill="#2a1b12"/>' +
      '<path d="M77 83q7-5 14 0" stroke="#2a1b12" stroke-width="2.4" fill="none" stroke-linecap="round"/>' +
      '<path d="M109 83q7-5 14 0" stroke="#2a1b12" stroke-width="2.4" fill="none" stroke-linecap="round"/>' +
      '<path d="M100 94q-3 7 2 10" stroke="#a86a4a" stroke-width="2.2" fill="none" stroke-linecap="round"/>' +
      '<path d="M86 108q14 12 28 0" stroke="#7a3b2e" stroke-width="3" fill="none" stroke-linecap="round"/>' +
      '</svg>';

    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }

  window.EthanDemoAvatar = avatar;
})();
