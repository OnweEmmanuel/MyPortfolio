import { useRef, useState } from "react";
import { motion, useReducedMotionConfig } from "motion/react";
import QuestIcon from "./QuestIcon.jsx";

// What each press looks like. The prop starts at the right edge of the strip
// beside the icon (0%) and reaches the icon at -100%. `turn` is the index of the line shown.
const MOVES = {
  // The enemy teleports closer, as if lagging; only the last shot of a round hits.
  target: (turn) => ({
    prop: [
      { transform: "translate(0, 0)", opacity: 1, easing: "steps(1)" },
      { transform: "translate(-55%, -10px)", opacity: 1, easing: "steps(1)" },
      { transform: "translate(-20%, 10px)", opacity: 1, easing: "steps(1)" },
      { transform: "translate(-70%, 0)", opacity: 1, easing: turn === 2 ? "ease-out" : "steps(1)" },
      { transform: `translate(${turn === 2 ? -70 : -5}%, 0) scale(${turn === 2 ? 3 : 1})`, opacity: turn === 2 ? 0 : 1 },
      { transform: `translate(${turn === 2 ? -70 : -5}%, 0)`, opacity: 0 },
    ],
    icon: [
      { transform: "none", offset: 0.55 },
      { transform: "scale(0.65) rotate(-20deg)", offset: 0.62 },
      { transform: "scale(1.35) rotate(90deg)", offset: 0.75 },
      { transform: "rotate(90deg)" },
    ],
  }),
  // A block drops on the castle, which squashes and springs back.
  castle: () => ({
    prop: [
      { transform: "translate(-100%, -46px)", opacity: 0, easing: "ease-in" },
      { transform: "translate(-100%, -46px)", opacity: 1, offset: 0.1, easing: "ease-in" },
      { transform: "translate(-100%, -22px)", opacity: 1, offset: 0.4 },
      { transform: "translate(-100%, -22px)", opacity: 0, offset: 0.45 },
      { transform: "translate(-100%, -22px)", opacity: 0 },
    ],
    icon: [
      { transform: "none", offset: 0.38 },
      { transform: "translateY(10px) scale(1.25, 0.6)", offset: 0.5 },
      { transform: "translateY(-10px) scale(0.9, 1.3)", offset: 0.68 },
      { transform: "none" },
    ],
  }),
  // The flag sails to the far side and back.
  flag: (turn, room) => ({
    icon: [
      { transform: "none" },
      { transform: `translate(${room / 2}px, -6px) rotate(10deg)` },
      { transform: `translate(${room}px, 0) rotate(-6deg)` },
      { transform: `translate(${room / 2}px, -6px) rotate(-10deg)` },
      { transform: "none" },
    ],
  }),
  book: () => ({
    icon: [
      { transform: "perspective(300px) rotateY(0)" },
      { transform: "perspective(300px) rotateY(540deg) scale(1.3)" },
      { transform: "perspective(300px) rotateY(1080deg)" },
    ],
  }),
  // Last ball of a round goes in the gutter.
  pin: (turn) => ({
    prop: [
      { transform: "translate(0, 0)", opacity: 1, easing: "ease-in" },
      { transform: `translate(${turn === 2 ? "-60%, 0" : "-94%, 0"})`, opacity: 1, offset: 0.45 },
      { transform: `translate(${turn === 2 ? "-94%, 30px" : "-100%, 0"})`, opacity: 0, offset: 0.6 },
      { transform: "translate(-100%, 0)", opacity: 0 },
    ],
    icon:
      turn === 2
        ? [{ transform: "none" }, { transform: "rotate(-8deg)", offset: 0.7 }, { transform: "rotate(8deg)", offset: 0.85 }, { transform: "none" }]
        : [
            { transform: "none", offset: 0.43 },
            { transform: "translateY(8px) rotate(-96deg)", offset: 0.6 },
            { transform: "translateY(8px) rotate(-88deg)", offset: 0.8 },
            { transform: "none" },
          ],
  }),
  // Circles the hole and rolls away, except on the last putt of a round.
  golf: (turn) => ({
    prop: [
      { transform: "translate(0, 14px)", opacity: 1, easing: "ease-out" },
      { transform: "translate(-98%, 14px)", opacity: 1, offset: 0.5 },
      { transform: `translate(${turn === 3 ? "-103%, 14px) scale(0.3" : "-104%, 6px"})`, opacity: turn === 3 ? 0 : 1, offset: 0.62 },
      { transform: `translate(${turn === 3 ? "-103%, 14px) scale(0" : "-75%, 18px"})`, opacity: 0 },
    ],
    icon:
      turn === 3
        ? [{ transform: "none", offset: 0.6 }, { transform: "translateY(-14px) rotate(-12deg)", offset: 0.75 }, { transform: "none" }]
        : [{ transform: "none", offset: 0.6 }, { transform: "rotate(9deg)", offset: 0.75 }, { transform: "none" }],
  }),
};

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

// A hobby you can play: each press acts it out, moves the stat and gets a comment.
export default function Quest({ title, icon, text, stat, action, plays }) {
  const still = useReducedMotionConfig();
  const iconRef = useRef(null);
  const propRef = useRef(null);
  const [presses, setPresses] = useState(0);
  const [value, setValue] = useState(stat.value);
  const line = presses > 0 ? plays[(presses - 1) % plays.length].line : "";

  const play = () => {
    const turn = presses % plays.length;
    setPresses(presses + 1);
    setValue(Math.max(0, value + plays[turn].change));
    if (still) return;
    const move = MOVES[icon](turn, propRef.current.offsetWidth);
    const timing = { duration: 1100, easing: "ease-in-out" };
    iconRef.current.animate(move.icon, timing);
    if (move.prop) propRef.current.animate(move.prop, timing);
  };

  return (
    <>
      <div className={`quest-stage is-${icon}`}>
        <QuestIcon ref={iconRef} name={icon} />
        <span ref={propRef} className="quest-prop" aria-hidden="true" />
      </div>
      <h4>{title}</h4>
      <p>{text}</p>
      <StatBar label={stat.label} value={value} />
      <div className="quest-play">
        <button type="button" onClick={play}>
          {action}
        </button>
        <span role="status">
          {line && <span key={presses}>{line}</span>}
        </span>
      </div>
    </>
  );
}
