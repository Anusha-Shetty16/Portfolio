import React from "react";
import "../components/Projects.css";

const sampleProjects = [
  {
    id: 1,
    title: "Interactive Data Viz",
    desc: "A React + D3 project for exploring datasets with animated charts.",
    link: "#",
  },
  {
    id: 2,
    title: "Realtime Collaboration",
    desc: "A collaborative editor prototype using WebRTC and CRDTs.",
    link: "#",
  },
  {
    id: 3,
    title: "Research Dashboard",
    desc: "Tools to visualize research metrics and automate reports.",
    link: "#",
  },
];

const Projects = () => {
  return (
    <section className="projects-container">
      <h2 className="section-title">Projects</h2>

      <div className="projects-grid">
        {sampleProjects.map((p) => (
          <article key={p.id} className="project-card">
            <h3>{p.title}</h3>
            <p>{p.desc}</p>
            <a className="project-link" href={p.link}>
              View Project
            </a>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Projects;
