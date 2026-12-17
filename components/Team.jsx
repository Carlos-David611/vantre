import Image from "next/image";
import { members, socials } from "@/lib/data";
import { Social } from "./Icons";
import SectionHead from "./SectionHead";
import Cta from "./Cta";
import "./Team.css";

const urlOf = (label) => socials.find((s) => s.label === label).href;
const socialUrl = { x: urlOf("X (Twitter)"), linkedin: urlOf("LinkedIn"), instagram: urlOf("Instagram") };
const socialName = { x: "X", linkedin: "LinkedIn", instagram: "Instagram" };

export default function Team() {
  return (
    <section aria-labelledby="team-title">
      <SectionHead
        id="team-title"
        label="Il team"
        jp="直接対応"
        tagline="Seguito direttamente."
        red
        dark={4}
        lines={[
          { text: "Le persone" },
          { text: "che incontri", indent: 1 },
          { text: "sono quelle che", indent: 2 },
          { text: "fanno il lavoro", indent: 1 },
        ]}
      />
      <div className="team-photo">
        <Image src="/immagini/team-vantre.webp" alt="Il team di Vantre nello studio di Milano" fill sizes="100vw" />
      </div>
      <div className="team-lines">
        <div data-fade>Lavoriamo su brand, motion e sistemi visivi.</div>
        <div data-fade>Ossessionati dalla coerenza in ogni punto di contatto.</div>
      </div>
      <ul className="members">
        {members.map((m) => (
          <li className="mem" data-fade key={m.name}>
            <h3>{m.lead}</h3>
            <p className="ds">{m.bio}</p>
            <div className="ph">
              <Image src={m.img} alt={`Ritratto di ${m.name}`} fill sizes="240px" />
            </div>
            <b>{m.name}</b>
            <span>{m.role}</span>
            <div className="soc">
              {m.social.map((s) => (
                <a
                  key={s}
                  href={socialUrl[s]}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${m.name} su ${socialName[s]} (si apre in una nuova scheda)`}
                >
                  <Social name={s} />
                </a>
              ))}
            </div>
          </li>
        ))}
      </ul>
      <div className="meet" data-fade>
        <p>
          Le persone dietro il lavoro.
          <br />
          Conoscile.
        </p>
        <a href={socialUrl.linkedin} target="_blank" rel="noopener noreferrer">
          Conosci il team <span className="sr-only">su LinkedIn (si apre in una nuova scheda)</span>
          <i className="arrow" aria-hidden="true" />
        </a>
      </div>
      <Cta
        big
        eyebrow="Sei all’inizio o pronto a partire?"
        title="Una breve call per capire il progetto, il contesto e cosa gli serve davvero."
        action="Parliamone"
        person={{ name: "Sara Okafor", role: "Project Manager", img: "/immagini/sara-okafor-volto.webp" }}
      />
    </section>
  );
}
