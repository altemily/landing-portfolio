import tenhoIcon from "../assets/tenho-app-icon.png";
import mercadoIcon from "../assets/mercado-icon.png";
import rodsIcon from "../assets/appicon.png";
import type { Project, SkillGroup } from "../types/portfolio";

export const technologyItems = ["React", "React Native", "TypeScript", "Node.js", "NestJS", "PostgreSQL", "APIs REST", "Figma", "Design Systems", "UX/UI", "MVPs"];

export const projects: Project[] = [
  {
    name: "Tenho?",
    icon: tenhoIcon,
    featured: true,
    description: "Inventário pessoal para manter o que você tem organizado e fácil de encontrar.",
    accent: "violet",
    stack: ["React Native", "Expo", "TypeScript"],
    storeUrl: "https://play.google.com/store/apps/details?id=com.altsoftwarelab.tenho&pli=1",
  },
  { name: "Mercado!", icon: mercadoIcon, description: "Planejamento de compras pensado para tornar a rotina mais simples.", accent: "green", stack: ["React Native", "Expo", "TypeScript"] },
  {
    name: "RODS",
    icon: rodsIcon,
    description: "Agente financeiro pessoal para acompanhar e organizar as finanças.",
    accent: "white",
    stack: ["React Native", "TypeScript", "Supabase"],
  },
];

export const skillGroups: SkillGroup[] = [
  { title: "Frontend & Interface", skills: ["React", "TypeScript", "JavaScript", "HTML", "CSS"] },
  { title: "Backend & Dados", skills: ["Node.js", "NestJS", "APIs REST", "PostgreSQL", "SQL"] },
  { title: "Mobile", skills: ["React Native", "Expo"] },
  { title: "Design & Produto", skills: ["Figma", "UX/UI", "Design Systems", "Prototipagem"] },
];

export const contactTopics = ["Sistemas web", "Apps mobile", "APIs", "Dashboards", "Prototipagem", "MVPs"];

export const socialLinks = {
  github: "https://github.com/altemily",
  linkedin: "https://www.linkedin.com/in/arianebcarvalho/",
};
