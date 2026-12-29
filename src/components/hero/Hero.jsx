import CodeEditor from "./CodeEditor.jsx";
import HeroName from "./HeroName.jsx";
import { location } from "../../data.js";

export default function Hero() {
  return (
    <header className="hero" id="top">
      <span className="status-tag" title={location.summary}>
        <i></i>
        {location.availability}
      </span>
      <HeroName first="Emmanuel" last="Onwe" />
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
          <div className="btns">
            <a className="btn btn-orange" href="#projects">
              View projects
            </a>
            <a className="btn btn-outline" href="#contact">
              Get in touch
            </a>
          </div>
        </div>
        <CodeEditor />
      </div>
    </header>
  );
}
