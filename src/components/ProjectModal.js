import React from 'react';
import { FaGithub, FaExternalLinkAlt, FaTimes } from "react-icons/fa";

export default function ProjectModal({ project, onClose }) {
  if (!project) return null;

  return (
    <div className="project-modal-backdrop" onClick={onClose}>
      <div className="project-modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <span className="modal-cat-badge">{project.category}</span>
            <h3>{project.title}</h3>
            <p>{project.subtitle}</p>
          </div>
          <button className="modal-close-btn" onClick={onClose} aria-label="Close details">
            <FaTimes />
          </button>
        </div>

        <div className="modal-body">
          <h4>Architectural Summary</h4>
          <p>{project.summary}</p>

          <h4>Key Technical Milestones</h4>
          <ul className="modal-highlights-list">
            {project.highlights.map((h, idx) => (
              <li key={idx}>{h}</li>
            ))}
          </ul>

          <h4>Technologies & Libraries</h4>
          <div className="modal-tags-flex">
            {project.tags.map(tag => (
              <span className="modal-tag-item" key={tag}>{tag}</span>
            ))}
          </div>
        </div>

        <div className="modal-footer">
          {project.githubLink && (
            <a href={project.githubLink} target="_blank" rel="noreferrer" className="btn-card btn-card-github">
              <FaGithub /> View Source Code
            </a>
          )}
          {project.siteLink && (
            <a href={project.siteLink} target="_blank" rel="noreferrer" className="btn-card btn-card-primary">
              <FaExternalLinkAlt /> Open Application
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
