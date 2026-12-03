/* =========================================================
   SCOOP! — données (contenus 100 % fictifs)
   ========================================================= */

'use strict';

window.SCOOP_DATA = {
  /* Flash info du bandeau défilant */
  ticker: [
    'Camille Rochefort aperçue sans alliance à Courchevel',
    'Nina Kessler : une île grecque à 38 M€',
    'Gala de Monaco : les tenues les plus commentées',
    'Julien Castaldi sort enfin du silence',
    'Rupture éclair pour Oscar Bellamy et Diane Lacombe',
  ],

  /* Article principal de la une */
  featured: {
    category: 'Exclusif',
    title: 'Mariage secret à Saint-Tropez : Camille Rochefort a dit oui… en toute discrétion',
    excerpt: 'Quarante invités, téléphones confisqués et une villa louée sous un faux nom.',
    time: 'Il y a 1 h',
    read: '1 min',
    art: 1,
  },

  /* Les plus lus (carrousel horizontal) */
  trending: [
    {
      category: 'Scandale',
      title: 'Julien Castaldi : la vidéo de la soirée au Ritz qui embarrasse son entourage',
      time: 'Il y a 3 h',
      art: 2,
    },
    {
      category: 'Fortune',
      title: 'Nina Kessler s’offre une île privée dans les Cyclades pour 38 millions d’euros',
      time: 'Il y a 5 h',
      art: 3,
    },
    {
      category: 'Soirée privée',
      title: 'Ce qui s’est vraiment passé à l’after secret du Festival de Cannes',
      time: 'Il y a 7 h',
      art: 4,
    },
    {
      category: 'Couple',
      title: 'Oscar Bellamy et Diane Lacombe, c’est fini : les raisons d’une séparation éclair',
      time: 'Hier',
      art: 1,
    },
  ],

  /* Dernières révélations (liste) */
  latest: [
    {
      category: 'Bébé',
      title: 'Sofia Mendès enceinte ? Les photos qui sèment le doute à Gstaad',
      excerpt: 'Manteau ample, verre d’eau pétillante et sourire radieux.',
      time: 'Il y a 2 h',
      art: 3,
    },
    {
      category: 'Héritage',
      title: 'Testament contesté : un empire hôtelier de 600 M€ divise la famille Morel',
      excerpt: 'Trois héritiers et une clause manuscrite que personne n’avait vue venir.',
      time: 'Il y a 4 h',
      art: 2,
    },
    {
      category: 'Mode',
      title: 'Gala de Monaco : Inès Valmont éclipse toutes les stars en haute couture',
      excerpt: 'Une robe brodée main pendant 900 heures.',
      time: 'Il y a 6 h',
      art: 4,
    },
    {
      category: 'Business',
      title: 'Gabriel Sorel vend sa start-up et devient le plus jeune milliardaire de l’année',
      excerpt: 'À 31 ans, l’entrepreneur prépare déjà une reconversion inattendue.',
      time: 'Hier',
      art: 1,
    },
    {
      category: 'Clash',
      title: 'Yasmine Dacosta et Léa Duval : la brouille qui enflamme les réseaux',
      excerpt: 'Un « like » retiré, et quinze ans d’amitié volent en éclats.',
      time: 'Hier',
      art: 3,
    },
  ],

  /* Base de recherche des personnalités (triée à l'affichage) */
  personalities: [
    'Adèle Fontaine',
    'Camille Rochefort',
    'Clément Vasseur',
    'Diane Lacombe',
    'Élodie Marchetti',
    'Gabriel Sorel',
    'Hugo Delacroix',
    'Inès Valmont',
    'Julien Castaldi',
    'Léa Duval',
    'Marc-Antoine Leroy',
    'Maxime Darcourt',
    'Nina Kessler',
    'Oscar Bellamy',
    'Raphaël Vidal',
    'Sofia Mendès',
    'Valentine Morel',
    'Victor Darrambre',
    'Vincent Laforêt',
    'Yasmine Dacosta',
  ],

  /* Article court affiché pour les personnalités sans dossier complet */
  briefs: {
    'Adèle Fontaine': {
      category: 'Cinéma', date: '2026-11-18', art: 2,
      title: 'Adèle Fontaine décroche le rôle de sa vie',
      text: 'L’actrice tournera au printemps sous la direction d’un grand réalisateur américain. Le titre du film reste top secret, mais le tournage aurait lieu en Islande.',
    },
    'Camille Rochefort': {
      category: 'Mariage', date: '2026-11-30', art: 1,
      title: 'Camille Rochefort : les premières photos du mariage ?',
      text: 'Malgré les téléphones confisqués, un cliché du gâteau à sept étages circule déjà. La mariée, elle, n’a toujours rien confirmé.',
    },
    'Clément Vasseur': {
      category: 'Sport', date: '2026-10-21', art: 4,
      title: 'Clément Vasseur raccroche les crampons',
      text: 'À 33 ans, le footballeur annonce la fin de sa carrière. Il rêverait déjà d’ouvrir un restaurant à Biarritz.',
    },
    'Diane Lacombe': {
      category: 'Couple', date: '2026-11-28', art: 3,
      title: 'Diane Lacombe s’envole pour les Maldives… seule',
      text: 'Quelques jours après sa rupture avec Oscar Bellamy, la chanteuse s’offre une parenthèse au soleil. Sur Instagram, une seule légende : « Nouveau départ ».',
    },
    'Élodie Marchetti': {
      category: 'Télé', date: '2026-09-15', art: 2,
      title: 'Élodie Marchetti quitte le JT de 20 h',
      text: 'La présentatrice cède son fauteuil après huit ans d’antenne. Elle préparerait une émission de voyage.',
    },
    'Gabriel Sorel': {
      category: 'Business', date: '2026-12-01', art: 1,
      title: 'Gabriel Sorel, le milliardaire qui veut devenir chef',
      text: 'Fraîchement enrichi par la vente de sa start-up, l’entrepreneur s’est inscrit dans une école de cuisine. Ses camarades de promo n’en reviennent toujours pas.',
    },
    'Hugo Delacroix': {
      category: 'Musique', date: '2026-10-09', art: 4,
      title: 'Hugo Delacroix annonce une tournée d’adieu',
      text: 'Le chanteur remontera sur scène une dernière fois l’été prochain. Les billets se sont arrachés en moins d’une heure.',
    },
    'Inès Valmont': {
      category: 'Mode', date: '2026-11-29', art: 3,
      title: 'Inès Valmont : qui est le mystérieux inconnu du gala ?',
      text: 'Au bras de l’actrice lors du gala de Monaco, un bel inconnu intrigue. Selon nos informations, il serait architecte à Milan.',
    },
    'Julien Castaldi': {
      category: 'Scandale', date: '2026-12-02', art: 2,
      title: 'Julien Castaldi présente ses excuses',
      text: 'Après la vidéo de la soirée au Ritz, l’animateur a publié un court message d’excuses. Il s’éloigne des plateaux « pour quelques semaines ».',
    },
    'Léa Duval': {
      category: 'Clash', date: '2026-11-27', art: 1,
      title: 'Léa Duval brise le silence',
      text: 'Dans une story, l’influenceuse assure n’avoir « rien à se reprocher » dans sa brouille avec Yasmine Dacosta. Ses abonnés, eux, ont déjà choisi leur camp.',
    },
    'Marc-Antoine Leroy': {
      category: 'Politique', date: '2026-08-12', art: 4,
      title: 'Marc-Antoine Leroy en vacances incognito',
      text: 'Casquette vissée sur la tête, le député a été reconnu sur une plage corse. Il n’a pas souhaité poser pour les photographes.',
    },
    'Maxime Darcourt': {
      category: 'Gastronomie', date: '2026-10-30', art: 3,
      title: 'Maxime Darcourt décroche sa troisième étoile',
      text: 'Le chef lyonnais rejoint le cercle très fermé des triple étoilés. Il faudra désormais réserver six mois à l’avance.',
    },
    'Nina Kessler': {
      category: 'Fortune', date: '2026-11-25', art: 1,
      title: 'Nina Kessler : la vie de château sur son île',
      text: 'L’héritière fait construire une villa avec piscine à débordement sur son île des Cyclades. Ses voisins pêcheurs sont déjà invités à la pendaison de crémaillère.',
    },
    'Oscar Bellamy': {
      category: 'Couple', date: '2026-11-28', art: 2,
      title: 'Oscar Bellamy déjà consolé ?',
      text: 'L’acteur a été aperçu en terrasse avec une mystérieuse brune. Simple amie ou nouvelle conquête ?',
    },
    'Raphaël Vidal': {
      category: 'Musique', date: '2026-09-03', art: 4,
      title: 'Raphaël Vidal, nouveau juré de télé-crochet',
      text: 'Le rappeur rejoint le jury d’un célèbre concours de chant. Il promet d’être « exigeant, mais juste ».',
    },
    'Sofia Mendès': {
      category: 'Bébé', date: '2026-11-30', art: 3,
      title: 'Sofia Mendès : la rumeur enfle',
      text: 'Après Gstaad, la mannequin a été vue à la sortie d’une boutique de puériculture. Son agent se contente d’un « pas de commentaire ».',
    },
    'Valentine Morel': {
      category: 'Héritage', date: '2026-11-26', art: 1,
      title: 'Valentine Morel prend la tête des hôtels familiaux',
      text: 'En pleine bataille d’héritage, la cadette de la famille Morel a été nommée directrice générale. Ses frères n’étaient pas présents à l’annonce.',
    },
    'Vincent Laforêt': {
      category: 'Aventure', date: '2026-07-19', art: 2,
      title: 'Vincent Laforêt au sommet de l’Everest',
      text: 'Le présentateur a réalisé son rêve d’enfant après deux mois d’expédition. Un documentaire est déjà prévu.',
    },
    'Yasmine Dacosta': {
      category: 'Clash', date: '2026-11-27', art: 3,
      title: 'Yasmine Dacosta répond enfin',
      text: 'L’influenceuse dément toute rivalité avec Léa Duval et évoque « un simple malentendu ». Le « like » n’est toujours pas revenu.',
    },
  },

  /* Dossiers exclusifs, par personnalité.
     Blocs d'article : p (paragraphe), h (intertitre), quote (citation),
     photo (index dans « photos »), map (carte « prise de vue près d'ici »). */
  dossiers: {
    'Victor Darrambre': {
      title: 'Victor Darrambre : héritier flamboyant ou businessman en déroute ?',
      intro: 'Derrière les yachts et les soirées privées, la fortune de l’héritier Darrambre serait-elle en train de s’évaporer ?',
      cover: { src: 'images/victor/soiree.webp', w: 1536, h: 1024, alt: 'Victor Darrambre en smoking, une coupe de champagne à la main, lors d’une soirée mondaine.' },

      articles: [
        {
          slug: 'la-grande-vie',
          category: 'Train de vie',
          date: '2026-03-12',
          read: '1 min',
          title: 'La grande vie de Victor Darrambre : le luxe sans limites',
          excerpt: 'Yachts, champagne et carnet d’adresses en or : l’héritier vit dans la démesure.',
          standfirst: 'Portrait d’un héritier qui ne fait rien à moitié.',
          photos: [
            { src: 'images/victor/yacht.webp', w: 1536, h: 1024, alt: 'Victor Darrambre, chemise de lin blanche, une coupe de champagne à la main sur le pont d’un yacht.', caption: 'Au large de la Côte d’Azur, sur le pont de son yacht.' },
            { src: 'images/victor/soiree.webp', w: 1536, h: 1024, alt: 'Victor Darrambre en smoking, souriant, entouré d’invitées lors d’une soirée.', caption: 'Lors d’un gala parisien.' },
          ],
          body: [
            { p: 'À trente-quatre ans, Victor Darrambre, héritier d’une célèbre dynastie industrielle, a fait de la démesure un art de vivre.' },
            { photo: 0 },
            { p: 'Yacht de quarante mètres, montres de luxe, voitures de sport : l’été, on le croise entre Saint-Tropez, Monaco et Mykonos.' },
            { photo: 1 },
            { p: 'Au dernier gala de charité parisien, il aurait dépensé plus de 200 000 euros aux enchères. Mais combien de temps une fortune peut-elle résister à un tel régime ?' },
          ],
        },

        {
          slug: 'casinos-et-ventes-precipitees',
          category: 'Finances',
          date: '2026-06-04',
          read: '1 min',
          title: 'Casinos et ventes précipitées : la fortune Darrambre vacille-t-elle ?',
          excerpt: 'Pertes au casino, créanciers impatients et une voiture de collection vendue aux enchères.',
          standfirst: 'Derrière les paillettes, l’empire Darrambre montrerait des signes de fragilité.',
          photos: [
            { src: 'images/victor/casino.webp', w: 1536, h: 1024, alt: 'Victor Darrambre, la tête dans la main, l’air soucieux devant une table de jeu couverte de jetons.', caption: 'Tard dans la nuit, à une table de jeu.' },
            { src: 'images/victor/vente-voiture.webp', w: 1536, h: 1024, alt: 'Victor Darrambre remet des clés de voiture à un acheteur lors d’une vente aux enchères privée.', caption: 'Victor Darrambre remet les clés de sa voiture de collection.' },
          ],
          body: [
            { p: 'Selon nos informations, plusieurs investissements de Victor Darrambre auraient tourné au fiasco, et l’héritier passerait ses nuits au casino.' },
            { photo: 0 },
            { p: 'Lors d’une vente aux enchères privée, il a même cédé l’une de ses voitures de collection, estimée à plus de 140 000 euros.' },
            { photo: 1 },
            { p: 'Son entourage parle d’une simple « réorganisation de patrimoine ». Mais jusqu’où l’héritier est-il prêt à aller pour trouver de l’argent frais ?' },
          ],
        },

        {
          slug: 'partie-de-golf',
          category: 'Fréquentations',
          date: '2026-08-27',
          read: '1 min',
          title: 'Une partie de golf qui soulève des questions',
          excerpt: 'Victor Darrambre photographié avec un partenaire de jeu pour le moins inattendu.',
          standfirst: 'Un partenaire de jeu pour le moins inattendu.',
          photos: [
            { src: 'images/victor/golf.webp', w: 1536, h: 1024, alt: 'Victor Darrambre, en polo noir et lunettes de soleil, discute en souriant avec un homme en polo blanc sur un parcours de golf.', caption: 'Victor Darrambre et le président du service des archives foncières.' },
          ],
          body: [
            { p: 'Fin août, Victor Darrambre a été photographié sur un golf privé avec le président du service des archives foncières.' },
            { photo: 0 },
            { p: 'Sourires, tapes sur l’épaule et déjeuner prolongé au club-house : les deux hommes semblaient très bien se connaître.' },
            { p: 'Simple passion commune pour le swing, ou relation plus stratégique qu’il n’y paraît ?' },
          ],
        },

        {
          slug: 'video-anonyme',
          category: 'Exclusif',
          date: '2026-10-02',
          read: '1 min',
          title: 'Victor Darrambre surpris en pleine nuit ? Une vidéo anonyme intrigue',
          excerpt: 'Une vidéo de surveillance et un message anonyme sont parvenus à la rédaction.',
          standfirst: 'Une image de surveillance et un message sans signature.',
          photos: [
            { src: 'images/victor/intrusion.webp', w: 1446, h: 1088, alt: 'Image de vidéosurveillance nocturne et pixelisée : un individu près d’une plaque fixée sur un mur.', caption: 'Image extraite de la vidéo transmise anonymement à la rédaction.' },
          ],
          body: [
            { p: 'Le message tient en une phrase : « L’homme sur ces images, c’est Victor Darrambre. »' },
            { photo: 0 },
            { p: 'D’après les données de la caméra, la vidéo a été tournée tout près d’ici.' },
            { map: true },
            { p: 'SCOOP! ne peut pas confirmer l’identité de l’individu filmé. À chacun de se faire son opinion.' },
          ],
        },
      ],
    },
  },
};
