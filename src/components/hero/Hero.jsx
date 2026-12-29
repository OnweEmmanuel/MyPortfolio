import { useRef } from "react";
import { motion, useMotionValue, useReducedMotionConfig, useScroll, useSpring, useTransform } from "motion/react";
import CodeEditor from "./CodeEditor.jsx";
import HeroName from "./HeroName.jsx";
import { useMediaQuery } from "../../hooks/useMediaQuery.js";
import { location } from "../../data.js";

const SOFT = { stiffness: 120, damping: 18 };

// Scrolling away pulls the two names apart and swings the code window; the
// window also leans towards the cursor.
export default function Hero() {
  const ref = useRef(null);
  const still = useReducedMotionConfig();
  const stacked = useMediaQuery("(max-width: 960px)"); // one column: nothing slides sideways or climbs over the text
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const firstX = useTransform(scrollYProgress, [0, 1], ["0%", "-38%"]);
  const lastX = useTransform(scrollYProgress, [0, 1], ["0%", "95%"]);
  const y = useTransform(scrollYProgress, [0, 1], [0, -140]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, -13]);
  const leanX = useMotionValue(0);
  const leanY = useMotionValue(0);
  const rotateX = useSpring(leanX, SOFT);
  const rotateY = useSpring(leanY, SOFT);

  const lean = ({ clientX, clientY, pointerType }) => {
    if (pointerType !== "mouse") return;
    leanX.set((0.5 - clientY / window.innerHeight) * 12);
    leanY.set((clientX / window.innerWidth - 0.5) * 16);
  };
  const rest = () => {
    leanX.set(0);
    leanY.set(0);
  };

  return (
    <header ref={ref} className="hero" id="top" onPointerMove={lean} onPointerLeave={rest}>
      <span className="status-tag" title={location.summary}>
        <i></i>
        {location.availability}
      </span>
      <HeroName first="Emmanuel" last="Onwe" firstX={still || stacked ? 0 : firstX} lastX={still || stacked ? 0 : lastX} />
      <div className="hero-lower">
        <div className="hero-copy">
          <p className="hero-role">
            Full-Stack Software Engineer <span>· 5+ years</span>
          </p>
          <p className="lede">
            I build interfaces people rely on, and the systems behind them. At InfoDocs I worked across an Angular and
            TypeScript frontend for a platform holding records on about 159,000 companies. At EasyCrypto I designed a
            login announcement that is still in production, unchanged, years later. My own app, Kepa, is on Google Play.
          </p>
        </div>
        <motion.div
          className="editor-float"
          style={still ? undefined : { y: stacked ? 0 : y, rotate, rotateX, rotateY, transformPerspective: 1100 }}
        >
          <CodeEditor />
        </motion.div>
      </div>
    </header>
  );
}
