export type ExperienceCategory = 'entrepreneuriat' | 'commercial';

export interface ExperienceItem {
  id: string;
  index: string;
  role: string;
  organization: string;
  subtitle: string;
  category: ExperienceCategory;
  categoryLabel: string;
  location: string;
  statusLabel: string;
  summary: string;
  highlights: string[];
  details: string[];
  url?: string;
  urlLabel?: string;
  clientLabel?: string;
  clientName?: string;
  clientDescription?: string;
  clientUrl?: string;
  image?: string;
  imageAlt?: string;
  featured?: boolean;
}

export interface PassionItem {
  id: string;
  index: string;
  title: string;
  discipline: string;
  description: string;
  takeaway: string;
  image?: string;
  imageAlt?: string;
}

export interface SkillItem {
  id: string;
  index: string;
  name: string;
  category: 'business' | 'digital' | 'langues';
  categoryLabel: string;
  context: string;
}

export const PORTFOLIO_IMAGES = {
  portrait: '/assets/aistudio/d7e52abf-ebc5-462c-9ddc-05f36b74cc39_95ed0248.jpeg',
  choufliCite: '/src/assets/images/choufli_cite_studio_1797259551790.jpg',
  tapTn: '/src/assets/images/tap_tn_commerce_1797259551606.jpg',
  f1: '/src/assets/images/passion_f1_precision_1797259553088.jpg',
  interiorArt: '/src/assets/images/passion_interior_art_1797259552150.jpg',
  sportsCar: '/src/assets/images/objectif_sportscar_concept_1797259553410.jpg',
} as const;

