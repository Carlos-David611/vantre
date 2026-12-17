"use client";

import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import Image from "next/image";
import { useApp } from "./AppProvider";
import "./Showreel.css";

const VIDEO_SRC = "/video/Vantre_promotional_agency.mp4";
const POSTER = "/immagini/showreel-cover.webp"; // the cover: a frame of the video

export default function Showreel() {
  const { scrollTo } = useApp();
  const root = useRef(null);
  const cover = useRef(null);
  const player = useRef(null);
  const closeBtn = useRef(null);
  const video = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  // every click plays the video from the start. flushSync: the player must be visible before focus() and play()
  const open = () => {
    flushSync(() => setPlaying(true));
    closeBtn.current.focus({ preventScroll: true });
    // line the section up with the window (measured on the wrapper, because the section is sticky)
    scrollTo(Math.round(root.current.parentElement.getBoundingClientRect().top + window.scrollY));
    const v = video.current;
    if (!v) return;
    v.currentTime = 0;
    v.play().catch(() => {}); // blocked or failed: the controls / the message stay on screen
  };
  // × button, Esc, end of the video: back to the cover
  const close = () => {
    const hadFocus = player.current.contains(document.activeElement);
    video.current?.pause();
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    flushSync(() => setPlaying(false));
    if (hadFocus) cover.current.focus({ preventScroll: true });
  };

  // half a screen before the section: load the start of the video, so it plays right after the click.
  // The rest follows when the visitor points at the cover (warm) or presses play
  useEffect(() => {
    if (navigator.connection?.saveData) return;
    const near = new IntersectionObserver(
      ([e]) => {
        const v = video.current;
        if (!e.isIntersecting || !v) return;
        near.disconnect();
        v.poster = POSTER; // no black flash between the cover and the first frame
        if (v.preload === "none") v.preload = "metadata";
      },
      { rootMargin: "50% 0px" },
    );
    near.observe(root.current);
    return () => near.disconnect();
  }, []);
  const warm = () => {
    if (video.current && !navigator.connection?.saveData) video.current.preload = "auto";
  };

  // pause while the section is scrolled away or covered by the next one, resume when it is back
  useEffect(() => {
    if (!playing) return;
    let paused = false;
    const check = () => {
      const v = video.current;
      if (!v || document.fullscreenElement) return;
      const r = root.current.getBoundingClientRect();
      const next = root.current.nextElementSibling?.getBoundingClientRect().top ?? Infinity;
      const seen = (Math.min(r.bottom, next, innerHeight) - Math.max(r.top, 0)) / r.height;
      if (seen < 0.3 && !v.paused) {
        v.pause();
        paused = true;
      } else if (seen >= 0.3 && paused) {
        paused = false;
        v.play().catch(() => {});
      }
    };
    addEventListener("scroll", check, { passive: true });
    return () => removeEventListener("scroll", check);
  }, [playing]);

  return (
    <section ref={root} className="reel" id="reel" aria-label="Showreel">
      <button ref={cover} type="button" className="reel-box" onClick={open} onPointerEnter={warm} onFocus={warm} aria-label="Guarda lo showreel" inert={playing}>
        <Image src={POSTER} alt="" fill sizes="100vw" />
        <span className="reel-lg" aria-hidden="true">
          <span className="logo">
            VANTRE<sup>®</sup>
          </span>
          <small>/ SHOWREEL</small>
        </span>
        <span className="play" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M8 5.2v13.6L19 12z" />
          </svg>
        </span>
      </button>

      <div
        ref={player}
        className="vid"
        role="group"
        aria-label="Video dello showreel"
        hidden={!playing}
        onKeyDown={(e) => e.key === "Escape" && close()}
      >
        <button ref={closeBtn} type="button" className="x" onClick={close} aria-label="Chiudi il video">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
        {failed ? (
          <p className="msg">Lo showreel al momento non è disponibile. Riprova più tardi.</p>
        ) : (
          <video ref={video} controls playsInline preload="none" onEnded={close} onError={() => setFailed(true)}>
            <source src={VIDEO_SRC} type="video/mp4" onError={() => setFailed(true)} />
          </video>
        )}
      </div>
    </section>
  );
}
