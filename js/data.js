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
    excerpt: 'Quarante invités triés sur le volet, téléphones confisqués à l’entrée et une villa louée sous un faux nom. Nos informations sur la cérémonie la mieux gardée de l’été.',
    time: 'Il y a 1 h',
    read: '4 min',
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
      excerpt: 'Manteau ample, verre d’eau pétillante et sourire radieux : les signes s’accumulent.',
      time: 'Il y a 2 h',
      art: 3,
    },
    {
      category: 'Héritage',
      title: 'Testament contesté : un empire hôtelier de 600 M€ divise la famille Morel',
      excerpt: 'Trois héritiers, deux notaires et une clause manuscrite que personne n’avait vue venir.',
      time: 'Il y a 4 h',
      art: 2,
    },
    {
      category: 'Mode',
      title: 'Gala de Monaco : Inès Valmont éclipse toutes les stars en haute couture',
      excerpt: 'Une robe brodée main pendant 900 heures et une entrée remarquée au bras d’un mystérieux inconnu.',
      time: 'Il y a 6 h',
      art: 4,
    },
    {
      category: 'Business',
      title: 'Gabriel Sorel vend sa start-up et devient le plus jeune milliardaire de l’année',
      excerpt: 'À 31 ans, l’entrepreneur encaisse une fortune et prépare déjà une reconversion inattendue.',
      time: 'Hier',
      art: 1,
    },
    {
      category: 'Clash',
      title: 'Yasmine Dacosta et Léa Duval : la brouille qui enflamme les réseaux',
      excerpt: 'Un simple « like » retiré, et c’est toute une amitié de quinze ans qui vole en éclats.',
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

  /* Dossiers exclusifs, par personnalité.
     Blocs d'article : p (paragraphe), h (intertitre), quote (citation), photo (index dans « photos »). */
  dossiers: {
    'Victor Darrambre': {
      title: 'Victor Darrambre : héritier flamboyant ou businessman en déroute ?',
      intro: 'Héritier d’une dynastie industrielle, Victor Darrambre multiplie les investissements audacieux et les apparitions mondaines. Mais derrière les yachts et les soirées privées, la fortune familiale serait-elle en train de s’évaporer ?',
      cover: { src: 'images/victor/soiree.webp', w: 1536, h: 1024, alt: 'Victor Darrambre en smoking, une coupe de champagne à la main, lors d’une soirée mondaine.' },

      articles: [
        {
          slug: 'la-grande-vie',
          category: 'Train de vie',
          date: '2026-03-12',
          read: '4 min',
          title: 'La grande vie de Victor Darrambre : le luxe sans limites',
          excerpt: 'Yachts, champagne millésimé et carnet d’adresses en or : l’héritier Darrambre a fait de la démesure un art de vivre. Et il compte bien faire fructifier l’empire familial.',
          standfirst: 'Il a le sourire d’une couverture de magazine, l’agenda d’un chef d’État et le compte en banque d’une dynastie. Portrait d’un héritier qui ne fait rien à moitié.',
          photos: [
            { src: 'images/victor/yacht.webp', w: 1536, h: 1024, alt: 'Victor Darrambre, chemise de lin blanche, une coupe de champagne à la main sur le pont d’un yacht.', caption: 'Au large de la Côte d’Azur, Victor Darrambre savoure une coupe de champagne sur le pont de son yacht.' },
            { src: 'images/victor/soiree.webp', w: 1536, h: 1024, alt: 'Victor Darrambre en smoking, souriant, entouré d’invitées lors d’une soirée.', caption: 'Smoking impeccable et sourire ravageur : lors d’un gala parisien, Victor Darrambre n’est jamais seul bien longtemps.' },
          ],
          body: [
            { p: 'Dans la grande famille des héritiers, il y a les discrets, ceux qui gèrent leur patrimoine loin des projecteurs et fuient les photographes. Et puis il y a Victor Darrambre. À tout juste trente-quatre ans, le dernier rejeton de la célèbre dynastie industrielle Darrambre a fait de la démesure un véritable art de vivre — et de chaque soirée un petit événement.' },
            { p: 'Pendant près d’un siècle, le nom Darrambre a rimé avec hauts fourneaux, usines et contrats industriels signés aux quatre coins du monde. Une fortune bâtie à la sueur du front… des autres, ironisent certains. Victor, lui, a hérité du nom, des parts et, surtout, de l’ambition.' },
            { photo: 0 },
            { h: 'Un héritier qui voit (très) grand' },
            { p: 'Pas question pour lui de se contenter de faire fructifier sagement l’héritage. Victor Darrambre veut écrire son propre chapitre. Son credo : diversifier. Résidences de prestige sur la Riviera, boutique-hôtels « à l’esprit bohème chic », participations dans des start-up spécialisées dans l’intelligence artificielle ou la fintech… L’héritier investit tous azimuts.' },
            { quote: 'L’industrie, c’est l’histoire de ma famille. Moi, je veux en écrire la suite.', cite: 'Victor Darrambre, à un proche' },
            { p: 'La suite, pour l’instant, s’écrit surtout en lettres d’or. Son entourage le décrit comme « un visionnaire qui a toujours trois coups d’avance ». Ses détracteurs, eux, parlent plus volontiers d’un « flambeur » — et pas seulement au sens figuré.' },
            { h: 'Champagne, yachts et carnet mondain' },
            { p: 'Car Victor Darrambre ne se contente pas d’investir : il dépense. Et avec panache. L’été, on le croise entre Saint-Tropez, Monaco et Mykonos, à bord d’un yacht de quarante mètres où le champagne coule à flots. L’hiver, cap sur les chalets de Courchevel et les tables les plus courues de Gstaad.' },
            { p: 'Sa collection de montres de luxe ferait pâlir un horloger suisse, ses voitures de sport s’alignent dans un garage digne d’un musée, et son carnet d’adresses ressemble à un annuaire du gotha : acteurs oscarisés, héritières, footballeurs stars et capitaines d’industrie se disputent une place à sa table.' },
            { photo: 1 },
            { p: 'Lors du dernier gala de charité de la capitale, il aurait déboursé à lui seul plus de 200 000 euros aux enchères — avant d’offrir le champagne à toute la salle. « Victor ne sait pas faire les choses à moitié », sourit une habituée des soirées parisiennes.' },
            { p: 'Reste une question que se posent, à voix basse, certains observateurs du Tout-Paris : combien de temps une fortune, même colossale, peut-elle résister à un tel régime ? Victor Darrambre, lui, a déjà la réponse. Il lève son verre.' },
          ],
        },

        {
          slug: 'casinos-et-ventes-precipitees',
          category: 'Finances',
          date: '2026-06-04',
          read: '5 min',
          title: 'Casinos et ventes précipitées : la fortune Darrambre vacille-t-elle ?',
          excerpt: 'Pertes au casino, investissements ratés, créanciers impatients… et une voiture de collection cédée aux enchères. Derrière les paillettes, l’empire Darrambre montrerait des signes de fragilité.',
          standfirst: 'Derrière l’image de l’entrepreneur flamboyant, les nouvelles seraient moins brillantes. Pertes au jeu, projets avortés, créanciers pressants : SCOOP! a mené l’enquête.',
          photos: [
            { src: 'images/victor/casino.webp', w: 1536, h: 1024, alt: 'Victor Darrambre, la tête dans la main, l’air soucieux devant une table de jeu couverte de jetons.', caption: 'Tard dans la nuit, à une table de jeu : un Victor Darrambre visiblement soucieux.' },
            { src: 'images/victor/vente-voiture.webp', w: 1536, h: 1024, alt: 'Victor Darrambre remet des clés de voiture à un acheteur lors d’une vente aux enchères privée.', caption: 'Lors d’une vente aux enchères privée, Victor Darrambre remet en personne les clés de sa voiture de collection.' },
          ],
          body: [
            { p: 'Officiellement, tout va bien. Les photos de yacht continuent d’affluer, les invitations aussi. Mais en coulisses, plusieurs sources concordantes décrivent une tout autre réalité. Selon nos informations, plusieurs investissements récents de Victor Darrambre auraient tourné au fiasco.' },
            { p: 'Le boutique-hôtel promis comme « l’adresse la plus désirable de la Riviera » ? Le chantier serait à l’arrêt depuis l’hiver. La start-up de conciergerie de luxe dans laquelle l’héritier avait placé plusieurs millions ? Elle aurait discrètement cessé ses activités. « Il a voulu aller trop vite, sur trop de fronts à la fois », glisse un ancien associé.' },
            { h: 'Des nuits très coûteuses' },
            { p: 'Plus inquiétant encore, l’héritier passerait de plus en plus de nuits autour des tables de jeu. Plusieurs témoins affirment l’avoir vu enchaîner les mises jusqu’au petit matin dans de prestigieux casinos de la Côte d’Azur.' },
            { photo: 0 },
            { quote: 'Il a perdu en une soirée ce que la plupart des gens ne gagnent pas en une vie.', cite: 'Un habitué des salles de jeu' },
            { p: 'Des chiffres qu’il est impossible de vérifier, mais qui circulent avec insistance. D’après un proche du milieu financier, certains créanciers commenceraient à s’impatienter, et les relances se feraient de plus en plus pressantes.' },
            { h: 'Une voiture de collection cédée aux enchères' },
            { p: 'Dernier épisode en date, et non des moindres : Victor Darrambre aurait récemment commencé à se séparer de certains biens personnels. Lors d’une vente aux enchères privée, il a été photographié en train de remettre lui-même les clés de l’une de ses voitures de collection, estimée entre 140 000 et 180 000 euros.' },
            { photo: 1 },
            { p: 'Un geste qui a surpris les connaisseurs. « Cette voiture, il en parlait comme d’un membre de la famille. Jamais je n’aurais imaginé qu’il la vende », confie un collectionneur présent dans la salle. D’autres ventes seraient en préparation, toujours selon nos informations.' },
            { p: 'Interrogé, l’entourage de Victor Darrambre dément toute difficulté et évoque une simple « réorganisation de patrimoine ». Une formule élégante. Mais une question reste en suspens : l’héritier chercherait-il, coûte que coûte, à se procurer de l’argent frais ? Et si oui, jusqu’où est-il prêt à aller pour en trouver ?' },
          ],
        },

        {
          slug: 'partie-de-golf',
          category: 'Fréquentations',
          date: '2026-08-27',
          read: '3 min',
          title: 'Une partie de golf qui soulève des questions',
          excerpt: 'Sur un parcours très sélect, Victor Darrambre a été photographié en grande conversation avec un partenaire de jeu pour le moins inattendu.',
          standfirst: 'Un parcours de dix-huit trous, des éclats de rire et une complicité évidente. Rien d’anormal… si le partenaire de jeu de Victor Darrambre n’était pas le président du service des archives foncières.',
          photos: [
            { src: 'images/victor/golf.webp', w: 1536, h: 1024, alt: 'Victor Darrambre, en polo noir et lunettes de soleil, discute en souriant avec un homme en polo blanc sur un parcours de golf.', caption: 'Complicité sur le parcours : Victor Darrambre et le président du service des archives foncières, photographiés en fin de matinée.' },
          ],
          body: [
            { p: 'On connaissait à Victor Darrambre des amitiés dans le show-business, le sport et la finance. On lui en découvre une nouvelle, nettement plus inattendue. Fin août, l’héritier a été photographié sur le parcours d’un golf privé très fermé, en compagnie du président du service des archives foncières.' },
            { photo: 0 },
            { p: 'Les deux hommes semblaient d’excellente humeur. Grands sourires, discussions animées entre deux coups, tapes amicales sur l’épaule : selon un témoin présent ce jour-là, ils ont enchaîné les dix-huit trous avant de prolonger la conversation au club-house, autour d’un déjeuner qui se serait éternisé.' },
            { h: 'Une amitié qui intrigue' },
            { p: 'Rien d’illégal, évidemment, à partager une partie de golf. Mais la scène a de quoi surprendre. Les activités connues de Victor Darrambre — yachts, hôtellerie de luxe, start-up et soirées mondaines — semblent à mille lieues du monde feutré de l’administration foncière.' },
            { quote: 'Je ne les avais jamais vus ensemble auparavant. Et pourtant, ils avaient l’air de très bien se connaître.', cite: 'Un membre du club' },
            { p: 'Simple passion commune pour le swing ? Rencontre fortuite devenue amitié ? Ou relation plus stratégique qu’il n’y paraît ? Contacté, le service des archives foncières n’a pas souhaité commenter « la vie privée de son président ». Du côté de Victor Darrambre, on se contente d’évoquer « un excellent golfeur et un homme charmant ».' },
            { p: 'Une réponse polie. Mais chez SCOOP!, on aime comprendre qui fréquente qui… et surtout pourquoi.' },
          ],
        },

        {
          slug: 'video-anonyme',
          category: 'Exclusif',
          date: '2026-10-02',
          read: '3 min',
          title: 'Victor Darrambre surpris en pleine nuit ? Une vidéo anonyme intrigue',
          excerpt: 'Une vidéo de surveillance et un message anonyme sont parvenus à la rédaction. Selon son expéditeur, la silhouette filmée en pleine nuit serait celle de Victor Darrambre.',
          standfirst: 'Une image granuleuse, une silhouette encapuchonnée et un message sans signature. Selon son mystérieux expéditeur, l’homme filmé en pleine nuit ne serait autre que Victor Darrambre.',
          photos: [
            { src: 'images/victor/intrusion.webp', w: 1448, h: 1086, alt: 'Image de vidéosurveillance nocturne : une silhouette encapuchonnée, le visage dissimulé, près d’une plaque fixée sur un mur.', caption: 'Image extraite de la vidéo de surveillance transmise anonymement à la rédaction de SCOOP!.' },
          ],
          body: [
            { p: 'Le message est arrivé sans signature, accompagné d’une courte vidéo de surveillance. Quelques mots seulement, mais lourds de sous-entendus : « L’homme sur ces images, c’est Victor Darrambre. » Aucune explication, aucun nom d’expéditeur, aucun moyen de recontacter son auteur.' },
            { p: 'C’est cette affirmation qui vaut aujourd’hui à cette vidéo de figurer dans le dossier que SCOOP! consacre à l’héritier. Car si l’on en croit notre informateur anonyme, Victor Darrambre aurait été filmé là où personne ne l’attendait, à une heure où l’on imagine plutôt la jet-set au fond d’un carré VIP.' },
            { photo: 0 },
            { h: 'Une silhouette dans la nuit' },
            { p: 'Les images, prises en pleine nuit, sont sombres et granuleuses. On y distingue une silhouette encapuchonnée, le visage soigneusement dissimulé, qui semble s’intéresser de très près à une plaque commémorative fixée sur un mur. L’individu s’attarde, s’approche, ne se presse pas.' },
            { p: 'Pourquoi l’héritier de la famille Darrambre se trouverait-il à cet endroit, à une heure aussi tardive ? Et surtout, que cherchait-il exactement ? Insomnie ? Simple curiosité ? Mise en scène destinée à lui nuire ? Ou véritable escapade nocturne loin des regards ?' },
            { quote: 'L’homme sur ces images, c’est Victor Darrambre.', cite: 'Message anonyme reçu par la rédaction' },
            { h: 'Identité impossible à confirmer' },
            { p: 'Prudence, toutefois. À ce stade, la rédaction de SCOOP! n’est pas en mesure de confirmer l’identité de l’individu filmé, ni l’authenticité du message qui accompagnait la vidéo. Le visage n’apparaît à aucun moment.' },
            { p: 'Sollicité par SCOOP!, l’entourage de Victor Darrambre n’a pas donné suite à nos demandes de commentaires. Nous publions cette image telle qu’elle nous est parvenue. À chacun de se faire son opinion.' },
          ],
        },
      ],
    },
  },
};
