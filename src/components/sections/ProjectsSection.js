import React from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { SectionHeader } from "./SectionHeader";
import { projects } from "../../data/labData";

export const ProjectCard = ({ project, index }) => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.08 });
  const statusClass = {
    Active: "status-active",
    Ongoing: "status-ongoing",
    Completed: "status-completed",
  }[project.status] || "status-completed";

  return (
    <motion.div
      ref={ref}
      className="project-card"
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: (index % 3) * 0.1, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -4 }}
    >
      <div className="project-card__img-wrap">
        <img src={project.image} alt={project.title} className="project-card__img" />
        <span className={`project-card__status ${statusClass}`}>{project.status}</span>
      </div>
      <div className="project-card__body">
        <p className="project-card__cat">{project.category}</p>
        <h3 className="project-card__title">{project.title}</h3>
        <p className="project-card__desc">{project.description}</p>
        <div className="project-card__tags tag-list">
          {project.tags.map((t) => (
            <span className="tag" key={t}>{t}</span>
          ))}
        </div>
        <div className="project-card__funding">
          <span className="project-card__funding-label">Funding</span>
          <span className="project-card__funding-val">{project.funding}</span>
        </div>
      </div>
    </motion.div>
  );
};

export const ProjectsSection = () => (
  <section id="projects" className="section">
    <div className="container">
      <SectionHeader label="Research" title="Current Projects" subtitle="Investigating the dynamics of disease, behavior, and complex systems across scales." />
      <div className="projects-grid">
        {projects.map((p, i) => (
          <ProjectCard key={p.id} project={p} index={i} />
        ))}
      </div>
    </div>
  </section>
);
