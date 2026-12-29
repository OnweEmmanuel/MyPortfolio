import { motion, useReducedMotionConfig } from "motion/react";

// Board cells left-to-right, top-to-bottom ("" = empty), and the order the marks are played in.
const TTT_MOVES = ["X", "O", "X", "", "X", "O", "O", "", "X"];
const TTT_ORDER = [4, 1, 0, 6, 2, 5, 8];
const PARABOLA = "M60 30 Q200 370 340 30";

// Little illustration of a project, shown beside its name in the list.
export default function Shot({ type }) {
  const motionOff = useReducedMotionConfig();

  if (type === "graph") {
    return (
      <div className="shot shot-graph">
        <svg viewBox="0 0 400 240" preserveAspectRatio="xMidYMid meet">
          <path className="axis" d="M20 200 H380 M200 20 V225" />
          <motion.path
            className="curve"
            d={PARABOLA}
            initial={motionOff ? false : { pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.6, delay: 0.3, ease: [0.2, 0.9, 0.2, 1] }}
          />
          <circle className="vertex" cx="200" cy="200" r="6" />
          <circle className="ring" cx="348" cy="168" r="28" />
          <path className="ring" d="M348 140 L324 182 L372 182 Z" />
          <text className="eq" x="200" y="95" textAnchor="middle">y = 0.09x² − 3</text>
          <text className="note" x="200" y="120" textAnchor="middle">vertex (0, −3)</text>
        </svg>
      </div>
    );
  }

  if (type === "tictactoe") {
    return (
      <div className="shot shot-ttt">
        <span className="prompt">
          <span className="accent">$</span> python tick-tack-toe.py
        </span>
        <div className="ttt-board">
          {TTT_MOVES.map((mark, i) => (
            <motion.span
              key={i}
              className={mark === "X" ? "x" : "o"}
              initial={motionOff ? false : { opacity: 0, scale: 0.4 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 + TTT_ORDER.indexOf(i) * 0.18, type: "spring", stiffness: 400, damping: 15 }}
            >
              {mark}
            </motion.span>
          ))}
        </div>
        <motion.span
          className="ttt-result"
          initial={motionOff ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 + TTT_ORDER.length * 0.18 }}
        >
          ✓ player X wins
        </motion.span>
      </div>
    );
  }

  if (type === "kepa-site") {
    // A mini version of getkepa.pages.dev's hero: headline, globe, and the
    // reminder that drops in.
    return (
      <div className="shot shot-kepa-site">
        <svg className="ks-globe" viewBox="0 0 200 200">
          <circle cx="100" cy="100" r="92" />
          <ellipse cx="100" cy="100" rx="60" ry="92" />
          <ellipse cx="100" cy="100" rx="22" ry="92" />
          <line x1="12" x2="188" y1="100" y2="100" />
          <line x1="30" x2="170" y1="55" y2="55" />
          <line x1="30" x2="170" y1="145" y2="145" />
          <circle className="ks-city" cx="108" cy="150" r="3.5" />
          <circle className="ks-city" cx="122" cy="138" r="3.5" />
          <circle className="ks-city" cx="88" cy="96" r="3.5" />
        </svg>
        <span className="ks-nav">
          <b className="ks-dot" />
          kepa
          <em>Get it on Play</em>
        </span>
        <span className="ks-title">
          Never caught
          <br />
          by a debit
          <br />
          order <i>again.</i>
        </span>
        <motion.span
          className="ks-notice"
          initial={motionOff ? false : { opacity: 0, y: -18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
        >
          <b>Gym membership goes off tomorrow</b>
          <small>R450.00 · debit order</small>
        </motion.span>
      </div>
    );
  }

  if (type === "habivelo") {
    return (
      <div className="shot shot-habivelo">
        <img
          src={`${import.meta.env.BASE_URL}assets/habivelo/dashboard.jpg`}
          alt=""
          loading="lazy"
        />
      </div>
    );
  }

  if (type === "portfolio") {
    return (
      <div className="shot shot-portfolio">
        <span className="mini-name">
          E<span className="accent">O.</span>
        </span>
        <div className="mini-blob"></div>
        <div className="mini-editor">
          <i></i><i></i><i></i><i></i>
        </div>
      </div>
    );
  }

  return (
    <div className="shot shot-dice">
      <div className="die">
        <b style={{ gridArea: "1/1" }}></b>
        <b style={{ gridArea: "2/2" }}></b>
        <b style={{ gridArea: "3/3" }}></b>
      </div>
      <div className="die">
        <b style={{ gridArea: "1/1" }}></b>
        <b style={{ gridArea: "1/3" }}></b>
        <b style={{ gridArea: "2/2" }}></b>
        <b style={{ gridArea: "3/1" }}></b>
        <b style={{ gridArea: "3/3" }}></b>
      </div>
    </div>
  );
}
