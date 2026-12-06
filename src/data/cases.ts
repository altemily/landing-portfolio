import tenhoShowcase from "../assets/cases/tenho/tenho-product-showcase.webp";
import tenhoIcon from "../assets/tenho-app-icon.png";
import type { ProductCase, ProductCaseSlug } from "../types/caseStudy";

export const productCases: Partial<Record<ProductCaseSlug, ProductCase>> = {
  tenho: {
    slug: "tenho",
    route: "/projetos/tenho",
    accent: "violet",
    label: "01 / PRODUCT CASE",
    name: "Tenho?",
    subtitle: "Tudo o que você tem, em um só lugar.",
    description: "Aplicativo de inventário e organização pessoal.",
    icon: tenhoIcon,
    heroScreenshot: {
      src: tenhoShowcase,
      width: 1672,
      height: 941,
      alt: "Apresentação oficial das telas do Tenho?: Dashboard de resumo, grade de inventário com busca e filtros, tela de detalhes do item e menu lateral de categorias.",
      framed: false,
    },
    tags: ["React Native", "Expo", "TypeScript"],
    storeLink: {
      label: "Ver na Google Play",
      href: "https://play.google.com/store/apps/details?id=com.altsoftwarelab.tenho",
    },
    meta: {
      imageAlt: "Apresentação oficial das interfaces do aplicativo Tenho?",
      title: "Tenho? | Ariane Carvalho",
      description:
        "Conheça o Tenho?, aplicativo de inventário e organização pessoal desenvolvido por Ariane Carvalho.",
    },
    facts: [
      { label: "Plataforma", value: "Mobile" },
      { label: "Produto", value: "Desenvolvimento autoral" },
      { label: "Atuação", value: "Product & Development" },
      { label: "Disponibilidade", value: "Google Play" },
    ],
    problem: {
      title: "O problema",
      paragraphs: [
        "Manter o controle sobre itens pessoais distribuídos em diferentes ambientes da casa ou do dia a dia costuma gerar esquecimento, retrabalho e compras duplicadas.",
        "Sem um registro centralizado e acessível no momento da necessidade, consultar rapidamente o que já existe — e onde está organizado — torna-se um processo fragmentado e pouco prático.",
      ],
    },
    solution: {
      title: "A solução",
      paragraphs: [
        "O Tenho? foi desenvolvido como um aplicativo de inventário pessoal para centralizar o registro, a organização por categorias e tags e a consulta rápida dos itens cadastrados.",
        "Cada item reúne foto, marca, categoria, quantidade, avaliação, valor e observações, acompanhados por busca, filtros, favoritos, lista de desejos e um painel de resumo do acervo.",
      ],
    },
    engineering: {
      title: "Engenharia & arquitetura",
      intro:
        "A base móvel combina React Native, Expo e TypeScript, com organização modular por domínio (autenticação, categorias, itens, serviços e tema). Abaixo está a diferenciação entre a arquitetura da versão publicada na Google Play e a atualização técnica em andamento.",
      confirmedStack: ["React Native", "Expo", "TypeScript"],
      stages: [
        {
          badge: "Publicada · Google Play (v1.0.0)",
          title: "Base em produção",
          summary:
            "Arquitetura publicada na Google Play com foco em estabilidade, autenticação segura e fluidez no uso diário.",
          items: [
            "React Native 0.81, Expo SDK 54 e TypeScript 5.9 com React Navigation (native-stack).",
            "Estado global com Zustand, formulários com React Hook Form e validação de esquemas com Zod.",
            "Autenticação integrada ao Supabase com armazenamento seguro de credenciais via Expo Secure Store, persistência local com AsyncStorage e cliente HTTP em Axios.",
            "Suporte a internacionalização com i18next e integração nativa com Google Play Billing (react-native-purchases).",
          ],
        },
        {
          badge: "Em desenvolvimento · Repositório mobile",
          title: "Atualização técnica contínua",
          summary:
            "Evolução da base tecnológica para acompanhar o ecossistema React Native/Expo e reforçar a confiabilidade dos fluxos principais.",
          items: [
            "Atualização da plataforma para Expo SDK 58, React Native 0.88 e TypeScript 6.",
            "Otimização do fluxo de cadastro de itens para reduzir trabalho desnecessário durante o registro.",
            "Cobertura de testes automatizados voltada aos fluxos de conta, criação de itens e regras de acesso.",
          ],
        },
      ],
    },
    evolution: {
      title: "Evolução do produto",
      intro:
        "Decisões técnicas e melhorias contínuas aplicadas à base do aplicativo para manter qualidade de código, desempenho e facilidade de manutenção.",
      milestones: [
        {
          title: "Atualização de plataforma (Expo SDK 54 → SDK 58)",
          description:
            "Migração da base do projeto para Expo SDK 58 e React Native 0.88, acompanhada de ajustes de compatibilidade na configuração do aplicativo.",
        },
        {
          title: "Otimização do cadastro e testes automatizados",
          description:
            "Refinamento do fluxo de criação de itens para reduzir processamento redundante e adição de testes automatizados cobrindo fluxos críticos de conta e inventário.",
        },
      ],
    },
  },
};

export function getProductCaseByPath(path: string): ProductCase | undefined {
  return Object.values(productCases).find((item) => item?.route === path);
}
