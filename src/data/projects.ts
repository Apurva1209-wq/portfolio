import { portfolioData, type ProjectItem } from "./portfolio";

export type Project = ProjectItem;
export const projects: Project[] = portfolioData.projects.map((p) => ({
  ...p,
  features: p.highlights,
}));
