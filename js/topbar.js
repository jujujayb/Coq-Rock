// Barre de menu du haut (toutes les pages) :
// - devient plus opaque quand on scrolle
// - menu burger sur mobile
(function () {
  const bar = document.getElementById('topbar');
  if (!bar) return;
  const burger = bar.querySelector('.burger');
  const maj = () => bar.classList.toggle('scrolled', window.scrollY > 10);
  addEventListener('scroll', maj, { passive: true });
  maj();
  burger.addEventListener('click', () => {
    const ouvert = bar.classList.toggle('open');
    burger.setAttribute('aria-expanded', ouvert);
  });
  bar.querySelectorAll('.topnav a').forEach(a =>
    a.addEventListener('click', () => bar.classList.remove('open'))
  );
})();
