import { motion, useReducedMotionConfig } from "motion/react";
import { education, languages, sideQuests } from "../data.js";
import BlockHead from "./BlockHead.jsx";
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
                {school.completed && (
                  <span className="edu-done">
                    <span aria-hidden="true">✓</span> completed
                  </span>
                )}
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
            <Reveal key={language.name} as="li">
              <h4>{language.name}</h4>
              <span className="lang-hello" aria-hidden="true">
                {language.hello}
              </span>
              <p>{language.note}</p>
              <span className="lang-level">{language.level}</span>
            </Reveal>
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
