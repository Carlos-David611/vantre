# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Marketing site for VANTRE®, a Milan design studio. Next.js 16 (App Router, Turbopack), React 19, **plain JavaScript** (no TypeScript: the project was converted from TS; `jsconfig.json` only provides the `@/*` → `./*` alias). The site copy is in **Italian**, and the owner communicates in Italian.

## Next.js 16 caveat

See `AGENTS.md`: this Next.js has breaking changes versus older versions. Check `node_modules/next/dist/docs/` before using an API. Known examples here:
- `next lint` no longer exists. Linting is ESLint 9 flat config (`eslint.config.mjs` + `eslint-config-next/core-web-vitals`).
- `<Image priority>` is deprecated: use `preload` for the LCP image (the hero) or `loading="eager"` for images above the fold.

## Commands

Run from `vantre/` (the parent folder `d:\vantre-nextjs` is not the project).

```bash
npm run dev      # http://localhost:3000
npm run build    # production build; also the quickest full check
npm run lint     # eslint . — must pass with 0 errors
npm start        # serve the build
```

- There is no test suite. Verify with `build`, `lint`, and by loading pages in a browser.
- A dev server is often already running on :3000. `next dev` refuses to start a second one for the same directory: reuse the existing server, which hot-reloads. To measure real speed use `build` + `next start -p <other port>`: dev compiles pages on first open and does not prefetch links.
- Git repository: `github.com/Carlos-David611/vantre` (public). Never commit secrets or personal data; commit or push only when the owner asks. `docs/` holds the README screenshots.

## Architecture

- **Content lives in `lib/data.js`**: nav, projects, services, stats, process steps, testimonials, pricing plans, team, FAQ, contacts. The client gallery list is the exception (in `Clients.jsx`). Copy that is used once (section headlines, CTA texts) is inline in the component.
- **`app/page.jsx`** puts the home sections together. Most components in `components/` are one section. It also emits the home JSON-LD, built from `data.js` (studio, website, FAQ).
- **`/work` and `/work/[slug]`** are generated from `allProjects` (`generateStaticParams`). Project cards link there. All project photos use the same wide 16:9 box, vertical ones included (the owner wants them all alike). Each project has `focus` (crop point) and `blur` (tiny inline preview: regenerate it when the photo changes). A full case study goes in `lib/caseStudies.js` by slug (styles in `app/work/[slug]/project.css`); without one the page shows a "coming soon" text. The current clients and stories are fictional (confirmed by the owner), so every project page shows a "Progetto dimostrativo" note; `real: true` in `data.js` hides it for a real project, whose facts must all be true. `heroImage` in `data.js` must be used for the project page photo and the early download in `AppProvider.jsx`, so both request the same file.
- **SEO** (`lib/seo.js`): every indexable page exports its metadata through `pageMeta` (title, description, canonical, share preview) and its structured data through `ld`. Titles stay under about 60 characters, descriptions under about 160, one `h1` per page. Project pages use `summary` and `alt` from `data.js` and the share image `public/immagini/anteprime-link/<slug>.jpg` (1200×630 JPG: make it again when the photo changes). Photos that show something need an `alt`; leave it empty only when decorative or when the text beside it already says the same. Do not add `Review`/rating markup for the studio's own testimonials (against Google's rules). `siteUrl` in `data.js` is the only place for the domain; on Vercel it comes from `VERCEL_PROJECT_PRODUCTION_URL`.
- **`components/AppProvider.jsx`** is the global client context (`useApp()`):
  - `reduced`: the prefers-reduced-motion state. Every animation must check it.
  - `scrollTo`: Lenis smooth scroll, desktop only; it also moves focus to the target.
  - `contactOpen` / `openContact` / `closeContact`: any `<a href="#contact">` (and the `/#contact` deep link) opens `ContactDialog` instead of scrolling.
  - `lockScroll(true/false)`: stops page scroll while a dialog or the mobile menu is open.
  - Background photo loading: after `load`, the lazy images of the page are fetched in order, 4 at a time. Keep below-the-fold images lazy (the default): don't add `preload`/`eager` to them.
  - Project pages: when a link to `/work/<slug>` is on screen, the large photo of that page (`heroImage` in `data.js`) is fetched at low priority, so it is ready at the click. It works for any such link, with nothing to add.
  - The generic `[data-fade]` entrance animation. It uses an IntersectionObserver plus a MutationObserver, because the provider never remounts: elements added by client navigation or hot reload must be picked up, or they stay invisible.
