/**
 * Données officielles NeyvStore — strictement issues du dossier commercial.
 */

export const COMPANY_INFO = {
  name: "NEYVSTORE",
  activity: "Solutions informatiques, réseaux & sécurité électronique",
  slogan: "SÉCURISEZ CE QUI COMPTE. OPTIMISEZ CE QUI FONCTIONNE.",
  phone: "+221 70 985 66 00",
  phoneDisplay: "70 985 66 00",
  phoneRaw: "+221709856600",
  whatsappUrl: "https://wa.me/221709856600",
  email: "neyvstore@gmail.com",
  city: "Dakar",
  country: "Sénégal",
  zone: "Dakar et environs",
  targets: [
    "PME",
    "Commerces",
    "Bureaux",
    "Écoles",
    "Cabinets",
    "Associations",
    "Administrations",
    "Résidences",
    "Particuliers",
  ],
  pillars: ["Comprendre", "Concevoir", "Installer", "Configurer", "Maintenir"],
};

export const TRUST_PILLARS = [
  {
    id: "01",
    title: "Un seul interlocuteur",
    description:
      "Informatique, réseau, Wi-Fi et vidéosurveillance : fini les allers-retours entre prestataires.",
  },
  {
    id: "02",
    title: "Des pannes anticipées",
    description:
      "Une maintenance préventive plutôt qu'un simple dépannage d'urgence, pour éviter les arrêts coûteux.",
  },
  {
    id: "03",
    title: "Des devis clairs",
    description:
      "Un chiffrage poste par poste, sans surprise à la facturation. Vous savez ce que vous payez.",
  },
  {
    id: "04",
    title: "Une présence digitale",
    description:
      "Sites web, catalogues et présence en ligne pour les entreprises encore peu visibles sur Internet.",
  },
];

export const WHATSAPP_MESSAGES = {
  general:
    "Bonjour NeyvStore, je souhaite obtenir un devis pour une solution informatique, réseau ou sécurité.",
  diagnostic:
    "Bonjour NeyvStore, je souhaite demander un diagnostic de mon installation informatique.",
  maintenance:
    "Bonjour NeyvStore, je souhaite obtenir des informations sur vos contrats de maintenance Neyvstore Care.",
  reseau:
    "Bonjour NeyvStore, j'ai un projet d'installation ou d'amélioration de réseau / Wi-Fi et je souhaite en discuter.",
  securite:
    "Bonjour NeyvStore, je souhaite étudier une solution de vidéosurveillance / sécurité électronique.",
  acces:
    "Bonjour NeyvStore, je souhaite obtenir des informations sur une solution de contrôle d'accès / biométrie.",
  siteWeb:
    "Bonjour NeyvStore, je souhaite obtenir un devis pour la création d'un site web.",
  digital:
    "Bonjour NeyvStore, je souhaite développer la présence en ligne de mon entreprise (site web, catalogue, WhatsApp Business).",
  visite:
    "Bonjour NeyvStore, je souhaite planifier une visite technique pour mon projet.",
};

export function getWhatsAppLink(message: string): string {
  return `${COMPANY_INFO.whatsappUrl}?text=${encodeURIComponent(message)}`;
}

export const DOMAINS = [
  {
    id: "informatique",
    num: "01",
    title: "Informatique",
    summary: "Maintenance, dépannage, installation, sauvegardes.",
    description:
      "Des postes fiables, des logiciels à jour et des données sauvegardées, pour que vos équipes travaillent sans interruption.",
  },
  {
    id: "reseaux",
    num: "02",
    title: "Réseaux & Wi-Fi",
    summary: "Audit, câblage, configuration, couverture Wi-Fi.",
    description:
      "Un réseau qui tient la charge, une couverture Wi-Fi réelle dans tous vos espaces et une infrastructure proprement organisée.",
  },
  {
    id: "securite",
    num: "03",
    title: "Sécurité électronique",
    summary: "Vidéosurveillance, NVR/DVR, accès à distance.",
    description:
      "Des caméras bien placées, un enregistrement fiable et un accès sécurisé depuis votre smartphone.",
  },
  {
    id: "digital",
    num: "04",
    title: "Digitalisation",
    summary: "Sites web, catalogues, présence en ligne.",
    description:
      "Une présence professionnelle sur Internet, pensée pour inspirer confiance dès le premier clic.",
  },
];

