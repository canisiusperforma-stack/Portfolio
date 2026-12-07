/**
 * Projets présentés — données éditoriales pures.
 *
 * Règles :
 *  - status: "completed" | "in-progress" | "planned"
 *  - results: uniquement des résultats réellement mesurés (sinon [])
 *  - links: laisser '' tant que l'URL n'est pas confirmée (bouton masqué)
 */

export const PROJECT_STATUS = {
  completed: { label: "Réalisé", color: "#34D399" },
  "in-progress": { label: "En cours", color: "#00E5FF" },
  planned: { label: "Planifié", color: "#8B5CF6" },
};

export const projects = [
  {
    slug: "intelligent-rfm-analytics-platform",
    index: "01",
    name: "Plateforme intelligente d'analyse RFM",
    academicTitle:
      "Conception et développement d'une plateforme intelligente d'analyse, de prévision et d'aide à la décision appliquée au remboursement des frais médicaux au sein du Service Régional du Budget Vatovavy",
    organization: "Service Régional du Budget Vatovavy",
    tagline: "Analyse, prévision et aide à la décision appliquées aux frais médicaux",
    category: "Intelligence des données",
    status: "in-progress",
    accent: "#00E5FF",
    visual: "analytics",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
    description:
      "Projet de stage de Master réalisé au sein du Service Régional du Budget Vatovavy : une plateforme intelligente d'analyse, de prévision et d'aide à la décision appliquée au remboursement des frais médicaux (RFM).",
    problem:
      "L'analyse de l'existant a montré la nécessité de centraliser les données RFM, de faciliter leur analyse et de fournir des informations utiles à la prise de décision. Les données disponibles provenaient principalement de l'exécution de l'année 2025.",
    solution:
      "Concevoir une plateforme permettant de gérer les données RFM, de produire des indicateurs et tableaux de bord, d'effectuer des analyses statistiques et temporelles, et d'intégrer la détection d'observations atypiques, la prévision, la simulation et un assistant IA à base de RAG.",
    architecture: [
      { layer: "Données", detail: "Centralisation des données RFM dans MongoDB" },
      { layer: "Analyse", detail: "Pandas, NumPy et Scikit-learn — analyses statistiques et temporelles, anomalies, prévision" },
      { layer: "API", detail: "Python + FastAPI — exposition des indicateurs et des traitements" },
      { layer: "Interface", detail: "Next.js, React et Recharts — tableaux de bord et visualisations" },
      { layer: "Assistant IA", detail: "Système RAG — accès aux données et documents autorisés en langage naturel" },
      { layer: "Méthode", detail: "Agile Scrum, modélisation UML et PlantUML, Git et GitHub" },
    ],
    technologies: [
      "Python",
      "FastAPI",
      "Next.js",
      "React.js",
      "MongoDB",
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "Recharts",
      "Docker",
      "Postman",
      "PlantUML",
    ],
    features: [
      "Gestion et centralisation des données RFM",
      "Indicateurs et tableaux de bord",
      "Analyses statistiques et temporelles",
      "Détection d'observations atypiques",
      "Prévision et simulation",
      "Assistant IA avec RAG",
      "Rapports et exports PDF / Excel",
    ],
    results: [],
    links: { github: "https://github.com/canisiusperforma-stack/Analyse-RFM.git", demo: "" },
    note: "Stage de Master (juin – octobre 2026). Déploiement en environnement sécurisé du SRB Vatovavy envisagé comme perspective.",
  },
  {
    slug: "intelligent-vehicle-rental-platform",
    index: "02",
    name: "Plateforme intelligente de gestion de location de véhicules",
    tagline: "Réservation et gestion intelligente de parc automobile",
    category: "Systèmes intelligents",
    status: "in-progress",
    accent: "#3B82F6",
    visual: "fleet",
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80",
    description:
      "Système intelligent de réservation et de gestion de parc automobile, de la disponibilité des véhicules aux recommandations personnalisées.",
    problem:
      "La gestion manuelle des réservations, contrats, paiements et maintenances entraîne des conflits de disponibilité et une faible visibilité sur l'état du parc.",
    solution:
      "Unifier la gestion des véhicules, réservations, contrats, paiements et maintenances dans un tableau de bord unique, enrichi de recommandations basées sur le Machine Learning.",
    architecture: [
      { layer: "Interface", detail: "Next.js + React — tableau de bord et parcours de réservation" },
      { layer: "API", detail: "Python + FastAPI — logique métier et règles de disponibilité" },
      { layer: "Données", detail: "MongoDB — véhicules, contrats, paiements, maintenances" },
      { layer: "Intelligence", detail: "Machine Learning — recommandations intelligentes" },
    ],
    technologies: ["Next.js", "React", "Python", "FastAPI", "MongoDB", "Machine Learning"],
    features: [
      "Gestion des véhicules",
      "Gestion des réservations",
      "Gestion des contrats",
      "Gestion des paiements",
      "Gestion des maintenances",
      "Tableau de bord",
      "Recommandations intelligentes",
    ],
    results: [],
    links: { github: "https://github.com/canisiusperforma-stack/parc-auto.git", demo: "" },
  },
  {
    slug: "end-to-end-mlops-pipeline",
    index: "03",
    name: "Pipeline MLOps de bout en bout",
    tagline: "Un cycle de vie ML industrialisé",
    category: "MLOps",
    status: "planned",
    accent: "#8B5CF6",
    visual: "pipeline",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80",
    description:
      "Présentation technique d'un pipeline de Machine Learning industrialisé : préparation des données, entraînement, suivi, versionnement, conteneurisation, CI/CD, déploiement et monitoring.",
    problem:
      "Un modèle expérimental ne devient pas automatiquement un service fiable : sans reproductibilité, suivi des expériences et monitoring, la mise en production reste fragile.",
    solution:
      "Construire un pipeline reproductible et automatisé couvrant toutes les étapes, de la donnée brute au modèle surveillé en production.",
    architecture: [
      { layer: "Données", detail: "Préparation et versionnement avec DVC" },
      { layer: "Entraînement", detail: "Entraînement automatisé et suivi avec MLflow" },
      { layer: "Livraison", detail: "Conteneurisation Docker et CI/CD GitHub Actions" },
      { layer: "Service", detail: "Déploiement de l'inférence via FastAPI" },
      { layer: "Observabilité", detail: "Monitoring du modèle et des données" },
    ],
    technologies: [
      "Python",
      "MLflow",
      "DVC",
      "Docker",
      "GitHub Actions",
      "FastAPI",
      "Prometheus",
      "Grafana",
    ],
    features: [
      "Préparation des données",
      "Entraînement automatisé",
      "Suivi des expériences avec MLflow",
      "Versionnement avec DVC",
      "Conteneurisation avec Docker",
      "CI/CD avec GitHub Actions",
      "Déploiement via FastAPI",
      "Monitoring du modèle",
    ],
    results: [],
    links: { github: "https://github.com/canisiusperforma-stack/pipeline-MLOps.git", demo: "" },
    note: "Projet à réaliser ou à compléter selon son avancement réel.",
  },
  {
    slug: "ai-prediction-api",
    index: "04",
    name: "API de prédiction IA",
    tagline: "Servir des prédictions ML via une API REST",
    category: "Déploiement ML",
    status: "planned",
    accent: "#22D3EE",
    visual: "api",
    image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&w=1200&q=80",
    description:
      "API intelligente permettant de servir des prédictions Machine Learning avec validation des entrées, documentation Swagger, dockerisation et tests automatisés.",
    problem:
      "Exposer un modèle entraîné nécessite une interface robuste : validation des entrées, gestion du chargement du modèle, documentation et qualité garantie par les tests.",
    solution:
      "Concevoir un service de prédiction REST simple, documenté, conteneurisé et couvert par des tests automatisés.",
    architecture: [
      { layer: "API", detail: "FastAPI — endpoints REST et documentation Swagger" },
      { layer: "Validation", detail: "Schémas Pydantic — contrôle des entrées" },
      { layer: "Inférence", detail: "Chargement du modèle et prédictions" },
      { layer: "Livraison", detail: "Docker + tests automatisés" },
    ],
    technologies: ["Python", "FastAPI", "Pydantic", "Docker", "Pytest"],
    features: [
      "API REST",
      "Validation des entrées",
      "Chargement du modèle",
      "Prédictions",
      "Documentation Swagger",
      "Dockerisation",
      "Tests automatisés",
    ],
    results: [],
    links: { github: "", demo: "" },
  },
  {
    slug: "ai-recruitment-platform",
    index: "05",
    name: "Plateforme IA de recrutement",
    tagline: "Recrutement intelligent, matching explicable et collaboration temps réel",
    category: "Systèmes intelligents",
    status: "in-progress",
    accent: "#14B8A6",
    visual: "api",
    image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=80",
    description:
      "Plateforme full-stack de recrutement intelligent qui centralise les offres, les candidatures et les documents, avec matching CV explicable, assistant IA RAG et communication temps réel.",
    problem:
      "Le suivi des candidatures, l'analyse des profils et la coordination entre candidats et recruteurs sont souvent dispersés entre plusieurs outils, avec peu de traçabilité et d'aide à la décision.",
    solution:
      "Proposer une plateforme unifiée avec gestion des rôles (candidat, RH, admin), workflow de candidatures, extraction de CV, matching IA explicable validé par un humain, assistant RAG et messagerie/appels en temps réel.",
    architecture: [
      { layer: "Interface", detail: "Next.js + TypeScript + Tailwind — parcours candidat/RH/admin, tableaux de bord et chat" },
      { layer: "API", detail: "FastAPI (Python) — logique métier, authentification JWT et contrôle d'accès par rôles" },
      { layer: "Données", detail: "MongoDB, Redis et MinIO — persistance, cache/rate limit et stockage privé des documents" },
      { layer: "IA", detail: "Extraction CV, matching explicable et assistant RAG (ChromaDB/fallback) avec outils MCP" },
      { layer: "Temps réel", detail: "Socket.IO + WebRTC — messagerie, présence, notifications et appels audio/vidéo" },
    ],
    technologies: [
      "Next.js",
      "TypeScript",
      "FastAPI",
      "Python",
      "MongoDB",
      "Redis",
      "MinIO",
      "Socket.IO",
      "WebRTC",
      "ChromaDB",
      "Docker",
    ],
    features: [
      "Gestion des offres et workflow de publication",
      "Dépôt de candidatures avec CV et documents privés sécurisés",
      "Extraction de CV (PDF/DOCX/OCR) et matching IA explicable",
      "Assistant IA RAG avec confirmation des actions sensibles",
      "Messagerie temps réel et appels audio/vidéo",
      "Tableaux de bord par rôle (candidat, RH, admin)",
      "Authentification JWT, RBAC et contrôles de sécurité",
    ],
    results: [],
    links: { github: "https://github.com/canisiusperforma-stack/AI-recrutment.git", demo: "" },
  },
];

