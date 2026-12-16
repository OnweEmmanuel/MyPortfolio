import { EMAIL, PHONE, PHONE_HREF } from "../data.js";
import MailLink from "./MailLink.jsx";
import Reveal from "./Reveal.jsx";
import Terminal from "./Terminal.jsx";

export default function Contact() {
  return (
    <section className="block contact" id="contact">
      <span className="ghost-text" aria-hidden="true">
        Emmanuel
      </span>
      <div className="wrap">
        <Reveal as="h2">
          Let's build
          <br />
          something <em>loud</em>
        </Reveal>
        <Reveal delay={0.1} className="contact-links">
          <MailLink className="contact-email">{EMAIL} ↗</MailLink>
          <a className="contact-email" href={PHONE_HREF}>
            {PHONE} ↗
          </a>
        </Reveal>
        <Reveal delay={0.15}>
          <Terminal />
        </Reveal>
      </div>
    </section>
  );
}
