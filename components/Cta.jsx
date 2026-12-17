import Image from "next/image";
import "./Cta.css";

export function PersonCard({ p, big = false }) {
  return (
    <div className={big ? "person big" : "person"}>
      <div className="ph">
        <Image src={p.img} alt="" fill sizes={big ? "128px" : "50px"} />
      </div>
      <div>
        <b>{p.name}</b>
        <span>{p.role}</span>
      </div>
    </div>
  );
}

/** "Book a call" block repeated at the end of sections. The link opens the contact panel.
    `big`: larger text and portrait (styles in Cta.css). `heading`: the tag that fits the headings of the page. */
export default function Cta({ eyebrow, title, person, action = "Prenota una call", big = false, heading: H = "h3" }) {
  return (
    <div className={big ? "cta big" : "cta"} data-fade>
      <div>
        <small>{eyebrow}</small>
        <H>{title}</H>
        <a className="pill out" href="#contact" aria-haspopup="dialog">
          {action} <i className="arrow" aria-hidden="true" />
        </a>
      </div>
      <div className="who">
        <div className="brand" aria-hidden="true">
          VANTRE®
        </div>
        <PersonCard p={person} big={big} />
      </div>
    </div>
  );
}
