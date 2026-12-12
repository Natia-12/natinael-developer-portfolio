function SkillCard({ name, category, level }) {
  return (
    <div className="skill-card">
      <h3>{name}</h3>
      <p>{category}</p>
      <span className="skill-level">{level}</span>
    </div>
  )
}

export default SkillCard