export const HERO_PILLARS = [
  {
    index: '01',
    label: 'Management',
    value: 'ISCAE Manouba, 2ème LSG',
  },
  {
    index: '02',
    label: 'Vente terrain',
    value: 'Porte-à-porte chez BNA Assurance',
  },
  {
    index: '03',
    label: 'Entrepreneuriat',
    value: 'Choufli Cité, Z&Y Corporation & tap.tn',
  },
  {
    index: '04',
    label: 'Objectif',
    value: 'Créer ma propre marque de voitures de sport',
  },
] as const;

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'choufli-cite',
    index: '01',
    role: 'Fondateur',
    organization: 'Choufli Cité',
    subtitle: 'Agence web et automatisation IA, Tunisie',
    category: 'entrepreneuriat',
    categoryLabel: 'Entrepreneuriat',
    location: 'Tunis, Tunisie',
    statusLabel: 'Projet actif',
    featured: true,
    image: PORTFOLIO_IMAGES.choufliCite,
    imageAlt: 'Espace de création web et automatisation IA de Choufli Cité',
    url: 'https://choufli-cite-agence-web-en-tunisie-501228927399.europe-west3.run.app/',
    urlLabel: 'Visiter Choufli Cité',
    clientLabel: 'Le client le plus important',
    clientName: 'Humain01 AI',
    clientDescription:
      'Plateforme d’employés IA de confiance pour les PME : 7 agents spécialisés (vente, marketing, opérations, RH, juridique, finance et support) orchestrés 24h/24 sous le contrôle de l’entreprise.',
    clientUrl:
      'https://humain01.com/?utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAZXh0bgNhZW0CMTEAcGRvZgJzcnRjBmFwcF9pZA85MzY2MTk3NDMzOTI0NTkAAacanJ_8EZUhgMrY92xmrKsvIsnUI2dzz1PqIJ4BPcQTUw7Z8Z1VgiJzgsWxuQ_aem_2o_W30FGjDu_mNENuzfyzA',
    summary:
      'Création de sites, identité visuelle et présence sur les réseaux sociaux pour les PME tunisiennes, avec intégration d’automatisations par intelligence artificielle.',
    highlights: [
      'Sites web & identité visuelle sur mesure pour PME tunisiennes',
      'Réponses automatisées aux clients et traitement des demandes par IA',
      'Délégation des tâches répétitives pour libérer le temps des équipes',
      'Le client le plus important : Humain01 AI (employés IA pour PME)',
    ],
    details: [
      'Création de sites web vitrines et plateformes orientées conversion, accompagnés d’une identité visuelle claire et cohérente.',
      'Déploiement d’une présence structurée sur les réseaux sociaux adaptée au marché tunisien.',
      'Intégration de workflows d’automatisation par intelligence artificielle : réponses instantanées aux prospects, qualification et traitement des demandes, et automatisation des tâches répétitives pour faire gagner un temps concret aux équipes.',
      'Le client le plus important de l’agence est Humain01 AI, une plateforme d’employés IA de confiance conçue pour les PME : une équipe de 7 agents spécialisés (vente, marketing, opérations, ressources humaines, juridique, finance et support client) qui collaborent 24h/24 sous le contrôle humain et dans le respect des standards de confidentialité (RGPD, PIPEDA et Loi 25).',
    ],
  },
  {
    id: 'tap-tn',
    index: '02',
    role: 'Co-fondateur',
    organization: 'tap.tn',
    subtitle: 'Version tunisienne de Shopify · E-commerce Tunisie',
    category: 'entrepreneuriat',
    categoryLabel: 'Entrepreneuriat',
    location: 'Tunisie',
    statusLabel: 'Projet actif',
    featured: true,
    image: PORTFOLIO_IMAGES.tapTn,
    imageAlt: 'Expérience e-commerce et gestion de commandes sur tap.tn',
    url: 'https://tap.tn',
    urlLabel: 'Accéder à tap.tn',
    summary:
      'Une version tunisienne de Shopify dont j’ai eu l’idée pour encourager les étudiants à créer leur propre projet, tout en permettant aux commerçants tunisiens de lancer leur boutique (sa-boutique.tap.tn ou domaine propre) avec paiement à la livraison.',
    highlights: [
      'Conçue pour encourager les étudiants à créer leur propre projet',
      'Commande sans création de compte · Paiement à la livraison',
      'Suivi complet : confirmation, injoignables, retours, paniers abandonnés',
      'Sans abonnement : 0,3 % par commande reçue · 15 DT offerts à l’inscription',
    ],
    details: [
      'Imaginée comme une version tunisienne de Shopify, l’idée de tap.tn est née de mon envie d’encourager les étudiants à se lancer et à créer leur propre projet e-commerce sans barrière technique ni abonnement mensuel.',
      'Boutique en ligne au nom du porteur de projet ou commerçant (sous-domaine sa-boutique.tap.tn ou nom de domaine personnalisé), disponible en arabe et en français, avec commande fluide sans création de compte et paiement à la livraison.',
      'Espace de gestion complet côté commerçant : suivi de chaque commande de la confirmation à la livraison, gestion des clients injoignables, des retours et des paniers abandonnés.',
      'Outils intégrés de croissance et logistique : alertes Telegram en temps réel, Pixel Meta pour le suivi publicitaire, transmission directe des commandes confirmées au transporteur, gestion des promotions et lien de suivi client.',
      'Modèle transparent sans abonnement mensuel : 0,3 % du montant des produits par commande reçue, prélevé sur un crédit prépayé (15 DT offerts à l’inscription), avec option de vitrine sur mesure sur demande.',
    ],
  },
  {
    id: 'bna-assurance',
    index: '03',
    role: 'Commercial',
    organization: 'BNA Assurance',
    subtitle: 'Vente en porte-à-porte',
    category: 'commercial',
    categoryLabel: 'Commercial & Relation Client',
    location: 'Tunis, Tunisie',
    statusLabel: 'Expérience terrain',
    summary:
      'Prospection directe sur le terrain, écoute active des besoins et conclusion de contrats directement chez les clients.',
    highlights: [
      'Prospection directe en porte-à-porte',
      'Découverte des besoins et conseil personnalisé',
      'Négociation et signature de contrats sur place',
    ],
    details: [
      'Approche directe des particuliers et professionnels sur le terrain pour établir un climat de confiance dès les premières secondes.',
      'Diagnostic précis des besoins en couverture et présentation claire des garanties adaptées.',
      'Gestion des objections, négociation responsable et conclusion des contrats en face-à-face.',
    ],
  },
  {
    id: 'zy-corporation',
    index: '04',
    role: 'Co-fondateur et manager',
    organization: 'Z&Y Corporation',
    subtitle: 'Agence de design d’intérieur, Tunis',
    category: 'entrepreneuriat',
    categoryLabel: 'Entrepreneuriat',
    location: 'Tunis, Tunisie',
    statusLabel: 'Expérience fondatrice',
    summary:
      'Co-fondation et management quotidien d’une agence d’architecture et de design d’intérieur à Tunis avant de me consacrer à Choufli Cité.',
    highlights: [
      'Création et structuration de l’agence à partir de zéro',
      'Relation client, suivi de chantier et coordination d’équipe',
      'Maîtrise des délais et fidélisation de la clientèle',
    ],
    details: [
      'Pilotage complet de la relation client : compréhension des attentes esthétiques et budgétaires, propositions d’aménagement et suivi régulier.',
      'Coordination quotidienne de l’équipe et des intervenants pour garantir la tenue des délais et la qualité d’exécution.',
      'Une école entrepreneuriale décisive pour apprendre à bâtir une structure de zéro, puis transmise pour me consacrer pleinement à Choufli Cité.',
    ],
  },
  {
    id: 'teleperformance-actif',
    index: '05',
    role: 'Télé-opérateur puis formateur',
    organization: 'Teleperformance et Actif Contact',
    subtitle: 'Relation client & formation',
    category: 'commercial',
    categoryLabel: 'Commercial & Relation Client',
    location: 'Tunis, Tunisie',
    statusLabel: 'Parcours initial',
    summary:
      'Relation client à distance à haut volume, suivie d’une évolution vers la formation et l’accompagnement des nouvelles recrues.',
    highlights: [
      'Gestion de la relation client à distance et résolution de demandes',
      'Montée en responsabilité vers le rôle de formateur',
      'Transmission des méthodes d’écoute, de discours et de qualité',
    ],
    details: [
      'Maîtrise de la communication à distance, de la gestion des situations exigeantes et de la satisfaction client.',
      'Conception et animation de sessions d’intégration pour former les nouvelles recrues aux standards métier et aux techniques d’échange.',
    ],
  },
];

