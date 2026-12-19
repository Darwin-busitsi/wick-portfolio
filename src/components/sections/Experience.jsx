
import { BriefcaseBusiness, CalendarDays, MapPin } from "lucide-react";
import "./Experience.css";

const responsibilities = [
  "Troubleshot computer hardware and software issues.",
  "Installed operating systems and software applications.",
  "Configured printers and assisted employees with technical issues.",
  "Provided basic network and internet troubleshooting.",
  "Assisted with user accounts and password-related issues.",
  "Performed routine hardware maintenance.",
  "Worked with Zabbix for network monitoring exposure.",
  "Helped maintain biometric access and clock-in systems.",
];

function Experience() {
  return (
    <section id="experience" className="section experience">
      <div className="container">
        <div className="experience-header">
          <p className="section-label">MY PROFESSIONAL JOURNEY</p>
          <h2 className="section-heading">
            Work <span className="accent">experience</span>
          </h2>
          <p className="section-subtitle">
            Practical experience gained through hands-on IT support work.
          </p>
        </div>

        <div className="timeline">
          <article className="timeline-item">
            <div className="timeline-marker">
              <BriefcaseBusiness size={20} />
            </div>

            <div className="experience-card">
              <div className="experience-card-top">
                <div>
                  <span className="experience-type">IT SUPPORT ATTACHMENT</span>
                  <h3>IT Support Intern</h3>
                  <h4>AIM Air International</h4>
                </div>

                <span className="experience-date">
                  <CalendarDays size={15} />
                  Oct 2024 – Jan 2025
                </span>
              </div>

              <p className="experience-location">
                <MapPin size={15} />
                Wilson Airport, Nairobi, Kenya
              </p>

              <p className="experience-summary">
                Gained practical experience supporting day-to-day IT
                operations, troubleshooting technical issues, and helping
                employees maintain reliable access to IT systems.
              </p>

              <h5>Responsibilities and exposure</h5>

              <ul className="responsibility-list">
                {responsibilities.map((item) => (
                  <li key={item}>
                    <span className="responsibility-dot" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

export default Experience;
