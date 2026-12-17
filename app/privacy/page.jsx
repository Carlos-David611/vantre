import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { contact } from "@/lib/data";
import { pageMeta } from "@/lib/seo";

export const metadata = {
  ...pageMeta({
    title: "Privacy e termini",
    description: "Come Vantre Studio tratta i dati di chi scrive o si iscrive alla newsletter, e i termini di servizio del sito.",
    path: "/privacy",
  }),
  robots: { index: false, follow: true },
};

// Placeholder text: replace with the policy drafted by your legal advisor before going live.
export default function Privacy() {
  return (
    <>
      <Nav home={false} />
      <main id="main" tabIndex={-1} className="page prose">
        <header className="page-head">
          <nav aria-label="Percorso" className="crumbs">
            <Link href="/">Home</Link> <span aria-hidden="true">/</span> <span aria-current="page">Privacy</span>
          </nav>
          <h1>Privacy policy</h1>
        </header>
        <h2>Quali dati raccogliamo</h2>
        <p>
          Quando ci scrivi o ti iscrivi alla newsletter conserviamo il tuo nome, la tua email e il tuo messaggio. Li
          usiamo solo per risponderti o per inviarti la newsletter che hai richiesto.
        </p>
        <h2>Cookie</h2>
        <p>
          Questo sito non usa cookie di tracciamento. I font sono serviti dal nostro server, quindi durante la
          navigazione nessun dato viene inviato a terze parti.
        </p>
        <h2>I tuoi diritti</h2>
        <p>
          Puoi chiedere in qualsiasi momento di consultare, correggere o cancellare i tuoi dati scrivendo a{" "}
          <a href={`mailto:${contact.email}`}>{contact.email}</a>.
        </p>
        <h2 id="terms">Termini di servizio</h2>
        <p>
          Tutti i lavori mostrati appartengono a Vantre Studio e ai suoi clienti e non possono essere riutilizzati senza
          autorizzazione.
        </p>
      </main>
      <Footer home={false} />
    </>
  );
}
