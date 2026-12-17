"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useApp } from "./AppProvider";
import "./Clients.css";

const CLIENTS = [
  { name: "Monarch", sector: "Banca" },
  { name: "Kestrel", sector: "Tecnologia di consumo" },
  { name: "Lumora", sector: "Biotech" },
  { name: "Ardent", sector: "Media" },
  { name: "Northfold", sector: "Abbigliamento outdoor" },
  { name: "Veltra", sector: "Automotive" },
];

// Loghi in currentColor; i "fori" usano il colore di sfondo della sezione (--bg)
function Logo({ name }) {
  switch (name) {
    case "Monarch":
      return <svg viewBox="0 0 48 40" aria-hidden="true"><path d="M0 40V6l12 12L24 0l12 18L48 6v34z" fill="currentColor" /></svg>;
    case "Kestrel":
      return <svg viewBox="0 0 44 40" aria-hidden="true"><path d="M0 20L22 0l22 20-22 20z" fill="currentColor" /><path d="M11 20L22 10l11 10-11 10z" fill="var(--bg)" /></svg>;
    case "Lumora":
      return <svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="20" fill="currentColor" /><circle cx="27" cy="14" r="9" fill="var(--bg)" /></svg>;
    case "Ardent":
      return <svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 0l20 40H28l-8-17-8 17H0z" fill="currentColor" /></svg>;
    case "Northfold":
      return <svg viewBox="0 0 40 40" aria-hidden="true"><path d="M0 0h16v24L40 0v40H24V16L0 40z" fill="currentColor" /></svg>;
    default:
      return <svg viewBox="0 0 52 40" aria-hidden="true"><rect x="0" y="12" width="52" height="16" rx="8" fill="currentColor" /><rect x="12" y="0" width="16" height="40" rx="8" fill="currentColor" /></svg>;
  }
}

const COPIES = 4;            // ripetizioni per riempire anche schermi molto larghi
const SPEED = 38;            // px al secondo dello scorrimento automatico
const ANGLE_STEP = 0.45;       // CURVATURA: angolo (radianti) tra un logo e il successivo. Più grande = più curvo
const ANGLE_STEP_MOBILE = 0.8; // su telefono i loghi sono più vicini tra loro, serve un angolo maggiore
const CURVE = 1;              // -1 = cilindro convesso (i lati si allontanano), 1 = parete concava (i lati si avvicinano)
const DEPTH = 1.9;             // distanza dell'osservatore rispetto al raggio (più vicino a 1 = più piatto)
const MAX_ANGLE = 1.4;        // angolo a cui un logo esce dalla pagina (dopo aver attraversato il vetro)
// il raggio del cilindro è calcolato da solo, in modo che i loghi attraversino i pannelli in vetro ed escano dalla pagina

const noopSubscribe = () => () => {};

