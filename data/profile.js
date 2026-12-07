/**
 * Données d'identité — source unique de vérité.
 * Toute valeur vide est un placeholder à renseigner par l'intéressé.
 * Aucune information non confirmée n'est inventée.
 */
import { resolveSiteUrl } from "../lib/site-url";

export const profile = {
  name: "MAMIZARA Henri Canisius",
  firstName: "Henri Canisius",
  lastName: "MAMIZARA",
  initials: "HCM",

  roles: [
    "Ingénieur MLOps",
    "Ingénieur en Machine Learning",
    "Développeur IA",
  ],

  title: "Ingénierie de l'intelligence. Déployer l'avenir.",
  subtitle:
    "Je conçois, automatise et déploie des systèmes intelligents, en transformant des modèles de Machine Learning en solutions fiables, évolutives et prêtes pour la production.",

  /** Localisation déclarée dans le prompt initial. */
  location: "Antananarivo, Madagascar",

  /** Coordonnées issues du CV (mémoire de fin d'études, page I). */
  birth: "Né le 22 décembre 2003 à Mananjary",
  address: "Lot IB 466/3611 Tanambao",
  phone: "+261 34 43 187 03",

  /** Portrait extrait du CV (page I du mémoire). */
  portrait: "/images/portrait.JPG",

  languages: {
    primary: "Français",
    secondary: "Anglais",
  },

  about: {
    heading: "Au cœur de l'intelligence",
    body: "Je suis un développeur passionné par l'intelligence artificielle, le Machine Learning et l'ingénierie logicielle. Mon objectif est de concevoir des solutions intelligentes capables de transformer les données en décisions et les modèles expérimentaux en applications fiables et exploitables.",
    objectives: [
      "Concevoir des systèmes ML fiables et maintenables en production",
      "Automatiser le cycle de vie complet des modèles, de la donnée au déploiement",
      "Rendre l'intelligence artificielle utile, mesurable et accessible",
    ],
    interests: [
      "MLOps & Machine Learning en production",
      "Systèmes distribués & infrastructure cloud",
      "LLM, RAG & assistants intelligents",
      "Observabilité et fiabilité des modèles",
    ],
  },

  /** Statut configurable — modifier ici selon la disponibilité réelle. */
  availability: {
    open: true,
    label: "Ouvert aux opportunités",
    description: "Disponible pour des projets IA/MLOps et collaborations",
  },

  /**
   * Liens externes — laisser '' tant que l'URL n'est pas confirmée.
   * L'interface masque automatiquement les liens vides.
   */
  links: {
    email: "canisius.performa@gmail.com",
    github: "https://github.com/canisiusperforma-stack",
    linkedin: "",
    cv: "/pdf/CV%20Canisius%20M2.pdf",
  },

  /** Métadonnées SEO */
  siteUrl: resolveSiteUrl(),
};

export default profile;