- **Animations** use GSAP + ScrollTrigger through `useGSAP(..., { scope, dependencies: [reduced], revertOnUpdate: true })`. Desktop-only scroll effects go in `gsap.matchMedia("(min-width: 901px)")`; at 900px and below, Services becomes a plain list and the awards badge is hidden.
- **Reduced motion and no-JS:** `app/layout.jsx` runs an inline boot script that sets `.js` / `.reduce` on `<html>` before paint. The CSS uses those classes to show `[data-fade]` content and the final headline colours without animation.
- **`Services` (desktop)** is one normal screen, not tied to the page scroll: a GSAP timeline per service uncovers the title words, rests, then moves to the next one and loops. It plays only while the section is on screen; clicking a service in the list selects it. Timings are the constants at the top of the file. The title is drawn twice (on the page, and slightly see-through with a light glow inside the photo).
- **Cover effect:** `.reel-cover` (`Showreel` + `Process`) and `.testi-cover` (`Testimonials` + `CaseStudy`) in `app/page.jsx`. The first section is `position:sticky` and the second slides over it, so the second must stay in the wrapper and have an opaque background. In `.testi-cover` (styles in `Testimonials.css`) the sticky offset keeps the title below the nav, and `--over` (set in `Testimonials.jsx`) handles the section being taller than the screen.
- **`Showreel`**: the video plays inside the section, not in a dialog or full screen; the ×, Esc or the end of the video go back to the cover. It pauses while the next section covers it.
- **`Testimonials`**: an auto-rotating cube, one face per review, without arrows; it turns only while visible. With reduced motion the reviews are stacked. Do not change its title or the title animation unless asked.
- **`Badge`** (awards): `.bdg-drop` comes down with the scroll (`start` / `end` / `scrub` in `Badge.jsx`); the swing and hover effects are on the inner elements.
- **`Expertise`**: the founder video loops muted, only while visible, and slows down around the loop point (`SLOW`, `EASE_IN`, `EASE_OUT`). If the phone refuses to play it (iPhone in Low Power Mode), `public/immagini/marco-tanabe-saluto-hd.webp` takes its place: an animated WebP made from the same frames (330×356, quality 85, 24 fps: lower quality shows blocks and smears on the face; the slow loop point baked into the frame times), which Low Power Mode does not stop. Make it again if the video or those constants change. With reduced motion only the poster is shown, on purpose. It must stay the owner's own file, not an edited version.
- **`Cta`**: the "book a call" block. `heading` sets the title tag (`h3` by default, `h2` on project pages) to keep the heading order right.
- **`SectionHead`** draws the big uppercase section headlines from a `lines` array (`{ text, indent }`); the last `dark` lines turn to ink, or to `--red-title` with `red`. All home sections use `red` with `dark` = number of lines. Keep each line short: on mobile (390px) a line that is too long wraps mid-phrase.
- **`Odometer`** renders numbers as rolling digits; non-digit characters (`.`, `,`, `%`) are shown as-is. Numbers use Italian formatting: `3,1`, `2.900`, prices in €.
- **Forms:**
  - `lib/forms.js` holds the validation, shared by the browser (`components/Form.jsx`: `useForm`, `Field`, `Status`, `Honeypot`) and the API routes `app/api/contact` and `app/api/newsletter`. Those routes validate again, drop honeypot hits (`company_site`) and **do not send or store anything yet**: they answer `demo: true`, and the form tells the visitor. The integration point is marked `>>>`; remove `demo` when it works.
  - `budgets` in `forms.js` provides both the `<select>` options and the allowed values: change them in one place only.
  - Destructure the result of `useForm` (`const { ref: formRef, errors, ... } = useForm(...)`). Reading it as `f.ref` / `f.errors` trips the `react-hooks/refs` lint rule.
- **Styling** is plain global CSS (no CSS modules or Tailwind), so class names are shared by the whole site. Breakpoints are 1200 / 900 / 520px. Fonts are self-hosted from the `@fontsource` packages (no Google Fonts): the main one through `next/font/local` in `app/layout.jsx`; the Japanese one is loaded by `AppProvider` after the page, because its CSS alone is 100 KB. Never `@import` it in `globals.css`.
  - `app/globals.css`: tokens in `:root`, shared atoms (`.rhead`, `.cta`, `.person`, `.odo`), the sub pages, and the sections not split yet (nav, hero, projects, footer, contact dialog).
  - One file per section next to its component, imported by it, with its own media queries. If the import is missing the section loses all its styles. New sections follow the same pattern.
  - Shared files: `Cta.css` (the `big` variant of `Cta` and `PersonCard`) and `PlanCard.css` (coloured plan cards `.minic` and their animated symbols, used by Pricing and Expertise).
  - `Recognition.jsx` must import `Recognition.css` before `Badge`, which overrides it.
  - Small text needs a 4.5:1 contrast: use `--mute` for grey and `--red-ink` for red on white. `--red` is for shapes and large text; red boxes with small white text use `#df2b38`.
