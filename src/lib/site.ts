// Toutes les infos modifiables du site sont ici.

export const site = {
  brand: "Théo.dev",
  name: "Théo",
  role: "Développeur web et mobile freelance",
  area: "Marseille et à distance",
  email: "theo.collardbovy@gmail.com",
  // Laisser vide ("") pour masquer un lien.
  links: {
    github: "https://github.com/theocb13",
    linkedin: "",
    malt: "https://www.malt.fr/profile/theocollardbovy",
  },
  delay: "2 à 3 semaines",
  // Photo de profil dans public/ (ex. "/theo.webp"). Laisser vide pour afficher l'initiale.
  photo: "",
  // Phrase de présentation (portfolio, Malt, LinkedIn…).
  bio: "Développeur freelance à Marseille, je crée des sites web, des applis mobiles et des outils sur mesure pour les commerces et artisans du coin. Un seul interlocuteur, qui répond au téléphone et parle votre langue, pas celle des développeurs.",
};

// Informations légales (page /mentions-legales). Laisser vide ce qui n'est pas encore connu : la ligne est masquée.
export const legal = {
  fullName: "Théo Collard Bovy",
  status: "Entrepreneur individuel (EI)",
  siren: "133 559 450",
  ape: "62.01Z (programmation informatique)",
  register: "Immatriculé au Registre national des entreprises (RNE) le 30 novembre 2026",
  address: "10 boulevard des Marguerites, 13012 Marseille, France",
  vat: "TVA non applicable, article 293 B du Code général des impôts",
  city: "Marseille",
  host: {
    name: "Vercel Inc.",
    address: "440 N Barranca Ave #4133, Covina, CA 91723, États-Unis",
    site: "https://vercel.com",
  },
};

// Section « Qui suis-je ».
export const about = {
  title: "Un seul interlocuteur, du premier appel à la mise en ligne.",
  paragraphs: [
    "Je suis Théo, développeur web et mobile freelance basé à Marseille. Je conçois et je code moi-même chaque projet (site, application ou outil), du design jusqu'à la mise en ligne : pas de sous-traitance, pas de modèle tout fait.",
    "J'utilise les mêmes outils que les grandes plateformes (React, Next.js, React Native) pour livrer des sites rapides, des applications publiées sur les stores et des outils faciles à faire évoluer. En parallèle, je suis co-fondateur technique de CompassSport, une application mobile pour réserver un terrain de padel ou de futsal.",
  ],
  values: [
    { title: "Sur mesure", text: "Un design pensé pour votre métier et votre clientèle, jamais un thème recyclé." },
    { title: "Sans jargon", text: "Des explications simples et des choix argumentés. Vous savez toujours où en est votre site." },
    { title: "Proche de vous", text: "Basé à Marseille, je travaille aussi à distance, et je reste joignable après la mise en ligne." },
  ],
};

// Section « Le constat » : les problèmes que le site résout.
export const pains = [
  {
    title: "On vous cherche sur un téléphone",
    text: "Horaires, adresse, prix : vos futurs clients vérifient tout en ligne avant de se déplacer. Sans site clair, ils vont chez le voisin.",
  },
  {
    title: "Un site lent ou daté fait fuir",
    text: "Une page qui met du temps à s'ouvrir ou qui s'affiche mal sur mobile donne une mauvaise image de votre commerce, même si votre travail est excellent.",
  },
  {
    title: "Le téléphone sonne pendant que vous travaillez",
    text: "Chaque appel pour une question simple ou une réservation vous interrompt. Un bon site répond à votre place, à toute heure.",
  },
];

// Comparatif (qualitatif, sans chiffres inventés).
export const comparison = {
  columns: ["Créateur de site en ligne", "Agence", "Avec moi"],
  rows: [
    { label: "Design", values: ["Modèle partagé avec des milliers de sites", "Sur mesure", "Sur mesure"] },
    { label: "Prix", values: ["Abonnement tant que le site existe", "Élevé", "Prix fixe, dès 390 €"] },
    { label: "Interlocuteur", values: ["Vous, seul", "Chef de projet", "Le développeur, directement"] },
    { label: "Vitesse du site", values: ["Variable", "Variable", "Optimisée et mesurée"] },
    { label: "Le site vous appartient", values: ["Non", "Selon le contrat", "Oui, code et domaine"] },
    { label: "Votre temps passé", values: ["Beaucoup", "Peu", "Peu"] },
  ],
};

// Engagements affichés sous les offres.
export const guarantees = [
  "Devis gratuit et sans engagement",
  "Prix fixe : le devis est le prix final",
  "Maquette validée avant de lancer le développement",
  "Paiement en deux fois",
  "Code, nom de domaine et comptes à votre nom",
];

