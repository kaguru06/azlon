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
      // Phones: the home page uses a taller picture with the hanging bulbs above the tree.
      '<source media="(max-width: 640px)" srcset="' + (hero ? 'banner-home-phone.webp" width="925" height="705">' : 'banner-phone-sale.webp" width="1060" height="662">') +
      (hero ? '<img src="banner-home-wide.webp" width="2400" height="540" alt="Season\'s Greetings. A joyful festive season from Azlon Limited. December Festive Sale is on!">'
            : '<img src="banner-wide-sale.webp" width="2272" height="464" alt="Wishing you a joyful festive season from Azlon Limited. December Festive Sale is on!">'));
    if (hero) banner.className += ' fz-banner-home';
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

/* Twinkling lights on the festive banner. Stops with the rest of the theme. */
(function () {
  if (new Date() > new Date('2027-01-02T23:59:59+03:00')) return;
  var banner = document.querySelector('#home > .fz-banner'); if (!banner) return; // home page only
  var img = banner.querySelector('img');
  // [type, x, y, radius, surrounding colour]  0 bulb, 1 hanging lamp, 2 tree light, 3 sky star, 4 tree-top star
  var DATA = {"w":{"size":[2400,540],"p":[[0,30.0,73.0,11,[11,35,42]],[0,80.0,95.0,11,[27,59,60]],[0,130.0,97.0,11,[11,36,44]],[0,227.5,99.1,11,[11,37,45]],[0,275.0,99.5,11,[17,38,47]],[0,322.5,80.1,11,[12,36,45]],[0,412.5,78.4,11,[26,45,48]],[0,455.0,96.5,11,[12,38,47]],[0,497.5,95.4,11,[12,38,47]],[0,1466.0,74.8,11,[14,44,55]],[0,1512.0,97.2,11,[24,51,58]],[0,1558.0,106.4,11,[14,44,56]],[0,1604.0,102.4,11,[21,55,62]],[0,1698.0,103.9,11,[13,41,51]],[0,1746.0,109.3,11,[13,41,51]],[0,1794.0,101.3,11,[12,40,50]],[0,1842.0,79.9,11,[12,39,48]],[0,1938.0,80.3,11,[12,37,45]],[0,1986.0,102.1,11,[12,37,46]],[0,2034.0,110.5,11,[12,38,48]],[0,2082.0,105.5,11,[11,37,46]],[0,2178.3,102.7,11,[11,37,45]],[0,2226.7,108.6,11,[11,37,46]],[0,2275.0,104.5,11,[11,36,44]],[0,2323.3,90.6,11,[11,36,45]],[0,2371.7,66.7,11,[18,40,44]],[2,1247,260,5,[65,39,1]],[2,1253,204,5,[59,31,1]],[2,1232,342,5,[62,32,2]],[2,1118,257,5,[31,63,70]],[2,1233,237,5,[78,50,2]],[2,1266,184,5,[75,28,2]],[2,1314,339,5,[71,44,3]],[2,1210,303,5,[66,34,1]],[2,1109,214,5,[14,51,68]],[2,1300,337,5,[72,32,1]],[2,1190,393,5,[54,37,4]],[2,1290,320,5,[75,27,2]],[2,1266,346,5,[69,37,1]],[2,1304,184,5,[91,79,41]],[2,1304,312,5,[70,14,2]],[2,1292,252,5,[86,29,1]],[4,1234.0,56.0,28],[3,760,16,6],[3,540,200,6],[3,1390,150,6],[3,1420,60,6],[3,1320,300,6],[3,1540,120,6],[3,1700,230,6],[3,1980,150,6],[3,2250,230,6],[3,250,230,6],[3,120,170,6],[3,2100,300,6]]},"p":{"size":[925,705],"p":[[0,30.0,51.5,10,[41,42,2]],[0,70.0,67.0,10,[41,43,6]],[0,110.0,70.5,10,[37,40,9]],[0,187.5,72.0,10,[7,30,26]],[0,225.0,70.0,10,[1,29,29]],[0,262.5,56.0,10,[1,31,34]],[0,335.0,56.5,10,[1,22,30]],[0,370.0,71.0,10,[1,21,29]],[0,405.0,73.5,10,[1,22,29]],[0,480.0,75.5,10,[4,33,32]],[0,520.0,75.0,10,[1,27,33]],[0,560.0,62.5,10,[2,39,43]],[2,754,468,4,[55,21,1]],[2,909,550,4,[39,30,1]],[2,824,354,4,[65,29,1]],[2,784,271,4,[64,35,1]],[2,837,434,4,[61,17,2]],[2,776,351,4,[57,33,1]],[2,718,301,4,[71,40,2]],[2,859,407,4,[58,26,1]],[2,836,459,4,[77,43,2]],[2,743,366,4,[61,38,2]],[2,780,366,4,[54,33,1]],[2,721,411,4,[52,29,1]],[2,812,294,4,[79,42,2]],[2,714,431,4,[51,30,1]],[2,656,443,4,[81,56,1]],[2,889,499,4,[67,49,2]],[2,761,393,4,[57,19,1]],[2,682,479,4,[69,45,1]],[4,757.0,66.0,30],[3,60,116,5],[3,200,96,5],[3,520,91,5],[3,540,326,5],[3,880,36,5],[3,30,326,5]]}};
  var box = document.createElement('div'); box.className = 'fz-lights'; box.setAttribute('aria-hidden', 'true');
  var stage = document.createElement('div'); box.appendChild(stage); banner.appendChild(box);
  var current = '';
  function rnd(i, a, b) { var v = Math.sin(i * 91.7 + 13.1) * 43758.5; return a + (v - Math.floor(v)) * (b - a); }
  function fill(key) {
    stage.innerHTML = '';
    var set = DATA[key], W = set.size[0], H = set.size[1];
    set.p.forEach(function (p, i) {
      var type = p[0], dot = document.createElement('span');
      dot.className = 'fz-l fz-l' + type;
      dot.style.left = (p[1] / W * 100) + '%'; dot.style.top = (p[2] / H * 100) + '%';
      dot.style.width = (p[3] * 2 / W * 100) + '%';
      // String bulbs blink in three alternating groups, the rest at their own pace.
      var time = type < 2 ? 4.2 : type === 4 ? 4.8 : rnd(i, 3.5, 6.2);
      var delay = type < 2 ? -(i % 3) * 1.4 : -rnd(i + 7, 0, 6.2);
      dot.style.setProperty('--t', time + 's'); dot.style.setProperty('--d', delay + 's');
      if (p[4]) dot.style.setProperty('--c', p[4].join(','));
      dot.innerHTML = (p[4] ? '<b></b>' : '') + '<i></i><u></u>';
      stage.appendChild(dot);
    });
  }
  function place() {
    var bw = img.offsetWidth, bh = img.offsetHeight; if (!bw || !bh) return;
    var key = (img.currentSrc || img.src).indexOf('phone') > -1 ? 'p' : 'w';
    if (key !== current) { current = key; fill(key); }
    var W = DATA[key].size[0], H = DATA[key].size[1], k = Math.max(bw / W, bh / H);
    var pos = getComputedStyle(img).objectFit === 'cover' ? 0.35 : 0.5;
    box.style.cssText = 'left:' + img.offsetLeft + 'px;top:' + img.offsetTop + 'px;width:' + bw + 'px;height:' + bh + 'px';
    stage.style.cssText = 'position:absolute;width:' + W * k + 'px;height:' + H * k + 'px;left:' + (bw - W * k) / 2 + 'px;top:' + (bh - H * k) * pos + 'px';
  }
  img.addEventListener('load', place); window.addEventListener('resize', place); place();
})();
