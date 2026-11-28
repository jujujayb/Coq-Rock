# Coq Rock – La Suite · site web

Site statique (HTML + CSS, sans WordPress, sans base de données) de **coqrock.fr**.

## Les fichiers

| Fichier | Ce qu'il contient |
|---|---|
| `index.html` | Page d'accueil (présentation, photos, avis) |
| `carte.html` | La carte : plats, boissons, menus et prix |
| `flash-burgers.html` | L'historique des Flash Burgers |
| `css/style.css` | Tout le style (couleurs, polices, mise en page) |
| `img/` | Logos et photos (`img/flash/` = photos des flash burgers) |

## Faire une modif

- **Changer un prix ou un plat** → ouvre `carte.html`, cherche le nom du plat, modifie le texte.
- **Ajouter un Flash Burger** → mets la photo (carrée, ~800px, en `.jpg`) dans `img/flash/`, puis dans `flash-burgers.html` copie un bloc `<article class="flash">…</article>` et adapte-le.
- **Changer les horaires** → ils sont dans le pied de page de **chacune des 3 pages** (cherche « Mardi au Jeudi »).
- **Changer la couleur orange** → en haut de `css/style.css`, variable `--orange`.

Pour voir le résultat en local : double-clique sur `index.html`, il s'ouvre dans le navigateur.

Tu peux aussi modifier directement sur github.com (icône crayon sur un fichier → « Commit changes »).

## Mise en ligne

Le site peut être hébergé gratuitement et se met à jour tout seul à chaque modif poussée sur GitHub :
GitHub Pages, Netlify ou Cloudflare Pages. Ensuite, il suffit de faire pointer le domaine `coqrock.fr`
(chez Ionos, dans les réglages DNS) vers l'hébergeur choisi.
