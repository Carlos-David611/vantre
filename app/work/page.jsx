import Image from "next/image";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { allProjects, siteUrl } from "@/lib/data";
import { breadcrumb, ld, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Progetti di branding, prodotto e web",
  description:
    "I progetti di Vantre, studio di design a Milano: identità visiva, product design, packaging, siti web, campagne e motion per brand di settori diversi.",
  path: "/work",
});

export default function Work() {
  return (
    <>
      <Nav home={false} />
      <main id="main" tabIndex={-1} className="page">
        <header className="page-head">
          <nav aria-label="Percorso" className="crumbs">
            <Link href="/">Home</Link> <span aria-hidden="true">/</span> <span aria-current="page">Lavori</span>
          </nav>
          <h1>Tutti i progetti</h1>
          <p>{allProjects.length} progetti tra identità, prodotto e digitale.</p>
        </header>
        <ul className="work-grid">
          {allProjects.map((p, i) => (
            <li key={p.slug}>
              <Link href={`/work/${p.slug}`} className="work-card">
                <div className="im">
                  {/* the first row is visible on load: don't lazy-load it */}
                  <Image
                    src={p.img}
                    alt={p.alt}
                    fill
                    sizes="(max-width: 900px) 100vw, 50vw"
                    placeholder="blur"
                    blurDataURL={p.blur}
                    style={{ objectPosition: p.focus }}
                    loading={i < 2 ? "eager" : undefined}
                  />
                </div>
                <h2>{p.title}</h2>
                <p>
                  {p.client} <span aria-hidden="true">·</span> {p.scope} <span aria-hidden="true">·</span> {p.year}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </main>
      <Footer home={false} />
      <script
        {...ld(
          {
            "@type": "CollectionPage",
            name: "Tutti i progetti",
            url: `${siteUrl}/work`,
            inLanguage: "it-IT",
            mainEntity: {
              "@type": "ItemList",
              itemListElement: allProjects.map((p, i) => ({
                "@type": "ListItem",
                position: i + 1,
                name: p.title,
                url: `${siteUrl}/work/${p.slug}`,
              })),
            },
          },
          breadcrumb([
            ["Home", "/"],
            ["Lavori", "/work"],
          ]),
        )}
      />
    </>
  );
}
