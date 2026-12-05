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

})();
