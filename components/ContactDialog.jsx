"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { budgets, validateContact } from "@/lib/forms";
import { socials } from "@/lib/data";
import { Field, Honeypot, Status, useForm } from "./Form";
import { Mark } from "./Icons";
import { PersonCard } from "./Cta";
import { useApp } from "./AppProvider";

/**
 * Slide-in contact panel built on the native <dialog>:
 * focus is trapped and restored, Esc and backdrop click close it, the page behind is inert.
 */
export default function ContactDialog() {
  const { contactOpen, closeContact, lockScroll } = useApp();
  const dlg = useRef(null);
  const opener = useRef(null);
  const { ref: formRef, errors, status, onSubmit, onBlur } = useForm("/api/contact", validateContact, "Grazie, abbiamo ricevuto il tuo messaggio. Rispondiamo entro due giorni lavorativi.");

  useEffect(() => {
    const d = dlg.current;
    if (contactOpen) {
      // still open = reopened while it was sliding out: just slide it back in
      if (!d.open) {
        opener.current = document.activeElement;
        d.showModal();
        lockScroll(true);
      }
      requestAnimationFrame(() => d.classList.add("show"));
    } else if (d.open) {
      d.classList.remove("show");
      const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
      const t = setTimeout(
        () => {
          d.close();
          lockScroll(false);
          opener.current?.focus?.();
          if (location.hash === "#contact") history.replaceState(null, "", location.pathname);
        },
        reduce ? 0 : 650,
      );
      return () => clearTimeout(t);
    }
  }, [contactOpen, lockScroll]);

  return (
    <dialog
      ref={dlg}
      className="panel"
      aria-labelledby="contact-title"
      onCancel={(e) => {
        e.preventDefault();
        closeContact();
      }}
      onClick={(e) => e.target === dlg.current && closeContact()}
    >
      <button type="button" className="x" onClick={closeContact} aria-label="Chiudi il pannello contatti">
        <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden="true">
          <path d="M3 3l14 14M17 3L3 17" />
        </svg>
      </button>
      <h2 id="contact-title">
        Parliamone
        <Mark />
      </h2>
      <p className="intro">
        Raccontaci il tuo progetto e cosa hai in mente. Lo valuteremo e ti ricontatteremo per parlarne insieme.
      </p>

      <form
        className="pgrid"
        ref={formRef}
        onSubmit={onSubmit}
        onBlur={onBlur}
        noValidate
        aria-labelledby="contact-title"
      >
        <Honeypot />
        <div className="col">
          <Field name="budget" label="Fascia di budget" as="select" error={errors.budget}>
            <option value="" disabled>
              Scegli…
            </option>
            {budgets.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </Field>
          <Field name="name" label="Il tuo nome" autoComplete="name" error={errors.name} />
          <Field
            name="email"
            label="La tua email"
            type="email"
            inputMode="email"
            autoComplete="email"
            error={errors.email}
          />
          <nav className="psoc" aria-label="Altri modi per contattarci">
            {[
              ...socials.filter((s) => s.label !== "YouTube"),
              { label: "WhatsApp", href: "https://wa.me/390200000000" },
            ].map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">
                {s.label}
                <span className="sr-only"> (si apre in una nuova scheda)</span>
              </a>
            ))}
          </nav>
        </div>
        <div className="col">
          <Field name="message" label="Il tuo messaggio" as="textarea" error={errors.message} />
          <div className="sub">
            <button type="submit" disabled={status.kind === "sending"}>
              Invia il messaggio <i className="arrow" aria-hidden="true" />
            </button>
            <small>
              Usiamo i tuoi dati solo per risponderti.
              <br />
              Leggi la nostra{" "}
              <Link href="/privacy" onClick={closeContact}>
                privacy policy
              </Link>
              .
            </small>
          </div>
          <Status s={status} />
          <p className="pnote">
            Seguiamo pochi progetti alla volta.
            <br />
            Se c’è sintonia, ti proporremo i prossimi passi.
          </p>
          <PersonCard big p={{ name: "Elena Voss", role: "Responsabile servizio clienti", img: "/immagini/elena-voss-volto.webp" }} />
        </div>
      </form>
    </dialog>
  );
}
