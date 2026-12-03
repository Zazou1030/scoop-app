# SCOOP!

Application web fictive de presse people : actualités, exclusivités et coulisses de la vie des stars.

Tous les contenus, personnalités, articles et photos présentés sont **entièrement fictifs**. Toute ressemblance avec des personnes réelles serait purement fortuite.

## Technique

- HTML, CSS et JavaScript natifs, sans framework.
- Carte de l'article « vidéo anonyme » : Leaflet (cdnjs) + fonds OpenStreetMap, centrée sur la position du lecteur (GPS si autorisé, sinon position approximative via get.geojs.io). Nécessite une connexion.
- Aucun backend : site statique hébergé sur GitHub Pages.
- Application web progressive (PWA) : installable sur smartphone et consultable hors ligne.
- Conçue en priorité pour mobile.

## Structure

```
├── index.html             Page principale
├── manifest.webmanifest   Manifeste PWA
├── sw.js                  Service worker (cache hors ligne)
├── .nojekyll              Désactive Jekyll sur GitHub Pages
├── css/                   Styles
├── js/                    Scripts et contenus
├── icons/                 Icônes de l'application
└── images/                Photos (WebP)
```

Tous les chemins sont relatifs : le site fonctionne à la racine d'un domaine comme dans un sous-dossier (`https://<utilisateur>.github.io/<depot>/`).

## Lancer en local

Le service worker nécessite un serveur HTTP (pas d'ouverture directe du fichier) :

```
npx serve .
# ou
python -m http.server 8080
```

## Mise à jour

À chaque nouvelle version, incrémenter `CACHE_VERSION` dans `sw.js` et ajouter les éventuels nouveaux fichiers à `PRECACHE_URLS`, afin que les utilisateurs reçoivent la mise à jour.
