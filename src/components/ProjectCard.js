import React from 'react';
import { FaGithub, FaExternalLinkAlt, FaInfoCircle } from "react-icons/fa";

export default function ProjectCard({ project, onSelectDetails }) {
  const {
    id,
    title,
    subtitle,
    keyMetric,
    icon,
    summary,
    githubLink,
    siteLink,
    category,
    tags,
    highlights,
    gradient,
    accentColor
  } = project;

  return (
    <div className="project-card" key={id}>
      {/* Glow top border accent line */}
      <div 
        className="card-accent-bar" 
        style={{ background: `linear-gradient(90deg, ${accentColor}, transparent)` }} 
      />

      <div className="card-top-gradient" style={{ background: gradient }}>
        <div className="card-header-top-row">
          <span 
            className="card-category-badge" 
            style={{ color: accentColor, borderColor: `${accentColor}40` }}
          >
            {category}
          </span>
          <span 
            className="card-metric-badge" 
            style={{ 
              color: accentColor, 
              borderColor: `${accentColor}30`, 
              background: `${accentColor}12` 
            }}
          >
            {keyMetric}
          </span>
        </div>

        <div className="card-title-row">
          <span 
            className="card-icon-box" 
            style={{ 
              color: accentColor, 
              background: `${accentColor}18`, 
              borderColor: `${accentColor}30` 
            }}
          >
            {icon}
          </span>
          <div>
            <h3 className="card-title">{title}</h3>
            <p className="card-subtitle">{subtitle}</p>
          </div>
        </div>
      </div>

      <div className="card-body">
        <p className="card-summary">{summary}</p>

        <div className="card-highlights">
          {highlights.map((h, idx) => (
            <div key={idx} className="card-bullet">
              <span className="bullet-symbol" style={{ color: accentColor }}>›</span>
              <span>{h}</span>
            </div>
          ))}
        </div>

        <div className="card-tags-row">
          {tags.map(tag => (
            <span className="tag-pill" key={tag}>{tag}</span>
          ))}
        </div>
      </div>

      <div className="card-footer-actions">
        {siteLink && (
          <a href={siteLink} target="_blank" rel="noreferrer" className="btn-card btn-card-primary">
            <FaExternalLinkAlt /> Live Demo
          </a>
        )}
        {githubLink && (
          <a href={githubLink} target="_blank" rel="noreferrer" className="btn-card btn-card-github">
            <FaGithub /> GitHub
          </a>
        )}
        <button className="btn-card btn-card-info" onClick={() => onSelectDetails(project)}>
          <FaInfoCircle /> Details
        </button>
      </div>
    </div>
  );
}