export const SOLUTIONS = [
  {
    id: "diagnostic",
    tag: "Audit & état des lieux",
    title: "Neyvstore Diagnostic",
    description:
      "Un audit complet de votre parc informatique et de votre sécurité : ordinateurs, réseau, Wi-Fi, imprimantes, sauvegardes, sécurité de base, vidéosurveillance et organisation générale.",
    scope: [
      "Ordinateurs & postes de travail",
      "Réseau filaire & infrastructure Wi-Fi",
      "Imprimantes & périphériques partagés",
      "Systèmes de sauvegardes",
      "Sécurité de base & antivirus",
      "Vidéosurveillance & organisation générale",
    ],
    deliverable: "Un rapport détaillé, des recommandations concrètes et, si besoin, un devis.",
    price: "À partir de 15 000 FCFA",
    priceNote: "Audit complet",
    ctaLabel: "Demander un diagnostic",
    whatsappMsg: WHATSAPP_MESSAGES.diagnostic,
    highlight: false,
  },
  {
    id: "care",
    tag: "Maintenance proactive",
    title: "Neyvstore Care",
    description:
      "Trois formules mensuelles — Essential, Business et Premium — pour transformer une informatique qu'on subit en une informatique dont on s'occupe avant qu'elle ne tombe en panne.",
    tiers: ["Essential", "Business", "Premium"],
    scope: [
      "Contrat de maintenance mensuel",
      "Suivi préventif de votre parc",
      "Interventions planifiées sur site",
      "Priorité de traitement en cas d'urgence",
    ],
    deliverable: "Un suivi continu, adapté à la taille de votre parc.",
    price: "Sur devis",
    priceNote: "3 formules mensuelles",
    ctaLabel: "Découvrir Care",
    whatsappMsg: WHATSAPP_MESSAGES.maintenance,
    highlight: true,
  },
  {
    id: "security",
    tag: "Protection électronique",
    title: "Neyvstore Security",
    description:
      "Audit, installation de caméras IP, NVR/DVR, câblage, configuration réseau et accès à distance depuis smartphone — avec maintenance, remplacement de disque et mises à jour incluses dans la durée.",
    scope: [
      "Audit des besoins de surveillance",
      "Caméras IP & enregistreur NVR/DVR",
      "Câblage & configuration réseau dédiée",
      "Accès à distance depuis smartphone",
      "Maintenance et mises à jour incluses",
    ],
    notes: ["Matériel facturé séparément", "Acompte requis avant commande"],
    deliverable: "Un système clé en main, opérationnel et suivi.",
    price: "Estimation gratuite",
    priceNote: "Matériel facturé séparément",
    ctaLabel: "Sécuriser mes locaux",
    whatsappMsg: WHATSAPP_MESSAGES.securite,
    highlight: false,
  },
  {
    id: "digital",
    tag: "Présence en ligne",
    title: "Neyvstore Digital",
    description:
      "Site vitrine, catalogue en ligne, WhatsApp professionnel, référencement de base ou fonctionnalités métier avancées — nous construisons la présence en ligne qui correspond à votre stade de développement.",
    scope: [
      "Site vitrine professionnel",
      "Catalogue en ligne",
      "WhatsApp Business & Google Maps",
      "Référencement local de base",
      "Fonctionnalités métier avancées",
    ],
    deliverable: "Un site livré, à jour et pensé pour convertir.",
    price: "À partir de 100 000 FCFA",
    priceNote: "Site vitrine",
    ctaLabel: "Lancer mon site",
    whatsappMsg: WHATSAPP_MESSAGES.siteWeb,
    highlight: false,
  },
];

export const CARE_FORMULAS = ["Essential", "Business", "Premium"];

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Comprendre",
    description:
      "Nous échangeons sur votre activité, visitons vos locaux et analysons l'existant avant toute préconisation.",
  },
  {
    step: "02",
    title: "Concevoir",
    description:
      "Nous définissons l'architecture et les équipements adaptés à votre besoin, sans surdimensionner.",
  },
  {
    step: "03",
    title: "Installer",
    description:
      "Pose du matériel, câblage structuré et intégration propre dans votre environnement de travail.",
  },
  {
    step: "04",
    title: "Configurer",
    description:
      "Adressage réseau, paramétrage de la sécurité, comptes et accès, puis tests de bon fonctionnement.",
  },
  {
    step: "05",
    title: "Maintenir",
    description:
      "Suivi, maintenance préventive et interventions dans la durée, pour une installation qui reste fiable.",
  },
];

