import { services } from "../data.js";
import { padIndex } from "../utils.js";
import BlockHead from "./BlockHead.jsx";
import Reveal from "./Reveal.jsx";

export default function Services() {
  return (
    <section className="block services" id="services">
      <div className="wrap">
        <BlockHead title="How I can contribute" cmd="capabilities.ts" />
        <div className="services-list">
          {services.map((service, i) => (
            <Reveal key={service.title} as="article" className="service-row" delay={i * 0.08}>
              <div className="service-intro">
                <span className="n">{padIndex(i)}</span>
                <h3>{service.title}</h3>
                <p className="service-pitch">{service.pitch}</p>
              </div>
              <div className="service-detail">
                <h4>// typical work</h4>
                <ul className="service-includes">
                  {service.includes.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
