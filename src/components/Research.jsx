import React from "react";
import "../components/Research.css";

const sampleResearch = [
  {
    id: 1,
    title: "Efficient Graph Algorithms for Web-scale Data",
    venue: "Journal of Web Systems, 2024",
  },
  {
    id: 2,
    title: "User-centric Metrics for Visual Analytics",
    venue: "CHI Workshop, 2023",
  },
];

const Research = () => {
  return (
    <section className="research-container">
      <h2 className="section-title">Research Works</h2>

      <div className="research-list">
        {sampleResearch.map((r) => (
          <div key={r.id} className="research-item">
            <h3>{r.title}</h3>
            <div className="research-venue">{r.venue}</div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Research;
