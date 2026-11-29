/**
 * Univers technologique — données pures, sans niveau de maîtrise inventé.
 *
 * Statuts possibles (configurables pour chaque technologie) :
 *  - "learned"   → appris / utilisé
 *  - "learning"  → en cours d'apprentissage
 *  - "advanced"  → pratique avancée
 *
 * IMPORTANT : les statuts ci-dessous sont des valeurs par défaut neutres.
 * Ajustez-les selon votre niveau réel avant publication.
 *
 * Source complémentaire : le CV du mémoire (page II) confirme notamment
 * PHP, Django, Express.js, MySQL, React.js, Recharts, Git, GitHub, Docker,
 * UML, Merise et les méthodes AGILE / Scrum.
 */

export const SKILL_STATUS = {
  learned: { id: "learned", label: "Appris", color: "#3B82F6" },
  learning: { id: "learning", label: "En cours", color: "#8B5CF6" },
  advanced: { id: "advanced", label: "Pratique avancée", color: "#00E5FF" },
};

export const skillCategories = [
  {
    id: "programming",
    name: "Programmation",
    label: "Langages de programmation",
    icon: "Code2",
    color: "#3B82F6",
    description: "Les langages qui structurent la logique des systèmes.",
    technologies: [
      { name: "Python", status: "learned" },
      { name: "JavaScript", status: "learned" },
      { name: "PHP", status: "learned" },
      { name: "SQL", status: "learned" },
      { name: "Bash", status: "learned" },
    ],
  },
  {
    id: "machine-learning",
    name: "Machine Learning & IA",
    label: "Machine Learning & IA",
    icon: "BrainCircuit",
    color: "#00E5FF",
    description: "Frameworks et outils de modélisation et d'inférence.",
    technologies: [
      { name: "Scikit-learn", status: "learned" },
      { name: "TensorFlow", status: "learned" },
      { name: "PyTorch", status: "learned" },
      { name: "Pandas", status: "learned" },
      { name: "NumPy", status: "learned" },
      { name: "Hugging Face", status: "learned" },
    ],
  },
  {
    id: "mlops",
    name: "MLOps",
    label: "MLOps",
    icon: "Workflow",
    color: "#8B5CF6",
    description: "Orchestration, versionnement et suivi des expériences.",
    technologies: [
      { name: "MLflow", status: "learned" },
      { name: "DVC", status: "learned" },
      { name: "Apache Airflow", status: "learned" },
      { name: "BentoML", status: "learned" },
      { name: "Evidently AI", status: "learned" },
    ],
  },
  {
    id: "devops",
    name: "DevOps & Infrastructure",
    label: "DevOps & Infrastructure",
    icon: "Boxes",
    color: "#38BDF8",
    description: "Conteneurisation, orchestration et automatisation.",
    technologies: [
      { name: "Docker", status: "learned" },
      { name: "Kubernetes", status: "learned" },
      { name: "Git", status: "learned" },
      { name: "GitHub Actions", status: "learned" },
      { name: "Linux", status: "learned" },
    ],
  },
  {
    id: "cloud",
    name: "Cloud & Supervision",
    label: "Cloud & Supervision",
    icon: "CloudCog",
    color: "#22D3EE",
    description: "Plateformes cloud et observabilité des systèmes.",
    technologies: [
      { name: "AWS", status: "learned" },
      { name: "Google Cloud", status: "learned" },
      { name: "Azure", status: "learned" },
      { name: "Prometheus", status: "learned" },
      { name: "Grafana", status: "learned" },
    ],
  },
  {
    id: "backend",
    name: "Backend & API",
    label: "Backend & API",
    icon: "Server",
    color: "#818CF8",
    description: "Services, API et persistance des données.",
    technologies: [
      { name: "FastAPI", status: "learned" },
      { name: "Django", status: "learned" },
      { name: "Express.js", status: "learned" },
      { name: "REST API", status: "learned" },
      { name: "MongoDB", status: "learned" },
      { name: "PostgreSQL", status: "learned" },
      { name: "MySQL", status: "learned" },
    ],
  },
];

export default skillCategories;
