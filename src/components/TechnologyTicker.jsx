import { technologyGroups } from "../data.js";

function TechnologySequence() {
  return (
    <div className="technology-sequence" aria-hidden="true">
      {technologyGroups.map((group) => (
        <span className="technology-group" key={group.label}>
          <span className="technology-group-label">{group.label}</span>
          <span className="technology-items">
            {group.skills.map((skill) => (
              <span className="technology-item" key={skill}>
                {skill}
              </span>
            ))}
          </span>
        </span>
      ))}
    </div>
  );
}

export default function TechnologyTicker() {
  return (
    <section className="technology-ticker" aria-label="Technologies I work with">
      <div className="technology-tape">
        <div className="technology-viewport">
          <div className="technology-track">
            <TechnologySequence />
            <TechnologySequence />
          </div>
        </div>
      </div>
      <div className="sr-only">
        {technologyGroups.map((group) => (
          <p key={group.label}>
            {group.label}: {group.skills.join(", ")}.
          </p>
        ))}
      </div>
    </section>
  );
}
