import React from 'react';

export default function MetricCard({ value, label, desc }) {
  return (
    <div className="metric-card">
      <div className="metric-number">{value}</div>
      <div className="metric-label">{label}</div>
      <div className="metric-desc">{desc}</div>
    </div>
  );
}
