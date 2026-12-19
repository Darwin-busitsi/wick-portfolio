
import { Award, BookOpen, Code2 } from "lucide-react";
import "./Certifications.css";

const learningAreas = [
  {
    icon: <Code2 size={22} />,
    title: "Web Development",
    description:
      "Building practical projects using HTML, CSS, JavaScript, and React.",
    status: "PRACTICAL LEARNING",
  },
  {
    icon: <BookOpen size={22} />,
    title: "IT Support",
    description:
      "Developing practical skills in troubleshooting, operating systems, hardware, and networking.",
    status: "CONTINUOUS LEARNING",
  },
];

function Certifications() {
  return (
    <section id="certifications" className="section certifications">
      <div className="container">
        <div className="certifications-header">
          <p className="section-label">GROWTH & DEVELOPMENT</p>
          <h2 className="section-heading">
            Certifications & <span className="accent">learning</span>
          </h2>
          <p className="section-subtitle">
            Continuously developing my technical knowledge through practical
            learning and hands-on projects.
          </p>
        </div>

        <div className="learning-grid">
          {learningAreas.map((area) => (
            <article className="learning-card" key={area.title}>
              <div className="learning-icon">{area.icon}</div>

              <span className="learning-status">{area.status}</span>

              <h3>{area.title}</h3>
              <p>{area.description}</p>
            </article>
          ))}
        </div>

        <div className="certifications-note">
          <Award size={20} />
          <p>
            Professional certifications will be added here as they are
            completed.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Certifications;
