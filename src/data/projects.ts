export interface Project {
  id: string;
  index: string;
  title: string;
  description: string;
  technologies: string[];
  features?: string[];
  githubUrl: string; // Placeholder '#' - TODO: Add actual repo URL
  liveUrl: string;   // Placeholder '#' - TODO: Add actual deployed URL
  isSpecial3D?: boolean;
  category: string;
}

export const projects: Project[] = [
  {
    id: "lexmanage",
    index: "01",
    title: "LexManage – Legal Management System",
    description:
      "A full-stack legal management application designed to organize legal workflows and improve management efficiency.",
    technologies: ["ASP.NET Core 8", "C#", "MySQL", "JWT", "SignalR"],
    features: [
      "User authentication using JWT",
      "Backend development using ASP.NET Core",
      "MySQL database integration",
      "Real-time communication using SignalR",
    ],
    githubUrl: "#", // TODO: Add LexManage GitHub repository link
    liveUrl: "#",   // TODO: Add LexManage live demo link
    category: "Full Stack / Enterprise",
  },
  {
    id: "intellistem",
    index: "02",
    title: "IntelliSTEM – Educational Technology Platform",
    description:
      "An educational technology platform focused on interactive learning and STEM education. Contributed to the company's website development as part of a development team.",
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Prisma",
      "Framer Motion",
    ],
    githubUrl: "#", // TODO: Add IntelliSTEM GitHub link
    liveUrl: "https://intellistem.in",
    category: "EdTech Platform",
  },
  {
    id: "shri-balaji-agency",
    index: "03",
    title: "Shri Balaji Agency – Business Website",
    description:
      "A business-oriented web application featuring a modern frontend, backend functionality, and database integration.",
    technologies: ["Next.js", "Node.js", "MongoDB"],
    githubUrl: "#", // TODO: Add Shri Balaji Agency GitHub link
    liveUrl: "#",   // TODO: Add Shri Balaji Agency live link
    category: "Commercial Web Application",
  },
  {
    id: "pdf-ai-chatbot",
    index: "04",
    title: "PDF AI Chatbot",
    description:
      "An AI-powered application that allows users to upload PDF documents and ask questions about their content.",
    technologies: [], // TODO: Specify technology stack after confirmation
    githubUrl: "#", // TODO: Add PDF AI Chatbot repository link
    liveUrl: "#",   // TODO: Add PDF AI Chatbot live link
    category: "Generative AI",
  },
  {
    id: "agniwach",
    index: "05",
    title: "Agniwach – Interactive 3D Project",
    description:
      "An interactive 3D web experience developed using Three.js to explore browser-based 3D graphics and interactions.",
    technologies: ["Three.js", "JavaScript"],
    githubUrl: "#", // TODO: Add Agniwach repository link
    liveUrl: "#",   // TODO: Add Agniwach live demo link
    isSpecial3D: true,
    category: "Creative WebGL / 3D",
  },
];
