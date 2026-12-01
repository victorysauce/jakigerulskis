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
  box.addEventListener('click', function (e) { if (e.target === box) closeLightbox(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeLightbox(); });
})();

// MailerLite — only loaded on pages that embed a signup form
if (document.querySelector('.ml-embedded')) {
  (function(w,d,e,u,f,l,n){w[f]=w[f]||function(){(w[f].q=w[f].q||[]).push(arguments);},l=d.createElement(e),l.async=1,l.src=u,n=d.getElementsByTagName(e)[0],n.parentNode.insertBefore(l,n);})(window,document,'script','https://assets.mailerlite.com/js/universal.js','ml');
  ml('account', '2333565');
}
