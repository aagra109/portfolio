export type SkillGroupIcon =
  | "code"
  | "layers"
  | "cloud"
  | "database"
  | "brain"
  | "testing";

export type SkillGroup = {
  title: string;
  icon: SkillGroupIcon;
  skills: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Programming Languages",
    icon: "code",
    skills: ["TypeScript", "JavaScript", "Python", "PHP", "HTML/CSS"],
  },
  {
    title: "Frameworks & Libraries",
    icon: "layers",
    skills: [
      "React.js",
      "Next.js",
      "Node.js",
      "Express.js",
      "NestJS",
      "Laravel",
      "Tailwind CSS",
    ],
  },
  {
    title: "AI Engineering",
    icon: "brain",
    skills: [
      "AI Agents",
      "Agent Skills",
      "Tool Calling",
      "Context Engineering",
      "LLM Evaluations",
      "Generative UI",
    ],
  },
  {
    title: "Databases",
    icon: "database",
    skills: ["PostgreSQL", "MySQL", "MongoDB", "Redis"],
  },
  {
    title: "Cloud & DevOps",
    icon: "cloud",
    skills: ["Azure", "GCP", "Docker", "GitHub Actions", "Git", "Linux"],
  },
  {
    title: "Testing & Monitoring",
    icon: "testing",
    skills: ["Playwright", "Pest", "Sentry"],
  },
];