/**
 * Dépôts GitHub publics associés aux réalisations (URLs confirmées).
 * Affichés dans la section « Activité GitHub ».
 */
export const githubRepositories = [
  { name: "Analyse-RFM", url: "https://github.com/canisiusperforma-stack/Analyse-RFM.git" },
  { name: "pipeline-MLOps", url: "https://github.com/canisiusperforma-stack/pipeline-MLOps.git" },
  { name: "E-commerce", url: "https://github.com/canisiusperforma-stack/E-commerce.git" },
  { name: "parc-auto", url: "https://github.com/canisiusperforma-stack/parc-auto.git" },
  { name: "AI-recrutment", url: "https://github.com/canisiusperforma-stack/AI-recrutment.git" },
];

/** Étapes du pipeline MLOps — utilisées par la section interactive. */
export const pipelineSteps = [
  {
    id: "data-collection",
    name: "Collecte des données",
    label: "Collecte des données",
    icon: "Database",
    tools: ["Python", "Pandas"],
    objective: "Rassembler les données sources dans un format exploitable et tracé.",
    how: "Ingestion depuis bases relationnelles, documents ou flux, puis centralisation dans un stockage unique.",
    example: "Collecte de transactions et de profils clients dans MongoDB via des scripts Python.",
    outcome: "Un jeu de données source disponible, documenté et reproductible.",
  },
  {
    id: "data-validation",
    name: "Validation des données",
    label: "Validation des données",
    icon: "ShieldCheck",
    tools: ["Pandas", "NumPy"],
    objective: "Vérifier la qualité, la complétude et la cohérence des données avant tout traitement.",
    how: "Contrôles de schéma, valeurs manquantes, doublons et distributions.",
    example: "Détection de valeurs aberrantes et de champs obligatoires absents.",
    outcome: "Des données fiables, avec des anomalies identifiées en amont.",
  },
  {
    id: "data-preprocessing",
    name: "Préparation des données",
    label: "Préparation des données",
    icon: "SlidersHorizontal",
    tools: ["Pandas", "Scikit-learn"],
    objective: "Transformer les données brutes en caractéristiques utilisables par le modèle.",
    how: "Nettoyage, encodage, normalisation et ingénierie des caractéristiques.",
    example: "Calcul des scores RFM et normalisation des montants de dépenses.",
    outcome: "Un jeu de données d'entraînement structuré et cohérent.",
  },
  {
    id: "model-training",
    name: "Entraînement",
    label: "Entraînement",
    icon: "Cpu",
    tools: ["Scikit-learn", "PyTorch", "TensorFlow"],
    objective: "Entraîner le modèle sur les données préparées.",
    how: "Découpage train/validation, entraînement et réglage des hyperparamètres.",
    example: "Entraînement d'un modèle de prévision des dépenses.",
    outcome: "Un modèle candidat avec des hyperparamètres identifiés.",
  },
  {
    id: "experiment-tracking",
    name: "Suivi des expériences",
    label: "Suivi des expériences",
    icon: "FlaskConical",
    tools: ["MLflow", "DVC"],
    objective: "Rendre chaque expérience reproductible et comparable.",
    how: "Enregistrement des paramètres, métriques, artefacts et versions de données.",
    example: "Comparaison de plusieurs modèles avec MLflow et versionnement des données avec DVC.",
    outcome: "Un historique complet permettant de retrouver le meilleur modèle.",
  },
  {
    id: "model-evaluation",
    name: "Évaluation",
    label: "Évaluation",
    icon: "ChartNoAxesCombined",
    tools: ["Scikit-learn", "Evidently AI"],
    objective: "Mesurer la qualité du modèle sur des données non vues à l'entraînement.",
    how: "Métriques adaptées au problème, matrices de confusion et tests de robustesse.",
    example: "Évaluation d'un classifieur sur un jeu de test séparé et analyse des erreurs.",
    outcome: "Une décision documentée : retenir ou améliorer le modèle.",
  },
  {
    id: "model-registry",
    name: "Registre des modèles",
    label: "Registre des modèles",
    icon: "Boxes",
    tools: ["MLflow", "DVC"],
    objective: "Centraliser les versions de modèles et leur état de validation.",
    how: "Enregistrement des modèles, stages (staging, production) et métadonnées.",
    example: "Promotion d'une version validée de staging vers production.",
    outcome: "Une source unique et contrôlée des versions de modèles.",
  },
  {
    id: "model-deployment",
    name: "Déploiement",
    label: "Déploiement",
    icon: "Rocket",
    tools: ["Docker", "Kubernetes", "FastAPI", "GitHub Actions"],
    objective: "Exposer le modèle comme un service fiable et évolutif.",
    how: "Conteneurisation, CI/CD et déploiement d'une API d'inférence.",
    example: "Service FastAPI conteneurisé, déployé via GitHub Actions.",
    outcome: "Un endpoint de prédiction disponible et reproductible.",
  },
  {
    id: "model-monitoring",
    name: "Monitoring du modèle",
    label: "Monitoring",
    icon: "Activity",
    tools: ["Prometheus", "Grafana", "Evidently AI"],
    objective: "Surveiller la santé du service et la dérive du modèle en production.",
    how: "Collecte de métriques techniques et de données, alertes et tableaux de bord.",
    example: "Suivi de la latence, des erreurs et de la dérive des distributions.",
    outcome: "Une détection précoce des dégradations et des dérives.",
  },
];

export default projects;
