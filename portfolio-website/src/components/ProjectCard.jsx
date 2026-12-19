function ProjectCard({
  title,
  description,
  technologies,
  status,
  github,
  liveDemo,
  image,
  featured,
}) {
  return (
    <article className={`project-card ${featured ? "featured-project" : ""}`}>

      {image && (
        <div className="project-image">
          <img
            src={image}
            alt={`${title} project preview`}
            loading="lazy"
            decoding="async"
          />
        </div>
      )}

      <div className="project-header">
        <span className="project-status">{status}</span>

        {featured && (
          <span className="featured-label">FEATURED PROJECT</span>
        )}
      </div>

      <h3>{title}</h3>

      <p>{description}</p>

      <div className="project-technologies">
        {technologies.map((technology) => (
          <span key={technology}>{technology}</span>
        ))}
      </div>

      <div className="project-actions">
        {liveDemo && (
          <a
            href={liveDemo}
            target="_blank"
            rel="noopener noreferrer"
            className="project-link demo-button"
          >
            Live Demo ↗
          </a>
        )}

        {github && (
          <a
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            className="project-link github-button"
          >
            Source Code ↗
          </a>
        )}
      </div>

    </article>
  );
}

export default ProjectCard;