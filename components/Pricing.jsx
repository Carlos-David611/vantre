"use client";

import { useState } from "react";
import { plans } from "@/lib/data";
import SectionHead from "./SectionHead";
import Odometer from "./Odometer";
import Cta from "./Cta";
import { PlanIcon } from "./Icons";
import "./PlanCard.css";
import "./Pricing.css";

export default function Pricing() {
  // one switch for all plans: compare like with like
  const [billing, setBilling] = useState("project");

  return (
    <section id="pricing" aria-labelledby="pricing-title">
      <SectionHead
        id="pricing-title"
        label="Prezzi"
        jp="明確な価値"
        tagline="Valore chiaro."
        red
        dark={4}
        lines={[
          { text: "Il budget giusto" },
          { text: "garantisce", indent: 1 },
          { text: "il lavoro giusto", indent: 3 },
          { text: "e piena attenzione", indent: 1 },
        ]}
      />
      <div className="subl">
        <div data-fade>Quello che preventiviamo è quello che paghi.</div>
        <div data-fade>Il perimetro è definito prima di iniziare.</div>
      </div>

      <div className="billing">
        <span id="billing-label">Mostra i prezzi</span>
        <div className="toggle" role="group" aria-labelledby="billing-label">
          <button type="button" aria-pressed={billing === "project"} onClick={() => setBilling("project")}>
            A progetto
          </button>
          <button type="button" aria-pressed={billing === "monthly"} onClick={() => setBilling("monthly")}>
            Mensile
          </button>
        </div>
      </div>

      <ul className="plans-list">
        {plans.map((p) => (
          <li className="plan" data-fade key={p.name}>
            <div className="ph" aria-hidden="true">
              <div className={`minic ${p.tone}`}>
                <small>{p.tag}</small>
                <span>{p.name}</span>
                <PlanIcon name={p.name} />
              </div>
            </div>
            <div>
              <h3>{p.name}</h3>
              <div className="price">
                <span className="cur" aria-hidden="true">
                  €
                </span>
                <Odometer
                  value={p.price[billing]}
                  label={`${p.price[billing]} €${billing === "monthly" ? "al mese" : "a progetto"}`}
                />
                <span className="per" aria-hidden="true">
                  {billing === "monthly" ? "/ mese" : "/ progetto"}
                </span>
              </div>
              <p className="dur">
                Durata:<b>{billing === "monthly" ? "Mensile, disdici quando vuoi" : p.duration}</b>
              </p>
            </div>
            <ul aria-label={`${p.name} comprende`}>
              {p.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            <div className="act">
              <a className="pill out" href="#contact" aria-haspopup="dialog">
                {p.cta} <span className="sr-only">con il piano {p.name}</span>
                <i className="arrow" aria-hidden="true" />
              </a>
              <p>{p.note}</p>
            </div>
          </li>
        ))}
      </ul>
      <Cta
        big
        eyebrow="Non sai quale piano scegliere?"
        title="Parla con il team per definire perimetro, tempi e il piano giusto per il tuo prossimo progetto."
        person={{ name: "Luca Moretti", role: "Senior Project Manager", img: "/immagini/luca-moretti-volto.webp" }}
      />
    </section>
  );
}
