import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotionConfig } from "motion/react";

const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const STEP_MS = 60;
const FIRST = 5; // flips before the first tile settles; each later tile takes two more

// A name on a departure board: every tile flips through letters until its own
// comes up. Plays when it scrolls into view and again whenever `replay` changes.
export default function FlapName({ name, tiles, replay }) {
  const ref = useRef(null);
  const still = useReducedMotionConfig();
  const seen = useInView(ref, { once: true, amount: 1 });
  const seed = name.charCodeAt(0) + name.length; // so neighbouring boards differ
  const last = FIRST + tiles * 2;
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!seen || still) return undefined;
    setStep(0);
    const timer = setInterval(() => {
      setStep((now) => {
        if (now >= last) clearInterval(timer);
        return Math.min(now + 1, last);
      });
    }, STEP_MS);
    return () => clearInterval(timer);
  }, [seen, still, replay, last]);

  return (
    <>
      <span className="sr-only">{name}</span>
      <span ref={ref} className="flaps" aria-hidden="true">
        {Array.from({ length: tiles }, (_, i) => {
          const settled = still || step >= FIRST + i * 2;
          const char = settled ? (name[i] ?? "") : step === 0 ? "" : LETTERS[(step * 7 + i * 5 + seed * (i + 3)) % LETTERS.length];
          return (
            <span key={i}>
              <i key={char}>{char}</i>
            </span>
          );
        })}
      </span>
    </>
  );
}