export const SECURITY_OFFERINGS = [
  "Audit des besoins de surveillance selon les zones et le type de bâtiment",
  "Installation de caméras IP et de systèmes d'enregistrement NVR/DVR",
  "Câblage et configuration réseau dédiés à la vidéosurveillance",
  "Accès aux caméras à distance depuis votre smartphone",
  "Maintenance régulière : remplacement de disque, nettoyage, mise à jour",
  "Sauvegarde de la configuration pour ne jamais repartir de zéro",
];

export const SECURITY_QUESTIONS = [
  "Combien de zones souhaitez-vous surveiller ?",
  "Quel est le type de bâtiment concerné ?",
  "Souhaitez-vous consulter les caméras à distance, depuis votre téléphone ?",
  "Disposez-vous déjà d'un réseau informatique adapté à ce projet ?",
];

export const ARCHITECTURE_CHAIN = [
  { label: "Caméras IP", detail: "Captation" },
  { label: "Switch PoE", detail: "Alimentation" },
  { label: "Enregistreur NVR", detail: "Stockage" },
  { label: "Connexion Internet", detail: "Diffusion" },
  { label: "Smartphone", detail: "Accès distant" },
];

export const DIGITAL_FORMULAS = [
  {
    name: "Starter",
    content: "Site vitrine professionnel",
    ideal: "Pour être présent et crédible en ligne.",
  },
  {
    name: "Business",
    content: "Site + catalogue + WhatsApp + Google Maps + référencement de base",
    ideal: "Pour être trouvé et générer des contacts.",
  },
  {
    name: "Premium",
    content: "Site avancé + fonctionnalités métier + maintenance incluse",
    ideal: "Pour digitaliser un véritable processus métier.",
  },
];

export const WHY_US = [
  "Un seul interlocuteur pour l'informatique, le réseau, le Wi-Fi et la vidéosurveillance — fini les allers-retours entre prestataires.",
  "Des pannes anticipées plutôt que subies, grâce à une maintenance préventive plutôt qu'un simple dépannage d'urgence.",
  "Des devis clairs, poste par poste, sans surprise à la facturation.",
  "Une présence digitale professionnelle pour les entreprises encore peu visibles en ligne.",
];