const u = (id: string) => `https://images.unsplash.com/${id}`;

export type Project = {
  slug: string; // nom des captures dans public/work/ (SLUG-desktop.webp, SLUG-mobile.webp)
  name: string;
  kind: string;
  url: string;
  repo: string;
  headline: string;
  summary: string;
  features: string[];
  photo: { src: string; credit: string; page: string };
  theme: { bg: string; fg: string; accent: string };
};

export const projects: Project[] = [
  {
    slug: "salon",
    name: "Maison Sève",
    kind: "Salon de coiffure",
    url: "https://demo-salon-pearl.vercel.app",
    repo: "https://github.com/theocb13/demo-salon",
    headline: "La coupe qui vous ressemble.",
    summary:
      "Un salon pensé comme un magazine de mode : index des prestations, diagnostic en 3 questions qui recommande un soin, créneaux de dernière minute et demande de rendez-vous en ligne.",
    features: ["Diagnostic en 3 questions", "Demande de rendez-vous", "Carte cadeau"],
    photo: {
      src: u("photo-1633681926035-ec1ac984418a"),
      credit: "Benyamin Bohlouli",
      page: "https://unsplash.com/photos/_C-S7LqxHPw",
    },
    theme: { bg: "#efebe4", fg: "#121110", accent: "#c8381a" },
  },
  {
    slug: "boulangerie",
    name: "Les Mies Dorées",
    kind: "Boulangerie artisanale",
    url: "https://demo-boulangerie-opal.vercel.app",
    repo: "https://github.com/theocb13/demo-boulangerie",
    headline: "Du pain chaud à chaque fournée.",
    summary:
      "Une boulangerie joyeuse comme un sachet de quartier : fournées du jour en direct, click & collect avec panier, pain du jour et commande de gâteaux à retirer en boutique.",
    features: ["Fournées en direct", "Click & collect", "Commande de gâteaux"],
    photo: {
      src: u("photo-1704809940297-c8b0fe1c1028"),
      credit: "clement proust",
      page: "https://unsplash.com/photos/kdbaK6Q9G2U",
    },
    theme: { bg: "#fff5e1", fg: "#1f3b95", accent: "#d1401c" },
  },
  {
    slug: "restaurant",
    name: "Le Galet",
    kind: "Bistrot méditerranéen",
    url: "https://demo-restaurant-lime.vercel.app",
    repo: "https://github.com/theocb13/demo-restaurant",
    headline: "La mer, le soir venu.",
    summary:
      "Un bistrot de nuit au bord de l'eau : ardoise du jour, carte façon menu imprimé avec filtres et accords mets-vins, réservation de table par service, groupes et privatisation.",
    features: ["Réservation de table", "Ardoise du jour", "Accords mets-vins"],
    photo: {
      src: u("photo-1766832255363-c9f060ade8b0"),
      credit: "Tanja Tepavac",
      page: "https://unsplash.com/photos/elegant-dining-tables-set-in-a-cozy-restaurant-interior-jSH-7IjJVsQ",
    },
    theme: { bg: "#efe7d6", fg: "#0c1a1d", accent: "#c9a25a" },
  },
  {
    slug: "artisan",
    name: "Ondin",
    kind: "Plombier chauffagiste",
    url: "https://demo-artisan-tau.vercel.app",
    repo: "https://github.com/theocb13/demo-artisan",
    headline: "Fuite ? Panne ? On arrive.",
    summary:
      "Un dépanneur au style signalétique de chantier : choix du problème en un clic, estimateur de prix, disponibilité en direct, zone d'intervention et demande de devis en 3 étapes.",
    features: ["Estimateur de prix", "Zone d'intervention", "Devis en ligne"],
    photo: {
      src: u("photo-1676210134188-4c05dd172f89"),
      credit: "Timur Shakerzianov",
      page: "https://unsplash.com/photos/a-man-working-on-a-pipe-in-a-wall-c314Gh8dXAo",
    },
    theme: { bg: "#f1efe9", fg: "#111316", accent: "#ffd000" },
  },
];

export type SideProject = {
  slug: string;
  name: string;
  kind: string;
  tagline: string;
  role: string;
  status: string;
  platforms: string;
  summary: string;
  problem: string;
  features: string[];
  highlights: string[]; // version courte des fonctionnalités, pour la carte de la page d'accueil
  stack: string[];
  challenges: { title: string; text: string }[];
  nextSteps: string;
  tags: string[];
  accent: { primary: string; secondary: string };
  // Captures portrait de l'app, à déposer dans public/projects/ (ex. "/projects/compasssport-1.webp").
  // Tant que la liste est vide, la page affiche la maquette de l'app à la place.
  screenshots: { src: string; alt: string }[];
  github?: string; // TODO : lien GitHub (laisser vide tant que le dépôt est privé)
  demo?: { label: string; href: string }; // TODO : lien démo / APK
};

