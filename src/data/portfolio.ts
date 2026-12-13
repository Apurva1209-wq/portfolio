export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  companyUrl?: string;
  location?: string;
  period: string;
  current: boolean;
  technologies: string[];
  responsibilities: string[];
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: string;
  featured?: boolean;
  description: string;
  technologies: string[];
  highlights?: string[];
  features?: string[];
  isSpecial3D?: boolean;
  githubUrl?: string;
  liveUrl?: string;
}

export interface SkillCategory {
  id: string;
  name: string;
  description: string;
  skills: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  status: string;
  timeline: string;
  cgpa: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  description: string;
  highlight?: boolean;
}

export interface StatItem {
  value: string;
  numericValue: number;
  suffix?: string;
  decimals?: number;
  label: string;
}

export const portfolioData = {
  profile: {
    name: "Apurva Sunil Patil",
    initials: "AP",
    role: ".NET Developer | ASP.NET Core | C# | REST APIs | SQL",
    location: "Kharghar, Navi Mumbai, India",
    availability: "Available to join within 30 days",
    summary:
      ".NET Developer and MCA student (CGPA 9.45) building secure, scalable web apps with C#, ASP.NET Core 8, Entity Framework Core and MySQL. Built a role-based system with JWT, 18+ REST APIs, clean architecture and SignalR, and improved query performance by 35%. Strong in OOP, MVC, SQL optimization, Git and CI/CD, with Jira and Slack teamwork. Available to join within 30 days.",
    photoUrl: "/images/apurva-profile.jpeg",
    resume: {
      localUrl: "/Apurva_Patil_Resume.pdf",
      viewUrl:
        "https://drive.google.com/file/d/1V_6uuv-UBaW6bHx0UwtUQBNM9K9LoQov/view?usp=drive_link",
      downloadUrl:
        "https://drive.google.com/uc?export=download&id=1V_6uuv-UBaW6bHx0UwtUQBNM9K9LoQov",
    },
    contact: {
      email: "patilapurva1209@gmail.com",
      github: "https://github.com/Apurva1209-wq",
      linkedin: "https://linkedin.com/in/apurva-patil-147935289",
      location: "Kharghar, Navi Mumbai, India",
      subheading:
        "Available to join within 30 days. Reach out for .NET Developer, backend, or full-stack software engineering opportunities.",
    },
    stats: [
      {
        value: "18+",
        numericValue: 18,
        suffix: "+",
        label: "REST APIs Built",
      },
      {
        value: "35%",
        numericValue: 35,
        suffix: "%",
        label: "Query Performance Gain",
      },
      {
        value: "9.45",
        numericValue: 9.45,
        decimals: 2,
        label: "MCA CGPA",
      },
      {
        value: "100+",
        numericValue: 100,
        suffix: "+",
        label: "DSA Problems Solved",
      },
    ] as StatItem[],
    meta: {
      url: "https://apurvapatil.dev",
      title: "Apurva Sunil Patil | .NET Developer | ASP.NET Core | C# | SQL",
      description:
        "Apurva Sunil Patil — .NET Developer and MCA student (CGPA 9.45) building secure, scalable web apps with C#, ASP.NET Core 8, Entity Framework Core, MySQL, SignalR, and React.",
    },
  },

  skillCategories: [
    {
      id: "languages",
      name: "Languages",
      description: "Core programming and query languages",
      skills: ["C#", "SQL", "JavaScript", "Python", "Java"],
    },
    {
      id: "dotnet",
      name: ".NET",
      description: "Backend frameworks, APIs, auth, and architecture",
      skills: [
        "ASP.NET Core 8",
        "Web API",
        "MVC",
        "EF Core",
        "LINQ",
        "Dependency Injection",
        "JWT",
        "SignalR",
        "Clean Architecture",
      ],
    },
    {
      id: "databases",
      name: "Databases",
      description: "Relational and NoSQL data stores and optimization",
      skills: ["MySQL", "Oracle SQL", "MongoDB", "SQL Query Optimization"],
    },
    {
      id: "frontend",
      name: "Frontend",
      description: "Responsive UI engineering",
      skills: ["React.js", "Next.js", "HTML5", "CSS3", "Tailwind CSS"],
    },
    {
      id: "cloud-devops",
      name: "Cloud/DevOps",
      description: "Version control, CI/CD, cloud, and delivery",
      skills: [
        "Git",
        "GitHub",
        "CI/CD",
        "Oracle Cloud Infrastructure",
        "Deployment",
        "Debugging",
      ],
    },
    {
      id: "tools",
      name: "Tools",
      description: "IDEs, API testing, and collaboration workflows",
      skills: ["Visual Studio", "VS Code", "Postman", "Jira", "Slack", "Zoho Mail"],
    },
    {
      id: "additional",
      name: "Additional",
      description: "Node runtime services and Generative AI integration",
      skills: [
        "Node.js",
        "Express.js",
        "Generative AI API Integration",
        "Prompt Engineering",
      ],
    },
    {
      id: "core-cs",
      name: "Core CS",
      description: "Foundational computer science and API principles",
      skills: ["DSA", "OOP", "RESTful API Design"],
    },
  ] as SkillCategory[],

  experiences: [
    {
      id: "intellobloom",
      role: "Software Development Trainee",
      company: "Intellobloom Interactive Learnings Pvt. Ltd.",
      companyUrl: "https://intellistem.in",
      period: "Jul 2026 - Present",
      current: true,
      technologies: [
        "REST APIs",
        "IntelliSTEM",
        "Git",
        "CI/CD",
        "Jira",
        "Slack",
        "Zoho Mail",
      ],
      responsibilities: [
        "IntelliSTEM platform REST APIs, database models and reusable components.",
        "Git, CI/CD and debugging across environments.",
        "Team collaboration via Jira, Slack and Zoho Mail.",
      ],
    },
    {
      id: "digital-techists",
      role: "SEO & Web Intern",
      company: "Digital Techists",
      period: "Nov 2024 - Dec 2024",
      current: false,
      technologies: ["SEO", "Structured Metadata", "Web Optimization"],
      responsibilities: [
        "20% more organic traffic through SEO and structured metadata.",
      ],
    },
    {
      id: "bolt-iot",
      role: "AI Trainee",
      company: "Bolt IoT Pvt. Ltd.",
      location: "Bengaluru",
      period: "Nov 2023 - Jan 2024",
      current: false,
      technologies: ["Python", "Data Preprocessing", "Basic Models"],
      responsibilities: [
        "Python mini apps, data preprocessing and basic models.",
      ],
    },
  ] as ExperienceItem[],

  projects: [
    {
      id: "lexmanage",
      index: "01",
      title: "LexManage, Lawyer Management System",
      category: "Featured • .NET Full Stack",
      featured: true,
      description:
        "Role-based lawyer management system featuring clean architecture, 18+ REST APIs, 35% better SQL query performance, and real-time SignalR updates.",
      technologies: [
        "ASP.NET Core 8",
        "C#",
        "EF Core",
        "MySQL",
        "JWT",
        "SignalR",
      ],
      highlights: [
        "Role-based security with JWT authentication & authorization",
        "18+ REST APIs built with Clean Architecture",
        "35% better query performance through SQL optimization",
        "Real-time updates with SignalR",
      ],
    },
    {
      id: "shri-balaji-agency",
      index: "02",
      title: "Shri Balaji Agency Web Platform",
      category: "MERN Full Stack",
      description:
        "Modular full-stack web platform with optimized APIs, 25% faster page loads, and improved engagement through SEO and structured metadata.",
      technologies: ["React.js", "Node.js", "Express.js", "MongoDB"],
      highlights: [
        "Modular full-stack app with optimized APIs",
        "25% faster page loads",
        "Better engagement through SEO and structured metadata",
      ],
    },
    {
      id: "ai-text-to-image",
      index: "03",
      title: "AI Text-to-Image Generator",
      category: "Generative AI",
      description:
        "Third-party AI API integration for prompt-driven image generation with structured workflows and error handling.",
      technologies: ["Python", "REST APIs", "JavaScript"],
      highlights: [
        "Third-party AI API integration",
        "Structured workflows and error handling",
      ],
    },
  ] as ProjectItem[],

  // Preserved from prior workspace data pending explicit user confirmation before removal
  legacyProjects: [
    {
      id: "intellistem",
      index: "04",
      title: "IntelliSTEM – Educational Technology Platform",
      category: "EdTech Platform",
      description:
        "An educational technology platform focused on interactive learning and STEM education.",
      technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Prisma", "Framer Motion"],
      liveUrl: "https://intellistem.in",
    },
    {
      id: "pdf-ai-chatbot",
      index: "05",
      title: "PDF AI Chatbot",
      category: "Generative AI",
      description:
        "An AI-powered application that allows users to upload PDF documents and ask questions about their content.",
      technologies: [],
    },
    {
      id: "agniwach",
      index: "06",
      title: "Agniwach – Interactive 3D Project",
      category: "Creative WebGL / 3D",
      description:
        "An interactive 3D web experience developed using Three.js to explore browser-based 3D graphics and interactions.",
      technologies: ["Three.js", "JavaScript"],
    },
  ] as ProjectItem[],

  education: [
    {
      degree: "Master of Computer Applications (MCA)",
      institution: "KCES's IMR, NMU Jalgaon",
      status: "Pursuing",
      timeline: "Expected 2027",
      cgpa: "9.45 (Year 1)",
    },
    {
      degree: "Bachelor of Computer Applications (BCA)",
      institution: "KCES's IMR, NMU Jalgaon",
      status: "Graduated",
      timeline: "2025",
      cgpa: "9.67",
    },
  ] as EducationItem[],

  certifications: [
    {
      id: "oci-ai",
      title: "Oracle Cloud Infrastructure AI Foundations Associate",
      issuer: "Oracle",
      year: "2025",
    },
    {
      id: "cdac-genai",
      title: "Generative AI Certification",
      issuer: "CDAC Hyderabad",
      year: "2024/2025",
    },
  ] as CertificationItem[],

  achievements: [
    {
      id: "inova-2025",
      title: "1st Rank, Thinker Tank and Poster Presentation",
      description: "iNova 2025",
      highlight: true,
    },
    {
      id: "dsa-100",
      title: "100+ DSA Problems Solved",
      description: "LeetCode and HackerRank",
    },
  ] as AchievementItem[],
};
