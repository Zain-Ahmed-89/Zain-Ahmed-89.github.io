(function () {
  'use strict';

  var achievements = {
    experience: 'Recruiter Mode',
    projects: 'Deep Dive',
    education: 'Studied Up',
    about: 'Getting Personal',
    contact: 'Say Hello'
  };

  var views = {};
  document.querySelectorAll('[data-view]').forEach(function (el) { views[el.dataset.view] = el; });
  var tabs = document.querySelectorAll('[data-tab]');
  var seen = {};
  var current = 'home';

  /* ---------- sections (driven by the URL hash, so Back and deep links work) ---------- */
  function sectionFromHash() {
    var id = location.hash.slice(1);
    return Object.prototype.hasOwnProperty.call(views, id) ? id : 'home';
  }

  function show(id) {
    if (id === current) return;
    var previous = current;
    var focusWasInside = views[previous].contains(document.activeElement);
    current = id;

    Object.keys(views).forEach(function (key) { views[key].hidden = key !== id; });
    tabs.forEach(function (tab) {
      if (tab.dataset.tab === id) tab.setAttribute('aria-current', 'page');
      else tab.removeAttribute('aria-current');
    });
    document.title = id === 'home' ? 'Zain Ahmed' : views[id].querySelector('h1').textContent + ' | Zain Ahmed';
    window.scrollTo(0, 0);

    // The clicked tile or Back button is now hidden, so hand keyboard focus on.
    if (focusWasInside) {
      var target = id === 'home'
        ? (previous === 'contact' ? contactTile : views.home.querySelector('a[href="#' + previous + '"]'))
        : views[id].querySelector('h1');
      target.focus({ preventScroll: true });
    }

    if (achievements[id] && !seen[id]) {
      seen[id] = true;
      toast('Achievement Unlocked', achievements[id]);
    }
  }

  window.addEventListener('hashchange', function () { show(sectionFromHash()); });

  /* The Contact tile is a mailto link. It also opens the contact panel, so visitors
     without a mail app set up still see the address. */
  var contactTile = document.getElementById('contact-tile');
  contactTile.addEventListener('click', function () { location.hash = 'contact'; });

  /* ---------- achievement toast ---------- */
  var toastEl = document.getElementById('toast');
  var toastTimer;
  var trophy = '<svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="20" fill="#107C10"/><path d="M13 11h14v6a7 7 0 01-14 0zM18 23h4v4h4v3H14v-3h4z" fill="#fff"/></svg>';

  function toast(title, text) {
    clearTimeout(toastTimer);
    toastEl.innerHTML = trophy + '<div><strong>' + title + '</strong> ' + text + '</div>';
    toastEl.classList.add('show');
    toastTimer = setTimeout(function () { toastEl.classList.remove('show'); }, 2800);
  }

  /* ---------- clock (Detroit time) ---------- */
  var clock = document.getElementById('clock');
  function tick() {
    var now = new Date().toLocaleTimeString('en-US', { timeZone: 'America/Detroit', hour: 'numeric', minute: '2-digit' });
    if (clock.textContent !== now) clock.textContent = now;
  }
  tick();
  setInterval(tick, 1000);

  /* ---------- A = Select, Y = Resume ---------- */
  document.addEventListener('keydown', function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;
    var key = e.key.toLowerCase();
    if (key === 'y') document.getElementById('resume-link').click();
    if (key === 'a' && document.activeElement.matches('a')) document.activeElement.click();
  });

  /* ---------- avatar: fall back to the "ZA" initials if me.jpg is missing ---------- */
  var avatar = document.getElementById('avatar');
  function dropAvatar() { avatar.remove(); }
  if (avatar.complete && !avatar.naturalWidth) dropAvatar();
  else avatar.addEventListener('error', dropAvatar);

  show(sectionFromHash());
})();
