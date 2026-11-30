
import React, { useState } from "react";
import {
  Code2,
  Mail,
  ArrowUpRight,
  Database,
  BrainCircuit,
  BarChart3,
  X
} from "lucide-react";

const projects = [
  {
    title: "Early Sepsis Prediction",
    category: "MACHINE LEARNING",
    description:
      "A real-time alert and visualization system for early sepsis risk prediction using patient vital signs.",
    tools: ["Python", "Machine Learning", "ESP32", "Sensors"]
  },
  {
    title: "Smoke and Fire Detection",
    category: "DEEP LEARNING",
    description:
      "An intelligent detection system using the YOLO model to identify smoke and fire.",
    tools: ["Python", "YOLO", "Deep Learning", "Computer Vision"]
  },
  {
    title: "Data Analysis & Visualization",
    category: "DATA ANALYTICS",
    description:
      "Analysing datasets, finding patterns and presenting meaningful insights through visualizations.",
    tools: ["Python", "SQL", "Excel", "Power BI"]
  }
];

const skillGroups = [
  {
    title: "Programming",
    icon: <Code2 />,
    skills: ["Python", "SQL", "Java", "JavaScript"]
  },
  {
    title: "Data Analytics",
    icon: <BarChart3 />,
    skills: ["Excel", "Power BI", "Tableau", "Data Visualization"]
  },
  {
    title: "Machine Learning",
    icon: <BrainCircuit />,
    skills: ["Scikit-learn", "TensorFlow", "Keras", "YOLO"]
  },
  {
    title: "Data Tools",
    icon: <Database />,
    skills: ["Pandas", "NumPy", "Matplotlib", "Scikit-learn"]
  }
];

function App() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main>
      <nav className="navbar">
        <a href="#home" className="logo">
          K<span>.</span> DATAVERSE
        </a>

        <button
          className="menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X /> : "☰"}
        </button>

        <div className={`nav-links ${menuOpen ? "open" : ""}`}>
          {["About", "Skills", "Projects", "Education", "Contact"].map(item => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
            >
              {item}
            </a>
          ))}
        </div>
      </nav>

      <section className="hero" id="home">
        <div className="hero-content">
          <p className="eyebrow">HELLO, WORLD! I'M</p>
          <h1>KANDHAVELU<span>.</span></h1>
          <h2>Data Science Graduate</h2>
          <h3>Turning data into meaningful insights.</h3>

          <p className="description">
            I am passionate about Data Analytics, Machine Learning
            and exploring how technology can solve real-world problems.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="primary-btn">
              Explore My Projects <ArrowUpRight />
            </a>
            <a href="#contact" className="outline-btn">
              Contact Me
            </a>
          </div>

          <div className="socials">
            <a
              href="https://github.com/YOUR_USERNAME"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <Code2 />
            </a>
            <a
              href="https://linkedin.com/in/YOUR_USERNAME"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <Code2 />
            </a>
            <a href="mailto:YOUR_EMAIL@gmail.com" aria-label="Email">
              <Mail />
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="orbit orbit-one"></div>
          <div className="orbit orbit-two"></div>

          <div className="data-circle">
            <Database size={65} />
            <span>DATA SCIENCE</span>
          </div>

          <div className="floating-tag tag-one">Python</div>
          <div className="floating-tag tag-two">Machine Learning</div>
          <div className="floating-tag tag-three">Analytics</div>
        </div>
      </section>

      <section className="section" id="about">
        <p className="eyebrow">01 / INTRODUCTION</p>
        <h2>About <span>Me</span></h2>

        <div className="about-card">
          <h3>Curious mind. Analytical thinking. Continuous learning.</h3>
          <p>
            I have completed my Master's degree in Data Science from
            Nehru Arts and Science College, Coimbatore. I am interested
            in data analytics, machine learning and solving real-world
            problems using data.
          </p>
          <p>
            I enjoy exploring datasets, developing predictive models
            and learning new technologies to improve my technical skills.
          </p>
        </div>
      </section>

      <section className="section" id="skills">
        <p className="eyebrow">02 / MY TOOLKIT</p>
        <h2>Technical <span>Skills</span></h2>

        <div className="skills-grid">
          {skillGroups.map(group => (
            <div className="skill-card" key={group.title}>
              <div className="skill-icon">{group.icon}</div>
              <h3>{group.title}</h3>

              <div className="tags">
                {group.skills.map(skill => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section" id="projects">
        <p className="eyebrow">03 / MY WORK</p>
        <h2>Featured <span>Projects</span></h2>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <article className="project-card" key={project.title}>
              <div className="project-art">
                <span>0{index + 1}</span>
                <BrainCircuit size={55} />
                <small>{project.category}</small>
              </div>

              <div className="project-content">
                <h3>{project.title}</h3>
                <p>{project.description}</p>

                <div className="tags">
                  {project.tools.map(tool => (
                    <span key={tool}>{tool}</span>
                  ))}
                </div>

                <button onClick={() => setSelectedProject(project)}>
                  View Details <ArrowUpRight size={17} />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section" id="education">
        <p className="eyebrow">04 / MY JOURNEY</p>
        <h2>Education & <span>Certifications</span></h2>

        <div className="education-card">
          <p className="eyebrow">2024 – 2026</p>
          <h3>Master of Science – Data Science</h3>
          <p>Nehru Arts and Science College, Coimbatore</p>
        </div>

        <div className="education-card">
          <h3>Certifications</h3>
          <ul>
            <li>Data Science & Analytics – HP LIFE</li>
            <li>
              Career Essentials in Data Analysis – Microsoft & LinkedIn Learning
            </li>
            <li>
              Data Analytics and Visualization Using Python – Udemy
            </li>
          </ul>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <p className="eyebrow">05 / LET'S CONNECT</p>
        <h2>Let's create something <span>meaningful.</span></h2>
        <p>Open to opportunities in Data Analytics and Data Science.</p>

        <a href="mailto:YOUR_EMAIL@gmail.com" className="primary-btn">
          Get in Touch <Mail />
        </a>

        <div className="socials">
          <a
            href="https://github.com/YOUR_USERNAME"
            target="_blank"
            rel="noreferrer"
          >
            <Code2 /> GitHub
          </a>
          <a
            href="https://linkedin.com/in/YOUR_USERNAME"
            target="_blank"
            rel="noreferrer"
          >
            <Code2 /> LinkedIn
          </a>
        </div>
      </section>

      <footer>
        <strong>K. DATAVERSE</strong>
        <p>Designed with curiosity. Powered by data.</p>
        <p>© {new Date().getFullYear()} Kandhavelu</p>
      </footer>

      {selectedProject && (
        <div
          className="modal-overlay"
          onClick={() => setSelectedProject(null)}
        >
          <div className="modal" onClick={e => e.stopPropagation()}>
            <button
              className="close-button"
              onClick={() => setSelectedProject(null)}
            >
              <X />
            </button>

            <p className="eyebrow">{selectedProject.category}</p>
            <h2>{selectedProject.title}</h2>
            <p>{selectedProject.description}</p>

            <h4>Technologies used</h4>
            <div className="tags">
              {selectedProject.tools.map(tool => (
                <span key={tool}>{tool}</span>
              ))}
            </div>

            <p>Add your GitHub project link and screenshots here.</p>
          </div>
        </div>
      )}
    </main>
  );
}

export default App;
