/* Tricky Pipe Loft — лоадер блока «Похожие полки»
   Подключение на товарных страницах: <script src="/pohozhie-loader.js"></script>
   Требует <div id="pohozhie-slot"></div> на странице.
   Источник: /pohozhie-polki.html (фрагмент без DOCTYPE/head).
   Лоадер сам удаляет ссылку на текущую страницу — норма, не баг. */
(function () {
  var slot = document.getElementById('pohozhie-slot');
  if (!slot) return;
  fetch('/pohozhie-polki.html')
    .then(function (r) {
      if (!r.ok) throw new Error(r.status);
      return r.text();
    })
    .then(function (html) {
      slot.innerHTML = html;
      var current = location.pathname.split('/').pop();
      var links = slot.querySelectorAll('a[href]');
      for (var i = 0; i < links.length; i++) {
        var href = links[i].getAttribute('href').split('/').pop();
        if (href === current) links[i].parentNode.removeChild(links[i]);
      }
    })
    .catch(function () {
      /* блок не критичен: страница работает без него */
    });
})();
