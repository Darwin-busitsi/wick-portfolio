
import { Code2, ArrowUp } from "lucide-react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-content">
          <a href="#home" className="footer-logo">
            WICK<span>.</span>
          </a>

          <p className="footer-text">
            Building, learning, and growing one step at a time.
          </p>

          <div className="footer-links">
            <a
              href="https://github.com/Darwin-busitsi"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <Code2 size={19} />
            </a>

            <a href="#home" aria-label="Back to top">
              <ArrowUp size={19} />
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} WICK DWITH. All rights reserved.
          </p>

          <p>Designed & built with React.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
