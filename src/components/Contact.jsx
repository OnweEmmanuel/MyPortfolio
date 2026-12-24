import { EMAIL, GITHUB_URL, LINKEDIN_URL, PHONE, PHONE_HREF } from "../data.js";
import BlockHead from "./BlockHead.jsx";
import MailLink from "./MailLink.jsx";
import Reveal from "./Reveal.jsx";
import Terminal from "./Terminal.jsx";

export default function Contact() {
  return (
    <section className="block contact" id="contact">
      <span className="ghost-text" aria-hidden="true">
        say hi
      </span>
      <div className="wrap">
        <BlockHead title="Contact" cmd="./say-hi.sh" />
        <div className="contact-grid">
          <Reveal as="div" className="contact-card contact-intro">
            <h2>
              Let's build something <em>loud</em>.
            </h2>
            <p>Open to remote work, EU and UK business hours.</p>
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
          </Reveal>
          <Reveal as="figure" className="contact-portrait" delay={0.1}>
            <img
              src={`${import.meta.env.BASE_URL}assets/portrait/emmanuel-portrait.webp`}
              alt="Portrait of Emmanuel Onwe"
              width="848"
              height="1264"
              loading="lazy"
              decoding="async"
            />
          </Reveal>
        </div>
        <Reveal delay={0.15} className="contact-terminal">
          <Terminal />
        </Reveal>
      </div>
    </section>
  );
}
