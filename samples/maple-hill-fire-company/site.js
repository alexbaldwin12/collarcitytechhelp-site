(function () {
  var r = document.documentElement, b = document.getElementById('mode'), l = document.getElementById('modeLabel');
  var mq = window.matchMedia('(prefers-color-scheme: dark)');
  function dark() { var t = r.getAttribute('data-theme'); return t ? t === 'dark' : mq.matches; }
  function sync() { var d = dark(); b.setAttribute('aria-pressed', d ? 'true' : 'false'); l.textContent = d ? 'Light' : 'Dark'; }
  var q = location.search.match(/theme=(dark|light)/); if (q) r.setAttribute('data-theme', q[1]);
  b.addEventListener('click', function () { r.setAttribute('data-theme', dark() ? 'light' : 'dark'); sync(); });
  if (mq.addEventListener) mq.addEventListener('change', function () { if (!r.getAttribute('data-theme')) sync(); });
  sync();
  var toast, tt;
  document.addEventListener('click', function (e) {
    var s = e.target.closest && e.target.closest('.sample-btn'); if (!s) return;
    if (!toast) { toast = document.createElement('div'); toast.className = 'sample-toast'; toast.setAttribute('role', 'status'); toast.textContent = 'Sample site: this button is just for show'; document.body.appendChild(toast); }
    toast.hidden = false; clearTimeout(tt); tt = setTimeout(function () { toast.hidden = true; }, 3500);
  });

  r.classList.add('js');
  var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // role picker
  var tips = { fire: 'Interior firefighter: we cover your Firefighter 1 course and gear.', drive: 'Drivers and fire police keep the scene safe. A clean license is the main thing.', med: 'EMTs ride on most of our calls. We pay for the course.', help: 'Events, fundraising and juniors: a few hours a month makes a real difference.' };
  var list = document.querySelector('.role-list'), ans = document.querySelector('.pick-a');
  document.querySelectorAll('.pick button').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var k = btn.getAttribute('data-r'), on = btn.getAttribute('aria-pressed') !== 'true';
      document.querySelectorAll('.pick button').forEach(function (o) { o.setAttribute('aria-pressed', 'false'); });
      list.classList.toggle('on', on);
      list.querySelectorAll('li').forEach(function (li) { li.classList.toggle('hit', on && li.getAttribute('data-r').split(' ').indexOf(k) > -1); });
      if (on) btn.setAttribute('aria-pressed', 'true');
      ans.textContent = on ? tips[k] : '';
    });
  });
  // reveal + count-up
  if (!('IntersectionObserver' in window) || still) { document.querySelectorAll('.reveal').forEach(function (e) { e.classList.add('in'); }); return; }
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -10% 0px' });
  document.querySelectorAll('.reveal').forEach(function (e) { io.observe(e); });
  var co = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return; co.unobserve(e.target);
      var el = e.target, to = +el.getAttribute('data-to'), t0 = null;
      function step(t) { if (!t0) t0 = t; var p = Math.min((t - t0) / 1400, 1); el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(step); }
      el.textContent = '0'; requestAnimationFrame(step);
    });
  }, { threshold: .6 });
  document.querySelectorAll('.count').forEach(function (e) { co.observe(e); });
})();
