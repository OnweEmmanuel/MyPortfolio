import { useRef } from "react";
import { motion, useReducedMotionConfig, useScroll, useTransform } from "motion/react";
import { references } from "../data.js";
import { useMediaQuery } from "../hooks/useMediaQuery.js";
import { padIndex } from "../utils.js";
import BlockHead from "./BlockHead.jsx";

const MIDDLE = (references.length - 1) / 2;

// Starts as part of a hand of cards in the middle, and is dealt to its own
// place as the section scrolls in. Side by side on wide screens only.
function RefCard({ index, progress, children }) {
  const still = useReducedMotionConfig();
  const isWide = useMediaQuery("(min-width: 961px)");
  const side = index - MIDDLE;
  const x = useTransform(progress, [0, 1], [`${side * -88}%`, "0%"]);
  const y = useTransform(progress, [0, 1], [90 + Math.abs(side) * 26, 0]);
  const rotate = useTransform(progress, [0, 1], [side * 13, 0]);
  const tilt = useTransform(progress, [0, 1], [index % 2 ? 7 : -7, 0]);

  return (
    <motion.article className="ref-card" style={still ? undefined : isWide ? { x, y, rotate } : { rotate: tilt }}>
      {children}
    </motion.article>
  );
}

export default function References() {
  const gridRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: gridRef, offset: ["start 95%", "start 48%"] });

  return (
    <section className="block references" id="references">
      <div className="wrap">
        <BlockHead title="References" cmd="cat references.log" />
        <div className="ref-grid" ref={gridRef}>
          {references.map((person, i) => (
            <RefCard key={person.name} index={i} progress={scrollYProgress}>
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
            </RefCard>
          ))}
        </div>
      </div>
    </section>
  );
}