export const EDUCATION = [
  {
    index: '01',
    period: '2023',
    institution: 'École Internationale de Tunis',
    program: 'Bachelier depuis 2023 · École française',
    description:
      'Obtention du baccalauréat en 2023 à l’issue d’un parcours secondaire dans une école française à Tunis.',
  },
  {
    index: '02',
    period: '1ʳᵉ année',
    institution: 'Université du Luxembourg',
    program: 'Bachelor in Business Administration',
    description:
      'Première année d’études supérieures en Business Administration au Luxembourg, arrêtée en cours de première année avant de rentrer poursuivre mon parcours en Tunisie.',
  },
  {
    index: '03',
    period: 'Actuellement',
    institution: 'ISCAE Manouba',
    program: 'Études en management · 2ème LSG',
    description: 'Formation actuelle en sciences de gestion et management.',
  },
] as const;

export const PASSIONS: PassionItem[] = [
  {
    id: 'f1',
    index: '01',
    title: 'Formule 1',
    discipline: 'Stratégie · Précision · Performance',
    description:
      'Stratégie, précision, travail d’équipe : la F1 est le sport où la technique rencontre la performance, à quelques millièmes de seconde près.',
    takeaway: 'Lecture stratégique et exigence du détail',
    image: PORTFOLIO_IMAGES.f1,
    imageAlt: 'Élément aérodynamique en carbone et étrier de frein haute performance',
  },
  {
    id: 'art',
    index: '02',
    title: 'Art & Design',
    discipline: 'Volumes · Lumière · Matières',
    description:
      'L’art sous toutes ses formes m’inspire. Mon expérience dans le design d’intérieur m’a donné l’œil pour les volumes, la lumière et les matières.',
    takeaway: 'Sens esthétique appliqué au digital et au produit',
    image: PORTFOLIO_IMAGES.interiorArt,
    imageAlt: 'Architecture intérieure minimaliste à Tunis avec arches et lumière naturelle',
  },
  {
    id: 'mma',
    index: '03',
    title: 'MMA',
    discipline: 'Discipline · Résilience · Compétition',
    description:
      'Les arts martiaux mixtes m’ont appris la discipline, la gestion de la pression et l’humilité. Mon objectif : revenir à la compétition.',
    takeaway: 'Calme sous pression et constance dans l’effort',
  },
  {
    id: 'musique',
    index: '04',
    title: 'Musique',
    discipline: 'Rythme · Concentration · Équilibre',
    description:
      'La musique m’accompagne au quotidien, pour me concentrer, m’entraîner ou me détendre.',
    takeaway: 'Ancrage quotidien entre travail et entraînement',
  },
];

