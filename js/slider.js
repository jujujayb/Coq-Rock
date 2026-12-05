// Sliders (flash burgers saison 2, photos de la page Qualité)
(function () {
  // Flèches affichées seulement quand il reste des éléments à voir
  document.querySelectorAll('.slider').forEach(slider => {
    const piste = slider.querySelector('.slider-piste');
    const maj = () => {
      slider.classList.toggle('peut-prec', piste.scrollLeft > 4);
      slider.classList.toggle('peut-suiv', piste.scrollLeft + piste.clientWidth < piste.scrollWidth - 4);
    };
    const pas = () => piste.firstElementChild.offsetWidth + parseFloat(getComputedStyle(piste).columnGap || 0);
    slider.querySelector('.prec').addEventListener('click', () => piste.scrollBy({ left: -pas() }));
    slider.querySelector('.suiv').addEventListener('click', () => piste.scrollBy({ left: pas() }));
    piste.addEventListener('scroll', maj, { passive: true });
    addEventListener('resize', maj);
    maj();
  });
})();