export default function Clients() {
  const view = useRef(null);
  const cards = useRef([]);
  const api = useRef({ step: () => {} });
  const { reduced } = useApp();
  // null = l'utente non ha ancora premuto Pausa/Play: con "Riduci movimento" la galleria parte ferma
  const [choice, setChoice] = useState(null);
  // false sul server e durante l'idratazione, true subito dopo: così il primo disegno nel browser
  // è identico a quello del server (che non conosce "Riduci movimento") e React non rifà la pagina
  const hydrated = useSyncExternalStore(noopSubscribe, () => true, () => false);
  const playing = choice ?? (hydrated ? !reduced : true);
  const playingRef = useRef(playing);
  const all = Array.from({ length: COPIES }, () => CLIENTS).flat();

  useEffect(() => {
    playingRef.current = playing;
  }, [playing]);

  useEffect(() => {
    const vp = view.current;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let offset = 0, pending = 0, fling = 0, last = performance.now(), raf = 0;
    let onScreen = true, drag = null;
    let cardW = 0, step = 0, total = 0, vw = 0, R = 1000, angleStep = ANGLE_STEP;

    const measure = () => {
      const first = cards.current[0];
      if (!first) return;
      cardW = first.offsetWidth;
      step = cardW + parseFloat(getComputedStyle(vp).getPropertyValue("--gap") || "12");
      total = step * all.length;
      vw = vp.clientWidth;
      angleStep = vw < 700 ? ANGLE_STEP_MOBILE : ANGLE_STEP;
      // larghezza della scritta più lunga (logo + nome)
      const widest = Math.max(...cards.current.slice(0, CLIENTS.length).map((el) => {
        const inner = el?.querySelector(".ccard-in");
        if (!inner) return 0;
        const kids = [...inner.children];
        return kids.reduce((w, k) => w + k.offsetWidth, 0) + parseFloat(getComputedStyle(inner).columnGap || "0") * (kids.length - 1);
      }));
      // raggio scelto perché all'angolo massimo il logo sia già tutto fuori dalla pagina:
      // attraversa il vetro intero, sempre pieno, e viene nascosto solo quando non si vede più.
      // Si controlla il bordo del logo rivolto verso il centro (il punto più vicino allo schermo):
      // posizione 3D del bordo dopo la rotazione, poi proiettata con la prospettiva.
      const innerEdgeX = (r, a) => {
        const h = widest / 2;
        const x = r * Math.sin(a) - h * Math.cos(a);
        const z = CURVE * (r * (1 - Math.cos(a)) - h * Math.sin(a));
        const p = r * DEPTH;
        return p - z > 1 ? (x * p) / (p - z) : -Infinity;
      };
      let lo = 120, hi = 20000;
      for (let k = 0; k < 40; k++) { const m = (lo + hi) / 2; if (innerEdgeX(m, MAX_ANGLE) < vw / 2 + 8) lo = m; else hi = m; }
      R = hi;
      // le scritte non devono mai toccarsi: al centro della curva la distanza tra due loghi
      // sullo schermo è circa R × angolo, quindi l'angolo minimo è (logo più largo + spazio) / R.
      // Lontano dal centro i loghi ruotano e si stringono, quindi lì c'è sempre più margine.
      const minGap = parseFloat(getComputedStyle(vp).getPropertyValue("--gap") || "24");
      angleStep = Math.max(angleStep, (widest + minGap) / R);
      // l'osservatore sta oltre il centro del cilindro: così la curva si vede
      vp.style.perspective = `${R * DEPTH}px`;
      for (const el of cards.current) if (el) el.style.left = `${vw / 2 - cardW / 2}px`;
    };

    // ogni logo sta su un cilindro: spazi costanti lungo la curva,
    // quelli ai lati ruotano, passano sotto il vetro (che li sfoca) ed escono dalla pagina
    const layout = () => {
      for (let i = 0; i < cards.current.length; i++) {
        const el = cards.current[i];
        if (!el) continue;
        const s = ((((i * step + offset + total / 2) % total) + total) % total) - total / 2;
        const a = (s / step) * angleStep; // angolo sul cilindro (radianti)
        // nascosto solo oltre l'angolo massimo, cioè quando è già tutto fuori dalla pagina
        if (Math.abs(a) > MAX_ANGLE) { el.style.visibility = "hidden"; continue; }
        el.style.visibility = "visible";
        el.style.transform = `translate3d(${R * Math.sin(a)}px,0,${CURVE * R * (1 - Math.cos(a))}px) rotateY(${-CURVE * a}rad)`;
      }
    };

    // il ciclo gira solo con la galleria sullo schermo: fuori rallenterebbe lo scroll di tutta la pagina
    const frame = (now) => {
      raf = 0;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!drag) {
        if (playingRef.current && onScreen && !document.hidden) offset -= SPEED * dt;
        // spinta dopo il trascinamento, che si smorza
        offset += fling * dt;
        fling *= Math.pow(0.04, dt);
        if (Math.abs(fling) < 2) fling = 0;
        // movimento delle frecce, con rallentamento finale
        const m = reduce ? pending : pending * Math.min(1, dt * 7);
        offset += m;
        pending -= m;
      }
      layout();
      if (onScreen) raf = requestAnimationFrame(frame);
    };

    api.current.step = (dir) => { pending += -dir * step; };

    // trascinamento: decide l'asse dopo pochi pixel, così lo scroll verticale su telefono resta libero
    const down = (e) => { drag = { sx: e.clientX, sy: e.clientY, so: offset, lx: e.clientX, lt: performance.now(), v: 0, axis: null }; fling = 0; };
    const move = (e) => {
      if (!drag) return;
      const dx = e.clientX - drag.sx, dy = e.clientY - drag.sy;
      if (!drag.axis && Math.hypot(dx, dy) > 6) {
        drag.axis = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
        if (drag.axis === "x") { vp.setPointerCapture(e.pointerId); vp.classList.add("dragging"); }
      }
      if (drag.axis !== "x") return;
      const now = performance.now();
      drag.v = ((e.clientX - drag.lx) / Math.max(1, now - drag.lt)) * 1000;
      drag.lx = e.clientX; drag.lt = now;
      offset = drag.so + dx;
    };
    const up = () => {
      if (!drag) return;
      if (drag.axis === "x") fling = Math.max(-2500, Math.min(2500, drag.v));
      drag = null;
      vp.classList.remove("dragging");
    };
    const onResize = () => { measure(); layout(); };
    const io = new IntersectionObserver(([en]) => {
      onScreen = en.isIntersecting;
      if (onScreen && !raf) { last = performance.now(); raf = requestAnimationFrame(frame); }
    });

    measure(); layout();
    vp.addEventListener("pointerdown", down);
    vp.addEventListener("pointermove", move);
    vp.addEventListener("pointerup", up);
    vp.addEventListener("pointercancel", up);
    window.addEventListener("resize", onResize);
    document.fonts?.ready.then(onResize);
    io.observe(vp);
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", onResize);
      vp.removeEventListener("pointerdown", down);
      vp.removeEventListener("pointermove", move);
      vp.removeEventListener("pointerup", up);
      vp.removeEventListener("pointercancel", up);
    };
  }, [all.length]);

  const toggle = () => setChoice(!playing);

  return (
    <section className="clients" aria-labelledby="clients-title">
      <div className="sec-title">
        <h2 data-fade id="clients-title">I nostri clienti</h2>
        <p data-fade>Brand che non si sono mai accontentati di un “va bene così”.</p>
      </div>

      {/* elenco leggibile dagli screen reader; la galleria animata è solo visiva */}
      <ul className="sr-only">
        {CLIENTS.map((c) => <li key={c.name}>{c.name}, {c.sector}</li>)}
      </ul>

      <div className="cgal-wrap">
        <div className="cgal" ref={view} aria-hidden="true">
          {all.map((c, i) => (
            <div key={i} className="ccard" ref={(el) => { cards.current[i] = el; }}>
              <div className="ccard-in">
                <span className="ccard-logo"><Logo name={c.name} /></span>
                <span className="ccard-name">{c.name}<sup>®</sup></span>
              </div>
            </div>
          ))}
        </div>
        {/* pannelli in vetro ai lati: i loghi ci "entrano" dentro e si sfocano */}
        <div className="cglass l" aria-hidden="true" />
        <div className="cglass r" aria-hidden="true" />
      </div>

      <div className="cctrl">
        <button type="button" aria-label="Cliente precedente" onClick={() => api.current.step(-1)}>←</button>
        <button type="button" className="cplay" aria-label={playing ? "Metti in pausa la galleria dei clienti" : "Avvia la galleria dei clienti"} aria-pressed={!playing} onClick={toggle}>
          {playing ? (
            <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1" /><rect x="14" y="5" width="4" height="14" rx="1" /></svg>
          ) : (
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l12-7.5z" /></svg>
          )}
        </button>
        <button type="button" aria-label="Cliente successivo" onClick={() => api.current.step(1)}>→</button>
      </div>

      <p className="note">Dalla finanza al biotech.<br />Sette settori, un unico standard.</p>
    </section>
  );
}