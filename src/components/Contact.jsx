import { useState } from "react";
import "./Contact.css";
import { MdContactMail, MdSend, MdMarkEmailRead } from "react-icons/md";
import { FaArrowRight } from "react-icons/fa";
import { FaLinkedin, FaGithub, FaLocationDot } from "react-icons/fa6";
import { TiTick } from "react-icons/ti";
import { RxCross2 } from "react-icons/rx";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    //Web3Forms API Endpoint
    const formDataToSend = new FormData();
    formDataToSend.append(
      "access_key",
      import.meta.env.VITE_WEB3FORMS_ACCESS_KEY
    );
    formDataToSend.append("name", formData.name);
    formDataToSend.append("email", formData.email);
    formDataToSend.append("subject", formData.subject);
    formDataToSend.append("message", formData.message);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formDataToSend,
      });

      const data = await response.json();

      if (data.success) {
        setSubmitStatus("success");
        setFormData({ name: "", email: "", subject: "", message: "" });
        setTimeout(() => setSubmitStatus(null), 5000);
      } else {
        setSubmitStatus("error");
        setTimeout(() => setSubmitStatus(null), 5000);
      }
    } catch (error) {
      console.error("Error submitting form: ", error);
      setSubmitStatus("error");
      setTimeout(() => setSubmitStatus(null), 5000);
    } finally {
      setIsSubmitting(false);
    }
  };
  return (
    <div className="contact-container">
      <div className="contact-hero">
        <h1 className="contact-title">
          <span className="gradient-text">Let's Connect</span>
        </h1>
        <p className="contact-subtitle">
          I'm always open to discussing new projects, creative ideas, or
          opportunities to be part of your vision.
        </p>
      </div>

      <div className="contact-content">
        {/* Contact Info Cards*/}
        <div className="contact-info-section">
          <h2 className="section-title">
            <div className="title-icon">
              <MdContactMail />
            </div>
            Get In Touch
          </h2>

          <div className="contact-cards">
            <a
              href="mailto:shettyanusha1601@gmail.com"
              className="contact-card"
            >
              <div className="contact-icon">
                <MdMarkEmailRead />
              </div>
              <h3>Email</h3>
              <p>shettyanusha1601@gmail.com</p>
              <span className="contact-link">
                Send a message <FaArrowRight />
              </span>
            </a>

            <a
              href="https://www.linkedin.com/in/anusha-shetty-849868176/"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-card"
            >
              <div className="contact-icon">
                <FaLinkedin />
              </div>
              <h3>LinkedIn</h3>
              <p> Connect professionally</p>
              <span className="contact-link">
                View Profile <FaArrowRight />
              </span>
            </a>

            <a
              href="https://github.com/Anusha-Shetty16"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-card"
            >
              <div className="contact-icon">
                <FaGithub />
              </div>
              <h3>Github</h3>
              <p>Check out my code</p>
              <span className="contact-link">
                View Repos <FaArrowRight />
              </span>
            </a>

            <div className="contact-card">
              <div className="contact-icon">
                <FaLocationDot />
              </div>
              <h3>Location</h3>
              <p>Banglore, India</p>
              <span className="contact-link">Available for remote work</span>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="contact-form-section">
          <h2 className="section-title">
            <div className="title-icon">
              <MdSend />
            </div>
            Want to send a message?
          </h2>

          <form onSubmit={handleSubmit} className="contact-form">
            <div className="form-group">
              <label htmlFor="name">Your Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="John Doe"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Your Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="john@example.com"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="subject">Subject</label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="Project Collaboration"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell me about your project or idea..."
                rows="6"
                required
              ></textarea>
            </div>
            <button
              type="submit"
              className="submit-btn"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <span className="spinner"></span>Sending...
                </>
              ) : (
                <>
                  Send Message
                  <span className="btn-arrow">
                    <FaArrowRight />
                  </span>
                </>
              )}
            </button>

            {submitStatus === "success" && (
              <div className="success-message">
                <TiTick /> Message sent successfully! I'll get back to you soon.
              </div>
            )}

            {submitStatus === "error" && (
              <div className="error-message">
                <RxCross2 /> Failed to send message. Please try again or email
                directly.
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}

export default Contact;
