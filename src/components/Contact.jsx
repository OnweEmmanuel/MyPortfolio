import { motion, useReducedMotionConfig } from "motion/react";
import { EMAIL, GITHUB_URL, LINKEDIN_URL, PHONE, PHONE_HREF } from "../data.js";
import BlockHead from "./BlockHead.jsx";
import MailLink from "./MailLink.jsx";
import Terminal from "./Terminal.jsx";

const rise = {
  down: { y: "70%" },
  up: { y: 0, transition: { type: "spring", stiffness: 70, damping: 15, delay: 0.25 } },
};

function Row({ label, value }) {
  return (
    <>
      <span className="contact-label">{label}</span>
      <span className="contact-value">{value}</span>
      <span aria-hidden="true">→</span>
    </>
  );
}

// Ways to get in touch on the left; on the right the portrait rises from behind the terminal.
export default function Contact() {
  const still = useReducedMotionConfig();
  return (
    <section className="block contact" id="contact">
      <div className="wrap contact-grid">
        <div className="contact-copy">
          <BlockHead title={"Let's build\nsomething loud."} cmd="mail emmanuel" />
          <p className="contact-note">Open to remote work, EU and UK business hours.</p>
          <div className="contact-links">
            <MailLink className="contact-link">
              <Row label="email" value={EMAIL} />
            </MailLink>
            <a className="contact-link" href={PHONE_HREF}>
              <Row label="phone" value={PHONE} />
            </a>
            <a className="contact-link" href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
              <Row label="github" value="OnweEmmanuel" />
            </a>
            <a className="contact-link" href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
              <Row label="linkedin" value="Emmanuel Onwe" />
            </a>
          </div>
        </div>
        <motion.div
          className="contact-panel tone-orange"
          initial={still ? false : "down"}
          whileInView="up"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.img
            variants={rise}
            src={`${import.meta.env.BASE_URL}assets/portrait/emmanuel-halftone.webp`}
            alt="Portrait of Emmanuel Onwe"
            width="848"
            height="1264"
            loading="lazy"
            decoding="async"
          />
          <div className="contact-terminal">
            <Terminal />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
