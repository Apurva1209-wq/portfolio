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

export const certifications: CertificationItem[] = [
  {
    id: "oci-ai",
    title: "Oracle Cloud Infrastructure AI Foundations Certification",
    issuer: "Oracle",
  },
  {
    id: "cdac-genai",
    title: "Generative AI Training",
    issuer: "Associated with CDAC Hyderabad",
    // TODO: add exact certificate title after verification
    notes: "// TODO: add exact certificate title after verification",
  },
];

export const achievements: AchievementItem[] = [
  {
    id: "ai-agri-prize",
    title: "1st Prize Winner",
    description: "Secured First Prize in an AI-based Agriculture Project competition.",
    highlight: true,
  },
  {
    id: "agri-project-collab",
    title: "Team Innovation",
    description: "Developed an AI-based agriculture project as part of a two-member team.",
  },
  {
    id: "fullstack-ai-portfolio",
    title: "Project Execution",
    description: "Worked on multiple full-stack and AI-based projects.",
  },
  {
    id: "edtech-contribution",
    title: "Industry Impact",
    description: "Gained practical experience contributing to a real-world educational technology website.",
  },
];
