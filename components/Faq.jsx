"use client";

import { useEffect, useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { faqs } from "@/lib/data";
import SectionHead from "./SectionHead";
import Cta from "./Cta";
import "./Faq.css";

export default function Faq() {
  const [open, setOpen] = useState(0);
  // page height changes when an answer opens: re-measure scroll animations below
  useEffect(() => {
    const t = setTimeout(() => ScrollTrigger.refresh(), 650);
    return () => clearTimeout(t);
  }, [open]);

  return (
    <section aria-labelledby="faq-title">
      <SectionHead
        id="faq-title"
        label="FAQ"
        jp="明確な答え"
        tagline="Risposte chiare."
        red
        dark={3}
        lines={[{ text: "Cosa" }, { text: "dovresti sapere", indent: 1 }, { text: "prima di iniziare", indent: 2 }]}
      />
      <div className="faq">
        <div className="l" data-fade>
          <div className="ph">
            <Image src="/immagini/team-vantre.webp" alt="" fill sizes="250px" />
          </div>
          <h3>
            Hai domande?
            <br />
            Abbiamo le risposte.
          </h3>
          <p>Le domande che ci fanno più spesso prima di iniziare a collaborare.</p>
        </div>
        <div className="acc">
          {faqs.map((f, k) => {
            const isOpen = open === k;
            return (
              <div className={`q${isOpen ? " open" : ""}`} key={f.q}>
                <h3>
                  <button
                    type="button"
                    id={`faq-b${k}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-p${k}`}
                    onClick={() => setOpen(isOpen ? null : k)}
                  >
                    {f.q}
                    <i className="pl" aria-hidden="true" />
                  </button>
                </h3>
                <div className="a" id={`faq-p${k}`} role="region" aria-labelledby={`faq-b${k}`} inert={!isOpen}>
                  <div>
                    <p>{f.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <Cta
        big
        eyebrow="Hai ancora domande?"
        title="Se qualcosa non è chiaro, possiamo vederlo insieme e capire cosa ha senso per il tuo progetto."
        person={{ name: "Elena Voss", role: "Servizio clienti", img: "/immagini/elena-voss-volto.webp" }}
      />
    </section>
  );
}