export const OBJECTIVE_PILLARS = [
  {
    index: '01',
    title: 'Performance',
    description: 'La précision et la technique de la Formule 1 comme référence.',
  },
  {
    index: '02',
    title: 'Design',
    description: 'Un œil formé à l’architecture d’intérieur : volumes, lumière, matières.',
  },
  {
    index: '03',
    title: 'Entreprise',
    description: 'L’expérience de monter des agences à partir de zéro.',
  },
] as const;

export const SKILLS: SkillItem[] = [
  {
    id: 'vente',
    index: '01',
    name: 'Vente et négociation',
    category: 'business',
    categoryLabel: 'Business & Terrain',
    context: 'Prospection porte-à-porte et closing direct',
  },
  {
    id: 'relation-client',
    index: '02',
    name: 'Relation client',
    category: 'business',
    categoryLabel: 'Business & Terrain',
    context: 'Écoute, fidélisation et accompagnement terrain ou à distance',
  },
  {
    id: 'formation',
    index: '03',
    name: 'Formation et coaching',
    category: 'business',
    categoryLabel: 'Business & Terrain',
    context: 'Intégration et montée en compétence de nouvelles recrues',
  },
  {
    id: 'gestion-equipe',
    index: '04',
    name: 'Gestion d’équipe',
    category: 'business',
    categoryLabel: 'Business & Terrain',
    context: 'Coordination quotidienne de projets et tenue des délais',
  },
  {
    id: 'sites-web',
    index: '05',
    name: 'Création de sites web',
    category: 'digital',
    categoryLabel: 'Digital & IA',
    context: 'Sites vitrines, e-commerce et identité visuelle',
  },
  {
    id: 'automatisation-ia',
    index: '06',
    name: 'Automatisation IA',
    category: 'digital',
    categoryLabel: 'Digital & IA',
    context: 'Réponses clients, traitement des demandes et gain de temps PME',
  },
  {
    id: 'anthropic-trainer',
    index: '07',
    name: 'Anthropic Approved Claude SMB Trainer',
    category: 'digital',
    categoryLabel: 'Digital & IA',
    context: 'Formation et déploiement de Claude auprès des PME',
  },
  {
    id: 'marketing-digital',
    index: '08',
    name: 'Marketing digital',
    category: 'digital',
    categoryLabel: 'Digital & IA',
    context: 'Réseaux sociaux, Pixel Meta et acquisition locale',
  },
  {
    id: 'fr',
    index: '09',
    name: 'Français',
    category: 'langues',
    categoryLabel: 'Langues',
    context: 'Scolarité internationale et pratique professionnelle courante',
  },
  {
    id: 'ar',
    index: '10',
    name: 'Arabe',
    category: 'langues',
    categoryLabel: 'Langues',
    context: 'Langue maternelle · Négociation terrain et projets locaux',
  },
  {
    id: 'en',
    index: '11',
    name: 'Anglais',
    category: 'langues',
    categoryLabel: 'Langues',
    context: 'Veille technique, documentation et échanges internationaux',
  },
  {
    id: 'tr',
    index: '12',
    name: 'Turc',
    category: 'langues',
    categoryLabel: 'Langues',
    context: 'Maîtrise opérationnelle et ouverture culturelle',
  },
  {
    id: 'ru',
    index: '13',
    name: 'Russe',
    category: 'langues',
    categoryLabel: 'Langues',
    context: 'Pratique linguistique et communication interculturelle',
  },
];

export const CONTACT_CHANNELS = {
  email: 'youssefgrami082@gmail.com',
  whatsappUrl: 'https://wa.me/21696866012',
  whatsappDisplay: '+216 96 866 012',
  linkedinUrl: 'https://www.linkedin.com/feed/',
  location: 'Tunis, Tunisie',
} as const;
