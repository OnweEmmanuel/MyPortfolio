// The words beside a demo. `headline` is a list of sentences, each on its own line.
export default function SceneCopy({ project, headline }) {
  return (
    <div className="demo-copy">
      <p className="scene-badge">
        <b>{project.title}</b> · {project.badge}
      </p>
      <h3 className="scene-headline">
        {headline.map((sentence) => (
          <span key={sentence}>{sentence} </span>
        ))}
      </h3>
      <div className="scene-copy">
        <p>{project.description}</p>
        <a className="btn btn-outline" href={project.link.href} target="_blank" rel="noopener noreferrer">
          {project.link.label}
        </a>
      </div>
    </div>
  );
}
