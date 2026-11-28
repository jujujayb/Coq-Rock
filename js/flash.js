// Page Flash Burgers : popin avec la photo et la composition du burger
(function () {
  const popin = document.querySelector('.popin');
  if (!popin) return;
  const photo = popin.querySelector('.popin-photo img');
  const num = popin.querySelector('.popin-photo .flash-num');
  const titre = popin.querySelector('.popin-texte h2');
  const compo = popin.querySelector('.popin-compo');

  function ouvrir(carte) {
    const img = carte.querySelector('img');
    photo.src = carte.dataset.photo || img.src;   // data-photo = photo du burger pour la popin
    photo.alt = img.alt;
    num.textContent = carte.querySelector('.flash-num').textContent;
    titre.textContent = carte.querySelector('h3').textContent;
    compo.innerHTML = carte.querySelector('.flash-compo').innerHTML;
    popin.showModal();
  }

  document.querySelectorAll('.flash:not(.flash-mystere)').forEach(carte => {
    carte.querySelector('.plus').addEventListener('click', () => ouvrir(carte));
    carte.querySelector('img').addEventListener('click', () => ouvrir(carte));
  });

  // Fermer : bouton ×, clic à côté de la fenêtre (Échap marche tout seul)
  popin.querySelector('.popin-fermer').addEventListener('click', () => popin.close());
  popin.addEventListener('click', e => { if (e.target === popin) popin.close(); });

  // Slider saison 2 : flèches + fondu noir selon la position
  document.querySelectorAll('.slider').forEach(slider => {
    const piste = slider.querySelector('.slider-piste');
    const maj = () => {
      slider.classList.toggle('peut-prec', piste.scrollLeft > 4);
      slider.classList.toggle('peut-suiv', piste.scrollLeft + piste.clientWidth < piste.scrollWidth - 4);
    };
    const pas = () => piste.querySelector('.flash').offsetWidth + parseFloat(getComputedStyle(piste).columnGap || 0);
    slider.querySelector('.prec').addEventListener('click', () => piste.scrollBy({ left: -pas() }));
    slider.querySelector('.suiv').addEventListener('click', () => piste.scrollBy({ left: pas() }));
    piste.addEventListener('scroll', maj, { passive: true });
    addEventListener('resize', maj);
    maj();
  });
})();
