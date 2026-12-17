
import {
  Monitor,
  Code2,
  Database,
  Wrench,
  GitBranch,
} from "lucide-react";
import "./Skills.css";

const skillGroups = [
  {
    title: "IT Support",
    description: "Technical support and troubleshooting",
    icon: Monitor,
    skills: [
      "Windows",
      "Linux",
      "Hardware Troubleshooting",
      "Software Installation",
      "Printer Configuration",
      "Network Troubleshooting",
      "User Support",
      "Zabbix",
      "Spiceworks",
    ],
  },
  {
    title: "Web Development",
    description: "Building and styling web experiences",
    icon: Code2,
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "React (Learning)",
    ],
  },
  {
    title: "Databases",
    description: "Working with data and database tools",
    icon: Database,
    skills: [
      "MySQL",
      "phpMyAdmin",
      "XAMPP",
    ],
  },
  {
    title: "Tools & Workflow",
    description: "Development and version control",
    icon: GitBranch,
    skills: [
      "Git",
      "GitHub",
      "VS Code",
      "Linux Terminal",
    ],
  },
];

function Skills() {
  return (
    <section id="skills" className="section skills">
      <div className="container">
        <div className="skills-header">
          <p className="section-label">WHAT I WORK WITH</p>
          <h2 className="section-heading">
            Technical <span className="accent">skills</span>
          </h2>
          <p className="section-subtitle">
            Tools and technologies I've used through practical experience,
            personal projects, and continuous learning.
          </p>
        </div>

        <div className="skills-grid">
          {skillGroups.map((group) => {
            const Icon = group.icon;

            return (
              <article className="skill-card" key={group.title}>
                <div className="skill-card-heading">
                  <div className="skill-icon">
                    <Icon size={22} />
                  </div>

                  <div>
                    <h3>{group.title}</h3>
                    <p>{group.description}</p>
                  </div>
                </div>

                <div className="skill-tags">
                  {group.skills.map((skill) => (
                    <span className="skill-tag" key={skill}>
                      {skill}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Skills;
