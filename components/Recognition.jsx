import Link from "next/link";
import { awards, stats } from "@/lib/data";
import "./Recognition.css"; // prima di Badge, che ne corregge alcune regole
import Badge from "./Badge";
import { Hex, Mark } from "./Icons";
import Odometer from "./Odometer";
import SectionHead from "./SectionHead";

export default function Recognition() {
  return (
    <section aria-labelledby="recognition-title">
      <SectionHead
        id="recognition-title"
        label="Riconoscimenti"
        jp="信頼の積み重ね" //Costruire la fiducia,passo per passo
        tagline="Costruire la fiducia,passo per passo."
        red
        dark={4}
        lines={[
          { text: "Non abbiamo mai" },
          { text: "inseguito i premi", indent: 1 },
          { text: "è stato il lavoro", indent: 2 },
          { text: "a portarli a casa", indent: 1 },
        ]}
      />
      <div className="award" data-fade>
        <div className="red">
          <h3>Golden Grid® Award</h3>
          <p className="sub">Miglior identità visiva — 2026</p>
          <div className="note">
            <Hex fill="#fff" />
            <span>
              Uno dei dodici studi in finale.
              <br />
              Giudicati sulla qualità, non sulla quantità.
            </span>
          </div>
          <Link className="pill" href="/work/maison-ombre">
            Vedi il progetto <i className="arrow" aria-hidden="true" />
          </Link>
          <Badge />
        </div>
        <ul className="list">
          {awards.map((a) => (
            <li className="it" key={a.name}>
              <h4>{a.name}</h4>
              <p>
                <span>{a.what}</span>
                <span>{a.client}</span>
              </p>
            </li>
          ))}
        </ul>
      </div>

      <div className="fewer">
        <Mark className="ghost" />
        <div className="s" data-fade>
          Diciamo sì a meno progetti.
        </div>
        <div className="s b" data-fade>
          A ognuno diamo tutto quello che abbiamo.
        </div>
        <p className="body" data-fade>
          Meno progetti significa più concentrazione. Ogni brief è una promessa sul pensiero che c’è dietro, non solo
          sul risultato da consegnare. Lavoriamo con pochi partner alla volta, così la qualità del lavoro, e del
          rapporto che lo accompagna, non si diluisce mai. I premi tendono ad arrivare al lavoro che dura.
        </p>
      </div>

      <ul className="stats">
        {stats.map((s) => (
          <li className="stat" data-fade key={s.title}>
            <div className="num">
              <Odometer value={s.v} label={`${s.v}${s.suf}`} />
              {s.suf && <sup aria-hidden="true">{s.suf}</sup>}
            </div>
            <div>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
