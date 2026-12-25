import { useEffect } from "react";

/** Met à jour un attribut d'une balise d'en-tête si elle existe. */
function setHead(selector: string, attribute: string, value: string) {
  const element = document.querySelector(selector);
  if (element) element.setAttribute(attribute, value);
}

/**
 * Met à jour le titre, la description, l'URL canonique et les balises de
 * partage de la page courante (utile au SEO et au partage dans une
 * application monopage). L'URL canonique est l'URL propre de la route,
 * sans slash final ni paramètre de requête.
 */
export function usePageMeta(title?: string, description?: string) {
  useEffect(() => {
    document.title = title
      ? `${title} — Singularity`
      : "Singularity-Informatique";

    const fullTitle = document.title;
    setHead('meta[property="og:title"]', "content", fullTitle);
    setHead('meta[name="twitter:title"]', "content", fullTitle);

    if (description) {
      setHead('meta[name="description"]', "content", description);
      setHead('meta[property="og:description"]', "content", description);
      setHead('meta[name="twitter:description"]', "content", description);
    }

    const path = window.location.pathname.replace(/\/+$/, "") || "/";
    const canonicalUrl = `${window.location.origin}${path}`;
    setHead('link[rel="canonical"]', "href", canonicalUrl);
    setHead('meta[property="og:url"]', "content", canonicalUrl);
  }, [title, description]);
}
