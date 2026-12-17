import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Cta, { PersonCard } from "@/components/Cta";
import { allProjects, heroImage, siteUrl } from "@/lib/data";
import { caseStudies } from "@/lib/caseStudies";
import { breadcrumb, ld, pageMeta, studioId } from "@/lib/seo";
import "./project.css";

export function generateStaticParams() {
  return allProjects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = allProjects.find((x) => x.slug === slug);
  return p
    ? pageMeta({
        title: `${p.title} per ${p.client}: ${caseStudies[slug] ? "case study" : p.scope}`,
        description: p.summary,
        path: `/work/${p.slug}`,
        image: `/immagini/anteprime-link/${p.slug}.jpg`,
        size: [1200, 630],
        alt: p.alt,
      })
    : {};
}

export default async function Project({ params }) {
  const { slug } = await params;
  const i = allProjects.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const p = allProjects[i];
  const study = caseStudies[slug];
  const next = allProjects[(i + 1) % allProjects.length];

  return (
    <>
      <Nav home={false} />
      <main id="main" tabIndex={-1} className="page">
        <header className="page-head">
          <nav aria-label="Percorso" className="crumbs">
            <Link href="/">Home</Link> <span aria-hidden="true">/</span> <Link href="/work">Lavori</Link>{" "}
            <span aria-hidden="true">/</span> <span aria-current="page">{p.title}</span>
          </nav>
          <h1>{p.title}</h1>
          <dl className="facts">
            <div>
              <dt>Cliente</dt>
              <dd>{p.client}</dd>
            </div>
            <div>
              <dt>Ambito</dt>
              <dd>{p.scope}</dd>
            </div>
            <div>
              <dt>Anno</dt>
              <dd>{p.year}</dd>
            </div>
          </dl>
          {!p.real && (
            <p className="demo-note">Progetto dimostrativo: il cliente, i dati e le citazioni sono di fantasia.</p>
          )}
        </header>
        <div className="case-hero">
          <Image
            {...heroImage(p)}
            alt={p.alt}
            preload
            placeholder="blur"
            blurDataURL={p.blur}
            style={{ objectPosition: p.focus }}
          />
        </div>
        {study ? (
          <article className="study">
            <p className="lead-in">{study.lead}</p>
            {study.sections.map((s) => (
              <section key={s.title}>
                <h2>{s.title}</h2>
                <div className="tx">
                  {s.text.map((x) => (
                    <p key={x}>{x}</p>
                  ))}
                  {s.list && (
                    <dl>
                      {s.list.map(([term, text]) => (
                        <div key={term}>
                          <dt>{term}</dt>
                          <dd>{text}</dd>
                        </div>
                      ))}
                    </dl>
                  )}
                </div>
              </section>
            ))}
            {study.results && (
              <section>
                <h2>I risultati</h2>
                <ul className="res">
                  {study.results.map(([value, unit, text]) => (
                    <li key={text}>
                      <b>
                        {value}
                        {unit && <small> {unit}</small>}
                      </b>
                      <span>{text}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}
            {study.quote && (
              <figure>
                <blockquote>“{study.quote.text}”</blockquote>
                <figcaption>
                  <PersonCard big p={study.quote.person} />
                </figcaption>
              </figure>
            )}
          </article>
        ) : (
          <div className="case-body">
            <p>{p.summary}</p>
            <p>
              Il case study completo arriverà presto. Nel frattempo saremo felici di raccontarti il progetto, il brief e
              i risultati in una breve call.
            </p>
          </div>
        )}
        <Link className="next-case" href={`/work/${next.slug}`}>
          <small>Progetto successivo</small>
          <span>
            {next.title} <i className="arrow" aria-hidden="true" />
          </span>
        </Link>
        <Cta
          big
          heading="h2"
          eyebrow="Ti piace quello che vedi?"
          title="Raccontaci il tuo brand e ti diremo come lo affronteremmo."
          person={{ name: "Marco Selva", role: "New Business", img: "/immagini/marco-selva-volto.webp" }}
        />
      </main>
      <Footer home={false} />
      <script
        {...ld(
          {
            "@type": "CreativeWork",
            name: p.title,
            description: p.summary,
            url: `${siteUrl}/work/${p.slug}`,
            image: `${siteUrl}/immagini/anteprime-link/${p.slug}.jpg`,
            dateCreated: p.year,
            genre: p.scope,
            inLanguage: "it-IT",
            creator: { "@type": "Organization", "@id": studioId, name: "Vantre Studio", url: siteUrl },
          },
          breadcrumb([
            ["Home", "/"],
            ["Lavori", "/work"],
            [p.title, `/work/${p.slug}`],
          ]),
        )}
      />
    </>
  );
}
