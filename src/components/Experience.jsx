import { useRef } from "react";
import { motion, useReducedMotionConfig, useScroll } from "motion/react";
import { experience, experienceSummary, services } from "../data.js";
import { useFoldingStack } from "../hooks/useFoldingStack.js";
import { formatDuration, formatMonth } from "../utils.js";
import BlockHead from "./BlockHead.jsx";
import Reveal from "./Reveal.jsx";

const PointList = ({ points }) => (
  <ul className="commit-points">
    {points.map((point) => (
      <li key={point}>{point}</li>
    ))}
  </ul>
);

function Commit({ job }) {
  const duration = job.tenures ? null : formatDuration(job.start, job.end);
  const sameYear = !job.tenures && job.start === job.end;
  const tags = job.stack ?? job.focus;

  return (
    <Reveal
      as="article"
      variant="left"
      className={`commit${job.compact ? " is-compact" : ""}${job.dense ? " is-dense" : ""}`}
    >
      <div className="commit-meta">
        <div className="hash">
          {job.hash}
          {job.head && <em>HEAD</em>}
        </div>
        {job.tenures ? (
          <p className="when">2019 &amp; 2020–2021</p>
        ) : (
          <>
            <p className="when">
              <time dateTime={job.start}>{formatMonth(job.start)}</time>
              {!sameYear && (
                <>
                  {" → "}
                  <time dateTime={job.end}>{formatMonth(job.end)}</time>
                </>
              )}
            </p>
            {duration && <p className="duration">{duration}</p>}
          </>
        )}
        <span className="fold-name" aria-hidden="true">
          {job.company}
        </span>
      </div>
      <div className="commit-body">
        <h3>{job.company}</h3>
        <p className="role">{job.role}</p>
        {job.tenures && (
          <ul className="tenure-list">
            {job.tenures.map((tenure) => (
              <li key={tenure.role}>
                <span>{tenure.role}</span>
                <span className="tenure-dates">
                  <time dateTime={tenure.start}>{formatMonth(tenure.start)}</time>
                  {" → "}
                  <time dateTime={tenure.end}>{formatMonth(tenure.end)}</time>
                </span>
              </li>
            ))}
          </ul>
        )}
        <p className="commit-summary">{job.summary}</p>
        {job.groups ? (
          <div className={`commit-groups${job.groups.length === 2 ? " is-two" : ""}`}>
            {job.groups.map((group) => (
              <section key={group.title}>
                <h4>// {group.title}</h4>
                <PointList points={group.points} />
              </section>
            ))}
          </div>
        ) : (
          <PointList points={job.points} />
        )}
        <div className="commit-tags">
          <span>{job.stack ? "stack" : "focus"}</span>
          <ul aria-label={job.stack ? "Technologies" : "Areas of work"}>
            {tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        </div>
      </div>
    </Reveal>
  );
}

// Career as a `git log`: the rail fills in as you scroll, and each commit
// node is wired to its card with current running along the wire. On wide screens
// each card slides over the last, which folds down to one line.
export default function Experience() {
  const graphRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: graphRef, offset: ["start 60%", "end 60%"] });
  const still = useReducedMotionConfig();
  useFoldingStack(graphRef, ".commit-row", still);

  return (
    <section className="block experience" id="work">
      <span className="ghost-text" aria-hidden="true">
        git log
      </span>
      <div className="wrap">
        <BlockHead title="Experience" cmd="$ git log --stat --career" />
        <Reveal as="dl" className="exp-stat">
          {experienceSummary.map(({ value, label }) => (
            <div key={label}>
              <dt>{value}</dt>
              <dd>{label}</dd>
            </div>
          ))}
        </Reveal>
        <div className="graph" ref={graphRef}>
          <div className="rail" aria-hidden="true">
            <motion.div className="rail-fill" style={{ scaleY: scrollYProgress }} />
          </div>
          {experience.map((job) => (
            <div key={job.hash} className={`commit-row${job.head ? " is-head" : ""}`}>
              <span className="node" aria-hidden="true"></span>
              <span className="wire" aria-hidden="true"></span>
              <div className="fold">
                <Commit job={job} />
              </div>
            </div>
          ))}
        </div>
        <Reveal className="contribute">
          <h3>How I can contribute</h3>
          <div className="contribute-grid">
            {services.map((service, i) => (
              <div key={service.title}>
                <motion.i
                  initial={still ? false : { scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.9, delay: 0.2 + i * 0.18, ease: [0.22, 1, 0.36, 1] }}
                />
                <h4>{service.title}</h4>
                <p>{service.pitch}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
