import Circuits from "./Circuits.jsx";
import CodeEditor from "./CodeEditor.jsx";
import { location } from "../../data.js";

const LETTER_STAGGER_MS = 55;

// Splits text into letters that rise in one after another, starting at letter `from`.
function RisingText({ text, from, className }) {
  return (
    <span className={className}>
      {[...text].map((char, i) => (
        <span key={i} className="ch" style={{ animationDelay: `${250 + (from + i) * LETTER_STAGGER_MS}ms` }}>
          {char}
        </span>
      ))}
    </span>
  );
}

export default function Hero() {
  return (
    <header className="hero" id="top">
      <Circuits />

      <div className="wrap hero-grid">
        <div>
          <span className="status-tag" title={location.summary}>
            <i></i>{location.availability}
          </span>
          <h1 aria-label="Emmanuel Onwe">
            <span className="line" aria-hidden="true">
              <RisingText text="Emmanuel" from={0} />
            </span>
            <span className="line" aria-hidden="true">
              <RisingText text="Onwe" from={8} className="accent" />
            </span>
          </h1>
          <p className="hero-role">
            Full-Stack Software Engineer <span>· 5+ years</span>
          </p>
          <p className="lede">
            At InfoDocs, I worked on company-record synchronisation, third-party integrations and the application
            workflows around them. At EasyCrypto, my work spanned SQL, API endpoints, backend services and UI changes.
            My broader experience covers TypeScript, Node.js, C#/.NET and PHP/Laravel, across backend architecture,
            data flows and frontend development.
          </p>
          <div className="btns">
            <a className="btn btn-orange" href="#projects">
              View projects
            </a>
            <a className="btn btn-outline" href="#contact">
              Get in touch
            </a>
          </div>
        </div>

        <div className="stage">
          <div className="blob" aria-hidden="true"></div>
          <CodeEditor />
          <div
            className="sticker"
            style={{ left: -14, top: 30, background: "var(--cream)", "--r": "-8deg" }}
            title={location.summary}
          >
            {location.sticker}
          </div>
        </div>
      </div>
    </header>
  );
}
