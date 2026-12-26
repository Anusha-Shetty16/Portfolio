import React from "react";
import "./LifeAtWork.css";
import { useState } from "react";
import {
  MdWork,
  MdBarChart,
  MdEmojiEvents,
  MdComputer,
  MdSchool,
  MdCardMembership,
  MdAutoAwesome,
} from "react-icons/md";
import {
  FaFileDownload,
  FaLightbulb,
  FaPaintBrush,
  FaArrowAltCircleRight,
  FaArrowCircleDown,
  FaQuestion,
} from "react-icons/fa";
import { IoRocket } from "react-icons/io5";
import { RiAwardFill } from "react-icons/ri";
import { FaBook } from "react-icons/fa6";
import { BiSolidPlaneAlt } from "react-icons/bi";
import { GiCoffeeCup } from "react-icons/gi";
import { PiCertificateFill } from "react-icons/pi";
import { TiTick } from "react-icons/ti";

import {
  experiences,
  poc_completed,
  no_of_technologies,
  awards,
  award_list,
  skills,
  education,
  certifications,
} from "../data/experiences";
// import { books } from "../data/books";

const LifeAtWork = () => {
  // const profilePhotoUrl = "/profile.jpeg";
  const profilePhotoUrl = `${import.meta.env.BASE_URL}profile.jpeg`;

  const [expandedCompany, setExpandedCompany] = useState(null);
  const [showJourneyModal, setShowJourneyModal] = useState(false);
  // const [showBooksModal, setShowBooksModal] = useState(false);
  const [imageError, setImageError] = useState(false);

  const handleImageError = () => {
    setImageError(true);
  };

  const calculateCompanyDuration = (startDateObj) => {
    const today = new Date();
    const diffTime = Math.abs(today - startDateObj);
    const days = Math.floor(diffTime / (1000 * 60 * 60 * 24));

    let years = today.getFullYear() - startDateObj.getFullYear();
    let months = today.getMonth() - startDateObj.getMonth();
    let daysRem = today.getDate() - startDateObj.getDate();

    if (daysRem < 0) {
      months -= 1;
      const prevMonth = new Date(today.getFullYear(), today.getMonth(), 0);
      daysRem += prevMonth.getDate();
    }
    if (months < 0) {
      years -= 1;
      months += 12;
    }

    return {
      totaldays: days,
      formatted: `${years} years, ${months} months, ${daysRem} days`,
    };
  };

  const toggleCompany = (companyId) => {
    setExpandedCompany(expandedCompany === companyId ? null : companyId);
  };

  return (
    <div className="life-container">
      <div className="profile-card">
        <div className="profile-image-container">
          <div className="profile-image-wrapper">
            {profilePhotoUrl && !imageError ? (
              <img
                src={profilePhotoUrl}
                alt="Anusha Shetty"
                className="profile-image"
                onError={handleImageError}
              />
            ) : (
              <div className="profile-image-placeholder">
                <span>AS</span>
              </div>
            )}
          </div>
        </div>
        <div className="profile-content">
          <h1 className="profile-name">Anusha Shetty</h1>
          <h2 className="profile-role">GenAI Engineer</h2>
          <p className="profile-bio">
            Transforming possibilities into intelligent solutions, one algorithm
            at a time. Passionate about crafting AI experiences that bridge the
            gap between human curiosity and machine intelligence.
          </p>
        </div>
        <div className="profile-sections">
          <a
            // href="/resume.pdf"
            href={`${import.meta.env.BASE_URL}resume.pdf`}
            download="Anusha_Shetty_Resume.pdf"
            className="download-resume-btn"
          >
            <span className="btn-icon">
              <FaFileDownload />
            </span>
            Download Resume
          </a>
        </div>
      </div>

      <div className="motto-section">
        <div className="motto-card">
          <div className="quote-icon">“</div>
          <p className="motto-text">
            Code with purpose, research with passion, innovate without limits
            and collaborate with heart.
          </p>
          <div className="motto-author">- My Engineering Philosophy</div>
        </div>
      </div>

      <div className="experience-section">
        <div className="section-title">
          <div className="title-icon">
            <MdWork />
          </div>
          Professional Experience
        </div>
        <div className="experience-list">
          {experiences.map((exp) => {
            const startDateObj = new Date(exp.startDateObj);
            const duration = calculateCompanyDuration(startDateObj);
            const isExpanded = expandedCompany === exp.id;

            return (
              <div key={exp.id} className="company-experience">
                <div
                  className="company-name"
                  onClick={() => toggleCompany(exp.id)}
                >
                  <div className="company-info">
                    <h3 className="company-name">{exp.company}</h3>
                    <span className="company-dates">
                      ({exp.startDate} - {exp.endDate})
                    </span>
                  </div>
                  <div className="expand-icon">
                    {isExpanded ? (
                      <FaArrowCircleDown />
                    ) : (
                      <FaArrowAltCircleRight />
                    )}
                  </div>
                </div>
                {isExpanded && (
                  <div className="company-details">
                    <div className="duration-info">
                      <div className="duration-item">
                        <span className="duration-label">Total Days:</span>
                        <span className="duration-value">
                          {duration.totaldays} days
                        </span>
                      </div>
                      <div className="duration-item">
                        <span className="duration-label">Duration:</span>
                        <span className="duration-value">
                          {duration.formatted}
                        </span>
                      </div>
                    </div>

                    <button
                      className="view-journey-btn"
                      onClick={() => setShowJourneyModal(true)}
                    >
                      View Journey
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {showJourneyModal && (
        <div
          className="modal-overlay"
          onClick={() => setShowJourneyModal(false)}
        >
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <button
                className="modal-close"
                onClick={() => setShowJourneyModal(false)}
              >
                ×
              </button>
            </div>
            <div className="modal-body">
              <div className="timeline">
                {experiences.map((exp) => (
                  <div key={exp.id} className="experience-section">
                    <h2>{exp.company}</h2>

                    <div className="timeline">
                      {exp.timeline.map((item, index) => (
                        <div key={index} className="timeline-item">
                          <div className="timeline-dot"></div>
                          <div className="timeline-content">
                            <div className="timeline-date">{item.date}</div>
                            <h3>{item.title}</h3>
                            <p>{item.description}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* {showBooksModal && (
        <div className="modal-overlay" onClick={() => setShowBooksModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>My Reading Journey</h3>
              <button
                className="modal-close"
                onClick={() => setShowBooksModal(false)}
              >
                ×
              </button>
            </div>
            <div className="modal-body">
              <div className="books-grid">
                {books.map((book) => (
                  <div key={book.id} className="book-card">
                    <img
                      src={book.cover}
                      alt={book.title}
                      className="book-cover"
                    />
                    <h3 className="book-title">{book.title}</h3>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )} */}

      {/* Stats Dashboard */}
      <div className="stats-section">
        <div className="section-title">
          <div className="title-icon">
            <MdBarChart />
          </div>
          Impact & Metrics
        </div>
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-number">{poc_completed}+</div>
            <div className="stat-label">PoCs Completed</div>
            <div className="stat-icon">
              <IoRocket />
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-number">
              {calculateCompanyDuration(new Date("2022-08-04")).totaldays}+
            </div>
            <div className="stat-label">Days of Innovation</div>
            <div className="stat-icon">
              <FaLightbulb />
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-number">{no_of_technologies}+</div>
            <div className="stat-label">Ongoing Learning Technologies</div>
            <div className="stat-icon">
              <MdAutoAwesome />
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-number">{awards}</div>
            <div className="stat-label">Awards & Recognitions</div>
            <div className="stat-icon">
              <RiAwardFill />
            </div>
          </div>
        </div>
      </div>

      {/* Awards Section */}
      <div className="awards-section">
        <div className="section-title">
          <div className="title-icon">
            <MdEmojiEvents />
          </div>
          Awards & Recognitions
        </div>
        <div className="awards-grid">
          {award_list.map((award) => (
            <div key={award.id} className="award-card">
              <h3 className="award-title">{award.title}</h3>
              <p className="award-description">{award.description}</p>
              <span className="award-company">{award.company}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Skills Section */}
      <div className="skills-section">
        <div className="section-title">
          <div className="title-icon">
            <MdComputer />
          </div>
          Skills & Expertise
        </div>
        <div className="skills-container">
          {skills.map((skill, index) => (
            <div key={index} className="skill-tag">
              {skill}
            </div>
          ))}
        </div>
      </div>

      {/* Education & Certifications Section */}
      <div className="dual-section">
        <div className="education-section">
          <div className="section-title">
            <div className="title-icon">
              <MdSchool />
            </div>
            Education
          </div>
          <div className="education-card">
            {education.map((edu) => (
              <div key={edu.id} className="education-item">
                <h3 className="education-college">
                  <TiTick /> {edu.college}
                </h3>
                <h3 className="education-degree">{edu.degree}</h3>
                <p className="education-years">
                  {edu.startYear} - {edu.endYear}
                </p>
                <span>-----</span>
              </div>
            ))}
          </div>
        </div>

        <div className="certifications-section">
          <div className="section-title">
            <div className="title-icon">
              <PiCertificateFill />
            </div>
            Certifications
          </div>
          <div className="cert-card">
            {certifications.map((cert) => (
              <>
                <div className="cert-badge">
                  <span className="cert-icon">
                    <TiTick />
                  </span>
                </div>
                <div key={cert.id} className="cert-info">
                  <h3 className="cert-title">{cert.title}</h3>
                  <p className="cert-issuer">{cert.issuer}</p>
                  <p className="cert-year">{cert.year}</p>
                </div>
              </>
            ))}
          </div>
        </div>
      </div>
      {/* Fun Personal Section */}
      <div className="personal-section">
        <div className="section-title">
          <div className="title-icon">
            <MdAutoAwesome />
          </div>
          When I'm Not Coding...
        </div>
        <div className="personal-grid">
          <div className="personal-card">
            <div className="personal-icon">
              <FaPaintBrush />
            </div>
            <h3>Sketching</h3>
            <p>Bringing imagination to life on paper</p>
          </div>
          <div className="personal-card reading-card">
            <div className="personal-icon">
              <FaBook />
            </div>
            <h3>Reading books</h3>
            <p>Exploring new worlds and ideas</p>
            {/* <button
              className="library-btn"
              onClick={(e) => {
                e.stopPropagation();
                setShowBooksModal(true);
              }}
              aria-label="Open my book library"
            >
              <FaBook />
            </button> */}
          </div>
          <div className="personal-card">
            <div className="personal-icon">💃</div>
            <h3>Dance</h3>
            <p>Finding rhythm in movement and expression</p>
          </div>
          <div className="personal-card">
            <div className="personal-icon">
              <BiSolidPlaneAlt />
            </div>
            <h3>Travel</h3>
            <p>Discovering cultures and creating memories</p>
          </div>
        </div>

        <div className="fun-facts">
          <div className="fun-fact-card">
            <div className="fun-fact-icon">
              <FaQuestion />
            </div>
            <p className="fun-fact-text">
              <strong>Fun Fact:</strong> I believe the best code is written in
              pairs! Some of my proudest achievements came from collaborative
              pair programming sessions where two minds are merged to solve
              complex problems together.
            </p>
          </div>
          <div className="fun-fact-card">
            <div className="fun-fact-icon">
              <GiCoffeeCup />
            </div>
            <p className="fun-fact-text">
              <strong>Fuel of Choice:</strong> Tea over coffee, always! A warm
              cup of tea is my perfect companion during long coding sessions,
              keeping me refreshed and focused.
            </p>
          </div>
          <div className="fun-fact-card quote-card">
            <div className="fun-fact-icon">“</div>
            <p className="ai-quote">
              The question of whether a computer can think is no more
              interesting than the question of whether a submarine can swim.
            </p>
            <p className="quote-author">- Edsger W. Dijkstra</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LifeAtWork;
