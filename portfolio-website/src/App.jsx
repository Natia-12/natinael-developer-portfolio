import Navbar from "./components/Navbar";
import SkillCard from "./components/SkillCard";
import ProjectCard from "./components/projectCard";
import "./App.css";
import "./App.css";

const skills = [
  {
    id: 1,
    name: "HTML5",
    category: "Web Development",
    level: "Foundation",
  },
  {
    id: 2,
    name: "CSS3",
    category: "Web Development",
    level: "Foundation",
  },
  {
    id: 3,
    name: "JavaScript",
    category: "Programming",
    level: "Refreshing",
  },
  {
    id: 4,
    name: "React.js",
    category: "Frontend Development",
    level: "Currently Learning",
  },
  {
    id: 5,
    name: "Node.js",
    category: "Backend Development",
    level: "Refreshing",
  },
  {
    id: 6,
    name: "Express.js",
    category: "Backend Development",
    level: "Refreshing",
  },
  {
    id: 7,
    name: "MongoDB",
    category: "Database",
    level: "Refreshing",
  },
  {
    id: 8,
    name: "Git & GitHub",
    category: "Development Tools",
    level: "Practicing",
  },
];
const projects = [
  {
    id: 1,
    title: "Developer Portfolio",
    description:
      "A personal portfolio website developed with React and CSS to present my professional background, technical skills, and development journey.",
    technologies: ["React", "JavaScript", "CSS", "Vite"],
    status: "In Development",
    github: "https://github.com/Natia-12/natinael-developer-portfolio",
  },
];
function App() {
  return (
    <>
      <Navbar />

      <main>
        <section id="home" className="hero-section">
          <div className="hero-content">
            <div className="hero-badge">
              <span className="status-dot"></span>
              MANAGEMENT GRADUATE & SOFTWARE DEVELOPER
            </div>

            <h1>
              Hello, I'm <span>Natinael Assefa.</span>
              <br />I Build Digital Experiences.
            </h1>

            <p className="hero-description">
              I combine business understanding and software development to
              create practical digital solutions. With backgrounds in Management
              and Computer Science, I approach problems from both technical and
              business perspectives.
            </p>

            <div className="hero-buttons">
              <a href="#projects" className="primary-button">
                Explore My Projects →
              </a>

              <a href="#contact" className="secondary-button">
                Let's Connect
              </a>
            </div>

            <div className="social-links">
              <a
                href="https://github.com/Natia-12"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub ↗
              </a>

              <a
                href="https://www.linkedin.com/in/natinael-assefa-22595a319"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn ↗
              </a>

              <a
                href="https://x.com/AssefaNati31593"
                target="_blank"
                rel="noopener noreferrer"
              >
                X ↗
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <div className="profile-card">
              <img
                src="/src/assets/profile.jpg"
                alt="Natinael Assefa"
                className="profile-photo"
              />
              <h2>Natinael Assefa</h2>

              <p>Developer & Problem Solver</p>

              <div className="profile-divider"></div>

              <div className="education-tags">
                <span>Computer Science</span>
                <span>Management</span>
              </div>

              <div className="profile-footer">
                <span className="status-dot"></span>
                Open to opportunities
              </div>
            </div>
          </div>
        </section>

        {/* ABOUT SECTION */}
        <section id="about" className="content-section">
          <p className="section-label">GET TO KNOW ME</p>
          <h2>About Me</h2>

          <p>
            I combine knowledge of business management with software development
            to understand problems from both technical and business
            perspectives. My interests include web development, backend
            technologies, digital transformation, and building useful products.
          </p>
        </section>

        {/* SKILLS SECTION */}
        <section id="skills" className="content-section">
          <p className="section-label">WHAT I WORK WITH</p>

          <h2>Technical Skills</h2>

          <p>
            My technical background covers frontend development, backend
            technologies, databases, and development tools. I'm continuously
            strengthening these skills through practical projects.
          </p>

          <div className="skills-grid">
            {skills.map((skill) => (
              <SkillCard
                key={skill.id}
                name={skill.name}
                category={skill.category}
                level={skill.level}
              />
            ))}
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section id="projects" className="content-section">
          <p className="section-label">MY WORK</p>

          <h2>Featured Projects</h2>

          <p>
            I focus on building practical applications that demonstrate
            technical knowledge and real-world problem-solving abilities.
          </p>

          <div className="projects-grid">
            {projects.map((project) => (
              <ProjectCard
                key={project.id}
                title={project.title}
                description={project.description}
                technologies={project.technologies}
                status={project.status}
                github={project.github}
              />
            ))}
          </div>
        </section>
        {/* CONTACT SECTION */}
        <section id="contact" className="content-section contact-section">
          <p className="section-label">LET'S CONNECT</p>
          <h2>Have a Project in Mind?</h2>

          <p>
            I'm interested in opportunities to learn, collaborate, and build
            meaningful digital solutions.
          </p>

          <a href="mailto:nati12rich@gmail.com" className="primary-button">
            Send Me an Email
          </a>
        </section>
      </main>

      <footer>
        <p>© 2026 Natinael Assefa. All rights reserved.</p>
      </footer>
    </>
  );
}

export default App;
