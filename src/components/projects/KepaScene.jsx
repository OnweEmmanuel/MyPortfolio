import BlockHead from "../BlockHead.jsx";
import Circuits from "../hero/Circuits.jsx";

const SCREENS = [
  { file: "subscriptions", alt: "Kepa's subscriptions screen" },
  { file: "home", alt: "Kepa's home screen, showing what needs attention and the next payment due" },
  { file: "insights", alt: "Kepa's insights screen" },
];

// The first full-screen project, so it also carries the section heading.
export default function KepaScene({ project }) {
  return (
    <section className="scene tone-green kepa-scene" aria-label={project.title}>
      <Circuits />
      <BlockHead title="Projects" cmd="ls ~/work" />
      <div className="kepa-layout">
        <h3 className="scene-title">{project.title}</h3>
        <div className="scene-copy">
          <p className="scene-badge">{project.badge}</p>
          <p>{project.description}</p>
          <div className="btns">
            <a className="btn btn-orange" href={project.link.href} target="_blank" rel="noopener noreferrer">
              {project.link.label}
            </a>
            <a className="btn btn-outline" href="https://getkepa.pages.dev/" target="_blank" rel="noopener noreferrer">
              visit the website
            </a>
          </div>
        </div>
        <div className="kepa-phones">
          {SCREENS.map(({ file, alt }) => (
            <img
              key={file}
              src={`${import.meta.env.BASE_URL}assets/kepa/${file}.webp`}
              alt={alt}
              width="720"
              height="1440"
              loading="lazy"
              decoding="async"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
