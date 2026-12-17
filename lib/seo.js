// Shared SEO helpers: page metadata and structured data (JSON-LD).
import { siteUrl } from "./data";

/**
 * Metadata of one page. Every indexable page must use it: each needs its own canonical URL and share preview.
 * `title` goes through the "%s — VANTRE®" template of app/layout.jsx; with `absolute` it is used as it is.
 */
export function pageMeta({ title, description, path, image = "/immagini/anteprima-social.jpg", size = [1344, 756], alt, absolute = false }) {
  const fullTitle = absolute ? title : `${title} — VANTRE®`;
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      url: path,
      siteName: "VANTRE®",
      locale: "it_IT",
      title: fullTitle,
      description,
      images: [{ url: image, width: size[0], height: size[1], alt: alt ?? fullTitle }],
    },
    twitter: { card: "summary_large_image" },
  };
}

/** Props of a <script> tag with structured data: <script {...ld(graph)} /> */
export const ld = (...graph) => ({
  type: "application/ld+json",
  dangerouslySetInnerHTML: {
    __html: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c"),
  },
});

export const studioId = `${siteUrl}/#studio`;

/** crumbs: [["Home", "/"], ["Progetti", "/work"], …] */
export const breadcrumb = (crumbs) => ({
  "@type": "BreadcrumbList",
  itemListElement: crumbs.map(([name, path], i) => ({
    "@type": "ListItem",
    position: i + 1,
    name,
    item: siteUrl + path,
  })),
});
