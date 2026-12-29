import { useEffect, useRef } from "react";
import { motion, useReducedMotionConfig } from "motion/react";
import { letterWeight } from "./letterWeight.js";

const LETTER_STAGGER_MS = 55;
const WAVE_AFTER_MS = 1300; // once every letter has landed, a wave of bold runs through them
const REACH = 260; // px from the cursor at which a letter stops reacting

// One line of the name. Letters rise in one after another, starting at `from`.
function Line({ text, from, x, className = "" }) {
  return (
    <motion.span className={`line ${className}`} style={{ x }} aria-hidden="true">
      {[...text].map((char, i) => (
        <span key={i} className="cell" data-char={char}>
          <span className="ch" style={{ animationDelay: [250, WAVE_AFTER_MS].map((start) => `${start + (from + i) * LETTER_STAGGER_MS}ms`).join() }}>
            {char}
          </span>
        </span>
      ))}
    </motion.span>
  );
}

// The name in huge letters that thicken near the cursor.
export default function HeroName({ first, last, firstX, lastX }) {
  const nameRef = useRef(null);
  const motionOff = useReducedMotionConfig();

  useEffect(() => {
    if (motionOff || !window.matchMedia("(hover: hover)").matches) return undefined;
    const name = nameRef.current;
    const cells = [...name.querySelectorAll(".cell")];
    let frame = 0;

    const handleMove = ({ clientX, clientY }) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const boxes = cells.map((cell) => cell.getBoundingClientRect());
        boxes.forEach((box, i) => {
          const distance = Math.hypot(clientX - box.left - box.width / 2, clientY - box.top - box.height / 2);
          cells[i].style.setProperty("--w", letterWeight(distance, REACH));
        });
      });
    };
    const rest = () => {
      cancelAnimationFrame(frame);
      cells.forEach((cell) => cell.style.removeProperty("--w"));
    };

    name.addEventListener("pointermove", handleMove);
    name.addEventListener("pointerleave", rest);
    return () => {
      name.removeEventListener("pointermove", handleMove);
      name.removeEventListener("pointerleave", rest);
      rest();
    };
  }, [motionOff]);

  return (
    <h1 ref={nameRef} className="hero-name" aria-label={`${first} ${last}`}>
      <Line text={first} from={0} x={firstX} />
      <Line text={last} from={first.length} x={lastX} className="accent" />
    </h1>
  );
}
