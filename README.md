# Coq Rock – La Suite · site web

Site statique (HTML + CSS, sans WordPress, sans base de données) de **coqrock.fr**.

## Les fichiers

| Fichier | Ce qu'il contient |
|---|---|
| `index.html` | Page d'accueil (présentation, photos, avis) |
| `carte.html` | La carte : plats, boissons, menus et prix |
| `qualite.html` | La page Qualité : fait maison, frites de la Ferme de Kerveloy |
| `flash-burgers.html` | L'historique des Flash Burgers |
| `css/style.css` | Le style général (couleurs, polices, mise en page) |
| `js/topbar.js` | La barre de menu du haut (scroll + menu burger sur mobile), commune à toutes les pages |
| `css/carte.css` | Le style de la page carte (look du menu imprimé) |
| `en/` | La version anglaise : `en/index.html`, `en/menu.html`, `en/flash-burgers.html` |
| `img/` | Logos et photos (`img/flash/` = photos des flash burgers) |
| `404.html` | Page affichée quand une adresse n'existe pas |
| `carte/`, `flash-burgers/`, `accueil/` | Redirigent les anciennes adresses WordPress (et le QR code `/carte/` des cartes imprimées : carte anglaise si le téléphone est en anglais) |
| `CNAME`, `.nojekyll` | Réglages GitHub Pages (nom de domaine, publication telle quelle) |

## Faire une modif

- **Changer un prix ou un plat** → ouvre `carte.html`, cherche le nom du plat, modifie le texte.
- ⚠️ **Version anglaise** → chaque modif de prix, de plat, d'horaires ou de flash burger doit aussi être faite dans le fichier anglais correspondant (`en/menu.html`, `en/flash-burgers.html`, pied de page des pages `en/`).
- **Ajouter un Flash Burger** → mets la photo (carrée, ~800px, en `.jpg`) dans `img/flash/`, puis dans `flash-burgers.html`, section « Saison 2 », copie un bloc `<article class="flash">…</article>` et adapte-le (photo, numéro, nom, composition). Pense à la version anglaise `en/flash-burgers.html`.
- **Changer les horaires** → ils sont dans le pied de page de **chacune des 3 pages** (cherche « Mardi au Jeudi »).
- **Changer la couleur orange** → en haut de `css/style.css`, variable `--orange`.

Pour voir le résultat en local : double-clique sur `index.html`, il s'ouvre dans le navigateur.

Tu peux aussi modifier directement sur github.com (icône crayon sur un fichier → « Commit changes »).

## Mise en ligne

Le site est hébergé gratuitement sur **GitHub Pages**, directement depuis la branche `main` de ce dépôt.
Chaque modif sur `main` est en ligne sur https://coqrock.fr en 1 à 2 minutes.
