(function () {
  var figures = {};
  window.hairline = function (figure) {
    figures[figure.name] = figure;
  };

  function readoutFor(stage) {
    var node = stage;
    while (node && node.tagName !== 'FIGURE') node = node.parentNode;
    if (!node || !node.querySelector) return null;
    return node.querySelector('[data-hl-read]');
  }

  window.hlMount = function () {
    if (!window.HL || !HL.inject) return;
    HL.inject(document);
    var nodes = document.querySelectorAll('[data-hl]');
    var i;
    for (i = 0; i < nodes.length; i++) {
      var stage = nodes[i];
      if (stage.getAttribute('data-hl-ready')) continue;
      var figure = figures[stage.getAttribute('data-hl')];
      if (!figure) continue;
      stage.setAttribute('data-hl-ready', '1');
      stage.setAttribute('data-hairline', figure.name);
      var side =
        stage.parentNode &&
        stage.parentNode.parentNode &&
        String(stage.parentNode.parentNode.className).indexOf('hl-fig--side') >= 0;
      HL.mk(
        'svg',
        { viewBox: side ? '-40 -32 480 384' : '0 0 400 320', focusable: 'false', 'aria-hidden': 'true' },
        stage,
      );
      var out = readoutFor(stage);
      var text = '';
      var read = {};
      Object.defineProperty(read, 'textContent', {
        get: function () {
          return text;
        },
        set: function (value) {
          text = value == null ? '' : String(value);
          if (out) out.textContent = text === 'rest' ? '静止' : text;
        },
      });
      try {
        figure.mount({ stage: stage, svg: stage.querySelector('svg'), read: read }, figure.range[1]);
      } catch (err) {
        if (out) out.textContent = '静止';
        continue;
      }
      if (figure.tour && HL.tour) HL.tour(stage, figure.tour);
    }
  };
})();
