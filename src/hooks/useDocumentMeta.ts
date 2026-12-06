import { useEffect } from "react";

export const DEFAULT_META = {
  title: "Ariane Carvalho — Desenvolvedora FullStack & Mobile",
  description:
    "Portfólio de Ariane Carvalho, desenvolvedora FullStack & Mobile com olhar de produto e design.",
};

export function useDocumentMeta(title: string, description: string) {
  useEffect(() => {
    document.title = title;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) {
      meta.setAttribute("content", description);
    }
  }, [title, description]);
}
