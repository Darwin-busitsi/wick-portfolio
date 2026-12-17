
import { ArrowUpRight, Database, Clock3 } from "lucide-react";
import "./Projects.css";

const projects = [
  {
    number: "01",
    title: "Cafeteria Management System",
    category: "Web Application",
    status: "Functional project",
    description:
      "A management system designed to organize cafeteria operations, including student records, food sales, inventory, and administrative activities.",
    features: [
      "Student records management",
      "Food sales and inventory",
      "User login and role-based access",
      "Reports and order management",
    ],
    technologies: ["PHP", "MySQL", "HTML", "CSS", "JavaScript", "XAMPP"],
    icon: Database,
  },
  {
    number: "02",
    title: "FocusFlow",
    category: "Productivity Application",
    status: "In progress",
    description:
      "A productivity project focused on building consistency through hourly activity tracking, daily targets, and progress monitoring.",
    features: [
      "Hourly activity logging",
      "Daily goal tracking",
      "Progress monitoring",
      "A simple, focused workflow",
    ],
    technologies: ["JavaScript", "HTML", "CSS"],
    icon: Clock3,
  },
];

function Projects() {
  return (
    <section id="projects" className="section projects">
      <div className="container">
        <div className="projects-header">
          <p className="section-label">SELECTED WORK</p>
          <h2 className="section-heading">
            Projects I've <span className="accent">worked on</span>
          </h2>
          <p className="section-subtitle">
            A selection of practical projects that reflect my learning,
            problem-solving, and development experience.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => {
            const Icon = project.icon;

            return (
              <article className="project-card" key={project.number}>
                <div className="project-top">
                  <span className="project-number">{project.number}</span>
                  <span className="project-status">
                    {project.status}
                  </span>
                </div>

                <div className="project-icon">
                  <Icon size={26} />
                </div>

                <p className="project-category">{project.category}</p>
                <h3>{project.title}</h3>
                <p className="project-description">
                  {project.description}
                </p>

                <div className="project-features">
                  <h4>Key features</h4>
                  <ul>
                    {project.features.map((feature) => (
                      <li key={feature}>
                        <span className="feature-dot" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="project-technologies">
                  {project.technologies.map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </div>

                <div className="project-footer">
                  <span>Project overview</span>
                  <ArrowUpRight size={18} />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Projects;
