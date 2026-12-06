export type ProductCaseSlug = "tenho" | "mercado" | "rods";

export type ProductCaseFact = {
  label: string;
  value: string;
};

export type ProductCaseArchitectureStage = {
  badge: string;
  title: string;
  summary: string;
  items: string[];
};

export type ProductCaseScreenshot = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
  /** When false, renders as a full-width showcase instead of inside SmartphoneMockup. */
  framed?: boolean;
};

export type ProductCaseHighlight = {
  title: string;
  description: string;
};

export type ProductCase = {
  slug: ProductCaseSlug;
  route: `/projetos/${ProductCaseSlug}`;
  accent: "violet" | "green" | "white";
  label: string;
  name: string;
  subtitle: string;
  description: string;
  icon: string;
  heroScreenshot?: ProductCaseScreenshot;
  tags: string[];
  storeLink?: {
    label: string;
    href: string;
  };
  meta: {
    imageAlt: string;
    title: string;
    description: string;
  };
  facts: ProductCaseFact[];
  problem: {
    title: string;
    paragraphs: string[];
  };
  solution: {
    title: string;
    paragraphs: string[];
  };
  engineering: {
    title: string;
    intro: string;
    confirmedStack: string[];
    stages: ProductCaseArchitectureStage[];
  };
  experience?: {
    title: string;
    intro: string;
    highlights?: ProductCaseHighlight[];
    screenshots: ProductCaseScreenshot[];
  };
  evolution?: {
    title: string;
    intro: string;
    milestones: ProductCaseHighlight[];
  };
};
