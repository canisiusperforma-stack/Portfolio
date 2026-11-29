/**
 * Parcours professionnel et académique.
 *
 * Source : Curriculum Vitae du mémoire de fin d'études (pages I–II).
 * Aucune information n'est inventée. Les entrées non renseignées restent
 * des placeholders masqués (visible: false) à compléter.
 */

export const experiences = [
  {
    id: "master-eni",
    type: "education",
    placeholder: false,
    visible: true,
    period: "2024 – 2026",
    title: "Master professionnel — Génie logiciel et bases de données",
    organization: "École Nationale d'Informatique, Université de Fianarantsoa",
    description:
      "Première et deuxième années de Master, mention Informatique, parcours Génie logiciel et bases de données. Mémoire de fin d'études présenté le 11 novembre 2026 : conception et développement d'une plateforme intelligente d'analyse, de prévision et d'aide à la décision appliquée au remboursement des frais médicaux au sein du Service Régional du Budget Vatovavy.",
    technologies: ["Génie logiciel", "Bases de données", "Machine Learning"],
  },
  {
    id: "licence-eni",
    type: "education",
    placeholder: false,
    visible: true,
    period: "2021 – 2024",
    title: "Licence professionnelle — Génie logiciel et bases de données",
    organization: "École Nationale d'Informatique, Université de Fianarantsoa",
    description:
      "Trois années de Licence à l'École Nationale d'Informatique, parcours Génie logiciel et bases de données. Diplôme de licence professionnelle obtenu en 2024.",
    technologies: ["UML", "Merise", "MySQL", "PHP"],
  },
  {
    id: "baccalaureat",
    type: "education",
    placeholder: false,
    visible: true,
    period: "2020 – 2021",
    title: "Baccalauréat série C — Mention Bien",
    organization: "Lycée Catholique Saint François Xavier Ambatomena, Fianarantsoa",
    description: "Baccalauréat de la série C obtenu avec mention Bien.",
    technologies: [],
  },
  {
    id: "stage-master-srb-vatovavy",
    type: "internship",
    placeholder: false,
    visible: true,
    period: "Juin – Octobre 2026",
    title: "Stage de Master — Plateforme intelligente d'analyse et de prévision",
    organization: "Service Régional du Budget Vatovavy",
    description:
      "Conception et développement d'une plateforme intelligente d'analyse, de prévision et d'aide à la décision appliquée au remboursement des frais médicaux. Centralisation des données, indicateurs et tableaux de bord, analyses statistiques et temporelles, détection d'observations atypiques, prévision, simulation et assistant IA à base de RAG.",
    technologies: [
      "Python",
      "FastAPI",
      "Next.js",
      "MongoDB",
      "Scikit-learn",
      "Pandas",
      "NumPy",
      "React.js",
      "Recharts",
    ],
  },
  {
    id: "stage-assemblee-nationale",
    type: "internship",
    placeholder: false,
    visible: true,
    period: "Août – Novembre 2023",
    title: "Stage — Refonte du site web de l'Assemblée Nationale",
    organization: "Assemblée Nationale",
    description:
      "Conception et réalisation de la refonte du site web de l'Assemblée Nationale en tant que stagiaire.",
    technologies: ["Django", "React.js", "MySQL"],
  },
  {
    id: "stage-commune-fianarantsoa",
    type: "internship",
    placeholder: false,
    visible: true,
    period: "Août – Novembre 2022",
    title: "Stage — Application de gestion des ressources humaines",
    organization: "Commune urbaine de Fianarantsoa",
    description:
      "Conception et réalisation d'une application de gestion des ressources humaines au sein de la commune urbaine de Fianarantsoa.",
    technologies: ["PHP", "React.js", "MySQL"],
  },
  {
    id: "placeholder-pro",
    type: "work",
    placeholder: true,
    visible: false,
    period: "À renseigner",
    title: "Expérience professionnelle",
    organization: "",
    description: "",
    technologies: [],
  },
  {
    id: "placeholder-contribution",
    type: "contribution",
    placeholder: true,
    visible: false,
    period: "À renseigner",
    title: "Contribution technique",
    organization: "",
    description: "",
    technologies: [],
  },
];

export const experienceTypes = {
  education: { label: "Formation", color: "#3B82F6" },
  internship: { label: "Stage", color: "#00E5FF" },
  work: { label: "Expérience", color: "#8B5CF6" },
  contribution: { label: "Contribution", color: "#22D3EE" },
};

export default experiences;
