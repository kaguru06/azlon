/* Azlon product swing-in: each product picture turns to face the customer once, when scrolled into view. */
(function () {
  var cards = document.querySelectorAll('.product-card');
  var calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Older browsers and people who switched animations off simply see the pictures as normal.
  if (calm || !('IntersectionObserver' in window) || !window.CSS || !CSS.supports('rotate', 'y 1deg')) return;

  var style = document.createElement('style');
  style.textContent =
    '.pz-stage{perspective:900px}' +
    '.pz-wait{opacity:0}' +
    '.pz-turn{animation:pzTurn 1.6s cubic-bezier(.22,.61,.36,1) both}' +
    '@keyframes pzTurn{0%{rotate:y -50deg;opacity:0}35%{opacity:1}100%{rotate:y 0deg;opacity:1}}';
  document.head.appendChild(style);

  function turn(img, delay) {
    function start() {
      img.style.animationDelay = delay + 'ms';
      img.classList.add('pz-turn');
      img.classList.remove('pz-wait');
      img.addEventListener('animationend', function () {
        img.classList.remove('pz-turn'); img.style.animationDelay = '';
      }, { once: true });
    }
    if (img.complete) return start();
    img.addEventListener('load', start, { once: true });
    img.addEventListener('error', function () { img.classList.remove('pz-wait'); }, { once: true });
  }

  var watcher = new IntersectionObserver(function (entries) {
    var order = 0;
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      watcher.unobserve(entry.target);
      turn(entry.target.querySelector('img'), order++ * 220);
    });
  }, { threshold: 0.4 });

  cards.forEach(function (card) {
    var img = card.querySelector('img');
    if (!img) return;
    img.parentElement.classList.add('pz-stage');
    img.classList.add('pz-wait');
    watcher.observe(img.parentElement);
  });
})();