export const SERVICES_EXPERTISE = [
  {
    num: "01",
    title: "Support & Infogérance",
    subtitle: "Maintenance informatique & parc machines",
    description:
      "Audit, entretien préventif et curatif des postes de travail, serveurs et périphériques pour assurer une productivité continue.",
    details: [
      "Contrats de maintenance mensuels adaptés à la taille de votre équipe",
      "Assistance rapide sur site et télémaintenance à distance sécurisée",
      "Nettoyage matériel, dépoussiérage et optimisation des performances",
      "Gestion et vérification des sauvegardes de données critiques",
      "Diagnostic précis sur site et remplacement des équipements défectueux",
      "Conseils d'optimisation continue de vos installations informatiques",
    ],
    category: "Informatique",
  },
  {
    num: "02",
    title: "Infrastructures Réseau",
    subtitle: "Installation réseau & Wi-Fi professionnel",
    description:
      "Déploiement d'architectures réseau fiables, stables et sécurisées pour éliminer toute coupure de connexion dans vos locaux.",
    details: [
      "Bornes Wi-Fi longue portée managées centralisées",
      "Portails captifs personnalisés pour visiteurs et clients",
      "Isolation des flux par VLANs (administration, invités, caméras)",
      "Switches et routeurs professionnels configurés selon vos besoins",
      "Couverture intégrale sans zone blanche dans vos bureaux ou résidences",
    ],
    category: "Réseau",
  },
  {
    num: "03",
    title: "Réseau Physique",
    subtitle: "Câblage structuré & baies de brassage",
    description:
      "Mise en place des fondations physiques de votre réseau informatique avec un niveau d'exigence industriel et un repérage parfait.",
    details: [
      "Fourniture et montage de baies de brassage (9U, 12U, 22U, 42U)",
      "Passage de câbles structuré sous goulottes techniques et faux-plafonds",
      "Câblage cuivre Cat6 blindé et connectique RJ45 certifiée",
      "Certification des liaisons et étiquetage systématique des prises",
      "Brassage propre, passe-câbles horizontaux et organisation thermique",
      "Intégration d'onduleurs pour la protection électrique des équipements",
    ],
    category: "Câblage",
  },
  {
    num: "04",
    title: "Sécurité Électronique",
    subtitle: "Vidéosurveillance IP, contrôle d'accès & alarmes",
    description:
      "Protection complète de vos biens, de vos équipes et de vos données sensibles grâce aux technologies de sécurité électronique modernes.",
    details: [
      "Vidéosurveillance IP : caméras haute résolution, vision nocturne infrarouge, NVR et disques de surveillance dédiés",
      "Détection intelligente d'intrusion, alertes en temps réel et consultation à distance sur smartphone",
      "Contrôle d'accès & biométrie : serrures électroniques, badges RFID, claviers à code et lecteurs biométriques",
      "Gestion des plages horaires, droits du personnel, historique d'accès et pointage",
      "Boutons poussoirs de sortie et ventouses électromagnétiques de verrouillage",
      "Alarmes & détection : détecteurs de mouvement volumétriques, contacts d'ouverture, sirènes intérieures et extérieures avec notifications smartphone",
    ],
    category: "Sécurité",
  },
  {
    num: "05",
    title: "Solutions Numériques",
    subtitle: "Conception de sites web & solutions digitales",
    description:
      "Création d'outils web sur mesure pensés pour convertir vos visiteurs en clients réels et asseoir votre crédibilité commerciale.",
    details: [
      "Conception de sites vitrines élégants et portails institutionnels",
      "Développement d'applications métier adaptées à vos flux de travail",
      "Design responsive haute performance pour ordinateurs, tablettes et smartphones",
      "Hébergement web fiable, configuration des noms de domaine et messagerie professionnelle",
      "Optimisation pour le référencement (SEO local Dakar) et visibilité sur Google Maps",
    ],
    category: "Digital",
  },
];

export const METHOD_STEPS = [
  {
    step: "01",
    action: "DIAGNOSTIQUER",
    summary: "Comprendre le besoin",
    description:
      "Nous échangeons sur vos problématiques actuelles, visitons vos locaux et analysons l'état de votre parc ou de votre réseau avant toute préconisation.",
  },
  {
    step: "02",
    action: "CONCEVOIR",
    summary: "Définir la solution",
    description:
      "Nous élaborons une architecture technique cohérente, adaptée à votre budget, sans surdimensionner inutilement vos installations.",
  },
  {
    step: "03",
    action: "INSTALLER",
    summary: "Déployer et configurer",
    description:
      "Nos techniciens réalisent le câblage, la pose du matériel, l'adressage réseau, les paramétrages de sécurité et les tests d'étanchéité.",
  },
  {
    step: "04",
    action: "MAINTENIR",
    summary: "Assurer le suivi",
    description:
      "Nous assurons la surveillance, l'entretien préventif et restons disponibles pour intervenir rapidement en cas de besoin à Dakar et environs.",
  },
];

