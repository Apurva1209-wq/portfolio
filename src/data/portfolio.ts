export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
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
    role: ".NET Developer | ASP.NET Core | C# | Web API | SQL | Generative AI",
    location: "Kharghar, Navi Mumbai, Maharashtra, India",
    summary:
      ".NET Developer and MCA student (CGPA: 9.45) with hands-on experience developing web applications using C#, ASP.NET Core 8, Entity Framework Core, RESTful Web APIs and MySQL. Developed a role-based application featuring JWT authentication, 18+ REST APIs, Clean Architecture and SignalR, achieving 35% improvement in SQL query performance. Knowledge of OOP, MVC, LINQ, SQL optimization, Generative AI, Large Language Models (LLMs), Prompt Engineering and AI API Integration. Familiar with Git, GitHub, CI/CD, debugging and collaborative software development.",
    photoUrl: "/images/apurva-profile.jpeg",
    resume: {
      localUrl: "/Apurva-Patil-Resume.pdf",
    },
    contact: {
      email: "patilapurva1209@gmail.com",
      github: "https://github.com/Apurva1209-wq",
      linkedin: "https://linkedin.com/in/apurva-patil-147935289",
      location: "Kharghar, Navi Mumbai, Maharashtra, India",
      subheading:
        "Reach out for .NET Developer, backend, full-stack, or Generative AI engineering opportunities.",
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
        label: "SQL Query Gain",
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
      title:
        "Apurva Sunil Patil | .NET Developer | ASP.NET Core | C# | Web API | SQL | Generative AI",
      description:
        "Apurva Sunil Patil — .NET Developer and MCA student (CGPA 9.45) experienced in C#, ASP.NET Core 8, Entity Framework Core, RESTful Web APIs, SignalR, MySQL, React.js, Next.js, and Generative AI.",
    },
  },

  skillCategories: [
    {
      id: "languages",
      name: "Programming Languages",
      description: "Core programming and query languages",
      skills: ["C#", "SQL", "JavaScript", "Python", "Java"],
    },
    {
      id: "dotnet",
      name: ".NET Technologies",
      description: "Enterprise backend frameworks, data access, and architecture",
      skills: [
        "ASP.NET Core 8",
        "ASP.NET Core Web API",
        "MVC",
        "Entity Framework Core",
        "LINQ",
        "ADO.NET",
        "Dependency Injection",
        "JWT Authentication",
        "SignalR",
        "Clean Architecture",
      ],
    },
    {
      id: "backend",
      name: "Backend Development",
      description: "API design, protocols, and access control",
      skills: [
        "RESTful APIs",
        "HTTP Methods",
        "JSON",
        "CRUD Operations",
        "Authentication",
        "Authorization",
      ],
    },
    {
      id: "databases",
      name: "Databases",
      description: "Relational and NoSQL design and query tuning",
      skills: [
        "MySQL",
        "Oracle SQL",
        "MongoDB",
        "Database Design",
        "SQL Query Optimization",
      ],
    },
    {
      id: "frontend",
      name: "Frontend",
      description: "Modern responsive UI engineering",
      skills: ["React.js", "Next.js", "HTML5", "CSS3", "Tailwind CSS"],
    },
    {
      id: "generative-ai",
      name: "Generative AI",
      description: "LLM workflows, prompting, and AI-powered applications",
      skills: [
        "Generative AI",
        "LLM Fundamentals",
        "Prompt Engineering",
        "AI API Integration",
        "AI-Powered Applications",
        "Text-to-Image Generation",
      ],
    },
    {
      id: "tools-devops",
      name: "Tools & DevOps",
      description: "Version control, CI/CD, testing, cloud, and teamwork",
      skills: [
        "Git",
        "GitHub",
        "CI/CD",
        "Postman",
        "Visual Studio",
        "VS Code",
        "Jira",
        "Slack",
        "OCI",
      ],
    },
    {
      id: "ai-tools",
      name: "AI Tools",
      description: "AI assistants for engineering productivity",
      skills: ["ChatGPT", "Claude", "AI Coding Assistants"],
    },
  ] as SkillCategory[],

  // Ordered newest first
  experiences: [
    {
      id: "intellobloom",
      role: "Software Developer Intern",
      company: "Intellobloom Interactive Learnings Pvt. Ltd.",
      period: "Jul 2026 - Dec 2026",
      current: true,
      technologies: [
        "IntelliSTEM",
        "REST APIs",
        "Git",
        "GitHub",
        "Jira",
        "Slack",
        "Zoho Mail",
      ],
      responsibilities: [
        "Contributed to IntelliSTEM platform development, working on web application features, REST APIs, database models and reusable frontend components.",
        "Used Git/GitHub for version control and supported application testing, debugging and deployment workflows; collaborated through Jira, Slack and Zoho Mail.",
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
        "Improved organic website traffic by 20% through SEO optimization and structured metadata implementation.",
      ],
    },
    {
      id: "bolt-iot",
      role: "AI Trainee",
      company: "Bolt IoT Pvt. Ltd.",
      location: "Bengaluru",
      period: "Nov 2023 - Jan 2024",
      current: false,
      technologies: ["Python", "Data Preprocessing", "Machine Learning"],
      responsibilities: [
        "Developed Python mini-applications involving data preprocessing and basic machine learning implementation.",
      ],
    },
  ] as ExperienceItem[],

  projects: [
    {
      id: "lexmanage",
      index: "01",
      title: "LexManage – Lawyer Management System",
      category: "Featured • .NET Full Stack",
      featured: true,
      description:
        "Secure role-based application featuring JWT authentication, authorization, 18+ RESTful APIs using Clean Architecture, 35% SQL query performance improvement, and real-time SignalR communication.",
      technologies: [
        "ASP.NET Core 8",
        "C#",
        "EF Core",
        "MySQL",
        "JWT",
        "SignalR",
      ],
      highlights: [
        "Secure role-based application with JWT authentication and authorization",
        "18+ RESTful APIs using Clean Architecture",
        "Optimized SQL queries, improving query performance by 35%",
        "Real-time communication using SignalR",
      ],
    },
    {
      id: "shri-balaji-agency",
      index: "02",
      title: "Shri Balaji Agency – Web Application",
      category: "Full Stack Web",
      description:
        "Full-stack web application built with reusable components, REST API integration and database operations, improving page load performance by 25%.",
      technologies: ["React.js", "Next.js", "Node.js", "Express.js", "MongoDB"],
      highlights: [
        "Full-stack application with reusable components",
        "REST API integration and database operations",
        "Improved page load performance by 25%",
      ],
    },
    {
      id: "ai-text-to-image",
      index: "03",
      title: "AI Text-to-Image Generator",
      category: "Generative AI",
      description:
        "Integrated Generative AI APIs for prompt-based image generation with API request handling and error management.",
      technologies: ["Python", "JavaScript", "Generative AI APIs"],
      highlights: [
        "Prompt-based image generation with Generative AI APIs",
        "API request handling and error management",
      ],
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
      title: "1st Rank – Thinker Tank and Poster Presentation",
      description: "iNova 2025",
      highlight: true,
    },
    {
      id: "dsa-100",
      title: "Solved 100+ Data Structures and Algorithms Problems",
      description: "LeetCode and HackerRank",
    },
  ] as AchievementItem[],
};
