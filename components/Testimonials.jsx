"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { testimonials } from "@/lib/data";
import { Quote } from "./Icons";
import { useApp } from "./AppProvider";
import "./Testimonials.css";

const STAY = 6500; // millisecondi tra un giro del cubo e il successivo

export default function Testimonials() {
  const { reduced } = useApp();
  const root = useRef(null);
  const [i, setI] = useState(0);
  const [visible, setVisible] = useState(false);
  const n = testimonials.length;

  // il cubo gira solo quando la sezione è sullo schermo
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.3 });
    io.observe(root.current);
    return () => io.disconnect();
  }, []);

  // la sezione si ferma sotto il menu e "Storie di clienti" ci scorre sopra (.testi-cover).
  // Se è più alta dello schermo (telefono) si ferma solo quando se ne vede la fine
  useEffect(() => {
    const el = root.current;
    const place = () => el.style.setProperty("--over", `${window.innerHeight - el.offsetHeight}px`);
    const ro = new ResizeObserver(place);
    ro.observe(el);
    window.addEventListener("resize", place);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", place);
    };
  }, []);

  useEffect(() => {
    if (reduced || !visible) return;
    const t = setInterval(() => !document.hidden && setI((x) => (x + 1) % n), STAY);
    return () => clearInterval(t);
  }, [reduced, visible, n]);

  useGSAP(
    () => {
      if (reduced) return;
      gsap.from(".sec-title h2", {
        yPercent: 60,
        opacity: 0,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top 90%", end: "top 50%", scrub: true },
      });
    },
    { scope: root, dependencies: [reduced], revertOnUpdate: true },
  );

  // on = faccia davanti, out = quella appena uscita, wait = in attesa sul lato
  const face = (k) => (k === i ? "on" : k === (i - 1 + n) % n ? "out" : "wait");

  return (
    <section className="testi on-dark" ref={root} aria-labelledby="testi-title">
      <div className="sec-title">
        <h2 id="testi-title">Cosa dicono i clienti</h2>
        <p>I brand che hanno rifiutato di confondersi con gli altri</p>
      </div>
      <div className="tslides">
        {testimonials.map((t, k) => (
          <figure key={t.name} className={`ts ${face(k)}`}>
            <div className="tq">
              <Quote />
              <blockquote>{t.quote}</blockquote>
              <figcaption>
                <cite className="nm">{t.name}</cite>
                <div className="rl">{t.role}</div>
                <div className="co">{t.company}</div>
              </figcaption>
            </div>
            <div className="im">
              <Image
                src={t.img}
                alt=""
                fill
                sizes="(max-width: 900px) 135vw, 1100px"
                style={{ objectPosition: t.focus }}
              />
            </div>
          </figure>
        ))}
      </div>
    </section>
  );
}
