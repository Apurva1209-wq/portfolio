export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  companyUrl?: string;
  location: string;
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
  description: string;
  problem?: string;
  myRole?: string;
  technologies: string[];
  features?: string[];
  githubUrl?: string;
  liveUrl?: string;
  isSpecial3D?: boolean;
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
  university?: string;
  status: string;
  timeline: string;
  cgpa?: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  status?: string;
  notes?: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  description: string;
  highlight?: boolean;
}

export const portfolioData = {
  profile: {
    name: "Apurva Patil",
    initials: "AP",
    role: "Full Stack Developer",
    location: "Navi Mumbai, Maharashtra, India",
    tagline: "Building modern, scalable, user-friendly web applications.",
    intro:
      "Hi, I'm Apurva Patil, a Full Stack Developer passionate about building modern, scalable, and user-friendly web applications. I specialize in ASP.NET Core, React.js, Next.js, Node.js, and MERN stack development. I enjoy transforming ideas into practical software solutions through clean code, creative problem-solving, and continuous learning.",
    photoUrl: "/images/apurva-profile.jpg",
    aboutParagraphs: [
      "I am a passionate Full Stack Developer and MCA student with a strong interest in software development and modern web technologies. I have practical experience developing web applications using ASP.NET Core 8, C#, React.js, Next.js, Node.js, Express.js, and MongoDB.",
      "My experience includes developing responsive user interfaces, building RESTful APIs, implementing authentication systems, integrating databases, and working on real-world web development projects. I am also interested in Artificial Intelligence, Generative AI, and interactive 3D web experiences.",
      "I continuously explore new technologies and improve my development skills to build meaningful software products.",
    ],
    objective:
      "I aspire to become a skilled Software Engineer by developing innovative, scalable, and impactful software applications. I am interested in opportunities where I can apply my full-stack development knowledge, collaborate with experienced professionals, solve real-world technical challenges, and continuously grow as a developer.",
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
      location: "Navi Mumbai, Maharashtra, India",
      subheading:
        "Have an exciting project, collaboration opportunity, or software development role? Feel free to connect with me.",
    },
    quickFacts: [
      "MCA Student (CGPA 9.59)",
      "ASP.NET Core & MERN Stack",
      "Generative AI & Three.js",
    ],
    stats: [
      { label: "MCA Degree", value: "Pursuing (Exp. July 2027)" },
      { label: "Latest Reported CGPA", value: "9.59" },
      { label: "BCA Degree", value: "Graduated 2025" },
      { label: "Project Honor", value: "1st Prize – AI Agri Project" },
    ],
    meta: {
      url: "https://apurvapatil.dev",
      title: "Apurva Patil | Full Stack Developer",
      description:
        "Apurva Patil is a Full Stack Developer specializing in ASP.NET Core, C#, React.js, Next.js, Node.js, and MERN stack development. Explore projects, technical skills, and professional experience.",
    },
  },

  skillCategories: [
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
      description:
        "Architecting robust APIs, real-time engines, and secure server logic",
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
      description:
        "Relational, document data modeling and efficient persistence layers",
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
      description:
        "Interactive 3D visuals, LLM workflows, and modern intelligent applications",
      skills: [
        "Three.js",
        "Generative AI",
        "AI API Integration",
        "Prompt Engineering",
        "AI Chatbot Development",
      ],
    },
  ] satisfies SkillCategory[],

  experiences: [
    {
      id: "intellistem",
      role: "Software Development Trainee",
      company: "IntelloBloom Interactive Learning / IntelliSTEM",
      companyUrl: "https://intellistem.in",
      location: "Navi Mumbai, India",
      period: "Ongoing",
      current: true,
      technologies: ["Next.js", "TypeScript", "React.js", "Tailwind CSS"],
      responsibilities: [
        "Contributing to real-world web application development.",
        "Developing responsive and user-friendly interfaces.",
        "Working with Next.js, TypeScript, React.js and Tailwind CSS.",
        "Integrating frontend components with backend functionality.",
        "Collaborating with developers and team members.",
        "Improving website functionality and user experience.",
      ],
    },
  ] satisfies ExperienceItem[],

  projects: [
    {
      id: "lexmanage",
      index: "01",
      title: "LexManage – Legal Management System",
      category: "Full Stack / Enterprise",
      description:
        "A full-stack legal management application designed to organize legal workflows and improve management efficiency.",
      technologies: ["ASP.NET Core 8", "C#", "MySQL", "JWT", "SignalR"],
      features: [
        "User authentication using JWT",
        "Backend development using ASP.NET Core",
        "MySQL database integration",
        "Real-time communication using SignalR",
      ],
    },
    {
      id: "intellistem",
      index: "02",
      title: "IntelliSTEM – Educational Technology Platform",
      category: "EdTech Platform",
      description:
        "An educational technology platform focused on interactive learning and STEM education. Contributed to the company's website development as part of a development team.",
      technologies: [
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "Prisma",
        "Framer Motion",
      ],
      liveUrl: "https://intellistem.in",
    },
    {
      id: "shri-balaji-agency",
      index: "03",
      title: "Shri Balaji Agency – Business Website",
      category: "Commercial Web Application",
      description:
        "A business-oriented web application featuring a modern frontend, backend functionality, and database integration.",
      technologies: ["Next.js", "Node.js", "MongoDB"],
    },
    {
      id: "pdf-ai-chatbot",
      index: "04",
      title: "PDF AI Chatbot",
      category: "Generative AI",
      description:
        "An AI-powered application that allows users to upload PDF documents and ask questions about their content.",
      technologies: [],
    },
    {
      id: "agniwach",
      index: "05",
      title: "Agniwach – Interactive 3D Project",
      category: "Creative WebGL / 3D",
      description:
        "An interactive 3D web experience developed using Three.js to explore browser-based 3D graphics and interactions.",
      technologies: ["Three.js", "JavaScript"],
      isSpecial3D: true,
    },
  ] satisfies ProjectItem[],

  education: [
    {
      degree: "Master of Computer Applications (MCA)",
      institution: "KCES's Institute of Management and Research",
      status: "Pursuing",
      timeline: "Expected graduation: July 2027",
      cgpa: "9.59 (Latest reported)",
    },
    {
      degree: "Bachelor of Computer Applications (BCA)",
      institution: "KCES's Institute of Management and Research",
      university: "KBC North Maharashtra University",
      status: "Graduated",
      timeline: "2025",
    },
  ] satisfies EducationItem[],

  certifications: [
    {
      id: "oci-ai",
      title: "Oracle Cloud Infrastructure AI Foundations Certification",
      issuer: "Oracle",
    },
    {
      id: "cdac-genai",
      title: "Generative AI Training",
      issuer: "Associated with CDAC Hyderabad",
    },
  ] as CertificationItem[],

  achievements: [
    {
      id: "ai-agri-prize",
      title: "1st Prize Winner",
      description:
        "Secured First Prize in an AI-based Agriculture Project competition.",
      highlight: true,
    },
    {
      id: "agri-project-collab",
      title: "Team Innovation",
      description:
        "Developed an AI-based agriculture project as part of a two-member team.",
    },
    {
      id: "fullstack-ai-portfolio",
      title: "Project Execution",
      description: "Worked on multiple full-stack and AI-based projects.",
    },
    {
      id: "edtech-contribution",
      title: "Industry Impact",
      description:
        "Gained practical experience contributing to a real-world educational technology website.",
    },
  ] satisfies AchievementItem[],
};
