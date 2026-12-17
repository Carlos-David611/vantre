import Link from "next/link";
import Nav from "@/components/Nav";

export const metadata = { title: "Pagina non trovata" };

export default function NotFound() {
  return (
    <>
      <Nav home={false} />
      <main id="main" tabIndex={-1} className="page nf">
        <h1>404</h1>
        <p>Questa pagina non esiste o è stata spostata.</p>
        <Link className="pill out" href="/">
          Vai alla homepage <i className="arrow" aria-hidden="true" />
        </Link>
      </main>
    </>
  );
}
