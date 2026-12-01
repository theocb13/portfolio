// Toutes les infos modifiables du site sont ici.

export const site = {
  brand: "Théo.dev",
  name: "Théo",
  role: "Développeur web freelance",
  area: "Toulon et à distance",
  email: "theocb13@gmail.com",
  // Laisser vide ("") pour masquer un lien.
  links: {
    github: "https://github.com/theocb13",
    linkedin: "",
    malt: "",
  },
  delay: "2 à 3 semaines",
  // Photo de profil dans public/ (ex. "/theo.webp"). Laisser vide pour afficher l'initiale.
  photo: "",
};

// Informations légales (page /mentions-legales). Laisser vide ce qui n'est pas encore connu : la ligne est masquée.
export const legal = {
  fullName: "", // TODO : nom et prénom
  status: "", // TODO : ex. « Entrepreneur individuel (micro-entreprise) »
  siret: "", // TODO
  city: "Toulon",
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
    "Je suis Théo, développeur web freelance basé à Toulon. Je conçois et je code moi-même chaque site, du design jusqu'à la mise en ligne : pas de sous-traitance, pas de modèle tout fait.",
    "J'utilise les mêmes outils que les grandes plateformes du web (React, Next.js) pour livrer des sites rapides, bien référencés et faciles à faire évoluer. En parallèle, je suis co-fondateur technique de CompassSport, une application mobile pour réserver un terrain de padel ou de futsal.",
  ],
  values: [
    { title: "Sur mesure", text: "Un design pensé pour votre métier et votre clientèle, jamais un thème recyclé." },
    { title: "Sans jargon", text: "Des explications simples et des choix argumentés. Vous savez toujours où en est votre site." },
    { title: "Proche de vous", text: "Basé à Toulon, je travaille aussi à distance, et je reste joignable après la mise en ligne." },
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
    { label: "Prix", values: ["Abonnement tant que le site existe", "Élevé", "Prix fixe, dès 490 €"] },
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
  "Maquette de la page d'accueil avant de lancer le développement",
  "Paiement en deux fois",
  "Nom de domaine et code à votre nom",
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
  // Ambiance du panneau plein écran sur la page d'accueil : fond, texte et formes en dégradé.
  scene: { bg: string; fg: string; from: string; to: string; shape: "circle" | "triangle" | "hexagon" | "octagon" | "pill" };
};

