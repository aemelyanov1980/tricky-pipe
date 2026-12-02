/* Tricky Pipe Loft — лоадер футера
   Подключение на страницах: <script src="/footer-loader.js"></script>
   Требует <div id="footer-slot"></div> на странице.
   Источник: /footer.html (фрагмент без DOCTYPE/head).
   В футере нет ссылок на карточки — логика удаления текущей страницы не нужна. */
(function () {
  var slot = document.getElementById('footer-slot');
  if (!slot) return;
  fetch('/footer.html')
    .then(function (r) {
      if (!r.ok) throw new Error(r.status);
      return r.text();
    })
    .then(function (html) {
      slot.innerHTML = html;
    })
    .catch(function () {
      /* футер не критичен: страница работает без него */
    });
})();
