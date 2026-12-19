
import {
  Mail,
  Code2,
  BriefcaseBusiness,
  ArrowUpRight,
  MessageCircle,
} from "lucide-react";
import "./Contact.css";

const contactMethods = [
  {
    icon: <Mail size={21} />,
    title: "Email",
    detail: "busitsidarwin@gmail.com",
    link: "mailto:busitsidarwin@gmail.com",
  },
  {
icon: <Code2 size={21} />,
    title: "GitHub",
    detail: "Explore my projects",
    link: "https://github.com/Darwin-busitsi",
  },
];

function Contact() {
  return (
    <section id="contact" className="section contact">
      <div className="container">
        <div className="contact-header">
          <p className="section-label">GET IN TOUCH</p>
          <h2 className="section-heading">
            Let's work <span className="accent">together.</span>
          </h2>
          <p className="section-subtitle">
            I'm open to opportunities in IT support, web development,
            and other technology-related roles. Feel free to reach out.
          </p>
        </div>

        <div className="contact-content">
          <div className="contact-message">
            <div className="contact-message-icon">
              <MessageCircle size={28} />
            </div>

            <h3>Have an opportunity or a project in mind?</h3>

            <p>
              Whether you're looking for technical support, a developer
              in the making, or simply want to connect, I'd be glad
              to hear from you.
            </p>

            <a
              href="mailto:busitsidarwin@gmail.com"
              className="contact-primary-button"
            >
              Send me an email
              <ArrowUpRight size={18} />
            </a>
          </div>

          <div className="contact-methods">
            {contactMethods.map((method) => (
              <a
                href={method.link}
                className="contact-method"
                key={method.title}
                target={method.title === "GitHub" ? "_blank" : undefined}
                rel={method.title === "GitHub" ? "noreferrer" : undefined}
              >
                <div className="contact-method-icon">
                  {method.icon}
                </div>

                <div className="contact-method-info">
                  <span>{method.title}</span>
                  <strong>{method.detail}</strong>
                </div>

                <ArrowUpRight size={18} className="contact-arrow" />
              </a>
            ))}

            <div className="contact-method contact-method-disabled">
              <div className="contact-method-icon">
  <BriefcaseBusiness size={21} />
</div>

              <div className="contact-method-info">
                <span>LinkedIn</span>
                <strong>Profile link coming soon</strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
