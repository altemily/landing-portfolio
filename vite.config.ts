import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";

const SITE_URL = "https://altemily.github.io/landing-portfolio";

type StaticRouteMeta = {
  route: string;
  title: string;
  description: string;
  ogType: string;
  imagePrefix?: string;
  imageAlt: string;
};

const STATIC_ROUTES: StaticRouteMeta[] = [
  {
    route: "projetos/tenho",
    title: "Tenho? | Ariane Carvalho",
    description:
      "Conheça o Tenho?, aplicativo de inventário e organização pessoal desenvolvido por Ariane Carvalho.",
    ogType: "article",
    imagePrefix: "assets/tenho-product-showcase-",
    imageAlt: "Apresentação oficial das interfaces do aplicativo Tenho?",
  },
];

function staticRouteMetaPlugin(): Plugin {
  return {
    name: "static-route-meta",
    enforce: "post",
    generateBundle(_options, bundle) {
      const indexAsset = bundle["index.html"];
      if (!indexAsset || indexAsset.type !== "asset" || typeof indexAsset.source !== "string") {
        return;
      }

      const template = indexAsset.source;
      const bundleKeys = Object.keys(bundle);

      for (const entry of STATIC_ROUTES) {
        const canonical = `${SITE_URL}/${entry.route}/`;
        let matchedImage: string | undefined;
        if (entry.imagePrefix) {
          for (const key of bundleKeys) {
            if (key.indexOf(entry.imagePrefix) === 0 && /\.webp$/.test(key)) {
              matchedImage = key;
              break;
            }
          }
        }
        const ogImage = matchedImage
          ? `${SITE_URL}/${matchedImage}`
          : `${SITE_URL}/og-avatar.png`;
        const twitterCard = matchedImage ? "summary_large_image" : "summary";

        let html = template
          .replace(/<title>[^<]*<\/title>/, `<title>${entry.title}</title>`)
          .replace(
            /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
            `<meta name="description" content="${entry.description}" />`,
          )
          .replace(
            /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/,
            `<link rel="canonical" href="${canonical}" />`,
          )
          .replace(
            /<meta\s+property="og:type"\s+content="[^"]*"\s*\/>/,
            `<meta property="og:type" content="${entry.ogType}" />`,
          )
          .replace(
            /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/,
            `<meta property="og:title" content="${entry.title}" />`,
          )
          .replace(
            /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/,
            `<meta property="og:description" content="${entry.description}" />`,
          )
          .replace(
            /<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/,
            `<meta property="og:url" content="${canonical}" />`,
          )
          .replace(
            /<meta\s+property="og:image"\s+content="[^"]*"\s*\/>/,
            `<meta property="og:image" content="${ogImage}" />`,
          )
          .replace(
            /<meta\s+property="og:image:alt"\s+content="[^"]*"\s*\/>/,
            `<meta property="og:image:alt" content="${entry.imageAlt}" />`,
          )
          .replace(
            /<meta\s+name="twitter:card"\s+content="[^"]*"\s*\/>/,
            `<meta name="twitter:card" content="${twitterCard}" />`,
          )
          .replace(
            /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/>/,
            `<meta name="twitter:title" content="${entry.title}" />`,
          )
          .replace(
            /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/,
            `<meta name="twitter:description" content="${entry.description}" />`,
          )
          .replace(
            /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/>/,
            `<meta name="twitter:image" content="${ogImage}" />`,
          );

        if (matchedImage) {
          html = html
            .replace(/\s*<meta\s+property="og:image:width"\s+content="[^"]*"\s*\/>/, '\n    <meta property="og:image:width" content="1672" />')
            .replace(/\s*<meta\s+property="og:image:height"\s+content="[^"]*"\s*\/>/, '\n    <meta property="og:image:height" content="941" />');
        }

        this.emitFile({
          type: "asset",
          fileName: `${entry.route}/index.html`,
          source: html,
        });
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), staticRouteMetaPlugin()],
  base: "/landing-portfolio/",
});
