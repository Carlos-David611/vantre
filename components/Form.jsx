"use client";

import { useId, useRef, useState } from "react";

/**
 * Form state shared by the newsletter and contact forms:
 * validates on submit and on blur after the first attempt, moves focus to the first error,
 * posts JSON, and reports the result in a live region.
 */
export function useForm(endpoint, validate, okText) {
  const ref = useRef(null);
  const [errors, setErrors] = useState({});
  const [tried, setTried] = useState(false);
  const [status, setStatus] = useState({ kind: "idle", text: "" });

  const read = () => Object.fromEntries(new FormData(ref.current).entries());

  const onBlur = () => {
    if (!tried) return;
    const errs = validate(read());
    setErrors(errs);
    if (!Object.keys(errs).length) setStatus((s) => (s.kind === "bad" ? { kind: "idle", text: "" } : s));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setTried(true);
    const data = read();
    const errs = validate(data);
    setErrors(errs);
    const first = Object.keys(errs)[0];
    if (first) {
      ref.current?.querySelector(`[name="${first}"]`)?.focus();
      setStatus({ kind: "bad", text: "Controlla i campi evidenziati." });
      return;
    }
    setStatus({ kind: "sending", text: "Invio in corso…" });
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (json.errors) setErrors(json.errors);
        setStatus({
          kind: "bad",
          text: json.error ?? "Qualcosa è andato storto da parte nostra. Riprova o scrivici a hello@vantre.studio.",
        });
        return;
      }
      ref.current?.reset();
      setTried(false);
      setErrors({});
      setStatus({
        kind: "ok",
        text: json.demo ? "Sito dimostrativo: i dati sono corretti, ma non sono stati inviati né salvati." : okText,
      });
    } catch {
      setStatus({ kind: "bad", text: "Sembra che tu sia offline. Controlla la connessione e riprova." });
    }
  };

  return { ref, errors, status, onSubmit, onBlur };
}

export function Field({
  name,
  label,
  error,
  type = "text",
  autoComplete,
  as = "input",
  children,
  required = true,
  inputMode,
}) {
  const id = useId(); // unique even when two forms on the page have the same field
  const common = {
    id,
    name,
    required,
    autoComplete,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? `${id}-err` : undefined,
  };
  return (
    <div className="field">
      {as === "textarea" ? (
        <textarea {...common} placeholder=" " rows={4} />
      ) : as === "select" ? (
        <select {...common} defaultValue="">
          {children}
        </select>
      ) : (
        <input {...common} type={type} placeholder=" " inputMode={inputMode} />
      )}
      <label htmlFor={id}>{label}</label>
      {error && (
        <span className="err" id={`${id}-err`}>
          {error}
        </span>
      )}
    </div>
  );
}

export function Status({ s }) {
  return (
    <p className={`status${s.kind === "ok" ? " ok" : s.kind === "bad" ? " bad" : ""}`} role="status" aria-live="polite">
      {s.text}
    </p>
  );
}

/** Invisible to people, tempting to bots. */
export const Honeypot = () => (
  <div aria-hidden="true" style={{ position: "absolute", left: "-9999px" }}>
    <label>
      Lascia vuoto questo campo
      <input name="company_site" tabIndex={-1} autoComplete="off" />
    </label>
  </div>
);
