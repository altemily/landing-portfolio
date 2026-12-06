import tenhoIcon from "../assets/tenho-app-icon.png";
import mercadoIcon from "../assets/mercado-icon.png";
import rodsIcon from "../assets/appicon.png";
import tenhoHome from "../assets/tenho-home.png";
import rodsHome from "../assets/rods-home.png";
import type { Project, SkillGroup, TechStackGroup } from "../types/portfolio";

export const publicEmail = "altemilyc@gmail.com";

export const technologyItems = ["React", "React Native", "TypeScript", "Node.js", "NestJS", "PostgreSQL", "APIs REST", "Figma", "Design Systems", "UX/UI", "MVPs"];

export const projects: Project[] = [
  {
    name: "Tenho?",
    icon: tenhoIcon,
    featured: true,
    description: "Inventário pessoal para manter o que você tem organizado e fácil de encontrar.",
    accent: "violet",
    stack: ["React Native", "Expo", "TypeScript"],
    screenshot: { src: tenhoHome, alt: "Tela inicial do Tenho? com categorias e itens do inventário." },
    storeUrl: "https://play.google.com/store/apps/details?id=com.altsoftwarelab.tenho&pli=1",
  },
  { name: "Mercado!", icon: mercadoIcon, description: "Planejamento de compras pensado para tornar a rotina mais simples.", accent: "green", stack: ["React Native", "Expo", "TypeScript"] },
  {
    name: "RODS",
    icon: rodsIcon,
    description: "Agente financeiro pessoal para acompanhar e organizar as finanças.",
    accent: "white",
    stack: ["React Native", "TypeScript", "Supabase"],
    screenshot: { src: rodsHome, alt: "Tela inicial do RODS com o resumo mensal do fluxo de caixa." },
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

export const navigation = [
  { id: "inicio", label: "Início" },
  { id: "projetos", label: "Projetos" },
  { id: "experiencia", label: "Experiência" },
  { id: "stack", label: "Stack" },
  { id: "contato", label: "Contato" },
];

export const techStack: TechStackGroup[] = [
  { title: "Mobile Development", tools: [
    { name: "React Native", icon: "react/react-original" },
    { name: "Expo", icon: "https://cdn.jsdelivr.net/npm/simple-icons@v13/icons/expo.svg" },
    { name: "Kotlin", icon: "kotlin/kotlin-original" },
    { name: "Flutter", icon: "flutter/flutter-original" },
    { name: "TypeScript", icon: "typescript/typescript-original" },
    { name: "Dart", icon: "dart/dart-original" },
  ] },
  { title: "Frontend Development", tools: [
    { name: "React", icon: "react/react-original" },
    { name: "JavaScript", icon: "javascript/javascript-original" },
    { name: "HTML5", icon: "html5/html5-original" },
    { name: "CSS3", icon: "css3/css3-original" },
  ] },
  { title: "Backend & Database", tools: [
    { name: "Node.js", icon: "nodejs/nodejs-original" },
    { name: "Supabase", icon: "supabase/supabase-original" },
    { name: "PostgreSQL", icon: "postgresql/postgresql-original" },
    { name: "SQL" },
  ] },
  { title: "Developer Tools", tools: [
    { name: "Git", icon: "git/git-original" },
    { name: "GitHub", icon: "github/github-original" },
    { name: "VS Code", icon: "vscode/vscode-original" },
    { name: "Android Studio", icon: "androidstudio/androidstudio-original" },
    { name: "Figma", icon: "figma/figma-original" },
  ] },
];
