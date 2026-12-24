import { EMAIL, GITHUB_URL, LINKEDIN_URL, location } from "../data.js";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-row">
          <span className="footer-logo">
            ~/emmanuel<span className="accent">.</span>onwe
          </span>
          <nav className="footer-links" aria-label="Footer">
            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            <a href={`mailto:${EMAIL}`}>Email</a>
          </nav>
        </div>
        <div className="footer-row footer-meta">
          <span>© {new Date().getFullYear()} emmanuel.onwe, built with React</span>
          <span className="footer-tags">
            <span>{location.country}</span>
            <span>{location.timezone}</span>
            <span>open to remote</span>
          </span>
        </div>
      </div>
    </footer>
  );
}
