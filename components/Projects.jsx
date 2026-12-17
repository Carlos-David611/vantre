"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { projects } from "@/lib/data";
import { useApp } from "./AppProvider";

export default function Projects() {
  const { reduced } = useApp();
  const root = useRef(null);

  useGSAP(
    () => {
      if (reduced) return;
      gsap.fromTo(
        "#projTitle",
        { color: "#5b5651" },
        {
          color: "#ece2d2",
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top 85%", end: "top 35%", scrub: true },
        },
      );
      gsap.from(".grid-rows .row", {
        y: 120,
        ease: "none",
        stagger: 0.1,
        scrollTrigger: { trigger: ".grid-rows", start: "top bottom", end: "top 45%", scrub: true },
      });
    },
    { scope: root, dependencies: [reduced], revertOnUpdate: true },
  );

  return (
    <section className="projects on-dark" id="projects" ref={root} aria-labelledby="projTitle">
      <div className="sec-title">
        <h2 id="projTitle">Progetti selezionati</h2>
        <p>Una selezione mirata di lavori guidati dal racconto, per clienti ambiziosi.</p>
      </div>
      <ul className="grid-rows">
        {projects.map((row, r) => (
          <li key={r} className={`row${r ? " r2" : ""}`}>
            {row.map((p) => (
              <Link
                key={p.slug}
                className="tile"
                href={`/work/${p.slug}`}
                aria-label={`${p.title} per ${p.client}`}
              >
                <Image
                  src={p.img}
                  alt={p.alt}
                  fill
                  sizes="(max-width: 900px) 100vw, 40vw"
                  placeholder="blur"
                  blurDataURL={p.blur}
                />
                <span className="cap" aria-hidden="true">
                  <b>{p.title}</b>
                  <span>{p.client}</span>
                </span>
              </Link>
            ))}
          </li>
        ))}
      </ul>
      <Link className="more" href="/work">
        <span className="u">Altri progetti</span>
      </Link>
    </section>
  );
}
