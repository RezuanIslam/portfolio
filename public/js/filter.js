(function () {
  var buttons = document.querySelectorAll('.filters button');
  buttons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var t = btn.dataset.theme;
      buttons.forEach(function (b) { b.setAttribute('aria-pressed', String(b === btn)); });
      document.querySelectorAll('#pub-list .pub').forEach(function (a) { a.hidden = t !== 'all' && a.dataset.theme !== t; });
    });
  });
})();
