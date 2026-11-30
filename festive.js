/* Azlon festive theme. Switches itself off after the end date. */
(function () {
  var END = new Date('2027-01-02T23:59:59+03:00');
  if (new Date() > END) return;
  // Browser tab icon: Santa hat for the season only.
  Array.prototype.forEach.call(document.querySelectorAll('link[rel="icon"]'), function (old) { old.parentNode.removeChild(old); });
  [['favicon-festive.svg', 'image/svg+xml'], ['favicon-festive-32.png', 'image/png', '32x32']].forEach(function (f) {
    var link = document.createElement('link'); link.rel = 'icon'; link.href = f[0]; link.type = f[1];
    if (f[2]) link.setAttribute('sizes', f[2]);
    document.head.appendChild(link);
  });

  function el(tag, cls, html) { var e = document.createElement(tag); e.className = cls; if (html) e.innerHTML = html; return e; }
  function santa(src, cls) { var i = el('img', 'fz-santa ' + cls); i.src = src; i.alt = ''; return i; }

  var hero = document.getElementById('home');
  var host = hero || document.querySelector('body > section');
  if (host) {
    host.style.position = 'relative';
    var snow = el('div', 'fz-snow');
    for (var s = 0; s < 18; s++) {
      var f = el('span', '', '&#10052;');
      f.style.left = (s * 5.7 + 2) + '%'; f.style.fontSize = (9 + s % 4 * 3) + 'px';
      f.style.animationDuration = (11 + s % 5 * 2) + 's'; f.style.animationDelay = -(s * 1.7) + 's';
      snow.appendChild(f);
    }
    host.appendChild(snow);
    var banner = el('picture', 'fz-banner',
      '<source media="(max-width: 640px)" srcset="banner-phone.webp" width="1060" height="444">' +
      '<img src="banner-wide.webp" width="2272" height="464" alt="Wishing you a joyful festive season from Azlon Limited">');
    host.insertBefore(banner, host.firstChild);
    var measure = function () { host.style.setProperty('--fz-banner', banner.querySelector('img').offsetHeight + 'px'); };
    banner.querySelector('img').addEventListener('load', measure); window.addEventListener('resize', measure); measure();
  }
  if (hero) {
    hero.classList.add('fz-hero');
    hero.appendChild(santa('santa-left.webp', 'fz-santa-left'));
  }
  document.body.appendChild(santa('santa-right.webp', 'fz-santa-right'));

  // Header and logo. HEADER_STYLE is 'light' or 'night'.
  var HEADER_STYLE = 'night';
  var header = document.querySelector('header');
  var brand = header && header.querySelector('a.group');
  if (brand) {
    header.classList.add('fz-header');
    if (HEADER_STYLE === 'night') header.classList.add('fz-night');
    var mark = brand.firstElementChild;
    mark.classList.add('fz-logo');
    var hatImg = el('img', 'fz-hat'); hatImg.src = 'santa-hat.svg'; hatImg.alt = ''; mark.appendChild(hatImg);
    var title = brand.querySelector('span');
    if (title) title.classList.add('fz-title');
  }

})();
