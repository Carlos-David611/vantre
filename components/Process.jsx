"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { processSteps } from "@/lib/data";
import SectionHead from "./SectionHead";
import Cta from "./Cta";
import "./Process.css";

export default function Process() {
  const track = useRef(null);
  const [state, setState] = useState({ first: 0, atStart: true, atEnd: false });

  // native horizontal scroll with snap: swipe on touch, shift+wheel / trackpad on desktop, buttons for everyone
  useEffect(() => {
    const t = track.current;
    const update = () => {
      const card = t.firstElementChild;
      const step = card.offsetWidth + 10;
      setState({
        first: Math.round(t.scrollLeft / step),
        atStart: t.scrollLeft < 4,
        atEnd: t.scrollLeft + t.clientWidth >= t.scrollWidth - 4,
      });
    };
    update();
    t.addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    return () => {
      t.removeEventListener("scroll", update);
      removeEventListener("resize", update);
    };
  }, []);

  const go = (d) => {
    const t = track.current;
    const card = t.firstElementChild;
    t.scrollBy({ left: d * (card.offsetWidth + 10) });
  };

  return (
    <section className="proc" aria-labelledby="process-title">
      <SectionHead
        id="process-title"
        label="Metodo"
        jp="思考から形へ"
        tagline="Dal pensiero alla forma."
        red
        dark={4}
        lines={[
          { text: "Non partiamo" },
          { text: "dalle risposte", indent: 1 },
          { text: "partiamo dalle", indent: 2 },
          { text: "domande giuste", indent: 2 },
        ]}
      />
      <div className="pcards" data-fade>
        <ol className="ptrack" ref={track} aria-label="Le cinque fasi del nostro metodo" tabIndex={0}>
          {processSteps.map((p, i) => (
            <li className="pcard" key={p.name} aria-label={`Fase ${i + 1} di ${processSteps.length}: ${p.name}`}>
              <div className="h">
                <h3>{p.name}</h3>
                <span className="n" aria-hidden="true">
                  /0{i + 1}
                </span>
              </div>
              <p className="d">{p.desc}</p>
              <p className="tf">
                Tempi <b>{p.time}</b>
              </p>
              <div className="im">
                <Image src={p.img} alt={p.alt} fill sizes="(max-width: 900px) 85vw, 33vw" />
              </div>
              <ul>
                {p.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
      <div className="parrows">
        <button type="button" aria-label="Fase precedente" onClick={() => go(-1)} disabled={state.atStart}>
          ←
        </button>
        <output aria-live="polite">
          {state.first + 1} / {processSteps.length}
        </output>
        <button type="button" aria-label="Fase successiva" onClick={() => go(1)} disabled={state.atEnd}>
          →
        </button>
      </div>
      <Cta
        big
        eyebrow="Niente pitch. Parliamo."
        title="Ogni progetto inizia con una call conoscitiva gratuita. Nessun impegno, nessuna pressione."
        person={{ name: "Giulia Ferri", role: "Senior Project Manager", img: "/immagini/giulia-ferri-volto.webp" }}
      />
    </section>
  );
}