// Projets personnels, présentés hors des démos clients.
export const sideProjects: SideProject[] = [
  {
    slug: "compasssport",
    name: "CompassSport",
    kind: "Application mobile · co-fondateur technique",
    tagline: "Trouver et réserver un terrain de padel ou de futsal autour d'Aix-Marseille, en un seul endroit.",
    role: "Co-fondateur technique (dev & produit). Mon associé gère le développement commercial et les partenariats clubs.",
    status: "Prototype fonctionnel (APK Android via EAS Build), phase de validation terrain à venir.",
    platforms: "Android (iOS prévu via EAS Submit)",
    summary:
      "CompassSport est une app mobile hyperlocale qui agrège plus de 23 clubs de padel et de futsal de la région Aix-Marseille. Elle donne une vue transversale entre les clubs (disponibilités, filtres, carte), ce qu'aucune plateforme de club individuelle ne propose, puis redirige intelligemment vers la réservation.",
    problem:
      "L'offre padel est fragmentée entre Playtomic, Doinsport et les apps propres à chaque club. Le joueur doit jongler entre plusieurs plateformes pour trouver un terrain près de chez lui.",
    features: [
      "Redirection intelligente vers la réservation : lien direct, sinon recherche Google pré-remplie, sinon appel téléphonique",
      "Filtres avancés « ouvert maintenant » et par ville",
      "Mini-carte interactive (Leaflet dans une WebView)",
      "Authentification et favoris synchronisés (Supabase, Row Level Security)",
      "Réinitialisation du mot de passe par code à 6 chiffres envoyé par email (Resend SMTP)",
      "Écran de statistiques personnelles",
      "Partage d'un club via la Share API native",
      "UI soignée : tab bar flottante en pilule, micro-animations (cœur, chevrons, pressables), skeleton loaders, pull-to-refresh, empty states",
    ],
    highlights: ["23+ clubs agrégés", "Redirection vers la réservation", "Carte interactive", "Favoris synchronisés"],
    stack: ["React Native", "Expo (SDK 53)", "EAS Build", "Supabase", "Resend", "Leaflet"],
    challenges: [
      {
        title: "Une carte compatible Expo Go",
        text: "react-native-maps n'est plus compatible avec Expo Go à partir du SDK 53 : j'ai intégré une carte Leaflet dans une WebView.",
      },
      {
        title: "Réinitialiser un mot de passe sans deep link",
        text: "Les liens de réinitialisation ne fonctionnent pas sous Expo Go : l'utilisateur reçoit à la place un code à 6 chiffres par email.",
      },
      {
        title: "Sécuriser les données",
        text: "Policies Row Level Security sur Supabase, plus une vue SQL de suivi des abonnés.",
      },
      {
        title: "Variables d'environnement dans le cloud",
        text: "Le fichier .env n'est pas versionné : les variables sont injectées dans les builds cloud EAS via eas env.",
      },
    ],
    nextSteps:
      "Validation terrain avec de vrais utilisateurs, partenariats clubs (QR codes en club), publication sur l'App Store.",
    tags: ["React Native", "Expo", "Supabase", "Mobile", "JavaScript", "Produit", "Startup"],
    accent: { primary: "#4F46E5", secondary: "#C4F82A" },
    screenshots: [
      { src: "/projects/compasssport-1.webp", alt: "Onglet Clubs : recherche, filtres Padel et Futsal, cartes de clubs avec photo, distance et horaires" },
      { src: "/projects/compasssport-2.webp", alt: "Onglet Carte : carte de Marseille avec les clubs de padel et de futsal en marqueurs" },
      { src: "/projects/compasssport-3.webp", alt: "Fiche du club Padel Marseille : photo, note, adresse, horaires, mini-carte et bouton Réserver en ligne" },
      { src: "/projects/compasssport-4.webp", alt: "Onglet Profil : clubs favoris, sport préféré, abonnement et réglages du compte" },
      { src: "/projects/compasssport-5.webp", alt: "Écran Mes stats : répartition des favoris entre padel et futsal, villes explorées" },
    ],
    github: undefined, // TODO : lien GitHub
    demo: undefined, // TODO : { label: "Télécharger l'APK", href: "…" }
  },
];

export type Offer = {
  name: string;
  price: string;
  unit?: string;
  pitch: string;
  items: string[];
  cta: string;
  badge?: string;
  featured?: boolean;
};

