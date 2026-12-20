export type Skill = {
  name: string;
  icon: string;
  color: string;
};

export type SkillCategory = {
  title: string;
  skills: Skill[];
};

const skillCategories: SkillCategory[] = [
  {
    title: "Languages",
    skills: [
      { name: "TypeScript", icon: "typescript", color: "#3178C6" },
      { name: "JavaScript", icon: "javascript", color: "#F7DF1E" },
      { name: "Java", icon: "java", color: "#007396" },
      { name: "Python", icon: "python", color: "#3776AB" },
      { name: "C++", icon: "c++", color: "#00599C" },
      { name: "SQL", icon: "mysql", color: "#4479A1" },
    ],
  },
  {
    title: "Web & Frameworks",
    skills: [
      { name: "React", icon: "react", color: "#61DAFB" },
      { name: "Astro", icon: "astro", color: "#FC52E8" },
      { name: "Angular", icon: "angular", color: "#DD0031" },
      { name: "Spring Boot", icon: "spring boot", color: "#6DB33F" },
      { name: "Node.js", icon: "node", color: "#339933" },
      { name: "Tailwind CSS", icon: "tailwind", color: "#06B6D4" },
    ],
  },
  {
    title: "Cloud & DevOps",
    skills: [
      { name: "AWS", icon: "aws", color: "#FF9900" },
      { name: "Docker", icon: "docker", color: "#2496ED" },
      { name: "Kubernetes", icon: "kubernets", color: "#326CE5" },
      { name: "Terraform", icon: "terraform", color: "#844FBA" },
      { name: "GitHub Actions", icon: "github actions", color: "#2088FF" },
      { name: "Ansible", icon: "ansible", color: "#EE0000" },
    ],
  },
  {
    title: "Data & AI",
    skills: [
      { name: "MongoDB", icon: "mongo", color: "#47A248" },
      { name: "MySQL", icon: "mysql", color: "#4479A1" },
      { name: "Redis", icon: "redis", color: "#DC382D" },
      { name: "DeepSeek", icon: "deepseek", color: "#4D6BFE" },
      { name: "GitHub Copilot", icon: "copilot", color: "#B12AF6" },
      { name: "Cursor", icon: "cursor-ia", color: "#E8E8E8" },
    ],
  },
];

export default skillCategories;
