import { useState } from "react";
import { motion, useReducedMotionConfig } from "motion/react";
import { education, languages, sideQuests } from "../data.js";
import BlockHead from "./BlockHead.jsx";
import FlapName from "./FlapName.jsx";
import QuestIcon from "./QuestIcon.jsx";
import Reveal from "./Reveal.jsx";

function StatBar({ label, value }) {
  const reduceMotion = useReducedMotionConfig();
  const width = `${Math.min(value, 100)}%`;
  return (
    <div className="quest-stat">
      <div className="quest-stat-label">
        <span>{label}</span>
        <b>{value}%</b>
      </div>
      <div className="quest-bar" role="presentation">
        <motion.i
          key={String(reduceMotion)} // redraws it full if motion is turned off mid-visit
          initial={reduceMotion ? false : { width: 0 }}
          whileInView={{ width }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.3, ease: [0.2, 0.9, 0.2, 1] }}
          style={reduceMotion ? { width } : undefined}
        />
      </div>
    </div>
  );
}

const FLAP_TILES = Math.max(...languages.map(({ name }) => name.length));

function Language({ name, hello, note, level }) {
  const [replay, setReplay] = useState(0);
  return (
    <li onPointerEnter={() => setReplay((n) => n + 1)}>
      <h4>
        <FlapName name={name} tiles={FLAP_TILES} replay={replay} />
      </h4>
      <span className="lang-hello" aria-hidden="true">
        {hello}
      </span>
      <p>{note}</p>
      <span className="lang-level">{level}</span>
    </li>
  );
}

const stamp = {
  up: { opacity: 0, scale: 3.2, rotate: 14 },
  down: {
    opacity: 1,
    scale: [3.2, 0.88, 1],
    rotate: -5,
    transition: { duration: 0.5, delay: 0.45, times: [0, 0.6, 1], ease: "easeIn" },
  },
};

// Lands like a rubber stamp. The still outer span is what gets watched: the
// raised stamp is so large that it may never be fully in view.
function CompletedStamp() {
  const label = (
    <>
      <span aria-hidden="true">✓</span> completed
    </>
  );
  if (useReducedMotionConfig()) return <span className="edu-done">{label}</span>;
  return (
    <motion.span initial="up" whileInView="down" viewport={{ once: true, amount: 1 }}>
      <motion.span className="edu-done" variants={stamp}>
        {label}
      </motion.span>
    </motion.span>
  );
}

export default function About() {
  return (
    <section className="block about" id="about">
      <div className="wrap">
        <BlockHead title="About" cmd="cat about.md" />

        <h3 className="about-title">Education</h3>
        <div className="edu-grid">
          {education.map((school, i) => (
            <Reveal
              as="a"
              key={school.name}
              delay={i * 0.12}
              className="edu-card"
              href={school.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${school.name}: ${school.qualification}, ${school.dates}${school.completed ? ", completed" : ""} (opens their website)`}
            >
              <div className="edu-top">
                <h4>{school.name}</h4>
                {school.completed && <CompletedStamp />}
              </div>
              <p>{school.qualification}</p>
              <p className="edu-dates">
                {school.field} · {school.dates}
              </p>
            </Reveal>
          ))}
        </div>

        <h3 className="about-title">Languages</h3>
        <ul className="lang-list">
          {languages.map((language) => (
            <Language key={language.name} {...language} />
          ))}
        </ul>

        <h3 className="about-title">Side quests</h3>
        <div className="quest-grid">
          {sideQuests.map((quest, i) => (
            <Reveal key={quest.title} as="article" className="quest" delay={(i % 3) * 0.1}>
              <QuestIcon name={quest.icon} />
              <h4>{quest.title}</h4>
              <p>{quest.text}</p>
              <StatBar {...quest.stat} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
