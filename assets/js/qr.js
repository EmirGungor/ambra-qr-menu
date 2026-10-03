/*
 * Yuvarlatılmış modüllü, markaya uygun QR kod üretici (SVG).
 * qrcode-generator kütüphanesinin matrisini kullanır, çizimi kendisi yapar.
 */
(function () {
  'use strict';

  function rr(x, y, w, h, r) {
    return 'M' + (x + r) + ',' + y +
      'h' + (w - 2 * r) + 'a' + r + ',' + r + ' 0 0 1 ' + r + ',' + r +
      'v' + (h - 2 * r) + 'a' + r + ',' + r + ' 0 0 1 ' + (-r) + ',' + r +
      'h' + (2 * r - w) + 'a' + r + ',' + r + ' 0 0 1 ' + (-r) + ',' + (-r) +
      'v' + (2 * r - h) + 'a' + r + ',' + r + ' 0 0 1 ' + r + ',' + (-r) + 'z';
  }

  window.makeQR = function (text, opt) {
    opt = opt || {};
    var fg = opt.fg || '#1e1712';
    var eye = opt.eye || fg;
    var bg = opt.bg || null;
    var margin = opt.margin == null ? 2 : opt.margin;

    var qr = window.qrcode(0, opt.ecl || 'M');
    qr.addData(text);
    qr.make();

    var n = qr.getModuleCount();
    var size = n + margin * 2;
    var inFinder = function (r, c) {
      return (r < 7 && c < 7) || (r < 7 && c >= n - 7) || (r >= n - 7 && c < 7);
    };

    var dots = '';
    for (var r = 0; r < n; r++) {
      for (var c = 0; c < n; c++) {
        if (!qr.isDark(r, c) || inFinder(r, c)) continue;
        dots += rr(c + margin + .04, r + margin + .04, .92, .92, .3);
      }
    }

    var eyes = '';
    [[0, 0], [n - 7, 0], [0, n - 7]].forEach(function (p) {
      var x = p[0] + margin, y = p[1] + margin;
      eyes += rr(x, y, 7, 7, 2.2) + rr(x + 1, y + 1, 5, 5, 1.5) + rr(x + 2, y + 2, 3, 3, 1);
    });

    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + size + ' ' + size + '" shape-rendering="geometricPrecision" aria-hidden="true">' +
      (bg ? '<rect width="' + size + '" height="' + size + '" rx="2" fill="' + bg + '"/>' : '') +
      '<path fill="' + fg + '" d="' + dots + '"/>' +
      '<path fill="' + eye + '" fill-rule="evenodd" d="' + eyes + '"/>' +
      '</svg>';
  };
})();
