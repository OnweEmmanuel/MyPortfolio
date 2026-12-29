import { useReducedMotionConfig } from "motion/react";
import Shot from "./Shot.jsx";

// The rest of the projects as large names. CSS shows each illustration on
// hover or focus, or all the time where there's no mouse.
export default function ProjectList({ projects }) {
  const motionOff = useReducedMotionConfig();

  return (
    <div className="wrap project-list">
      <p className="project-list-label">// also built</p>
      <ul>
        {projects.map((project) => (
          <li key={project.title} className="project-row">
            <div>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
            </div>
            <div className="project-preview" aria-hidden="true">
              {/* The key redraws it finished if motion is turned off mid-visit. */}
              <Shot key={String(motionOff)} type={project.shot} />
            </div>
            <div className="project-meta">
              <span className="badge">{project.badge}</span>
              <a
                className="more"
                href={project.link.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title}: ${project.link.label}`}
              >
                {project.link.label}
              </a>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
