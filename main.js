// Shared behaviour for every page.

// Hamburger menu
(function () {
  var burger = document.getElementById('nav-hamburger');
  var menu = document.getElementById('mobile-menu');
  if (!burger || !menu) return;
  burger.addEventListener('click', function () {
    burger.classList.toggle('open');
    menu.classList.toggle('open');
  });
})();

// Gallery filter buttons (Work page)
document.querySelectorAll('.filter-btn').forEach(function (btn) {
  btn.addEventListener('click', function () {
    document.querySelectorAll('.filter-btn').forEach(function (b) { b.classList.remove('active'); });
    btn.classList.add('active');
        var cat = (btn.dataset.filter || btn.textContent).trim().toLowerCase();
    document.querySelectorAll('.gallery-item').forEach(function (item) {
      item.style.display = (cat === 'all' || item.dataset.category === cat) ? '' : 'none';
    });
    var cta = document.getElementById('postcards-cta');
    if (cta) cta.style.display = cat === 'postcards' ? 'flex' : 'none';
  });
});

// Lightbox
function openLightbox(src, alt, title) {
  var box = document.getElementById('lightbox');
  if (!box) return;
  document.getElementById('lightbox-image').src = src;
  document.getElementById('lightbox-image').alt = alt;
  document.getElementById('lightbox-caption').textContent = title;
  box.classList.add('open');
}
function closeLightbox() {
  var box = document.getElementById('lightbox');
  if (box) box.classList.remove('open');
}
(function () {
  var box = document.getElementById('lightbox');
  if (!box) return;
  var current = null;
  var singleOnly = !!document.getElementById('shop'); // Shop: view one photo at a time, no prev/next

  // Remember which gallery item opened the lightbox
  document.addEventListener('click', function (e) {
    var item = e.target.closest && e.target.closest('.gallery-item, .work-thumb');
    if (item) current = item;
  }, true);

  // Previous / next buttons (added here so no page needs editing)
  function addBtn(cls, label, text, dir) {
    var b = document.createElement('button');
    b.className = 'lightbox-nav ' + cls;
    b.setAttribute('aria-label', label);
    b.textContent = text;
    b.addEventListener('click', function (e) { e.stopPropagation(); step(dir); });
    box.appendChild(b);
  }
  if (!singleOnly) {
    addBtn('lightbox-prev', 'Previous photo', '‹', -1);
    addBtn('lightbox-next', 'Next photo', '›', 1);
  }

  function step(dir) {
    if (singleOnly || !current) return;
    var items = Array.prototype.filter.call(document.querySelectorAll('.gallery-item, .work-thumb'), function (el) {
      return el.style.display !== 'none';
    });
    var i = items.indexOf(current);
    if (i < 0 || items.length < 2) return;
    items[(i + dir + items.length) % items.length].click();
  }

  box.addEventListener('click', function (e) { if (e.target === box) closeLightbox(); });
  document.addEventListener('keydown', function (e) {
    if (!box.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    else if (e.key === 'ArrowRight') step(1);
    else if (e.key === 'ArrowLeft') step(-1);
  });

  // Swipe on touch screens
  var x0 = null;
  box.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
  box.addEventListener('touchend', function (e) {
    if (x0 === null) return;
    var dx = e.changedTouches[0].clientX - x0; x0 = null;
    if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
  });
})();

// MailerLite — only loaded on pages that embed a signup form
if (document.querySelector('.ml-embedded')) {
  (function(w,d,e,u,f,l,n){w[f]=w[f]||function(){(w[f].q=w[f].q||[]).push(arguments);},l=d.createElement(e),l.async=1,l.src=u,n=d.getElementsByTagName(e)[0],n.parentNode.insertBefore(l,n);})(window,document,'script','https://assets.mailerlite.com/js/universal.js','ml');
  ml('account', '2333565');
}
