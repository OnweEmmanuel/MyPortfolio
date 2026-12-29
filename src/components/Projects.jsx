import { motion, useMotionValue, useReducedMotionConfig, useSpring } from "motion/react";
import { projects } from "../data.js";
import EasyCryptoScene from "./projects/EasyCryptoScene.jsx";
import InfoDocsScene from "./projects/InfoDocsScene.jsx";
import KepaScene from "./projects/KepaScene.jsx";

// Board cells left-to-right, top-to-bottom ("" = empty), and the order the marks are played in.
const TTT_MOVES = ["X", "O", "X", "", "X", "O", "O", "", "X"];
const TTT_ORDER = [4, 1, 0, 6, 2, 5, 8];
const PARABOLA ="M60 30 Q200 370 340 30";
const PRICE_LINE ="M0 150 L40 138 L80 146 L120 112 L160 120 L200 84 L240 96 L280 60 L320 72 L360 34 L400 44";

// Little illustration at the top of each project window.
function Shot({ type }) {
  if (type === "crypto") {
    return (
      <div className="shot shot-crypto">
        <div className="tickers">
          <span className="ticker up">BTC ▲ 4.2%</span>
          <span className="ticker">ETH ▲ 2.8%</span>
        </div>
        <svg viewBox="0 0 400 180" preserveAspectRatio="none">
          <path className="area" d={`${PRICE_LINE} L400 180 L0 180 Z`} />
          <motion.path
            className="line"
            d={PRICE_LINE}
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.6, delay: 0.3, ease: [0.2, 0.9, 0.2, 1] }}
          />
        </svg>
      </div>
    );
  }

  if (type === "graph") {
    return (
      <div className="shot shot-graph">
        <svg viewBox="0 0 400 240" preserveAspectRatio="xMidYMid meet">
          <path className="axis" d="M20 200 H380 M200 20 V225" />
          <motion.path
            className="curve"
            d={PARABOLA}
            initial={{ pathLength: 0 }}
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
              initial={{ opacity: 0, scale: 0.4 }}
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
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 + TTT_ORDER.length * 0.18 }}
        >
          ✓ player X wins
        </motion.span>
      </div>
    );
  }

  if (type === "api") {
    return (
      <pre className="shot shot-api">
        <span className="verb">GET</span> /api/v1/companies/42{"\n"}
        <span className="ok">200 OK</span> · 38ms{"\n"}
        {"{\n  "}<span className="ok">"name"</span>: "Acme (Pty) Ltd",
        {"\n  "}<span className="ok">"directors"</span>: [ … ],
        {"\n  "}<span className="ok">"status"</span>: "compliant"{"\n}"}
      </pre>
    );
  }

  if (type === "kepa") {
    return (
      <div className="shot shot-kepa">
        <div className="kepa-mini">
          <span className="kepa-mini-label">THIS MONTH · NOVEMBER</span>
          <span className="kepa-mini-total">R3,541.97</span>
          <span className="kepa-mini-bar">
            <motion.i
              initial={{ width: 0 }}
              whileInView={{ width: "64%" }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, delay: 0.4, ease: [0.2, 0.9, 0.2, 1] }}
            />
          </span>
          <span className="kepa-mini-row">
            <b className="dot" />
            Netflix <em>tomorrow</em> <span>R199.00</span>
          </span>
        </div>
        <img className="kepa-mini-mark" src={`${import.meta.env.BASE_URL}assets/kepa/kepa-mark.png`} alt="" />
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
          initial={{ opacity: 0, y: -18 }}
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

// A browser-window card that tilts toward the mouse.
function ProjectWindow({ project, index }) {
  const reduceMotion = useReducedMotionConfig();
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const rotateX = useSpring(tiltX, { stiffness: 200, damping: 20 });
  const rotateY = useSpring(tiltY, { stiffness: 200, damping: 20 });

  const handleMove = (event) => {
    if (reduceMotion) {
      return;
    }
    const rect = event.currentTarget.getBoundingClientRect();
    tiltY.set(((event.clientX - rect.left) / rect.width - 0.5) * 6);
    tiltX.set(-((event.clientY - rect.top) / rect.height - 0.5) * 6);
  };

  const handleLeave = () => {
    tiltX.set(0);
    tiltY.set(0);
  };

  return (
    <motion.article
      className="win"
      style={{ rotateX, rotateY }}
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1], delay: (index % 3) * 0.08 }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      <div className="win-bar" aria-hidden="true">
        <i></i>
        <i></i>
        <i></i>
        <span className="win-url">{project.url}</span>
      </div>
      <div aria-hidden="true">
        <Shot type={project.shot} />
      </div>
      <div className="win-body">
        <span className="badge">{project.badge}</span>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        {project.link && (
          <a
            className="more"
            href={project.link.href}
            {...(project.link.internal ? {} : { target: "_blank", rel: "noopener noreferrer" })}
          >
            {project.link.label}
          </a>
        )}
      </div>
    </motion.article>
  );
}

const byTitle = (title) => projects.find((project) => project.title === title);
const others = projects.filter((project) => !project.scene);

// Stacked scenes cover each other, so tabbing back can land on a control that
// is hidden under a later scene. Bring that control's scene back into view.
function revealCoveredFocus({ target, currentTarget }) {
  if (!target.matches(":focus-visible")) return;
  const scene = target.closest(".scene");
  if (getComputedStyle(scene).position !== "sticky") return;
  const box = target.getBoundingClientRect();
  const onTop = document.elementFromPoint(box.left + box.width / 2, box.top + box.height / 2);
  if (target.contains(onTop)) return;

  const scenes = [...currentTarget.children];
  const before = scenes.slice(0, scenes.indexOf(scene)).reduce((sum, el) => sum + el.offsetHeight, 0);
  const top = currentTarget.getBoundingClientRect().top + window.scrollY + before;
  window.scrollTo({ top, behavior: "instant" });
}

export default function Projects() {
  return (
    <section className="projects" id="projects">
      <div className="scenes" onFocus={revealCoveredFocus}>
        <KepaScene project={byTitle("Kepa")} />
        <EasyCryptoScene project={byTitle("EasyCrypto")} />
        <InfoDocsScene project={byTitle("InfoDocs")} />
      </div>
      <div className="wrap projects-rest">
        <div className="project-grid">
          {others.map((project, i) => (
            <ProjectWindow key={project.title} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
