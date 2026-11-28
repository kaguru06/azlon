/* Azlon product swing-in: each product picture turns to face the customer every time it scrolls into view. */
(function () {
  var cards = document.querySelectorAll('.product-card');
  var calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Older browsers and people who switched animations off simply see the pictures as normal.
  if (calm || !('IntersectionObserver' in window) || !window.CSS || !CSS.supports('rotate', 'y 1deg')) return;

  var SHOW = 0.35; // how much of a picture must be on screen before it turns

  var style = document.createElement('style');
  style.textContent =
    '.pz-stage{perspective:900px}' +
    '.pz-wait{opacity:0}' +
    '.pz-turn{animation:pzTurnDown 1.6s cubic-bezier(.22,.61,.36,1) both}' +
    '.pz-turn.pz-up{animation-name:pzTurnUp}' +
    '@keyframes pzTurnDown{0%{rotate:y -50deg;opacity:0}35%{opacity:1}100%{rotate:y 0deg;opacity:1}}' +
    '@keyframes pzTurnUp{0%{rotate:y 50deg;opacity:0}35%{opacity:1}100%{rotate:y 0deg;opacity:1}}';
  document.head.appendChild(style);

  // Put a picture back to "ready", so it can turn again next time.
  function reset(img) {
    img.pzShown = false;
    img.classList.remove('pz-turn', 'pz-up');
    img.style.animationDelay = '';
    img.classList.add('pz-wait');
  }

  function turn(img, delay, fromTop) {
    img.pzShown = true;
    function start() {
      if (!img.pzShown) return; // scrolled away before the picture finished loading
      img.style.animationDelay = delay + 'ms';
      img.classList.toggle('pz-up', fromTop);
      img.classList.add('pz-turn');
      img.classList.remove('pz-wait');
    }
    if (img.complete) return start();
    img.addEventListener('load', start, { once: true });
    img.addEventListener('error', function () { img.classList.remove('pz-wait'); }, { once: true });
  }

  var watcher = new IntersectionObserver(function (entries) {
    var order = 0;
    entries.forEach(function (entry) {
      var img = entry.target.querySelector('img');
      if (!entry.isIntersecting) return reset(img); // completely off screen
      if (img.pzShown || entry.intersectionRatio < SHOW) return;
      // A picture near the top edge means the customer is scrolling up.
      var box = entry.boundingClientRect;
      var fromTop = box.top + box.height / 2 < window.innerHeight / 2;
      turn(img, order++ * 220, fromTop);
    });
  }, { threshold: [0, SHOW] });

  cards.forEach(function (card) {
    var img = card.querySelector('img');
    if (!img) return;
    img.parentElement.classList.add('pz-stage');
    img.classList.add('pz-wait');
    img.addEventListener('animationend', function () {
      img.classList.remove('pz-turn', 'pz-up'); img.style.animationDelay = '';
    });
    watcher.observe(img.parentElement);
  });
})();
