export type Project = {
  name: string;
  icon: string;
  featured?: boolean;
  caseUrl?: string;
  storeUrl?: string;
  screenshot?: { src: string; alt: string; width: number; height: number };
  description: string;
  accent: "violet" | "green" | "white";
  stack: string[];
};

export type SkillGroup = {
  title: string;
  skills: string[];
};

export type SemanticIcon =
  | "api"
  | "webhook"
  | "auth"
  | "integration"
  | "database"
  | "data-model"
  | "migrations"
  | "automation"
  | "data-processing"
  | "testing"
  | "error-handling"
  | "idempotency"
  | "containers";

export type TechStackGroup = {
  title: string;
  tools: { name: string; icon?: string; semanticIcon?: SemanticIcon; invertInDark?: boolean }[];
};

export type Experience = {
  company: string;
  role: string;
  period?: string;
  context: string[];
  description: string;
  /** Technologies and skills, shown as compact tags. */
  tags: string[];
  projects?: { name: string; description: string }[];
  link?: { label: string; href: string };
};
