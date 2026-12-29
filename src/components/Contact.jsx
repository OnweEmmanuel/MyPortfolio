import { EMAIL, GITHUB_URL, LINKEDIN_URL, PHONE, PHONE_HREF } from "../data.js";
import MailLink from "./MailLink.jsx";
import Reveal from "./Reveal.jsx";
import Terminal from "./Terminal.jsx";

export default function Contact() {
  return (
    <section className="block contact tone-orange" id="contact">
      <div className="wrap">
        <div className="loud-stage">
          <h2>
            Let's build something{" "}
            <span className="loud">
              loud<span className="sr-only">.</span>
            </span>
          </h2>
          <img
            src={`${import.meta.env.BASE_URL}assets/portrait/emmanuel-halftone.webp`}
            alt="Portrait of Emmanuel Onwe"
            width="848"
            height="1264"
            loading="lazy"
            decoding="async"
          />
        </div>
        <p className="contact-note">Open to remote work, EU and UK business hours.</p>
        <div className="contact-links">
          <MailLink className="contact-link">{EMAIL}</MailLink>
          <a className="contact-link" href={PHONE_HREF}>
            {PHONE}
          </a>
          <a className="contact-link" href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a className="contact-link" href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
        </div>
        <Reveal delay={0.15} className="contact-terminal">
          <Terminal />
        </Reveal>
      </div>
    </section>
  );
}