- **Hero layout** (`.hero`): it is a CSS grid, so the top block (tag, kicker, address, services list) can never overlap the title. If both don't fit, the hero grows taller instead of overlapping. On ≤900px the title size is computed so that "CREIAMO BRAND" plus the asterisk mark fits on one line (`calc((100vw - 2*var(--pad)) / 8.4)`): if you change the first line of the title, recompute that divisor. On upright phones and tablets the first line breaks in two (`<br>` in `Hero.jsx`); on phones the last one does too. Divisors: 5.4 on phones, set by "IMPOSSIBILI"; 6.3 on tablets, set by "DA IGNORARE" (five lines there would cover the woman's face). On computers the title size also has `svh` limits, so it never rises above the shoulder of the man in the grey T-shirt (owner request). Height: 92svh on computers, the full screen at ≤1200px. Upright phones and tablets use their own crop, `studio-verticale.webp` (3:4, through `<picture>` in `Hero.jsx`): make it again when the hero photo changes.
- **First screen speed**: the hero intro is CSS (`hero-line`, `hero-in`, `hero-zoom` in `globals.css`), not GSAP, so it does not wait for the JavaScript; GSAP only handles its scroll effects. On phones the texts start already visible (LCP). The `boot` class (inline script in `app/layout.jsx`) keeps what is below the first screen (home, project pages, `/work`, footer) out of the very first paint and is removed right after; it must only hide things below the fold, or the layout would jump. The CSS is inlined in the HTML by `experimental.inlineCss` in `next.config.mjs`, in the build only: if a Next update breaks it, remove the line, nothing else depends on it.
- **Scroll smoothness**: nothing may run on every frame while it is off screen. The `Clients` loop stops, and endless CSS animations are paused through `data-off` (set by `AppProvider` on `.bdg, .minic`: add the selector of any new one there). Highlighting in `Nav` uses an IntersectionObserver, not scroll events. Lenis is skipped on touch devices. Avoid permanent `will-change` on text and `backdrop-filter` on fixed elements. Reveals last 0.8–0.9s and `scrub` stays at or below 0.3, so they keep up with the scroll.
- **Videos** load only near their section: the founder one from two screens away, the showreel starts (`metadata`) half a screen away and continues on hover/focus or play. The two MP4s had 1 MB of empty `free` padding each, removed without re-encoding; check new ones from the same source too. Their `uuid` box is the Content Credentials (C2PA) mark that says they are AI-generated: leave it.
- **Images** are in `public/immagini/`, videos in `public/video/`, icons in `public/icone/` (linked from `metadata.icons` in `app/layout.jsx`, `app/manifest.js` and `app/page.jsx`). Only `favicon.ico` stays in `app/`: browsers and Google look for it at `/favicon.ico`.
  - WebP, at most about 2000px wide, lowercase URL-safe names (no spaces, `…`, accents). The only JPGs are the share previews, `anteprima-social.jpg` and `anteprime-link/*.jpg` (JPG for compatibility; keep them well under 300 KB).
  - **To replace a photo, use a new filename** and update the path: converted images are cached for 31 days (`next.config.mjs`), so the same name keeps showing the old photo.
  - For project photos also update `focus`, `blur` and `alt` in `data.js` and the share image in `anteprime-link/`; for testimonials, `focus`. The hero blur is inline in `Hero.jsx`.
  - `next.config.mjs` serves WebP only (AVIF conversion is slow for the first visitor) and few `deviceSizes`. Give every `fill` image a realistic `sizes`.

## React lint rules to respect

`eslint-config-next` enables the React Compiler rules:
- `react-hooks/refs`: no ref reads during render.
- `react-hooks/set-state-in-effect`: no synchronous `setState` in an effect body; defer it to a callback or `requestAnimationFrame`, as `AppProvider` does for the `/#contact` deep link.

## Before go-live

- Connect the contact form and newsletter at the `>>>` markers in `app/api/*/route.js`.
- Final privacy policy and terms (`app/privacy/page.jsx` is placeholder text).
- Real email, phone and social links in `lib/data.js`; the WhatsApp number is in `ContactDialog.jsx`. The email is also written out in `Form.jsx` and `Footer.jsx`.
- The domain is `siteUrl` in `lib/data.js`. Once online: Google Search Console, submit `/sitemap.xml`, and add the real social profiles as `sameAs` in `app/page.jsx`.
- The clients are fictional: the home still presents their reviews, awards, results and studio statistics as real. A line in the footer says the site is a demo: keep it until they are replaced with real ones or removed.
