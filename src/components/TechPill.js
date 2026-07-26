import React from 'react';

export default function TechPill({ name, icon }) {
  return (
    <div className="tech-pill">
      <span className="tech-icon">{icon}</span>
      <span>{name}</span>
    </div>
  );
}
