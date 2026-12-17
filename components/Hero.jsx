"use client";

import { useEffect, useRef } from "react";
import { getImageProps } from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { heroServices, contact } from "@/lib/data";
import { useApp } from "./AppProvider";

function Mesh({ reduced }) {
  const ref = useRef(null);
  useEffect(() => {
    const c = ref.current;
    const x = c.getContext("2d");
    const hero = c.parentElement;
    let W = 0,
      H = 0,
      cols = 0,
      rows = 0,
      mx = -9999,
      my = -9999,
      raf = 0,
      visible = true;
    // fewer, larger cells on small screens to save battery
    const S = () => (innerWidth < 700 ? 150 : 110);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let pts = [];
    const init = () => {
      W = c.width = c.offsetWidth * dpr;
      H = c.height = c.offsetHeight * dpr;
      const s = S() * dpr;
      cols = Math.ceil(W / s) + 2;
      rows = Math.ceil(H / s) + 2;
      pts = [];
      for (let j = 0; j < rows; j++)
        for (let i = 0; i < cols; i++)
          pts.push({
            bx: (i - 0.5 + (j % 2) * 0.5) * s,
            by: (j - 0.5) * s * 0.86,
            a: Math.random() * 6.28,
            r: 8 + Math.random() * 14,
            x: 0,
            y: 0,
          });
    };
    const P = (i, j) => pts[j * cols + i];
    const draw = (t) => {
      x.clearRect(0, 0, W, H);
      for (const p of pts) {
        p.x = p.bx + Math.cos(t * 0.0004 + p.a) * p.r;
        p.y = p.by + Math.sin(t * 0.0005 + p.a) * p.r;
      }
      x.lineWidth = dpr * 0.7;
      for (let j = 0; j < rows - 1; j++)
        for (let i = 0; i < cols - 1; i++) {
          const a = P(i, j),
            b = P(i + 1, j),
            d = P(i, j + 1),
            e = P(i + 1, j + 1);
          const cx = (a.x + e.x) / 2,
            cy = (a.y + e.y) / 2;
          const g = Math.max(0, 1 - Math.hypot(cx - mx, cy - my) / (380 * dpr));
          const fall = Math.min(1, Math.max(0, (cx / W - 0.25) * 1.6));
          x.strokeStyle = `rgba(255,255,255,${(0.07 + 0.26 * g) * fall})`;
          x.beginPath();
          x.moveTo(a.x, a.y);
          x.lineTo(b.x, b.y);
          x.lineTo(j % 2 ? e.x : d.x, j % 2 ? e.y : d.y);
          x.closePath();
          x.moveTo(a.x, a.y);
          x.lineTo(d.x, d.y);
          x.lineTo(e.x, e.y);
          x.stroke();
          x.fillStyle = `rgba(255,255,255,${(0.25 + 0.6 * g) * fall})`;
          x.fillRect(a.x - dpr, a.y - dpr, 2 * dpr, 2 * dpr);
        }
    };
    // ~30 fps: il reticolo si muove lentamente, così lascia più tempo allo scroll
    let lastDraw = -1e9;
    const loop = (t) => {
      if (t - lastDraw >= 30) {
        lastDraw = t;
        draw(t);
      }
      if (visible && !reduced && !document.hidden) raf = requestAnimationFrame(loop);
    };
    const start = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(loop);
    };
    init();
    start();
    const onResize = () => {
      init();
      if (reduced) draw(0);
    };
    const onMove = (e) => {
      const r = c.getBoundingClientRect();
      mx = (e.clientX - r.left) * dpr;
      my = (e.clientY - r.top) * dpr;
    };
    const onVis = () => !document.hidden && visible && start();
    const io = new IntersectionObserver(([en]) => {
      visible = en.isIntersecting;
      if (visible) start();
    });
    io.observe(hero);
    addEventListener("resize", onResize);
    hero.addEventListener("pointermove", onMove);
    document.addEventListener("visibilitychange", onVis);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      removeEventListener("resize", onResize);
      hero.removeEventListener("pointermove", onMove);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [reduced]);
  return <canvas ref={ref} className="mesh" aria-hidden="true" />;
}

const { props: photo } = getImageProps({
  src: "/immagini/studio.webp",
  alt: "Designer al lavoro nello studio Vantre a Milano",
  fill: true,
  loading: "eager",
  fetchPriority: "high",
  sizes: "100vw",
  placeholder: "blur",
  blurDataURL:
    "data:image/webp;base64,UklGRmIAAABXRUJQVlA4IFYAAAAwAgCdASoQAAkAA4BaJYwC7AYuHnERzrZ64AD+3+vaHG5/fbpHm+fFX/MU3KXqFg/UG8fm/YL4p9AY8YyVcry155L6PJC/7KEHo08xjYNN+u7S6PwAAA==",
});

export default function Hero() {
  const { reduced } = useApp();
  const root = useRef(null);

  useGSAP(
    () => {
      if (reduced) return;
      // the intro is in globals.css (hero-line, hero-in, hero-zoom); here only the scroll effects
      gsap.fromTo(
        ".hero-media",
        { yPercent: 0, scale: 1 },
        {
          yPercent: 18,
          scale: 1.06,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        },
      );
      gsap.to(".hero-head", {
        yPercent: -28,
        opacity: 0.25,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });
    },
    { scope: root, dependencies: [reduced], revertOnUpdate: true },
  );

  return (
    <section className="hero on-dark" ref={root} aria-labelledby="hero-title">
      <div className="hero-media">
        {/* upright phones and tablets get their own crop: the wide photo would be enlarged too much */}
        <picture>
          <source media="(max-width: 900px) and (orientation: portrait)" srcSet="/immagini/studio-verticale.webp" />
          {/* eslint-disable-next-line jsx-a11y/alt-text -- alt is in photo */}
          <img {...photo} />
        </picture>
      </div>
      <Mesh reduced={reduced} />
      <div className="hero-top">
        <div>
          <div className="tag">
            <span className="dots" aria-hidden="true">
              <i />
              <i />
            </span>
            <span className="jp" lang="ja">
              デザインスタジオ
            </span>
          </div>
          <p className="kicker">Design Studio</p>
          <address className="addr">
            {contact.address.map((l) => (
              <span key={l}>
                {l}
                <br />
              </span>
            ))}
          </address>
        </div>
      </div>
      <div className="hero-svc">
        <small>MMXXVI</small>
        <ul aria-label="Cosa facciamo">
          {heroServices.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      </div>
      <h1 className="hero-head" id="hero-title">
        <span className="l l1">
          <span>
            Creiamo <br />
            brand
            <svg className="hero-mark" aria-hidden="true">
              <use href="#mark" />
            </svg>
          </span>
        </span>{" "}
        <span className="l l2">
          <span>Impossibili</span>
        </span>{" "}
        <span className="l l3">
          <span>
            da <br />
            ignorare
          </span>
        </span>
      </h1>
      <div className="hero-side" aria-hidden="true">
        <span>Vantre Studio — All work, all rights.</span>
        <i className="barcode" />
      </div>
    </section>
  );
}
