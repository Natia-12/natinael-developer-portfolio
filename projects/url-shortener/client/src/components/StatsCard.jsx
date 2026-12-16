function StatsCard({ title, value, description, icon }) {
  return (
    <article className="stats-card">
      <div className="stats-card-top">
        <span className="stats-icon">{icon}</span>
      </div>

      <p className="stats-title">{title}</p>

      <h2 className="stats-value">{value}</h2>

      <p className="stats-description">{description}</p>
    </article>
  )
}

export default StatsCard