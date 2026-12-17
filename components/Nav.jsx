"use client";

import { useEffect, useRef, useState } from "react";
import { nav, contact } from "@/lib/data";
import { useApp } from "./AppProvider";

export default function Nav({ home = true }) {
  const link = (href) => (home || href === "#contact" ? href : `/${href}`);
  const { lockScroll, scrollTo, openContact } = useApp();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(null);
  const burger = useRef(null);
  const menu = useRef(null);

  // close the mobile menu on Escape, on link tap, and when resizing to desktop
  useEffect(() => {
    if (!open) return;
    lockScroll(true);
    const first = menu.current?.querySelector("a");
    first?.focus();
    const onKey = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        burger.current?.focus();
      }
      if (e.key === "Tab" && menu.current) {
        // keep focus inside menu + burger
        const items = [burger.current, ...Array.from(menu.current.querySelectorAll("a"))];
        const i = items.indexOf(document.activeElement);
        if (e.shiftKey && i <= 0) {
          e.preventDefault();
          items[items.length - 1].focus();
        } else if (!e.shiftKey && i === items.length - 1) {
          e.preventDefault();
          items[0].focus();
        }
      }
    };
    const mq = window.matchMedia("(min-width: 901px)");
    const onMq = () => mq.matches && setOpen(false);
    document.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      lockScroll(false);
      document.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [open, lockScroll]);

  // highlight the nav item whose section sits under the middle of the screen (wayfinding)
  useEffect(() => {
    if (!home) return;
    const keys = { projects: "#projects", about: "#about", svc: "#about", lab: "#lab" };
    const under = new Set();
    // the observed area is a line at half height: nothing to compute while scrolling
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => (e.isIntersecting ? under.add(e.target.id) : under.delete(e.target.id)));
        setActive(keys[[...under][0]] ?? null);
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    Object.keys(keys).forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [home]);

  return (
    <>
      <header className="nav on-dark">
        <a href={home ? "#top" : "/"} className="logo" aria-label={home ? "Vantre, torna su" : "Vantre, homepage"}>
          VANTRE<sup>®</sup>
        </a>
        <nav aria-label="Principale">
          <ul className="nav-links">
            {nav.map((n) => (
              <li key={n.href}>
                <a className="nl" href={link(n.href)} aria-current={active === n.href ? "true" : undefined}>
                  <span className="roll">
                    <span>{n.label}</span>
                    <span aria-hidden="true">{n.label}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <button
          ref={burger}
          className="burger"
          aria-expanded={open}
          aria-controls="mmenu"
          aria-label={open ? "Chiudi il menu" : "Apri il menu"}
          onClick={() => setOpen((o) => !o)}
        >
          <i />
          <i />
        </button>
      </header>

      <div id="mmenu" ref={menu} className={`mmenu on-dark${open ? " open" : ""}`} aria-hidden={!open} inert={!open}>
        <nav aria-label="Menu mobile">
          {nav.map((n) => (
            <a
              key={n.href}
              className="big"
              href={link(n.href)}
              onClick={(e) => {
                // close first, then navigate once scrolling is unlocked
                if (!home && n.href !== "#contact") return setOpen(false);
                e.preventDefault();
                setOpen(false);
                setTimeout(() => (n.href === "#contact" ? openContact() : scrollTo(n.href)), 60);
              }}
            >
              {n.label}
            </a>
          ))}
        </nav>
        <div className="meta">
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
          <br />
          <a href={contact.phoneHref}>{contact.phone}</a>
          <p>{contact.address.join(", ")}</p>
        </div>
      </div>
    </>
  );
}
