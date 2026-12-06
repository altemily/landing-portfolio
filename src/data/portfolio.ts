import tenhoIcon from "../assets/tenho-app-icon.png";
import mercadoIcon from "../assets/mercado-icon.png";
import rodsIcon from "../assets/appicon.png";
import tenhoHome from "../assets/tenho-home.webp";
import rodsHome from "../assets/rods-home.webp";
import androidStudioIcon from "../assets/tech-icons/androidstudio.svg";
import css3Icon from "../assets/tech-icons/css3.svg";
import dartIcon from "../assets/tech-icons/dart.svg";
import dockerIcon from "../assets/tech-icons/docker.svg";
import expoIcon from "../assets/tech-icons/expo.svg";
import expressIcon from "../assets/tech-icons/express.svg";
import figmaIcon from "../assets/tech-icons/figma.svg";
import firebaseIcon from "../assets/tech-icons/firebase.svg";
import flutterIcon from "../assets/tech-icons/flutter.svg";
import gitIcon from "../assets/tech-icons/git.svg";
import githubIcon from "../assets/tech-icons/github.svg";
import html5Icon from "../assets/tech-icons/html5.svg";
import javascriptIcon from "../assets/tech-icons/javascript.svg";
import kotlinIcon from "../assets/tech-icons/kotlin.svg";
import nestjsIcon from "../assets/tech-icons/nestjs.svg";
import nodejsIcon from "../assets/tech-icons/nodejs.svg";
import postgresqlIcon from "../assets/tech-icons/postgresql.svg";
import prismaIcon from "../assets/tech-icons/prisma.svg";
import pythonIcon from "../assets/tech-icons/python.svg";
import reactIcon from "../assets/tech-icons/react.svg";
import tailwindIcon from "../assets/tech-icons/tailwindcss.svg";
import typescriptIcon from "../assets/tech-icons/typescript.svg";
import vscodeIcon from "../assets/tech-icons/vscode.svg";
import type { Experience, Project, SkillGroup, TechStackGroup } from "../types/portfolio";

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
    screenshot: { src: tenhoHome, width: 863, height: 1822, alt: "Tela inicial do Tenho? com categorias e itens do inventário." },
    caseUrl: "/projetos/tenho",
    storeUrl: "https://play.google.com/store/apps/details?id=com.altsoftwarelab.tenho",
  },
  { name: "Mercado!", icon: mercadoIcon, description: "Planejamento de compras pensado para tornar a rotina mais simples.", accent: "green", stack: ["React Native", "Expo", "TypeScript"] },
  {
    name: "RODS",
    icon: rodsIcon,
    description: "Agente financeiro pessoal para acompanhar e organizar as finanças.",
    accent: "white",
    stack: ["React Native", "TypeScript", "Supabase"],
    screenshot: { src: rodsHome, width: 863, height: 1822, alt: "Tela inicial do RODS com o resumo mensal do fluxo de caixa." },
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
  instagram: "https://www.instagram.com/builtbyariane",
  altSoftwareLab: "https://altsoftware.com.br/",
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
    { name: "React Native", icon: reactIcon },
    { name: "Expo", icon: expoIcon, invertInDark: true },
    { name: "Kotlin", icon: kotlinIcon },
    { name: "Flutter", icon: flutterIcon },
    { name: "Dart", icon: dartIcon },
    { name: "TypeScript", icon: typescriptIcon },
  ] },
  { title: "Frontend Development", tools: [
    { name: "React", icon: reactIcon },
    { name: "JavaScript", icon: javascriptIcon },
    { name: "HTML5", icon: html5Icon },
    { name: "CSS3", icon: css3Icon },
    { name: "Tailwind CSS", icon: tailwindIcon },
  ] },
  { title: "Backend Development", tools: [
    { name: "Node.js", icon: nodejsIcon },
    { name: "Express", icon: expressIcon, invertInDark: true },
    { name: "NestJS", icon: nestjsIcon },
    { name: "Python", icon: pythonIcon },
    { name: "APIs REST", semanticIcon: "api" },
    { name: "Webhooks", semanticIcon: "webhook" },
    { name: "Autenticação e autorização", semanticIcon: "auth" },
    { name: "Integração de sistemas", semanticIcon: "integration" },
  ] },
  { title: "Database & Data", tools: [
    { name: "PostgreSQL", icon: postgresqlIcon },
    { name: "SQL", semanticIcon: "database" },
    { name: "Prisma", icon: prismaIcon, invertInDark: true },
    { name: "Firestore", icon: firebaseIcon },
    { name: "Modelagem de dados", semanticIcon: "data-model" },
    { name: "Migrations", semanticIcon: "migrations" },
  ] },
  { title: "Automation & Quality", tools: [
    { name: "Automação com Python", semanticIcon: "automation" },
    { name: "Processamento de dados", semanticIcon: "data-processing" },
    { name: "Testes automatizados", semanticIcon: "testing" },
    { name: "Tratamento de erros", semanticIcon: "error-handling" },
    { name: "Idempotência", semanticIcon: "idempotency" },
  ] },
  { title: "Developer Tools", tools: [
    { name: "Git", icon: gitIcon },
    { name: "GitHub", icon: githubIcon, invertInDark: true },
    { name: "VS Code", icon: vscodeIcon },
    { name: "Android Studio", icon: androidStudioIcon },
    { name: "Figma", icon: figmaIcon },
    { name: "Docker", icon: dockerIcon },
    { name: "Docker Compose", semanticIcon: "containers" },
  ] },
];

export const experiences: Experience[] = [
  {
    company: "Grupo G Trigueiro",
    role: "Full Stack Developer",
    period: "2026 – Atual",
    context: ["Saúde pública", "Desenvolvimento de software"],
    description: "Desenvolvimento e evolução de aplicações mobile voltadas à saúde pública, com atuação na implementação de interfaces, integração de serviços e manutenção de funcionalidades. Foco em qualidade de código, usabilidade e experiência do usuário.",
    tags: ["React Native", "TypeScript", "Tailwind CSS", "Flutter", "Dart"],
  },
  {
    company: "Senac Labs EduTech",
    role: "Software Developer",
    period: "2024 – 2026",
    context: ["Educação", "Tecnologia e inovação"],
    description: "Desenvolvimento de aplicações web e mobile, automação de processos institucionais, integração de APIs e implementação de soluções utilizadas em ambientes reais. Atuação como Scrum Master e liderança do desenvolvimento frontend de aplicações mobile.",
    tags: ["React Native", "JavaScript", "Python", "TypeScript", "APIs REST", "Scrum"],
    projects: [
      { name: "Contador Semana S", description: "desenvolvimento de aplicação institucional." },
      { name: "EduTech Facilita", description: "solução voltada ao apoio operacional." },
      { name: "SISPMP", description: "liderança frontend mobile e atuação como Scrum Master." },
      { name: "Automações", description: "automação de processos e rotinas institucionais." },
    ],
  },
  {
    company: "Alt. Software Lab",
    role: "Founder & Mobile Software Developer",
    context: ["Engenharia de software", "Desenvolvimento de produtos"],
    description: "Idealização, arquitetura e desenvolvimento de produtos digitais autorais, conduzindo todo o ciclo de desenvolvimento, da concepção à distribuição. Atuação em desenvolvimento mobile, integração de sistemas, persistência de dados, testes e experiência do usuário.",
    tags: ["React Native", "Expo", "TypeScript", "Node.js", "PostgreSQL", "APIs REST"],
    link: { label: "altsoftware.com.br", href: "https://altsoftware.com.br/" },
  },
];
