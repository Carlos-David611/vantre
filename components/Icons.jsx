/** Defs used across the page: the brand mark. */
export function SvgDefs() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
      <defs>
        <symbol id="mark" viewBox="0 0 40 40">
          <g fill="currentColor">
            <path d="M17.6 0h4.8v14.2l-2.4 3.4-2.4-3.4z" />
            <path d="M17.6 40h4.8V25.8l-2.4-3.4-2.4 3.4z" />
            <path d="M0 17.6v4.8h14.2l3.4-2.4-3.4-2.4z" />
            <path d="M40 17.6v4.8H25.8l-3.4-2.4 3.4-2.4z" />
            <path d="M5.2 8.6l3.4-3.4 8 8-1 3.6-3.6 1z" opacity=".9" />
            <path d="M34.8 31.4l-3.4 3.4-8-8 1-3.6 3.6-1z" opacity=".9" />
            <path d="M31.4 5.2l3.4 3.4-8 8-3.6-1-1-3.6z" opacity=".9" />
            <path d="M8.6 34.8l-3.4-3.4 8-8 3.6 1 1 3.6z" opacity=".9" />
          </g>
        </symbol>
      </defs>
    </svg>
  );
}

export const Mark = (p) => (
  <svg aria-hidden="true" focusable="false" {...p}>
    <use href="#mark" />
  </svg>
);

export const Hex = (p) => (
  <svg viewBox="0 0 30 34" fill="currentColor" aria-hidden="true" {...p}>
    <path d="M15 0l15 8.5v17L15 34 0 25.5v-17zM15 7l-9 5v10l9 5 9-5V12z" />
  </svg>
);

export const Quote = () => (
  <svg viewBox="0 0 80 60" fill="currentColor" aria-hidden="true">
    <path d="M0 60V34Q0 8 26 0l4 8Q16 14 15 28h14v32zm44 0V34q0-26 26-34l4 8q-14 6-15 20h14v32z" />
  </svg>
);

/** Simbolo di ogni piano, sulle carte colorate (Prezzi e Competenze).
    Le classi servono alle animazioni in PlanCard.css. */
const planShapes = {
  // bersaglio: lavori mirati. La freccia arriva al centro e parte un'onda
  Essential: (
    <>
      <circle className="wave" cx="22" cy="26" r="17" />
      <circle cx="22" cy="26" r="17" />
      <circle cx="22" cy="26" r="9" />
      <circle cx="22" cy="26" r="1.5" fill="currentColor" />
      <path className="dart" d="M22 26L40 8M34 14V7l6-5v6h6l-5 6z" />
    </>
  ),
  // grafico che sale: brand in crescita. Le barre crescono e la freccia si disegna
  Advanced: (
    <>
      <path d="M5 43h38" />
      <path className="bar" d="M8 43V32h7v11" />
      <path className="bar b2" d="M20.5 43V25h7v18" />
      <path className="bar b3" d="M33 43V17h7v26" />
      <path className="trend" pathLength="1" d="M6 22L18 12l6 4L39 4" />
      <path className="tip" d="M30 4h9v9" />
    </>
  ),
  // diamante: servizio completo. La luce passa da una faccia all'altra
  Signature: (
    <>
      <g className="facets" fill="currentColor" stroke="none">
        <path d="M4 19L14 6l3 13z" />
        <path d="M17 19l7-13 7 13z" />
        <path d="M31 19l3-13 10 13z" />
        <path d="M44 19H31l-7 23z" />
        <path d="M31 19H17l7 23z" />
        <path d="M17 19H4l20 23z" />
      </g>
      <path d="M14 6h20l10 13-20 23L4 19z" />
      <path d="M4 19h40M14 6l3 13 7-13 7 13 3-13M17 19l7 23 7-23" />
      <path className="spark" fill="currentColor" stroke="none" d="M42 0l1.5 5.5L49 7l-5.5 1.5L42 14l-1.5-5.5L35 7l5.5-1.5z" />
    </>
  ),
};

export const PlanIcon = ({ name }) => (
  <svg
    className="sym"
    viewBox="0 0 48 48"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {planShapes[name]}
  </svg>
);

export const Social = ({ name }) => {
  if (name === "x")
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M17.8 3h3.2l-7 8 8.2 10h-6.4l-5-6.5L5 21H1.8l7.5-8.6L1.4 3H8l4.5 6z" />
      </svg>
    );
  if (name === "linkedin")
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M4 3h16a1 1 0 011 1v16a1 1 0 01-1 1H4a1 1 0 01-1-1V4a1 1 0 011-1zm3 7v8h2.5v-8zm1.2-4a1.4 1.4 0 100 2.8 1.4 1.4 0 000-2.8zM11 10v8h2.5v-4.2c0-1.2.6-1.8 1.4-1.8s1.3.6 1.3 1.8V18H19v-5c0-2.2-1.3-3.2-2.9-3.2-1.1 0-1.9.5-2.4 1.2V10z" />
      </svg>
    );
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
    </svg>
  );
};
