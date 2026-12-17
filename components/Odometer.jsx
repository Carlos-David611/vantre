"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useApp } from "./AppProvider";

/**
 * Rolling-digit counter. Screen readers get the plain value (aria-label);
 * the moving digits are hidden from them.
 */
export default function Odometer({ value, label }) {
  const { reduced } = useApp();
  const ref = useRef(null);
  const seen = useRef(false);
  const [shown, setShown] = useState(value);

  const roll = (delay = 0) => {
    const el = ref.current;
    if (!el) return;
    el.querySelectorAll(".c").forEach((c, i) => {
      const d = Number(c.dataset.d);
      const st = c.querySelector(".st");
      if (reduced) {
        gsap.set(st, { y: `${-(10 + d)}em` });
        return;
      }
      gsap.fromTo(
        st,
        { y: 0 },
        { y: `${-(10 + d)}em`, duration: 0.9 + i * 0.12, delay: delay + i * 0.05, ease: "expo.out" },
      );
    });
  };

  // first appearance: roll when scrolled into view
  useEffect(() => {
    const el = ref.current;
    if (reduced) {
      roll();
      seen.current = true;
      return;
    }
    const st = ScrollTrigger.create({
      trigger: el,
      start: "top 92%",
      once: true,
      onEnter: () => {
        seen.current = true;
        roll(0.1);
      },
    });
    return () => st.kill();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced]);

  // value changed (e.g. pricing toggle): spin out, swap, roll in
  useEffect(() => {
    if (value === shown) return;
    const el = ref.current;
    if (reduced || !seen.current) {
      setShown(value);
      return;
    }
    const stacks = el.querySelectorAll(".st");
    gsap.to(stacks, {
      y: "-20em",
      duration: 0.35,
      ease: "power2.in",
      stagger: 0.03,
      onComplete: () => setShown(value),
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  useEffect(() => {
    if (seen.current) roll();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shown]);

  return (
    <span className="odo" ref={ref} role="img" aria-label={label ?? value}>
      {[...shown].map((ch, i) =>
        /\d/.test(ch) ? (
          <span className="c" data-d={ch} key={`${shown}-${i}`} aria-hidden="true">
            <span className="st">
              {Array.from({ length: 20 }, (_, k) => (
                <span key={k}>{k % 10}</span>
              ))}
            </span>
          </span>
        ) : (
          <span className="p" key={`${shown}-${i}`} aria-hidden="true">
            {ch}
          </span>
        ),
      )}
    </span>
  );
}
