(function () {
  'use strict';

  /* Tahun hak cipta */
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  /* Menu mudah alih */
  var btn = document.getElementById('menuBtn');
  var nav = document.getElementById('nav');
  function setMenu(open) {
    nav.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu');
  }
  btn.addEventListener('click', function () {
    setMenu(btn.getAttribute('aria-expanded') !== 'true');
  });
  nav.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') setMenu(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') setMenu(false);
  });

  /* Serlahkan pautan menu mengikut bahagian yang dilihat */
  var links = nav.querySelectorAll('a');
  var sections = document.querySelectorAll('[data-nav]');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        links.forEach(function (a) {
          a.classList.toggle('active', a.getAttribute('href'] === '#' + en.target.id);
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(function (s) { io.observe(s); });
  }

  /* Animasi taip pada terminal (sekali sahaja semasa halaman dibuka) */
  var term = document.getElementById('term');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!term || reduce) return;

  var lines = Array.prototype.map.call(term.querySelectorAll('span'), function (s) {
    return { cls: s.className, text: s.textContent };
  });
  term.innerHTML = '';
  var caret = document.createElement('span');
  caret.className = 'caret';
  term.appendChild(caret);

  var li = 0;
  function nextLine() {
    if (li >= lines.length) return;
    var line = lines[li++];
    var el = document.createElement('span');
    el.className = line.cls;
    term.insertBefore(el, caret);
    var i = 0;
    var speed = line.cls === 'cmd' ? 22 : 8;
    (function type() {
      el.textContent = line.text.slice(0, ++i);
      if (i < line.text.length) return setTimeout(type, speed);
      term.insertBefore(document.createTextNode('\n'), caret);
      setTimeout(nextLine, line.cls === 'cmd' ? 260 : 380);
    })();
  }
  setTimeout(nextLine, 500);
})();