import { portfolioData } from "./portfolio";

export const profileData = {
  ...portfolioData.profile,
  title: portfolioData.profile.role,
  headline: portfolioData.profile.role,
  intro: portfolioData.profile.summary,
  aboutParagraphs: [portfolioData.profile.summary],
  objective: portfolioData.profile.summary,
  quickFacts: portfolioData.profile.stats.map((s) => `${s.value} ${s.label}`),
};
