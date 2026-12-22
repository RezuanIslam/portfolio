(function () {
  var b = document.getElementById('menu-btn'), n = document.getElementById('primary-nav');
  if (!b || !n) return;
  b.addEventListener('click', function () {
    var o = n.classList.toggle('open');
    b.setAttribute('aria-expanded', String(o));
  });
})();
