function ProjectCard({ title, description, technologies, status, github }) {
  return (
    <article className="project-card">

      <div className="project-header">
        <span className="project-status">{status}</span>
      </div>

      <h3>{title}</h3>

      <p>{description}</p>

      <div className="project-technologies">
        {technologies.map((technology) => (
          <span key={technology}>{technology}</span>
        ))}
      </div>

      {github && (
        <a
          href={github}
          target="_blank"
          rel="noopener noreferrer"
          className="project-link"
        >
          View on GitHub ↗
        </a>
      )}

    </article>
  )
}

export default ProjectCard