export const PRICING_DATA = {
  disclaimer:
    "Ces tarifs sont indicatifs : le prix exact dépend toujours de la configuration réelle de vos locaux et de la taille de votre parc. Nous ne facturons jamais sans avoir vu la situation sur place ou par un échange détaillé.",
  categories: [
    {
      key: "informatique",
      category: "Informatique",
      description:
        "La plupart des pannes informatiques coûtent plus cher à l'entreprise en temps perdu qu'en réparation elle-même. C'est pourquoi nous privilégions toujours la prévention.",
      items: [
        {
          label: "Diagnostic PC",
          price: "10 000 FCFA",
          note: "Analyse matérielle et logicielle du poste",
          whatsapp: "Bonjour NeyvStore, je souhaite demander un Diagnostic PC (10 000 FCFA).",
        },
        {
          label: "Installation système",
          price: "15 000 FCFA",
          note: "Réinstallation propre de l'OS, pilotes et mises à jour",
          whatsapp: "Bonjour NeyvStore, je souhaite une Installation système (15 000 FCFA).",
        },
        {
          label: "Maintenance PC",
          price: "10 000 FCFA",
          note: "Nettoyage, optimisation et dépoussiérage",
          whatsapp: "Bonjour NeyvStore, je souhaite réserver une Maintenance PC (10 000 FCFA).",
        },
        {
          label: "Installation logiciel",
          price: "5 000 FCFA",
          note: "Configuration de logiciels de travail et utilitaires",
          whatsapp: "Bonjour NeyvStore, je souhaite une Installation logiciel (5 000 FCFA).",
        },
        {
          label: "Intervention sur site",
          price: "15 000 FCFA",
          note: "Déplacement d'un technicien à Dakar",
          whatsapp: "Bonjour NeyvStore, je demande une Intervention sur site (15 000 FCFA).",
        },
        {
          label: "Configuration réseau",
          price: "20 000 FCFA",
          note: "Adressage IP, passerelles et sous-réseaux",
          whatsapp: "Bonjour NeyvStore, je souhaite une Configuration réseau (20 000 FCFA).",
        },
        {
          label: "Installation Wi-Fi",
          price: "25 000 FCFA",
          note: "Pose et paramétrage d'un point d'accès professionnel",
          whatsapp: "Bonjour NeyvStore, je souhaite une Installation Wi-Fi (25 000 FCFA).",
        },
        {
          label: "Installation imprimante réseau",
          price: "15 000 FCFA",
          note: "Partage réseau multi-postes et configuration scan",
          whatsapp: "Bonjour NeyvStore, je souhaite installer une imprimante réseau (15 000 FCFA).",
        },
      ],
    },
    {
      key: "reseaux",
      category: "Réseaux & Wi-Fi",
      description:
        "Audit, câblage, configuration et couverture Wi-Fi : nous construisons une infrastructure stable, documentée et prête à évoluer.",
      items: [
        {
          label: "Audit réseau",
          price: "25 000 FCFA",
          note: "Diagnostic complet de la couverture et du débit",
          whatsapp: "Bonjour NeyvStore, je souhaite commander un Audit réseau (25 000 FCFA).",
        },
        {
          label: "Configuration routeur",
          price: "25 000 FCFA",
          note: "Règles de routage, pare-feu et sécurisation des accès",
          whatsapp: "Bonjour NeyvStore, je souhaite faire configurer mon routeur (25 000 FCFA).",
        },
        {
          label: "Installation switch",
          price: "20 000 FCFA",
          note: "Intégration en baie, brassage et vérification des ports",
          whatsapp: "Bonjour NeyvStore, je souhaite l'installation d'un switch (20 000 FCFA).",
        },
        {
          label: "Point d'accès Wi-Fi",
          price: "25 000 FCFA",
          note: "Pose et configuration d'un point d'accès professionnel",
          whatsapp: "Bonjour NeyvStore, je souhaite l'installation d'un point d'accès Wi-Fi (25 000 FCFA).",
        },
        {
          label: "Installation réseau PME",
          price: "Sur devis",
          note: "Déploiement complet pour locaux professionnels",
          whatsapp: "Bonjour NeyvStore, je souhaite un devis pour une Installation réseau PME.",
        },
        {
          label: "Architecture réseau",
          price: "Sur devis",
          note: "Étude et plan de câblage pour bâtiments et étages",
          whatsapp: "Bonjour NeyvStore, je souhaite une étude d'Architecture réseau.",
        },
      ],
    },
    {
      key: "digital",
      category: "Sites web & digital",
      description:
        "Nous accompagnons en priorité les entreprises qui n'ont qu'une page Facebook ou un WhatsApp personnel, vers une présence professionnelle cohérente et à jour.",
      items: [
        {
          label: "Site vitrine",
          price: "100 000 FCFA",
          note: "Site Starter : présentation claire de votre activité",
          whatsapp: "Bonjour NeyvStore, je souhaite commander un Site vitrine (100 000 FCFA).",
        },
        {
          label: "Site Business",
          price: "200 000 FCFA",
          note: "Site + catalogue + WhatsApp + Google Maps + référencement de base",
          whatsapp: "Bonjour NeyvStore, je souhaite obtenir des infos sur le Site Business (200 000 FCFA).",
        },
        {
          label: "Site avancé",
          price: "350 000+ FCFA",
          note: "Site Premium : fonctionnalités métier et maintenance incluse",
          whatsapp: "Bonjour NeyvStore, je souhaite discuter du Site avancé (350 000+ FCFA).",
        },
        {
          label: "Maintenance du site",
          price: "25 000 FCFA / mois",
          note: "Mises à jour, sauvegardes et corrections techniques",
          whatsapp: "Bonjour NeyvStore, je souhaite souscrire à la Maintenance du site (25 000 FCFA / mois).",
        },
      ],
    },
  ],
};

