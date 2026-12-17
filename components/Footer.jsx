"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import Link from "next/link";
import { contact, socials } from "@/lib/data";
import { validateNewsletter } from "@/lib/forms";
import { Field, Honeypot, Status, useForm } from "./Form";
import { Mark } from "./Icons";
import { useApp } from "./AppProvider";

export default function Footer({ home = true }) {
  const { reduced, scrollTo } = useApp();
  const giant = useRef(null);
  const { ref: formRef, errors, status, onSubmit, onBlur } = useForm("/api/newsletter", validateNewsletter, "Sei nella lista. Il prossimo numero arriverà nella tua casella di posta.");
  const h = (hash) => (home ? hash : `/${hash}`);

  useGSAP(
    () => {
      if (reduced) return;
      gsap.from(".giant span", {
        yPercent: 100,
        ease: "expo.out",
        duration: 0.9,
        stagger: 0.04,
        scrollTrigger: { trigger: giant.current, start: "top 92%" },
      });
    },
    { scope: giant, dependencies: [reduced], revertOnUpdate: true },
  );

  return (
    <footer>
      <div className="giant" ref={giant} aria-hidden="true">
        {"VANTRE".split("").map((c, i) => (
          <span key={i}>{c}</span>
        ))}
      </div>
      <p className="tagline">
        Consegniamo un lavoro più <em>incisivo</em> del brief
      </p>

      <div className="fgrid">
        <div>
          <div className="nl-h">
            <h2 id="nl-title">Newsletter</h2>
            <p>
              Note occasionali su
              <br />
              lavoro, mestiere e metodo.
            </p>
          </div>
          <form
            className="fform"
            ref={formRef}
            onSubmit={onSubmit}
            onBlur={onBlur}
            noValidate
            aria-labelledby="nl-title"
          >
            <Honeypot />
            <Field name="name" label="Il tuo nome" autoComplete="name" error={errors.name} />
            <Field
              name="email"
              label="La tua email"
              type="email"
              inputMode="email"
              autoComplete="email"
              error={errors.email}
            />
            <div className="sb">
              <button type="submit" disabled={status.kind === "sending"}>
                Iscriviti <i className="arrow" aria-hidden="true" />
              </button>
              <small>
                Una email solo quando vale la pena leggerla.
                <br />
                Questa è la promessa.
              </small>
            </div>
            <Status s={status} />
          </form>
        </div>
        <nav className="fcols" aria-label="Piè di pagina">
          <div>
            <h3>Navigazione</h3>
            <a href={h("#top")}>Home</a>
            <a href={h("#projects")}>Progetti</a>
            <a href={h("#about")}>Chi siamo</a>
            <a href={h("#lab")}>Lab (Journal)</a>
            <a href="#contact">Contatti</a>
          </div>
          <div>
            <h3>Note legali</h3>
            <Link href="/privacy">Privacy policy</Link>
            <Link href="/privacy#terms">Termini di servizio</Link>
          </div>
          <div className="soc">
            <h3>Social</h3>
            {socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">
                {s.label}
                <span className="sr-only"> (si apre in una nuova scheda)</span>
              </a>
            ))}
          </div>
        </nav>
      </div>

      <div className="fbot">
        <div>
          <h2>
            <em>Vantre</em> è uno studio creativo
            <br />
            con sede a Milano.
          </h2>
          <div className="rl" aria-hidden="true" />
          <p>Strategia, design e sviluppo sono tutti gestiti internamente.</p>
        </div>
        <div className="ct">
          <address style={{ fontStyle: "normal" }}>
            <a className="em" href={`mailto:${contact.email}`}>
              hello@vantre<span>.studio</span>
            </a>
            <br />
            <a className="phn" href={contact.phoneHref}>
              {contact.phone}
            </a>
            <p className="cp">© 2018–2026 Vantre Studio. Tutti i lavori, tutti i diritti.</p>
            <p className="cp">Sito dimostrativo: clienti, progetti, recensioni, premi e dati sono di fantasia.</p>
          </address>
          <Mark className="mk" />
        </div>
      </div>
      <div className="topbar">
        <button type="button" aria-label="Torna su" onClick={() => scrollTo("#top")}>
          <svg
            width="26"
            height="30"
            viewBox="0 0 26 30"
            fill="none"
            stroke="#fff"
            strokeWidth="1.5"
            aria-hidden="true"
          >
            <path d="M13 2c5 4 7 10 7 16l-3 4H9l-3-4c0-6 2-12 7-16z" />
            <circle cx="13" cy="12" r="2.5" />
            <path d="M6 18l-4 5 5 1M20 18l4 5-5 1M11 26v2M15 26v2" />
          </svg>
        </button>
      </div>
    </footer>
  );
}
