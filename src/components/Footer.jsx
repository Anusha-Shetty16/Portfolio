import React from "react";
import "./Footer.css";
import { FaGithubSquare } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa6";
import { MdMarkEmailRead } from "react-icons/md";
import { IoLocation } from "react-icons/io5";

function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3 className="footer-logo">Anusha Shetty</h3>
          <p className="footer-description">
            Senior Software Engineer specializing in GenAI, building intelligent
            solutions that transforms possibility into reality.
          </p>
          <div className="footer-social">
            <a
              href="https://github.com/Anusha-Shetty16"
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
              aria-label="Github"
            >
              <svg viewBox="0 0 24 24" fill="currentColor">
                <FaGithubSquare size={26} />
              </svg>
            </a>
            <a
              href="https://www.linkedin.com/in/anusha-shetty-849868176/"
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
              aria-label="LinkedIn"
            >
              <svg viewBox="0 0 24 24" fill="currentColor">
                <FaLinkedin size={26} />
              </svg>
            </a>
            <a
              href="mailto:shettyanusha1601@gmail.com"
              aria-label="Email"
              className="social-link"
            >
              <svg viewBox="0 0 24 24" fill="currentColor">
                <MdMarkEmailRead size={26} />
              </svg>
            </a>
          </div>
        </div>

        <div className="footer-section">
          <h4 className="footer-heading">Quick Links</h4>
          <div className="footer-links">
            <li>
              <a href="#life" className="footer-link">
                Life At Work
              </a>
            </li>
            <li>
              <a href="#projects" className="footer-link">
                Projects
              </a>
            </li>
            <li>
              <a href="#research" className="footer-link">
                Research
              </a>
            </li>
            <li>
              <a href="#contact" className="footer-link">
                Contact
              </a>
            </li>
          </div>
        </div>
        {/* Contact Info */}
        <div className="footer-section">
          <h4 className="footer-heading">Contact</h4>
          <ul className="footer-contact">
            <li>
              <span className="contact-icon">
                <MdMarkEmailRead size={20} />
              </span>
              <span href="mailto:shettyanusha1601@gmail.com">
                shettyanusha1601@gmail.com
              </span>
            </li>
            <li>
              <span className="contact-icon">
                <IoLocation size={20} />
              </span>
              <span>Banglore, India</span>
            </li>
          </ul>
        </div>

        {/* Skill Summary */}
        <div className="footer-section">
          <h4 className="footer-heading">Expertise</h4>
          <div className="footer-tags">
            <span className="footer-tag">Python</span>
            <span className="footer-tag">GenAI</span>
            <span className="footer-tag">LangChain</span>
            <span className="footer-tag">LangGraph</span>
            <span className="footer-tag">Prompt Engineering</span>
            <span className="footer-tag">Multi-Agentic Frameworks</span>
            <span className="footer-tag">SQL</span>
            <span className="footer-tag">MCP</span>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom">
        <p className="copyright">
          © {currentYear} Anusha Shetty. All rights reserved.
        </p>
        <p className="footer-tagline">
          {" "}
          Built with <span className="heart">❤️</span> using React & Vite{" "}
        </p>
      </div>
    </footer>
  );
}

export default Footer;