export const FAQ_ITEMS = [
  {
    question: "Comment sont établis les tarifs des prestations ?",
    answer:
      "Tous les prix indiqués sont indicatifs. Le tarif final dépend de la configuration réelle de vos locaux, du nombre d'équipements à traiter, de l'état de votre câblage et de vos exigences. Pour un déploiement réseau, une architecture ou une vidéosurveillance, nous établissons un devis précis après visite ou échange détaillé.",
    category: "Tarifs",
  },
  {
    question: "Comment se déroule une intervention ?",
    answer:
      "Chaque intervention suit le même chemin : comprendre votre besoin, concevoir la solution adaptée, l'installer, la configurer, puis la maintenir dans la durée. Un diagnostic ponctuel peut se faire en une visite ; un projet de câblage ou de vidéosurveillance nécessite une visite technique et une planification.",
    category: "Interventions",
  },
  {
    question: "Dans quelles zones intervenez-vous ?",
    answer:
      "NeyvStore intervient à Dakar et dans ses environs immédiats, auprès des entreprises, commerces, cabinets, écoles, administrations et résidences. Le déplacement est étudié avec vous dès le premier échange.",
    category: "Zones",
  },
  {
    question: "Le matériel est-il inclus dans les solutions de sécurité et de réseau ?",
    answer:
      "Pour la sécurité électronique et les infrastructures réseau, l'estimation initiale est gratuite. Le matériel est facturé séparément, en toute transparence, selon les équipements validés ensemble. Un acompte est requis avant toute commande et avant le début de la pose.",
    category: "Conditions",
  },
  {
    question: "Comment demander un devis ou signaler une panne ?",
    answer:
      "Le plus direct est de nous écrire sur WhatsApp au 70 985 66 00 avec une brève description de votre besoin ou des photos de votre installation. Vous pouvez aussi nous appeler ou envoyer un e-mail à neyvstore@gmail.com pour un cahier des charges.",
    category: "Contact",
  },
];

/**
 * Informations légales (page /mentions-legales).
 * Passer HOSTING_PROVIDER à 'RENDER' si le déploiement se fait sur Render.
 */
export const HOSTING_PROVIDER: 'LWS' | 'RENDER' = 'LWS';

export const HOSTING_DETAILS = {
  LWS: {
    name: 'LWS — Ligne Web Services',
    address: '4 rue Galilée, 77420 Champs-sur-Marne, France',
    site: 'https://www.lws.fr',
  },
  RENDER: {
    name: 'Render Services Inc.',
    address: 'San Francisco, Californie, États-Unis',
    site: 'https://render.com',
  },
} as const;

export const LEGAL_INFO = {
  publicationDirector: 'La direction de NEYVSTORE',
  dataRetention: '3 ans à compter du dernier contact commercial',
  privacyLaw: 'loi sénégalaise n° 2008-12 du 25 janvier 2008 sur la protection des données à caractère personnel',
  lastUpdated: '23 novembre 2026',
};

/* ------------------------------------------------------------------------ */
/* Équipe & témoignages                                                      */
/* Remplir uniquement avec des informations réelles et vérifiées.            */
/* Les sections correspondantes ne s'affichent que si les listes ne sont     */
/* pas vides (aucun contenu fictif n'est jamais généré).                      */
/* ------------------------------------------------------------------------ */

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  /** Chemin d'un visuel réel (ex. IMAGES.teamMeeting) — initiales en repli. */
  image?: string;
  socials?: { label: string; url: string }[];
}

export const TEAM_MEMBERS: TeamMember[] = [];

export interface ClientTestimonial {
  quote: string;
  clientName: string;
  company?: string;
  /** Note réelle de 1 à 5. */
  rating: 1 | 2 | 3 | 4 | 5;
  /** Visuel réel du client — initiales en repli. */
  avatar?: string;
}

export const CLIENT_TESTIMONIALS: ClientTestimonial[] = [];

