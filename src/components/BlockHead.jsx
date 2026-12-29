import { useRef } from "react";
import { useInView } from "motion/react";

// Section heading: its letters roll up one after another, then the command types itself.
export default function BlockHead({ title, cmd }) {
  const ref = useRef(null);
  const seen = useInView(ref, { once: true, amount: 0.6 });

  return (
    <div ref={ref} className={`block-head${seen ? " is-in" : ""}`}>
      <h2>
        <span className="sr-only">{title}</span>
        {title.split("\n").map((line) => (
          <span key={line} className="roll" aria-hidden="true">
            {[...line].map((char, i) => (
              <span key={i} style={{ "--i": i }}>
                {char}
              </span>
            ))}
          </span>
        ))}
      </h2>
      <span className="cmd">
        <span style={{ "--steps": cmd.length }}>{cmd}</span>
      </span>
    </div>
  );
}
