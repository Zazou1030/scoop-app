# SCOOP!

Site web statique (HTML, CSS, JavaScript natif) — sans framework ni backend, compatible GitHub Pages, installable en PWA.

## Structure

```
scoop-app/
├── index.html             Page principale
├── manifest.webmanifest   Manifeste PWA
├── sw.js                  Service worker (cache hors ligne)
├── .nojekyll              Désactive Jekyll sur GitHub Pages
├── css/style.css          Styles (noir, blanc, rose fuchsia)
├── js/data.js             Contenus fictifs (actualités, personnalités, dossiers)
├── js/app.js              Navigation, recherche, code promo, dossier, articles, visionneuse
├── images/victor/         Photos du dossier Victor Darrambre
│                          (*.webp utilisés par le site ; *.png = originaux locaux,
│                           exclus de Git via .gitignore — à sauvegarder ailleurs)
└── icons/                 Icônes (SVG + PNG 180/192/512 + maskable)
```

Tous les chemins sont **relatifs** : le site fonctionne à la racine d'un domaine comme dans un sous-dossier `https://<utilisateur>.github.io/<depot>/`.

## Lancer en local

Le service worker exige un serveur HTTP (pas `file://`) :

```
npx serve .
# ou
python -m http.server 8080
```

## Mise en ligne

À chaque déploiement, incrémenter `CACHE_VERSION` dans `sw.js` (et ajouter les nouveaux fichiers à `PRECACHE_URLS`).

## Fonctionnalités prévues

- [x] Accueil people
- [x] Sélection d'une personnalité (liste filtrable)
- [x] Code promotionnel (vérifié par empreinte, jamais stocké en clair)
- [x] Articles fictifs (dossier Victor Darrambre : 4 articles, visionneuse photo avec zoom)
- [ ] Résultats d'enquête
