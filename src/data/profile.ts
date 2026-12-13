import { portfolioData } from "./portfolio";

export const profileData = {
  ...portfolioData.profile,
  title: portfolioData.profile.role,
  headline: `${portfolioData.profile.role} | Building Modern Web Applications`,
};
