import { useState } from "react";
import "./Research.css";

import { MdArticle, MdScience, MdRocketLaunch } from "react-icons/md";
import { BsFillJournalBookmarkFill } from "react-icons/bs";
import { GoDotFill } from "react-icons/go";
import { FaArrowUpRightFromSquare, FaArrowRight } from "react-icons/fa6";
import { SlCalender, SlMagnifier } from "react-icons/sl";
import { RxCross2 } from "react-icons/rx";

import { publishedPaper, researchTopics } from "../data/researches";

function Research() {
  const [selectedResearch, setSelectedResearch] = useState(null);
  const [activeFilter, setActiveFilter] = useState("All");

  const categories = [
    "All",
    "GenAI Frameworks",
    "Automation Tools",
    "Computer Vision",
    "Cloud AI/ Remote AI",
  ];

  const filteredResearch =
    activeFilter === "All"
      ? researchTopics
      : researchTopics.filter((topic) => topic.category === activeFilter);

  const openModal = (research) => {
    setSelectedResearch(research);
  };

  const closeModal = () => {
    setSelectedResearch(null);
  };

  return (
    <div className="research-container">
      <div className="research-hero">
        <h1 className="research-title">Research & Exploration</h1>
        <p className="research-subtitle">
          Continuous learning and experimentation with emerging AI technologies
        </p>
        <div className="research-stats">
          <div className="stat-item">
            <span className="stat-number">1</span>
            <span className="stat-label">Published Paper</span>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-item">
            <span className="stat-number">{researchTopics.length}</span>
            <span className="stat-label">Explorations</span>
          </div>
        </div>
      </div>

      <div className="published-section">
        <h2 className="section-title">
          <div className="title-icon">
            <MdArticle />
          </div>
          Published Research Paper
        </h2>

        <div className="paper-card">
          <div className="paper-header">
            <div className="paper-badge">Published</div>
          </div>
          <h3 className="paper-title">{publishedPaper.title}</h3>
          <p className="paper-authors">
            <strong>{publishedPaper.authors[0]}</strong>
            {publishedPaper.authors.length > 1 &&
              `, ${publishedPaper.authors.slice(1).join(", ")}`}
          </p>
          <div className="paper-highlights">
            <h4>Key Findings</h4>
            <ul>
              {publishedPaper.keyFindings.map((finding, index) => (
                <li key={index}>{finding}</li>
              ))}
            </ul>
          </div>

          <div className="publications-list">
            <h4 className="publications-title">
              <span className="journal-icon">
                <BsFillJournalBookmarkFill />
              </span>
              Published In:
            </h4>
            {publishedPaper.publications.map((pub, index) => (
              <div key={index} className="publication-item">
                <div className="publication-info">
                  <span className="publication-venue">{pub.venue}</span>
                  <span className="publication-year">({pub.year})</span>
                  {pub.section && (
                    <span className="publication-section">
                      <GoDotFill />
                      {pub.section}
                    </span>
                  )}
                </div>
                <a
                  href={pub.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="publication-link"
                >
                  View <FaArrowUpRightFromSquare />
                </a>
              </div>
            ))}
          </div>
          <div className="paper-tools">
            {publishedPaper.tools.map((tool, index) => (
              <span key={index} className="tool-tag">
                {tool}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="tech-research-section">
        <h2 className="section-title">
          <div className="title-icon">
            <MdScience />
          </div>
          Technology Research & Explorations
        </h2>

        <div className="filter-section">
          {categories.map((category) => (
            <button
              key={category}
              className={`filter-btn ${
                activeFilter === category ? "active" : ""
              }`}
              onClick={() => setActiveFilter(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="research-grid">
          {filteredResearch.map((topic) => (
            <div key={topic.id} className="research-card">
              <div className="research-card-header">
                <span
                  className={`status-badge status-${topic.status
                    .toLowerCase()
                    .replace(/ /g, "-")}`}
                >
                  {topic.status}
                </span>
                <span className="category-badge">{topic.category}</span>
              </div>
              <h3 className="research-card-title">{topic.title}</h3>
              <p className="research-period">
                <span className="period-icon">
                  <SlCalender />
                </span>
                {topic.period}
              </p>
              <p className="research-motivation">{topic.motivation}</p>

              {/* <div className="research-tech-tags">
                {topic.technologies.slice(0, 3).map((tech, index) => (
                  <span key={index} className="tech-tag-small">
                    {tech}
                  </span>
                ))}
                {topic.technologies.length > 3 && (
                  <span className="tech-tag-small more">
                    +{topic.technologies.length - 3}
                  </span>
                )}
              </div> */}
              <button
                className="research-details-btn"
                onClick={() => openModal(topic)}
              >
                Explore Research
                <span className="btn-arrow">
                  <FaArrowRight />
                </span>
              </button>
            </div>
          ))}
        </div>
      </div>
      {filteredResearch.length === 0 && (
        <div className="empty-state">
          <div className="empty-icon">
            <SlMagnifier />
          </div>
          <p>Will be uploading details soon!!</p>
        </div>
      )}
      {selectedResearch && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <h2 className="modal-title">{selectedResearch.title}</h2>
                <div className="modal-meta">
                  <span
                    className={`status-badge status-${selectedResearch.status
                      .toLowerCase()
                      .replace(/ /g, "-")}`}
                  >
                    {selectedResearch.status}
                  </span>
                  <span className="modal-period">
                    {selectedResearch.period}
                  </span>
                </div>
              </div>
              <button className="modal-close" onClick={closeModal}>
                {/* <RxCross2 /> */}✘
              </button>
            </div>

            <div className="modal-body">
              <div className="modal-section">
                <h3>Research Motivation</h3>
                <p>{selectedResearch.motivation}</p>
              </div>

              <div className="modal-section">
                <h3>Key Learnings</h3>
                <ul className="learnings-list">
                  {selectedResearch.keyLearnings.map((learning, index) => (
                    <li key={index}>{learning}</li>
                  ))}
                </ul>
              </div>

              <div className="modal-section">
                <h3>Practical Applications</h3>
                <ul className="applications-list">
                  {selectedResearch.applications.map((app, index) => (
                    <li key={index}>{app}</li>
                  ))}
                </ul>
              </div>

              {/* <div className="modal-section">
                <h3>Technologies and Tools</h3>
                <div className="modal-tech-grid">
                  {selectedResearch.technologies.map((tech, index) => (
                    <span key={index} className="modal-tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </div> */}

              <div className="modal-section">
                <h3>Learning Resources</h3>
                <ul className="resources-list">
                  {selectedResearch.resources.map((resource, index) => (
                    <li key={index}>
                      <a href={resource} target="_blank">
                        {resource}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {selectedResearch.relatedProjects.length > 0 && (
                <div className="modal-section">
                  <h3>Related Projects</h3>
                  <div className="related-projects">
                    {selectedResearch.relatedProjects.map((project, index) => (
                      <span key={index} className="project-pill">
                        <MdRocketLaunch /> {project}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Research;
