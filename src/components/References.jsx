import { references } from "../data.js";
import { padIndex } from "../utils.js";
import BlockHead from "./BlockHead.jsx";
import Reveal from "./Reveal.jsx";

const initials = (name) =>
  name
    .split(" ")
    .map((part) => part[0])
    .join("");

export default function References() {
  return (
    <section className="block references" id="references">
      <div className="wrap">
        <BlockHead title="References" cmd="cat references.log" cmdClassName="yellow" />
        <div className="ref-grid">
          {references.map((person, i) => (
            <Reveal
              key={person.name}
              as="article"
              className={`ref-card ref-${person.theme}`}
              delay={(i % 3) * 0.1}
            >
              <div className="ref-banner">
                <span className="ref-company">{person.company}</span>
                <span className="ref-no">ref_{padIndex(i)}</span>
                <span className="ref-mark" aria-hidden="true">
                  {initials(person.name)}
                </span>
              </div>
              <div className="ref-body">
                <div className="ref-photo">
                  <img
                    src={`${import.meta.env.BASE_URL}assets/references/${person.photo}`}
                    alt=""
                    loading="lazy"
                  />
                </div>
                <h3>{person.name}</h3>
                <p className="ref-role">{person.role}</p>
                <a className="ref-phone" href={`tel:${person.phone.replace(/\s/g, "")}`}>
                  {person.phone} <span aria-hidden="true">↗</span>
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
