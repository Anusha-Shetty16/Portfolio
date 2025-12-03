import { useState, useEffect } from "react";
import "./Projects.css";

import { projects } from "../data/projects";

import { BsRobot } from "react-icons/bs";
import { FaEye, FaTools } from "react-icons/fa";
import { GiLaptop, GiLaurelsTrophy } from "react-icons/gi";
import { FaArrowRight } from "react-icons/fa6";
import { SlMagnifier } from "react-icons/sl";
import { RxCross2 } from "react-icons/rx";
import { GoGraph } from "react-icons/go";
import { TbBarrierBlockFilled } from "react-icons/tb";

function Projects() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [selectedProject]);

  const categories = ["All", "GenAI", "Computer Vision", "Full Stack"];

  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

  const openModal = (project) => {
    setSelectedProject(project);
  };

  const closeModal = () => {
    setSelectedProject(null);
  };

  return (
    <div className="projects-container">
      <div className="projects-hero">
        <h1 className="projects-title">My Projects</h1>
        <p className="projects-subtitle">
          A showcase of innovative solutions and technical excellence
        </p>
        <div className="projects-count">
          <span className="count-number">{projects.length}</span>
          <span className="count-label">Projects Completed</span>
        </div>
      </div>

      <div className="filter-section">
        <div className="filter-buttons">
          {categories.map((category) => (
            <button
              key={category}
              className={`filter-btn ${
                selectedCategory === category ? "active" : ""
              }`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <div className="projects-grid">
        {filteredProjects.map((project) => (
          <div key={project.id} className="project-card">
            <div className="project-header">
              <div className="project-icon">
                {project.category === "GenAI" ? (
                  <BsRobot />
                ) : project.category === "Computer Vision" ? (
                  <FaEye />
                ) : project.category === "Full Stack" ? (
                  <GiLaptop />
                ) : (
                  <FaTools />
                )}
              </div>
              <div className="project-badges">
                <span className={`badge type-${project.type.toLowerCase()}`}>
                  {project.type}
                </span>
                <span className="badge category">{project.category}</span>
              </div>
            </div>

            <h3 className="project-title">{project.title}</h3>
            <p className="project-description">{project.description}</p>

            <div className="tech-stack">
              {project.technologies.slice(0, 4).map((tech, index) => (
                <span key={index} className="tech-tag">
                  {tech}
                </span>
              ))}
              {project.technologies.length > 4 && (
                <span className="tech-tag more">
                  +{project.technologies.length - 4}
                </span>
              )}
            </div>

            <button className="expand-btn" onClick={() => openModal(project)}>
              View Details
              <span className="expand-arrow">
                <FaArrowRight />
              </span>
            </button>
          </div>
        ))}
      </div>

      {filteredProjects.length === 0 && (
        <div className="empty-state">
          <div className="empty-icon">
            <SlMagnifier />
          </div>
          <p>No projects found in this category</p>
        </div>
      )}

      {selectedProject && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div className="modal-title-section">
                <div className="modal-icon">
                  {selectedProject.category === "GenAI" ? (
                    <BsRobot />
                  ) : selectedProject.category === "Computer Vision" ? (
                    <FaEye />
                  ) : selectedProject.category === "Full Stack" ? (
                    <GiLaptop />
                  ) : (
                    <FaTools />
                  )}
                </div>
                <div>
                  <h2 className="modal-title">{selectedProject.title}</h2>
                  <div className="modal-badges">
                    <span
                      className={`badge type-${selectedProject.type.toLowerCase()}`}
                    >
                      {selectedProject.type}
                    </span>
                    <span className="badge category">
                      {selectedProject.category}
                    </span>
                    {selectedProject.award && (
                      <span className="badge award">
                        <GiLaurelsTrophy /> {selectedProject.award}
                      </span>
                    )}
                  </div>
                </div>
              </div>
              <button className="modal-close" onClick={closeModal}>
                {/* <RxCross2 /> */}✘
              </button>
            </div>

            <div className="modal-body">
              <div className="modal-section">
                <h3 className="modal-section-title">Overview</h3>
                <p className="modal-description">
                  {" "}
                  {selectedProject.description}
                </p>
              </div>

              <div className="modal-section">
                <h3 className="modal-section-title">Key Features</h3>
                <ul className="modal-features-list">
                  {selectedProject.keyFeatures.map((feature, index) => (
                    <li key={index}>{feature}</li>
                  ))}
                </ul>
              </div>
              <div className="modal-section">
                <h3 className="modal-section-title">Impact & Results</h3>
                <div className="modal-highlight-box impact">
                  <span className="highlight-icon">
                    <GoGraph />
                  </span>
                  <p>{selectedProject.impact}</p>
                </div>
              </div>

              <div className="modal-section">
                <h3 className="modal-section-title">Challenges Overcome</h3>
                <div className="modal-highlight-box challenges">
                  <span className="highlight-icon">
                    <TbBarrierBlockFilled />
                  </span>
                  <p>{selectedProject.challenges}</p>
                </div>
              </div>

              <div className="modal-section">
                <h3 className="modal-section-title">Technologies Used</h3>
                <div className="modal-tech-grid">
                  {selectedProject.technologies.map((tech, index) => (
                    <span key={index} className="modal-tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Projects;