export const projects: Project[] = [
  {
    slug: "salon",
    name: "Maison Sève",
    kind: "Salon de coiffure",
    url: "https://demo-salon-pearl.vercel.app",
    repo: "https://github.com/theocb13/demo-salon",
    headline: "Des coupes qui vous ressemblent.",
    summary:
      "Site vitrine pour un salon de coiffure : prestations et tarifs clairs, galerie, horaires en direct et prise de rendez-vous en ligne en quelques clics.",
    features: ["Réservation en ligne", "Statut « ouvert maintenant »", "Grille tarifaire"],
    photo: {
      src: u("photo-1633681926035-ec1ac984418a"),
      credit: "Benyamin Bohlouli",
      page: "https://unsplash.com/photos/_C-S7LqxHPw",
    },
    theme: { bg: "#f7f3ee", fg: "#1c1a17", accent: "#9a4a2e" },
    scene: { bg: "#f3e6dc", fg: "#4a2117", from: "#f0b08f", to: "#9a4a2e", shape: "circle" },
  },
  {
    slug: "boulangerie",
    name: "Les Mies Dorées",
    kind: "Boulangerie artisanale",
    url: "https://demo-boulangerie-opal.vercel.app",
    repo: "https://github.com/theocb13/demo-boulangerie",
    headline: "Le bon pain, chaque matin.",
    summary:
      "Site vitrine pour une boulangerie de quartier : produits de saison, horaires, et commande de gâteaux en ligne à retirer en boutique.",
    features: ["Commande de gâteaux", "Carte des produits", "Horaires en direct"],
    photo: {
      src: u("photo-1704809940297-c8b0fe1c1028"),
      credit: "clement proust",
      page: "https://unsplash.com/photos/kdbaK6Q9G2U",
    },
    theme: { bg: "#fbf7f0", fg: "#2b1d14", accent: "#a4511c" },
    scene: { bg: "#1f140d", fg: "#f6d9a8", from: "#f2b25c", to: "#a4511c", shape: "octagon" },
  },
  {
    slug: "restaurant",
    name: "Le Galet",
    kind: "Bistrot méditerranéen",
    url: "https://demo-restaurant-lime.vercel.app",
    repo: "https://github.com/theocb13/demo-restaurant",
    headline: "La mer dans l'assiette.",
    summary:
      "Site pour un restaurant de quartier : carte filtrable (végétarien, sans gluten), réservation de table par service avec ajout à l'agenda, groupes et privatisation.",
    features: ["Réservation de table", "Carte filtrable", "Service en direct"],
    photo: {
      src: u("photo-1766832255363-c9f060ade8b0"),
      credit: "Tanja Tepavac",
      page: "https://unsplash.com/photos/elegant-dining-tables-set-in-a-cozy-restaurant-interior-jSH-7IjJVsQ",
    },
    theme: { bg: "#f6f1e7", fg: "#17201e", accent: "#1d5563" },
    scene: { bg: "#d9e8e8", fg: "#103640", from: "#86c9cd", to: "#1d5563", shape: "triangle" },
  },
  {
    slug: "artisan",
    name: "Ondin",
    kind: "Plombier chauffagiste",
    url: "https://demo-artisan-tau.vercel.app",
    repo: "https://github.com/theocb13/demo-artisan",
    headline: "Le plombier qui arrive vite.",
    summary:
      "Site pour un artisan du dépannage : disponibilité en direct, estimateur de prix, vérification de la zone d'intervention sur carte et demande de devis en 3 étapes.",
    features: ["Estimateur de prix", "Zone d'intervention", "Devis en ligne"],
    photo: {
      src: u("photo-1676210134188-4c05dd172f89"),
      credit: "Timur Shakerzianov",
      page: "https://unsplash.com/photos/a-man-working-on-a-pipe-in-a-wall-c314Gh8dXAo",
    },
    theme: { bg: "#f4f6f9", fg: "#0d1f33", accent: "#c2410c" },
    scene: { bg: "#1b2a9e", fg: "#ffd98a", from: "#ff8a3d", to: "#ffd98a", shape: "hexagon" },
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
  featured?: boolean;
};

export const offers: Offer[] = [
  {
    name: "Vitrine",
    price: "490 €",
    unit: "à partir de",
    pitch: "Une page soignée pour être trouvé et contacté.",
    items: [
      "Site une page sur mesure",
      "Adapté mobile, rapide (100/100 Lighthouse)",
      "Horaires, carte, contact",
      "Référencement local de base",
      "Livré en 2 semaines",
    ],
  },
  {
    name: "Complet",
    price: "990 €",
    unit: "à partir de",
    pitch: "Votre activité en ligne, réservations et commandes incluses.",
    items: [
      "Tout de l'offre Vitrine",
      "Jusqu'à 5 pages",
      "Réservation ou commande en ligne",
      "Fiche Google Business optimisée",
      "Formation pour modifier vos contenus",
    ],
    featured: true,
  },
  {
    name: "Sérénité",
    price: "29 €",
    unit: "par mois",
    pitch: "Je m'occupe de tout, vous vous occupez de vos clients.",
    items: [
      "Hébergement et nom de domaine",
      "Mises à jour et sauvegardes",
      "Petites modifications incluses",
      "Réponse sous 48 h",
      "Sans engagement",
    ],
  },
];

export const steps = [
  { title: "On échange", text: "Un appel de 30 minutes, gratuit, pour comprendre votre activité et vos objectifs." },
  { title: "Je propose", text: "Un devis clair au prix fixe et une maquette de la page d'accueil sous 5 jours." },
  { title: "Je construis", text: "Vous suivez l'avancement sur un lien privé et donnez votre avis à chaque étape." },
  { title: "On met en ligne", text: "Mise en ligne, nom de domaine, Google : tout est prêt, et je reste disponible." },
];

export const faq = [
  {
    q: "Je n'y connais rien en informatique, c'est un problème ?",
    a: "Pas du tout. Je m'occupe de la technique (hébergement, nom de domaine, mises à jour) et je vous explique tout simplement. Vous n'avez qu'à me fournir vos textes et photos, et je peux vous aider à les rédiger.",
  },
  {
    q: "Combien de temps faut-il pour avoir mon site ?",
    a: `En général ${site.delay} entre notre premier échange et la mise en ligne, selon la taille du projet et la rapidité des retours.`,
  },
  {
    q: "Le site m'appartient-il ?",
    a: "Oui. Le nom de domaine est à votre nom et le code vous est remis. Vous restez libre de changer de prestataire quand vous le souhaitez.",
  },
  {
    q: "Pourrai-je modifier mes horaires ou mes tarifs moi-même ?",
    a: "Oui avec l'offre Complet, qui inclut une courte formation. Avec la formule Sérénité, il suffit de m'envoyer un message.",
  },
  {
    q: "Comment se passe le paiement ?",
    a: "30 % à la signature du devis, le reste à la mise en ligne. Pas de mauvaise surprise : le prix du devis est le prix final.",
  },
];
