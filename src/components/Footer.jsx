import { useEffect, useState } from "react";
import { location, navItems } from "../data.js";
import FlapName from "./FlapName.jsx";

const clock = new Intl.DateTimeFormat("en-GB", { timeZone: "Africa/Lagos", hour: "2-digit", minute: "2-digit" });
const timeNow = () => clock.format(new Date());

// The local time on departure-board tiles; they flip whenever the minute changes.
function LocalTime() {
  const [time, setTime] = useState(timeNow);

  useEffect(() => {
    const timer = setInterval(() => setTime(timeNow()), 1000);
    return () => clearInterval(timer);
  }, []);

  return <FlapName name={time} tiles={5} replay={time} />;
}

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-main">
          <div className="footer-time">
            <p>My time in {location.country}</p>
            <LocalTime />
            <p>{location.timezone}</p>
          </div>
          <nav className="footer-nav" aria-label="Footer">
            {navItems.map((item) => (
              <a key={item.id} href={`#${item.id}`}>
                {item.label}
              </a>
            ))}
          </nav>
          <a className="footer-top" href="#top">
            <span aria-hidden="true">
              <i>↑</i>
              <i>↑</i>
            </span>
            back to top
          </a>
        </div>
        <div className="footer-meta">
          <span className="footer-logo">
            ~/emmanuel<span className="accent">.</span>onwe
          </span>
          <span>© {new Date().getFullYear()}, built with React</span>
        </div>
      </div>
    </footer>
  );
}
