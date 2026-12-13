export interface EducationItem {
  degree: string;
  institution: string;
  university?: string;
  status: string;
  timeline: string;
  cgpa?: string;
}

export const educationList: EducationItem[] = [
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
];
