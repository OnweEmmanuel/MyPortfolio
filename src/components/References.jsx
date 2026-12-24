import { references } from "../data.js";
import { padIndex } from "../utils.js";
import BlockHead from "./BlockHead.jsx";
import Reveal from "./Reveal.jsx";

export default function References() {
  return (
    <section className="block references" id="references">
      <span className="ghost-text" aria-hidden="true">
        refs
      </span>
      <div className="wrap">
        <BlockHead title="References" cmd="cat references.log" />
        <div className="ref-grid">
          {references.map((person, i) => (
            <Reveal key={person.name} as="article" className="ref-card" delay={(i % 3) * 0.1}>
              <div className="ref-photo">
                <img
                  src={`${import.meta.env.BASE_URL}assets/references/${person.photo}`}
                  alt=""
                  loading="lazy"
                />
              </div>
              <div className="ref-body">
                <div className="ref-meta">
                  <span className="ref-company">{person.company}</span>
                  <span className="ref-no">ref_{padIndex(i)}</span>
                </div>
                <h3>{person.name}</h3>
                <p className="ref-role">{person.role}</p>
                <a className="ref-phone" href={`tel:${person.phone.replace(/\s/g, "")}`}>
                  {person.phone}
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
