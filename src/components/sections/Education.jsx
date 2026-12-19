
import { GraduationCap, CalendarDays, MapPin } from "lucide-react";
import "./Education.css";

function Education() {
  return (
    <section id="education" className="section education">
      <div className="container">
        <div className="education-header">
          <p className="section-label">ACADEMIC BACKGROUND</p>
          <h2 className="section-heading">
            My <span className="accent">education</span>
          </h2>
        </div>

        <div className="education-card">
          <div className="education-icon">
            <GraduationCap size={28} />
          </div>

          <div className="education-content">
            <span className="education-type">DIPLOMA</span>
            <h3>Diploma in Computer Science</h3>
            <h4>Kitale National Polytechnic</h4>

            <div className="education-meta">
              <span>
                <CalendarDays size={15} />
                February 2023 – December 2025
              </span>

              <span>
                <MapPin size={15} />
                Kitale, Kenya
              </span>
            </div>

            <p>
              Completed the Diploma in Computer Science programme,
              developing an academic foundation in computing, software,
              and information technology.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Education;
