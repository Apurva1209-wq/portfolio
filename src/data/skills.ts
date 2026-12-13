export interface SkillCategory {
  id: string;
  name: string;
  description: string;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: "frontend",
    name: "Frontend Development",
    description: "Building responsive, modern, and fluid user interfaces",
    skills: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "TypeScript",
      "React.js",
      "Next.js",
      "Tailwind CSS",
      "Framer Motion",
    ],
  },
  {
    id: "backend",
    name: "Backend Development",
    description: "Architecting robust APIs, real-time engines, and secure server logic",
    skills: [
      "C#",
      "ASP.NET Core 8",
      "ASP.NET MVC",
      "Node.js",
      "Express.js",
      "RESTful APIs",
      "JWT Authentication",
      "SignalR",
    ],
  },
  {
    id: "database",
    name: "Database & ORM",
    description: "Relational, document data modeling and efficient persistence layers",
    skills: [
      "MySQL",
      "MongoDB",
      "Oracle SQL (Basic)",
      "Entity Framework Core",
      "Prisma ORM",
    ],
  },
  {
    id: "tools",
    name: "Developer Tools",
    description: "Version control, API testing, and IDE workflows",
    skills: ["Git", "GitHub", "Postman", "Visual Studio", "VS Code"],
  },
  {
    id: "additional",
    name: "Additional & Emerging Tech",
    description: "Interactive 3D visuals, LLM workflows, and modern intelligent applications",
    skills: [
      "Three.js",
      "Generative AI",
      "AI API Integration",
      "Prompt Engineering",
      "AI Chatbot Development",
    ],
  },
];
