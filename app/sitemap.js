import { allProjects, siteUrl } from "@/lib/data";

// only pages that should appear in search results (privacy is noindex)
export default function sitemap() {
  return [
    { url: siteUrl, images: [`${siteUrl}/immagini/studio.webp`, `${siteUrl}/immagini/team-vantre.webp`] },
    { url: `${siteUrl}/work` },
    ...allProjects.map((p) => ({ url: `${siteUrl}/work/${p.slug}`, images: [siteUrl + p.img] })),
  ];
}
