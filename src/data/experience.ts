export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  companyUrl: string;
  location: string;
  period: string;
  current: boolean;
  technologies: string[];
  responsibilities: string[];
}

export const experiences: ExperienceItem[] = [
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
];
