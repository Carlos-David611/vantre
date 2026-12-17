import Image from "next/image";
import Link from "next/link";
import SectionHead from "./SectionHead";
import Odometer from "./Odometer";
import { PersonCard } from "./Cta";
import "./CaseStudy.css";

export default function CaseStudy() {
  return (
    <section id="lab" className="stories" aria-labelledby="case-title">
      <SectionHead
        id="case-title"
        label="Storie di clienti"
        jp="結果で語る"
        tagline="Risultati concreti."
        red
        dark={3}
        lines={[{ text: "Quando" }, { text: "il lavoro è giusto", indent: 1 }, { text: "i numeri seguono" }]}
      />
      <div className="case">
        <article className="top" data-fade>
          <div className="txt">
            <div className="cl">
              <svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true">
                <path d="M10 0l9 5v10l-9 5-9-5V5z" fill="#111" />
              </svg>
              Kestrel Labs
            </div>
            <h3>L’interfaccia calma</h3>
            <p>
              Abbiamo ripensato il dispositivo e la sua interfaccia attorno a come le persone lo usano davvero. Comandi,
              feedback e onboarding sono stati semplificati per eliminare ogni attrito, dalla configurazione all’uso
              quotidiano.
            </p>
            <Link href="/work/orbit-companion">
              Vedi il case study <i className="arrow" aria-hidden="true" />
            </Link>
          </div>
          <div className="img">
            <Image
              src="/immagini/kestrel-labs.webp"
              alt="Il dispositivo di Kestrel Labs accanto allo schermo con la sua interfaccia"
              fill
              sizes="(max-width: 1200px) 100vw, 60vw"
            />
          </div>
        </article>
        <div className="bot">
          <div className="met" data-fade>
            <div className="hd">
              <h4>Metriche del progetto</h4>
              <span>Dall’audit al lancio ✳</span>
            </div>
            <div className="mrow">
              <div>
                <div className="v">
                  <Odometer value="5" label="5 settimane" />
                  <sup aria-hidden="true">sett.</sup>
                </div>
                <p>
                  Dal primo audit
                  <br />
                  al lancio
                </p>
              </div>
              <div>
                <div className="v">
                  <Odometer value="3,1" label="3,1%" />
                  <sup aria-hidden="true">%</sup>
                </div>
                <p>
                  Engagement sulle
                  <br />
                  pagine prodotto
                </p>
              </div>
              <div>
                <div className="v">
                  <Odometer value="41" label="41%" />
                  <sup aria-hidden="true">%</sup>
                </div>
                <p>
                  Aumento delle conversioni
                  <br />
                  dopo il lancio
                </p>
              </div>
            </div>
          </div>
          <figure className="qt" data-fade>
            <div className="h">
              <span>◆ Kestrel Labs</span>
              <i aria-label="Valutazione 5 su 5">★★★★★</i>
            </div>
            <blockquote>
              “Il redesign ha reso il prodotto più facile da capire e da usare, senza togliergli nessuna delle sue
              capacità. Si sente che è stato pensato da ogni angolazione.”
            </blockquote>
            <figcaption>
              <PersonCard
                big
                p={{ name: "Nora Lindqvist", role: "Fondatrice e CEO", img: "/immagini/nora-lindqvist-volto.webp" }}
              />
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
