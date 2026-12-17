"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { getImageProps } from "next/image";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { allProjects, heroImage } from "@/lib/data";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

const AppCtx = createContext(null);
export const useApp = () => {
  const c = useContext(AppCtx);
  if (!c) throw new Error("useApp must be used inside <AppProvider>");
  return c;
};

function useReducedMotion() {
  // read synchronously on the client so no animation starts before we know
  const [reduced, setReduced] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const set = () => setReduced(mq.matches);
    set();
    mq.addEventListener("change", set);
    return () => mq.removeEventListener("change", set);
  }, []);
  return reduced;
}

export default function AppProvider({ children }) {
  const reduced = useReducedMotion();
  const pathname = usePathname();
  const lenisRef = useRef(null);
  const [contactOpen, setContactOpen] = useState(false);

  /* ---------- smooth scroll (desktop only; touch keeps native momentum) ---------- */
  useEffect(() => {
    document.documentElement.classList.toggle("reduce", reduced);
    if (reduced || window.matchMedia("(hover: none) and (pointer: coarse)").matches) return;
    const lenis = new Lenis({ lerp: 0.12, wheelMultiplier: 1 });
    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reduced]);

  const scrollTo = useCallback(
    (target) => {
      const lenis = lenisRef.current;
      if (typeof target === "number") {
        lenis
          ? lenis.scrollTo(target, { duration: 1 })
          : window.scrollTo({ top: target, behavior: reduced ? "auto" : "smooth" });
        return;
      }
      if (target === "#top") {
        lenis
          ? lenis.scrollTo(0, { duration: 1.1 })
          : window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
        document.getElementById("main")?.focus({ preventScroll: true });
        return;
      }
      const el = document.querySelector(target);
      if (!el) return;
      lenis
        ? lenis.scrollTo(el, { duration: 1.1 }) // Lenis already honours html scroll-padding-top
        : el.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
      // move keyboard focus to the destination so tabbing continues from there
      if (!el.hasAttribute("tabindex")) el.setAttribute("tabindex", "-1");
      el.focus({ preventScroll: true });
    },
    [reduced],
  );

  const lockScroll = useCallback((lock) => {
    const lenis = lenisRef.current;
    if (lenis) lock ? lenis.stop() : lenis.start();
    document.documentElement.style.overflow = lock ? "hidden" : "";
  }, []);

  const openContact = useCallback(() => setContactOpen(true), []);
  const closeContact = useCallback(() => setContactOpen(false), []);

  /* ---------- in-page links: smooth scroll + "#contact" opens the panel ---------- */
  useEffect(() => {
    const onClick = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = e.target.closest?.("a[href^='#']");
      if (!a) return;
      const href = a.getAttribute("href");
      if (href === "#contact") {
        e.preventDefault();
        setContactOpen(true);
        return;
      }
      if (href === "#" || href === "#top" || document.querySelector(href)) {
        e.preventDefault();
        scrollTo(href === "#" ? "#top" : href);
        history.replaceState(null, "", href === "#top" || href === "#" ? location.pathname : href);
      }
    };
    document.addEventListener("click", onClick);
    // deep link to the contact panel (e.g. vantre.studio/#contact)
    // opened on the next frame, so the effect doesn't set state synchronously
    const raf = location.hash === "#contact" ? requestAnimationFrame(() => setContactOpen(true)) : 0;
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("click", onClick);
    };
  }, [scrollTo]);

  /* ---------- generic entrance for [data-fade] ----------
     This provider lives in the root layout and never remounts, so elements that arrive later
     (page navigation, hot reload) must be picked up too, or they would stay at opacity 0. */
  useEffect(() => {
    if (reduced) return;
    const io = new IntersectionObserver(
      (entries) => {
        // also reveal what is already above the viewport
        const batch = entries.filter((e) => e.isIntersecting || e.boundingClientRect.bottom < 0).map((e) => e.target);
        const shown = batch.filter((el) => el.offsetParent !== null);
        if (!shown.length) return;
        shown.forEach((el) => io.unobserve(el));
        gsap.to(shown, { opacity: 1, y: 0, duration: 0.8, ease: "expo.out", stagger: 0.05, overwrite: true });
      },
      { rootMargin: "0px 0px -6% 0px" },
    );
    const watch = (node) => {
      if (node.nodeType !== 1) return;
      if (node.matches("[data-fade]")) io.observe(node);
      node.querySelectorAll("[data-fade]").forEach((el) => io.observe(el));
    };
    watch(document.body);
    const mo = new MutationObserver((list) => list.forEach((m) => m.addedNodes.forEach(watch)));
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      mo.disconnect();
      io.disconnect();
    };
  }, [reduced]);

  /* ---------- endless CSS animations (award badge, plan symbols) ----------
     Paused while off screen (data-off, globals.css): otherwise they cost work on every frame of the scroll. */
  useEffect(() => {
    const io = new IntersectionObserver((entries) =>
      entries.forEach((e) => e.target.toggleAttribute("data-off", !e.isIntersecting)),
    );
    document.querySelectorAll(".bdg, .minic").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  /* ---------- photos below the first screen ----------
     Once the page has loaded, fetch them in the background, top to bottom, a few at a time:
     they are ready before the visitor scrolls to them. Skipped when the browser asks to save data. */
  useEffect(() => {
    if (navigator.connection?.saveData) return;
    let off = false;
    let timer = 0;
    const run = () => {
      const list = [...document.querySelectorAll('img[loading="lazy"]')].filter(
        (im) => !im.complete && im.getClientRects().length, // not the ones hidden at this width
      );
      const next = () => {
        const im = !off && list.shift();
        if (!im) return;
        im.addEventListener("load", next, { once: true });
        im.addEventListener("error", next, { once: true });
        im.loading = "eager";
      };
      for (let i = 0; i < 4; i++) next();
    };
    const start = () => (timer = setTimeout(run, 200));
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => {
      off = true;
      clearTimeout(timer);
      window.removeEventListener("load", start);
    };
  }, [pathname]);

  /* ---------- project pages ----------
     A link to a project is on screen: fetch the large photo of that page, so it is ready at the click.
     After the page has loaded, at low priority, once per photo. Skipped when the browser asks to save data. */
  useEffect(() => {
    if (navigator.connection?.saveData) return;
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        io.unobserve(e.target);
        const p = allProjects.find((x) => e.target.getAttribute("href") === `/work/${x.slug}`);
        if (!p) continue;
        const { props } = getImageProps({ ...heroImage(p), alt: "" });
        const im = new window.Image();
        im.fetchPriority = "low";
        im.sizes = props.sizes;
        im.srcset = props.srcSet;
      }
    });
    const start = () => document.querySelectorAll('a[href^="/work/"]').forEach((a) => io.observe(a));
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => {
      io.disconnect();
      window.removeEventListener("load", start);
    };
  }, [pathname]);

  /* ---------- Japanese font ----------
     Its CSS alone is 100 KB (one rule per group of characters) and would hold back the first screen. */
  useEffect(() => {
    const load = () => import("@fontsource/noto-sans-jp/400.css");
    if (document.readyState === "complete") load();
    else window.addEventListener("load", load, { once: true });
    return () => window.removeEventListener("load", load);
  }, []);

  // trigger positions depend on fonts and images: measure again once they are in
  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    document.fonts?.ready.then(refresh);
    return () => window.removeEventListener("load", refresh);
  }, []);
  const value = useMemo(
    () => ({ reduced, scrollTo, contactOpen, openContact, closeContact, lockScroll }),
    [reduced, scrollTo, contactOpen, openContact, closeContact, lockScroll],
  );
  return <AppCtx.Provider value={value}>{children}</AppCtx.Provider>;
}