// Les 3 offres principales.
export const offers: Offer[] = [
  {
    name: "Site web",
    price: "390 €",
    unit: "à partir de",
    pitch: "Un site sur mesure pour être trouvé, rassurer et recevoir des demandes.",
    items: [
      "Design sur mesure, adapté au mobile",
      "Rapide : 100/100 visé sur Lighthouse",
      "Horaires, carte, formulaire de contact",
      "Réservation ou commande en ligne en option (dès 790 €)",
      "En ligne en 2 à 3 semaines",
    ],
    cta: "Parler de mon site",
  },
  {
    name: "Application mobile",
    price: "1 900 €",
    unit: "à partir de",
    pitch: "Une vraie application iPhone et Android, publiée sur l'App Store et Google Play.",
    items: [
      "Une seule base de code pour iOS et Android (React Native)",
      "Builds de production et publication sur les stores",
      "Notifications push",
      "Comptes clients, fidélité, réservations…",
      "Accompagnement jusqu'à la validation par Apple et Google",
    ],
    cta: "Parler de mon application",
    badge: "App Store + Google Play",
    featured: true,
  },
  {
    name: "Outil sur mesure",
    price: "800 €",
    unit: "à partir de",
    pitch: "Un outil interne qui remplace les tableaux Excel, les carnets et les allers-retours par SMS.",
    items: [
      "Gestion des commandes",
      "Planning et rendez-vous de l'équipe",
      "Suivi du stock",
      "Espace client sécurisé",
      "Automatisations : rappels, emails, devis et factures",
    ],
    cta: "Parler de mon outil",
  },
];

// Offre de lancement, affichée au-dessus des offres. Mettre active à false pour la masquer.
export const launchOffer = {
  active: true,
  title: "Offre de lancement : -20 % pour mes 3 premiers clients",
  text: "En échange, vous me laissez un avis honnête une fois votre projet livré.",
};

// Options, à ajouter à n'importe quelle offre.
export const options = [
  {
    name: "Visibilité locale",
    price: "190 €",
    unit: "à partir de",
    text: "Fiche Google Business optimisée, QR code pour récolter des avis, référencement local pour sortir quand on cherche votre métier près de chez vous.",
  },
  {
    name: "Maintenance et hébergement",
    price: "29 €",
    unit: "par mois, à partir de",
    text: "Hébergement, nom de domaine, mises à jour, sauvegardes et petites modifications. Réponse sous 48 h, sans engagement.",
  },
];

export const steps = [
  { title: "On échange", text: "Un appel ou un rendez-vous de 30 minutes, gratuit, pour comprendre votre activité et vos objectifs." },
  { title: "Je propose", text: "Un devis clair au prix fixe et une première maquette sous 5 jours." },
  { title: "Je construis", text: "Vous suivez l'avancement sur un lien privé et donnez votre avis à chaque étape." },
  { title: "On met en ligne", text: "Mise en ligne du site, publication de l'appli sur les stores : tout est prêt, et je reste disponible." },
];

export const faq = [
  {
    q: "Je n'y connais rien en informatique, c'est un problème ?",
    a: "Pas du tout. Je m'occupe de la technique (hébergement, nom de domaine, mises à jour) et je vous explique tout simplement. Vous n'avez qu'à me fournir vos textes et photos, et je peux vous aider à les rédiger.",
  },
  {
    q: "Combien de temps faut-il ?",
    a: `En général ${site.delay} pour un site. Comptez plutôt 6 à 10 semaines pour une application mobile ou un outil sur mesure, selon les fonctionnalités. Le délai exact est écrit dans le devis.`,
  },
  {
    q: "Mon application sera-t-elle vraiment sur l'App Store et Google Play ?",
    a: "Oui. Je livre une application native, compilée pour la production, et je m'occupe de la publication et de la validation par Apple et Google. Elle est publiée sur votre propre compte développeur : comptez 99 $ par an chez Apple et 25 $ une seule fois chez Google, payés directement à eux.",
  },
  {
    q: "Le site m'appartient-il ?",
    a: "Oui. Le nom de domaine est à votre nom et le code vous est remis. Vous restez libre de changer de prestataire quand vous le souhaitez.",
  },
  {
    q: "Pourrai-je modifier mes horaires ou mes tarifs moi-même ?",
    a: "Oui si vous le souhaitez : je prévois un espace pour modifier vos contenus et une courte formation. Avec l'option maintenance, il suffit de m'envoyer un message.",
  },
  {
    q: "Comment se passe le paiement ?",
    a: "30 % à la signature du devis, le reste à la livraison. Pas de mauvaise surprise : le prix du devis est le prix final.",
  },
];
