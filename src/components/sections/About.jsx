
import "./About.css";

function About() {
  return (
    <section id="about" className="section about">
      <div className="container about-container">
        <div className="about-heading">
          <p className="section-label">GET TO KNOW ME</p>
          <h2 className="section-heading">
            About <span className="accent">me</span>
          </h2>
        </div>

        <div className="about-content">
          <div className="about-text">
            <p>
              I'm Darwin, a Computer Science diploma holder with a practical
              foundation in IT support and a growing interest in web
              development.
            </p>

            <p>
              During my IT support attachment at AIM Air International,
              I gained hands-on experience troubleshooting computers,
              installing software, configuring printers, assisting users,
              and resolving network-related issues.
            </p>

            <p>
              I'm continuously developing my technical skills through
              personal projects and hands-on learning. My goal is to
              contribute to a team, solve real technical problems, and
              keep growing as an IT professional.
            </p>
          </div>

          <div className="about-highlights">
            <div className="about-highlight">
              <span className="highlight-number">01</span>
              <div>
                <h3>IT Support</h3>
                <p>Technical troubleshooting and user assistance</p>
              </div>
            </div>

            <div className="about-highlight">
              <span className="highlight-number">02</span>
              <div>
                <h3>Web Development</h3>
                <p>Building projects while learning modern technologies</p>
              </div>
            </div>

            <div className="about-highlight">
              <span className="highlight-number">03</span>
              <div>
                <h3>Continuous Learning</h3>
                <p>Improving through practice and hands-on experience</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
