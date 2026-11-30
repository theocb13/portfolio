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
};

const u = (id: string) => `https://images.unsplash.com/${id}`;

export type Project = {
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
  },
  {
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
  },
  {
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
  },
  {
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
  },
];

export type SideProject = {
  name: string;
  kind: string;
  summary: string;
  features: string[];
  stack: string[];
  link?: { label: string; href: string };
};

// Projets personnels, présentés hors des démos clients.
export const sideProjects: SideProject[] = [
  {
    name: "CompassSport",
    kind: "Application mobile · projet personnel",
    summary:
      "Annuaire des clubs de padel et de futsal à Marseille : carte interactive, recherche, filtres avancés et tri par distance, fiches clubs avec horaires, comptes utilisateurs et abonnement avec réductions pour les moins de 26 ans.",
    features: ["Carte interactive", "Géolocalisation", "Comptes et abonnement", "Statistiques"],
    stack: ["React Native", "Expo", "Supabase", "Leaflet"],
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
