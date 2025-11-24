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
import { FaFileDownload } from "react-icons/fa";
import { FaArrowAltCircleRight, FaArrowCircleDown } from "react-icons/fa";

import { experiences } from "../data/experiences";

const LifeAtWork = () => {
  const profilePhotoUrl = "/profile.jpeg";
  const [expandedCompany, setExpandedCompany] = useState(null);
  const [showJourneyModal, setShowJourneyModal] = useState(false);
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
            href="/resume.pdf"
            download="Anusha_Shetty_Resume.pdf"
            className="download-resume-btn"
          >
            <span className="btn-icon">
              <FaFileDownload />
            </span>{" "}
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
                {/* {experiences[0].timeline.map((item, index) => (
                  <div key={index} className="timeline-item">
                    <div className="timeline-dot"></div>
                    <div className="timeline-content">
                      <div className="timeline-date">{item.date}</div>
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                    </div>
                  </div>
                ))} */}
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

      {/* Stats Dashboard */}
    </div>
  );
};

export default LifeAtWork;
