
import { FileText, Download, ArrowUpRight } from "lucide-react";
import "./CV.css";

function CV() {
  return (
    <section id="cv" className="section cv">
      <div className="container">
        <div className="cv-card">
          <div className="cv-content">
            <p className="section-label">WANT TO KNOW MORE?</p>

            <h2 className="section-heading">
              Let's look at my <span className="accent">CV.</span>
            </h2>

            <p className="cv-description">
              My CV provides more details about my education, practical
              experience, technical skills, and projects.
            </p>

            <a
              href="/cv.pdf"
              className="cv-download"
              download
            >
              <Download size={18} />
              Download my CV
              <ArrowUpRight size={17} />
            </a>
          </div>

          <div className="cv-visual">
            <div className="cv-document">
              <FileText size={54} />
              <span>CURRICULUM VITAE</span>
              <div className="cv-document-lines">
                <i />
                <i />
                <i />
                <i />
                <i />
              </div>
              <span className="cv-document-footer">WICK DWITH</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CV;
