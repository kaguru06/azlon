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
      '<source media="(max-width: 640px)" srcset="' + (hero ? 'banner-phone-lights.webp" width="1060" height="574">' : 'banner-phone.webp" width="1060" height="444">') +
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

/* Twinkling lights on the festive banner. Stops with the rest of the theme. */
(function () {
  if (new Date() > new Date('2027-01-02T23:59:59+03:00')) return;
  var banner = document.querySelector('#home > .fz-banner'); if (!banner) return; // home page only
  var img = banner.querySelector('img');
  // [type, x, y, radius, surrounding colour]  0 bulb, 1 hanging lamp, 2 tree light, 3 sky star, 4 tree-top star
  var DATA = {"w":{"size":[2272,464],"p":[[0,1359.0,26.7,8,[45,65,85]],[0,1388.7,50.7,6,[52,69,87]],[0,1416.0,49.3,6,[38,59,81]],[0,1455.7,70.7,8,[40,61,82]],[0,1490.0,69.3,6,[42,63,84]],[0,1538.7,57.3,10,[39,61,82]],[0,1577.0,48.3,10,[39,59,78]],[0,1618.3,57.3,10,[30,53,77]],[0,1690.7,71.0,9,[25,48,72]],[0,1745.7,4.0,7,[32,42,65]],[0,1783.7,83.3,9,[35,54,73]],[0,1843.7,70.7,10,[30,46,65]],[0,1891.0,86.0,7,[30,43,62]],[0,1931.0,118.3,10,[27,43,62]],[0,1989.3,134.0,7,[27,36,58]],[0,1964.3,24.0,9,[39,46,62]],[0,2011.7,33.3,9,[28,38,56]],[0,2027.0,95.0,7,[19,32,51]],[0,2073.3,100.7,9,[33,39,52]],[0,2151.0,51.7,9,[37,44,57]],[0,2151.0,96.0,10,[25,35,51]],[0,2189.3,52.3,10,[37,42,51]],[0,2219.3,25.0,10,[40,41,53]],[0,2259.0,66.7,10,[31,36,49]],[0,2227.7,100.0,7,[13,28,48]],[0,2227.7,131.7,7,[10,25,45]],[0,2228.3,161.7,7,[8,24,43]],[0,2103.0,70.0,6,[29,37,53]],[1,2103.7,155.0,17,[18,34,54]],[1,2228.3,236.0,21,[10,26,46]],[2,853.5,79.0,7,[168,123,84]],[2,802.5,146.0,9,[149,102,59]],[2,839.0,154.0,6,[130,84,41]],[2,866.0,157.5,6,[136,90,44]],[2,768.0,286.0,10,[151,72,40]],[2,780.0,336.0,9,[139,78,38]],[2,925.5,334.0,9,[152,95,46]],[2,832.5,395.0,9,[92,56,32]],[2,870.0,406.0,8,[115,73,37]],[2,880.0,190.0,10,[135,94,49]],[2,821.0,278.0,7,[120,65,35]],[2,871.0,342.5,8,[119,72,35]],[2,895.0,131.0,5,[129,103,95]],[3,751.0,76.0,5],[3,681.5,186.5,7],[3,920.0,131.5,6],[3,963.0,52.5,5],[3,1403.5,66,7],[3,1687,227,7],[4,835,15,30]]},"p":{"size":[1060,574],"p":[[0,113.1,21.3,10.4,[16,15,26]],[0,143.8,40.4,7.8,[17,16,26]],[0,172.2,39.4,7.8,[17,16,26]],[0,213.3,56.4,10.4,[19,17,28]],[0,248.9,55.3,7.8,[20,18,29]],[0,299.4,45.7,13.0,[20,19,30]],[0,339.2,38.6,13.0,[20,20,31]],[0,382.0,45.7,13.0,[19,21,32]],[0,457.1,56.7,11.7,[19,23,37]],[0,514.1,3.2,9.1,[19,26,41]],[0,553.5,66.5,11.7,[23,32,49]],[0,615.7,56.4,13.0,[28,40,58]],[0,664.8,68.6,9.1,[40,52,69]],[0,706.3,94.4,13.0,[54,63,77]],[0,766.8,106.9,9.1,[100,94,94]],[0,740.9,19.2,11.7,[65,67,75]],[0,790.0,26.6,11.7,[100,91,87]],[0,805.9,75.8,9.1,[122,108,98]],[0,853.9,80.3,11.7,[133,115,101]],[0,934.5,41.2,11.7,[78,76,80]],[0,934.5,76.6,13.0,[79,79,87]],[0,974.3,41.8,13.0,[60,66,77]],[0,1005.4,19.9,13.0,[54,62,73]],[0,1046.5,53.2,13.0,[45,56,71]],[0,1014.0,79.8,9.1,[49,62,78]],[0,1014.0,105.1,9.1,[51,63,80]],[0,1014.7,129.0,9.1,[51,65,84]],[0,884.7,55.9,7.8,[113,100,93]],[1,885.4,123.7,18.7,[105,94,95]],[1,1014.7,188.3,23.1,[61,70,85]],[2,804.0,276.0,9,[147,100,55]],[2,839.0,284.0,6,[129,84,41]],[2,866.0,287.5,6,[137,90,46]],[2,768.5,416.0,10,[151,71,40]],[2,779.0,466.0,9,[140,79,38]],[2,924.5,464.0,9,[151,95,44]],[2,833.5,525.0,9,[93,56,32]],[2,870.0,536.0,8,[116,73,37]],[2,879.0,320.0,10,[135,94,49]],[2,822.5,410.0,7,[117,64,35]],[2,871.0,472.5,8,[119,72,35]],[2,901.5,295.0,6,[143,115,100]],[3,751.0,206.0,5],[3,681.5,317.0,7],[3,920.0,261.5,6],[3,963.5,183.0,5],[4,835,139,34]]}};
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
