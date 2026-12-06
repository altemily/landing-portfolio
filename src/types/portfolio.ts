export type Project = {
  name: string;
  icon: string;
  featured?: boolean;
  caseUrl?: string;
  storeUrl?: string;
  screenshot?: { src: string; alt: string };
  description: string;
  accent: "violet" | "green" | "white";
  stack: string[];
};

export type SkillGroup = {
  title: string;
  skills: string[];
};
