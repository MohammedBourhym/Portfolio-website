export type Education = {
  degree: string;
  school: string;
  date: string;
  location?: string;
};

const education: Education[] = [
  {
    degree: "Ingénieur d’État en Génie Informatique — Génie Logiciel et Systèmes Informatiques Distribués",
    school: "ENSET Mohammedia, Université Hassan II Mohammedia",
    date: "2023 — 2026",
    location: "Mohammedia, Morocco",
  },
  {
    degree: "DEUG, Computer and Mathematical Science (SMI)",
    school: "Faculté des Sciences, Université Abdelmalek Essaâdi Tetouan",
    date: "2021 — 2023",
    location: "Tetouan, Morocco",
  },
];

export default education;
