import ContactForm from "./components/ContactForm";
import Navbar from "./components/Navbar";
import SkillCard from "./components/SkillCard";
import ProjectCard from "./components/ProjectCard";
import "./App.css";

const skills = [
  { id: 1, name: "HTML5", category: "Web Development", level: "Foundation" },
  { id: 2, name: "CSS3", category: "Web Development", level: "Foundation" },
  { id: 3, name: "JavaScript", category: "Programming", level: "Refreshing" },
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
  { id: 7, name: "MongoDB", category: "Database", level: "Refreshing" },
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
    title: "Shortly — URL Shortener & Analytics",
    featured: true,
    description:
      "A full-stack URL shortening platform that generates shareable links, manages shortened URLs, tracks clicks, and visualizes link performance through an interactive analytics dashboard.",
    technologies: [
      "React",
      "JavaScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Recharts",
    ],
    status: "Completed",
    image: "/images/shortly-dashboard.png",
    liveDemo: "https://shortly-url-shortener-indol.vercel.app/",
    github:
      "https://github.com/Natia-12/natinael-developer-portfolio/tree/main/projects/url-shortener",
  },
  {
  id: 2,
  title: "Developer Portfolio",
  description:
    "A personal portfolio website built with React and CSS to present my professional background, technical skills, and development projects.",
  technologies: ["React", "JavaScript", "CSS", "Vite"],
  status: "Live",
  image: "/images/portfolio-preview.png",
  liveDemo: "https://natinael-developer-portfolio.vercel.app/",
  github: "https://github.com/Natia-12/natinael-developer-portfolio",
},
{
  id: 3,
  title: "StockWise – Inventory & Sales Management",
  description:
    "A full-stack MERN inventory management system built to help businesses manage products, monitor stock levels, process sales, generate invoices, track inventory movements, and analyze business performance. Features secure JWT authentication, automated stock deduction, and real-time business notifications.",
  technologies: [
    "React",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Mongoose",
    "JWT",
    "REST API",
    "Recharts",
  ],
  status: "Live",
  featured: true,
  image: "/images/stockwise-dashboard.png",
  liveDemo:
    "https://stockwise-inventory-management-seven.vercel.app/",
  github:
    "https://github.com/Natia-12/stockwise-inventory-management",
},
];

function App() {
  return (
    <>
      <Navbar />

      <main>
        {/* HERO SECTION */}
        <section id="home" className="hero-section">
          <div className="hero-content">
            <div className="hero-badge">
              <span className="status-dot"></span>
              FULL-STACK WEB DEVELOPER | OPEN TO OPPORTUNITIES
            </div>

            <h1>
              Building <span>Digital Solutions</span>
              <br />
              That Solve Real Problems.
            </h1>

            <p className="hero-description">
              I'm a developer with a background in Computer Science and
              Management, passionate about building practical web applications
              and solving real-world problems through technology. I work with
              React, JavaScript, Node.js, Express, and MongoDB to transform
              ideas into functional digital products.
            </p>

            <div className="hero-buttons">
              <a href="#projects" className="primary-button">
                Explore My Projects →
              </a>

              <a href="#contact" className="secondary-button">
                Let's Connect
              </a>

              <a
                href="/cv/Natinael-Assefa-CV.pdf"
                download
                className="primary-button"
              >
                Download CV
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
               src="/images/profile.png"
                alt="Natinael Assefa"
                className="profile-image"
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
                liveDemo={project.liveDemo}
                image={project.image}
                featured={project.featured}
              />
            ))}
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="content-section contact-section">
          <p className="section-label">LET'S CONNECT</p>

          <h2>Let's Work Together</h2>

          <p>
            Have a project, job opportunity, or collaboration in mind? Send me a
            message. I'd love to hear from you.
          </p>

          <ContactForm />
        </section>
      </main>

      <footer>
        <p>© 2026 Natinael Assefa. All rights reserved.</p>
      </footer>
    </>
  );
}

export default App;
