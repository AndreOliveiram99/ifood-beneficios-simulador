/* =========================================================================
   IMAGENS — enquanto o André não gera as fotos, cada .media mostra um marcador
   com o nome do arquivo esperado (site/img/...). Quando o arquivo existir,
   a foto aparece sozinha, sem mexer no código.
   ========================================================================= */
(function () {
  'use strict';
  function check(img) {
    var fig = img.closest('.media');
    if (!fig) return;
    function miss() { fig.classList.add('is-missing'); img.hidden = true; }
    if (img.complete && img.naturalWidth === 0) miss();
    img.addEventListener('error', miss, { once: true });
  }
  window.Media = {
    scan: function (root) { Array.prototype.forEach.call((root || document).querySelectorAll('.media img'), check); },
    html: function (file, slot, extraClass) {
      return '<figure class="media' + (extraClass ? ' ' + extraClass : '') + '" aria-hidden="true">' +
        '<img src="img/' + file + '.jpg" alt="" loading="lazy">' +
        '<figcaption class="media-ph"><b>' + slot + '</b>img/' + file + '.jpg</figcaption></figure>';
    }
  };
  window.Media.scan();
})();
