// Shared validation used by both the browser (instant feedback) and the API routes (trust nothing).

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateNewsletter(d) {
  const e = {};
  if (!String(d.name ?? "").trim()) e.name = "Inserisci il tuo nome.";
  if (!EMAIL.test(String(d.email ?? "").trim())) e.email = "Inserisci un indirizzo email come nome@azienda.it.";
  return e;
}

export const budgets = ["2.000 – 5.000 €", "5.000 – 10.000 €", "10.000 – 25.000 €", "Oltre 25.000 €"];

export function validateContact(d) {
  const e = {};
  if (!budgets.includes(String(d.budget ?? ""))) e.budget = "Scegli una fascia di budget.";
  if (!String(d.name ?? "").trim()) e.name = "Inserisci il tuo nome.";
  if (!EMAIL.test(String(d.email ?? "").trim())) e.email = "Inserisci un indirizzo email come nome@azienda.it.";
  const msg = String(d.message ?? "").trim();
  if (msg.length < 10) e.message = "Raccontaci qualcosa del progetto (almeno 10 caratteri).";
  if (msg.length > 4000) e.message = "Il messaggio deve restare sotto i 4.000 caratteri.";
  return e;
}
