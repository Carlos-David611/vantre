"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { services } from "@/lib/data";
import { useApp } from "./AppProvider";
import SectionHead from "./SectionHead";
import "./Services.css";

/* The section moves on by itself while it is on screen and starts over after the last service.
   The page scroll has no effect on it. All values in seconds. */
const WORD = 0.7; // to uncover a word of the title, left to right
const WAIT_WORD = 0.2; // pause before the next word
const WAIT_SERVICE = 1.2; // pause on a complete title
const WAIT_USER = 4; // the same pause, after a click on a service
const LEAVE = 0.35; // the title leaves before the next service

// the title is drawn twice: on the page, and slightly see-through inside the photo (see .svc-title in Services.css)
function paintTitle(root, words) {
  root.querySelectorAll(".svc-title").forEach((title) =>
    title.querySelectorAll(".w>span").forEach((el, i) => {
      const { shown, gone } = words[i];
      el.style.visibility = shown === 0 || gone === 1 ? "hidden" : "visible";
      // the em margins keep descenders and side bearings from being cut
      el.style.clipPath = `inset(-.2em calc(${(1 - shown) * 100}% - ${0.2 * shown}em) -.3em calc(${gone * 100}% - ${0.2 * (1 - gone)}em))`;
      el.style.transform = `translateX(${gone * 0.3}em)`;
    }),
  );
}

export default function Services() {
  const { reduced } = useApp();
  const pin = useRef(null);
  const bar = useRef(null);
  const [cur, setCur] = useState(0);
  const visible = useRef(false);
  const picked = useRef(false); // the current service was chosen by the user
  const timeline = useRef(null);

  // plays only while at least half of the section is on screen
  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => {
        visible.current = e.isIntersecting;
        timeline.current?.paused(!e.isIntersecting);
      },
      { threshold: 0.5 },
    );
    io.observe(pin.current);
    return () => io.disconnect();
  }, []);

  // one run per service: uncover the words, rest, leave, go to the next one
  useGSAP(
    () => {
      if (reduced) {
        gsap.set(bar.current, { scaleX: (cur + 1) / services.length });
        return; // no autoplay: the list on the left changes service
      }
      const root = pin.current;
      const words = services[cur].title.map(() => ({ shown: 0, gone: 0 }));
      const rest = picked.current ? WAIT_USER : WAIT_SERVICE;
      picked.current = false;
      paintTitle(root, words);
      gsap.from(".svc-sub span", { yPercent: 100, opacity: 0, duration: 0.8, ease: "expo.out", stagger: 0.04 });

      const tl = gsap.timeline({
        paused: !visible.current,
        onUpdate: () => {
          paintTitle(root, words);
          gsap.set(bar.current, { scaleX: (cur + tl.progress()) / services.length });
        },
        onComplete: () => setCur((cur + 1) % services.length),
      });
      tl.to(words, { shown: 1, duration: WORD, ease: "sine.inOut", stagger: WORD + WAIT_WORD }, WAIT_WORD);
      // keep the service on screen while the contact panel is open or the keyboard is on the list
      const hold = () => {
        if (document.documentElement.style.overflow !== "hidden" && !root.querySelector(":focus-visible")) return;
        tl.pause();
        retry = gsap.delayedCall(0.4, () => {
          tl.play(tl.labels.rested - 0.01, false);
          if (!visible.current) tl.pause();
        });
      };
      let retry;
      tl.addLabel("rested", `+=${rest}`).call(hold, null, "rested");
      tl.to(words, { gone: 1, duration: LEAVE, ease: "sine.in", stagger: 0.08 }, "rested+=0.02");
      timeline.current = tl;
      return () => {
        retry?.kill();
        timeline.current = null;
      };
    },
    { scope: pin, dependencies: [cur, reduced], revertOnUpdate: true },
  );

  const pick = (k) => {
    if (k === cur) return;
    picked.current = true;
    setCur(k);
  };

  const s = services[cur];
  const words = s.title.map((w) => (
    <span className="w" key={w}>
      <span>{w}</span>
    </span>
  ));
  return (
    <>
      <section id="about" aria-labelledby="services-title">
        <SectionHead
          id="services-title"
          label="Servizi"
          jp="アイデアが形になりつつある。"
          tagline="Idee che prendono forma."
          red
          dark={4}
          lines={[
            { text: "Progettiamo" },
            { text: "identità.", indent: 1 },
            { text: "Poi costruiamo", indent: 2 },
            { text: "il loro mondo", indent: 1 },
          ]}
        />

        {/* mobile / tablet: simple stacked list */}
        <div className="svc-stack">
          {services.map((x, i) => (
            <article key={x.name} data-fade>
              <div className="im">
                <Image src={x.img} alt={x.alt} fill sizes="(max-width: 900px) 100vw, 1px" />
              </div>
              <div className="hd">
                <h3>{x.name}</h3>
                <span className="n" aria-hidden="true">
                  .0{i + 1}
                </span>
              </div>
              <ul>
                {x.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* desktop: one screen that moves on by itself */}
      <section className="svc" id="svc" ref={pin} aria-label="Servizi in dettaglio">
        <div className="svc-pin">
          <ul className="svc-list" aria-label="Servizi">
            {services.map((x, k) => (
              <li key={x.name}>
                <button type="button" aria-current={k === cur ? "true" : undefined} onClick={() => pick(k)}>
                  {x.name}
                </button>
              </li>
            ))}
          </ul>
          <div className="svc-media" aria-hidden="true">
            {services.map((x, k) => (
              <Image key={x.img} src={x.img} alt="" fill sizes="45vw" className={k === cur ? "on" : ""} />
            ))}
            <p
              className="svc-title on-photo"
              key={`p-${cur}-${reduced}`}
              data-k={cur}
            >
              {words}
            </p>
          </div>
          <div>
            <ul className="svc-sub" key={`sub-${cur}`} aria-label={`${s.name} comprende`}>
              {s.items.map((it) => (
                <li key={it}>
                  <span>{it}</span>
                </li>
              ))}
            </ul>
            <p className="svc-title" key={`t-${cur}-${reduced}`} data-k={cur} aria-hidden="true">
              {words}
            </p>
          </div>
          <div className="svc-bar" aria-hidden="true">
            <i ref={bar} />
          </div>
          <div className="svc-count" aria-hidden="true">
            .0{cur + 1}
          </div>
        </div>
      </section>
    </>
  );
}
