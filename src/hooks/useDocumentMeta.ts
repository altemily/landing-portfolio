import { useEffect } from "react";

export const SITE_URL = "https://altemily.github.io/landing-portfolio";

export const DEFAULT_META = {
  title: "Ariane Carvalho | Mobile Software Developer",
  description:
    "Desenvolvedora de software mobile com experiência Full Stack e fundadora da Alt. Software Lab. Desenvolvimento de aplicativos e produtos digitais para necessidades reais.",
  canonicalUrl: `${SITE_URL}/`,
  ogType: "website",
  ogImage: `${SITE_URL}/og-avatar.png`,
  ogImageAlt: "Avatar de Ariane Carvalho",
  ogImageWidth: 512,
  ogImageHeight: 512,
  twitterCard: "summary",
};

type DocumentMetaOptions = {
  canonicalUrl?: string;
  ogType?: string;
  ogImage?: string;
  ogImageAlt?: string;
  ogImageWidth?: number;
  ogImageHeight?: number;
  twitterCard?: string;
};

function setMeta(selector: string, content: string) {
  const el = document.querySelector(selector);
  if (el) el.setAttribute("content", content);
}

export function useDocumentMeta(
  title: string,
  description: string,
  options?: DocumentMetaOptions,
) {
  const canonicalUrl = options?.canonicalUrl ?? DEFAULT_META.canonicalUrl;
  const ogType = options?.ogType ?? DEFAULT_META.ogType;
  const ogImage = options?.ogImage ?? DEFAULT_META.ogImage;
  const ogImageAlt = options?.ogImageAlt ?? DEFAULT_META.ogImageAlt;
  const ogImageWidth = options?.ogImageWidth ?? DEFAULT_META.ogImageWidth;
  const ogImageHeight = options?.ogImageHeight ?? DEFAULT_META.ogImageHeight;
  const twitterCard = options?.twitterCard ?? DEFAULT_META.twitterCard;

  useEffect(() => {
    document.title = title;
    setMeta('meta[name="description"]', description);
    setMeta('meta[property="og:title"]', title);
    setMeta('meta[property="og:description"]', description);
    setMeta('meta[property="og:url"]', canonicalUrl);
    setMeta('meta[property="og:type"]', ogType);
    setMeta('meta[property="og:image"]', ogImage);
    setMeta('meta[property="og:image:alt"]', ogImageAlt);
    setMeta('meta[property="og:image:width"]', String(ogImageWidth));
    setMeta('meta[property="og:image:height"]', String(ogImageHeight));
    setMeta('meta[name="twitter:card"]', twitterCard);
    setMeta('meta[name="twitter:title"]', title);
    setMeta('meta[name="twitter:description"]', description);
    setMeta('meta[name="twitter:image"]', ogImage);

    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute("href", canonicalUrl);
  }, [title, description, canonicalUrl, ogType, ogImage, ogImageAlt, ogImageWidth, ogImageHeight, twitterCard]);
}
