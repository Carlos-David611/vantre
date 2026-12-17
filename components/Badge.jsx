"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useApp } from "./AppProvider";
import "./Badge.css";

// the six bevelled faces of the gold hexagon, lit from the top left: [light end, dark end]
const GEM = [
  { d: "M15 0 30 8.5 24 12 15 7z", from: "#fff0b5", to: "#e0ae45" },
  { d: "M30 8.5V25.5L24 22V12z", from: "#d39a33", to: "#94610f" },
  { d: "M30 25.5 15 34V27L24 22z", from: "#8f5d10", to: "#6a4207" },
  { d: "M15 34 0 25.5 6 22 15 27z", from: "#b57c1f", to: "#8a590e" },
  { d: "M0 25.5V8.5L6 12V22z", from: "#f6d270", to: "#c98f2b" },
  { d: "M0 8.5 15 0V7L6 12z", from: "#f9dc85", to: "#fffbe6" },
];

/** The award symbol: a bevelled hexagon in polished gold. */
function Gem() {
  return (
    <svg className="bdg-gem" viewBox="0 0 30 34" fill="none">
      <defs>
        {GEM.map((f, i) => (
          <linearGradient key={f.d} id={`bdg-gold-${i}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor={f.from} />
            <stop offset="1" stopColor={f.to} />
          </linearGradient>
        ))}
      </defs>
      {GEM.map((f, i) => (
        <path key={f.d} d={f.d} fill={`url(#bdg-gold-${i})`} stroke={`url(#bdg-gold-${i})`} strokeWidth=".15" />
      ))}
      {/* light catching the top left edges */}
      <path d="M.3 25V8.7L15 .4" stroke="#fffdf0" strokeOpacity=".8" strokeWidth=".4" />
    </svg>
  );
}
// teardrop body with its opening (the second contour is the hole)
const HOOK =
  "M28 22C20 22 19 33 17 45 14 59 10.5 67 10.5 78 10.5 90 18 98 28 98S45.5 90 45.5 78C45.5 67 42 59 39 45 37 33 36 22 28 22Z" +
  "M28 44C25 53 20 65 20 77 20 85 23 89 28 89S36 85 36 77C36 65 31 53 28 44Z";

/** Glossy black lanyard clip: ring for the strap, swivel, teardrop snap hook. */
function Clip() {
  return (
    <svg className="bdg-clip" viewBox="0 0 56 100" fill="none">
      <defs>
        <linearGradient id="bdg-black" x1="10" y1="0" x2="46" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#08080a" />
          <stop offset=".22" stopColor="#3b3c42" />
          <stop offset=".45" stopColor="#0c0c0e" />
          <stop offset=".8" stopColor="#1d1e22" />
          <stop offset="1" stopColor="#020203" />
        </linearGradient>
        <filter id="bdg-soft" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation=".9" />
        </filter>
      </defs>

      {/* ring that holds the strap */}
      <rect x="8" y="3" width="40" height="15" rx="7.5" stroke="#0b0b0d" strokeWidth="6" />
      <path d="M8 12V9.5M14 18.5H24" stroke="#fff" strokeOpacity=".7" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M36 17.5H43Q47 16 47.5 11" stroke="#fff" strokeOpacity=".35" strokeWidth="1.2" strokeLinecap="round" />

      {/* hook body */}
      <path d={HOOK} fill="url(#bdg-black)" fillRule="evenodd" stroke="#000" strokeWidth=".6" />

      {/* spring gate: the two joints and the thumb lever */}
      <path d="M34.5 50.5 40.2 48.5M36.3 80 45.2 82" stroke="#000" strokeWidth="1.4" />
      <path d="M34.8 51.7 40.6 49.7M36.2 81.2 45 83.2" stroke="#fff" strokeOpacity=".28" strokeWidth=".6" />
      <rect x="39" y="53" width="7" height="8" rx="2.6" fill="#141417" stroke="#000" strokeWidth=".5" />
      <path d="M41 54.5H44" stroke="#fff" strokeOpacity=".6" strokeWidth=".9" strokeLinecap="round" />

      {/* reflections: a soft wide one under a sharp thin one */}
      <path d="M20.5 36C19 50 14 63 14 77" stroke="#fff" strokeOpacity=".5" strokeWidth="3.6" strokeLinecap="round" filter="url(#bdg-soft)" />
      <path d="M21 35C19.5 49 14.3 62 14.2 76" stroke="#fff" strokeOpacity=".9" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M17 89Q22 95 30 94.5" stroke="#fff" strokeOpacity=".75" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M41.5 66Q43.3 72 42.8 78" stroke="#fff" strokeOpacity=".4" strokeWidth="1.2" strokeLinecap="round" />

      {/* swivel collar */}
      <rect x="20.5" y="17" width="15" height="9" rx="4" fill="url(#bdg-black)" stroke="#000" strokeWidth=".5" />
      <path d="M23.5 20H29" stroke="#fff" strokeOpacity=".8" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

/** Conference badge hanging from a lanyard; it comes down with the scroll and lifts on hover. Decorative. */
export default function Badge() {
  const { reduced } = useApp();
  const root = useRef(null);

  // scende dall'alto seguendo lo scroll (e risale tornando indietro).
  // start = il riquadro rosso entra dal basso, end = è quasi tutto visibile
  useGSAP(
    () => {
      if (reduced) return;
      gsap.matchMedia().add("(min-width: 901px)", () => {
        gsap.from(".bdg-drop", {
          y: -460, // tutto nascosto sopra il riquadro
          ease: "power1.out",
          scrollTrigger: { trigger: root.current.closest(".award"), start: "top 75%", end: "top 30%", scrub: 0.3 },
        });
      });
    },
    { scope: root, dependencies: [reduced], revertOnUpdate: true },
  );

  return (
    <div className="bdg" ref={root} aria-hidden="true">
      <div className="bdg-drop">
        <div className="bdg-lift">
          <div className="bdg-swing">
            <div className="bdg-scene">
              <i className="bdg-shadow" />
              <div className="bdg-tilt">
                <div className="bdg-card">
                  <div className="bdg-lip">
                    <i className="bdg-slot" />
                  </div>
                  <div className="bdg-body">
                    {/* stacked layers give the card its thickness when it turns */}
                    <i className="bdg-edge" />
                    <i className="bdg-edge" />
                    <i className="bdg-edge" />
                    <i className="bdg-edge" />
                    <div className="bdg-face">
                      <b>
                        Golden
                        <br />
                        Grid
                        <br />
                        Awards
                      </b>
                      <small>Europa</small>
                      <Gem />
                      <div className="bdg-ft">
                        Miglior identità visiva<span>2026</span>
                      </div>
                      <i className="bdg-glare" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <Clip />
            <i className="bdg-strap" />
          </div>
        </div>
      </div>
      {/* still hover area: the card moves, so hovering the card itself would flicker */}
      <i className="bdg-hit" />
    </div>
  );
}
