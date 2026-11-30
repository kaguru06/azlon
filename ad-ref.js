/*
 * Google Ads enquiry reference.
 * A visitor who arrives from a Google ad gets a short code (for example AZ-1130-K7QF).
 * The code is added to the ready-typed WhatsApp message, so Azlon can tell
 * which enquiries came from Google. Other visitors see no change.
 * The code is remembered in the visitor's own browser for 30 days.
 */
(function () {
  var KEY = 'azlonAdRef';
  var KEEP_MS = 30 * 24 * 60 * 60 * 1000;
  var DEFAULT_TEXT = 'Hello Azlon, I would like more information about your bags.';

  function read() {
    try {
      var saved = JSON.parse(localStorage.getItem(KEY));
      if (saved && saved.code && Date.now() - saved.time < KEEP_MS) return saved;
    } catch (e) {}
    return null;
  }

  function write(value) {
    try { localStorage.setItem(KEY, JSON.stringify(value)); } catch (e) {}
  }

  // Month and day of the visit, then 4 random characters (no 0/O or 1/I look-alikes)
  function newCode() {
    var chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    var random = new Uint8Array(4);
    window.crypto.getRandomValues(random);
    var tail = '';
    for (var i = 0; i < random.length; i++) tail += chars.charAt(random[i] % chars.length);
    var now = new Date();
    var pad = function (n) { return (n < 10 ? '0' : '') + n; };
    return 'AZ-' + pad(now.getMonth() + 1) + pad(now.getDate()) + '-' + tail;
  }

  // Google adds one of these to the address when someone clicks an ad
  var params = new URLSearchParams(window.location.search);
  var click = params.get('gclid') || params.get('gbraid') || params.get('wbraid');

  var saved = read();
  if (click && (!saved || saved.click !== click)) {
    saved = { code: newCode(), click: click, time: Date.now() };
    write(saved);
  }
  if (!saved) return;

  // Used by the conversion tracking on each page
  window.azlonAdRef = saved.code;

  var links = document.querySelectorAll('a[href^="https://wa.me/"]');
  for (var i = 0; i < links.length; i++) {
    var url = new URL(links[i].href);
    var text = url.searchParams.get('text') || DEFAULT_TEXT;
    url.search = '?text=' + encodeURIComponent(text + '\n\nRef: ' + saved.code);
    links[i].href = url.toString();
  }
})();
