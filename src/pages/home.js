
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  FaLinkedin, FaGithub, FaBriefcase, FaRocket, 
  FaCopy, FaCheck, FaArrowRight, FaTerminal
} from "react-icons/fa";
import { SiLeetcode, SiTypescript, SiReact, SiNodedotjs, SiPython, SiFastapi, SiDocker, SiTerraform, SiPostgresql } from "react-icons/si";
import TechPill from '../components/TechPill';
import MetricCard from '../components/MetricCard';
import ProfilePic from '../assets/asy-removebg-preview.jpg';
import '../styles/home.css';

export default function Home() {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText("ani789yagnik@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const techStack = [
    { name: "TypeScript", icon: <SiTypescript color="#34d399" /> },
    { name: "React", icon: <SiReact color="#38bdf8" /> },
    { name: "Node.js & Express", icon: <SiNodedotjs color="#10b981" /> },
    { name: "Python", icon: <SiPython color="#38bdf8" /> },
    { name: "FastAPI", icon: <SiFastapi color="#34d399" /> },
    { name: "PostgreSQL", icon: <SiPostgresql color="#34d399" /> },
    { name: "Docker & AKS", icon: <SiDocker color="#38bdf8" /> },
    { name: "Terraform & Azure", icon: <SiTerraform color="#10b981" /> },
  ];

  const metrics = [
    { value: "15+", label: "Production REST APIs", desc: "Built with Express & SQL" },
    { value: "60%", label: "Manual Effort Reduction", desc: "Order Bot Automation" },
    { value: "94.4%", label: "Computer Vision Accuracy", desc: "Gen Vision DL Classifier" },
    { value: "8.22", label: "M.Tech CSE CGPA", desc: "Netaji Subhas Univ of Tech" }
  ];

  const highlights = [
    "Former SDE at Minds2Mentor Technology (Bangalore) - Redesigned UI & optimized API speed by 25%.",
    "Full-Stack AI Engineer at Rashi (New York) - Built Azure Terraform IaC & AKS CI/CD pipelines.",
    "Built AI Video Summarizer (NeuroBrief) & Deep Learning Computer Vision Classifier (Gen Vision)."
  ];

  return (
    <div className="home-container">
      {/* Hero Grid Section */}
      <div className="hero-section">
        <div className="hero-content">
          <div className="hero-badge">
            <FaTerminal className="badge-icon" /> Full Stack & AI Infrastructure Engineer
          </div>

          <h1 className="hero-title">
            Architecting <span className="text-gradient-emerald">Scalable Web Apps</span> & <span className="text-gradient-mint">AI Systems</span>
          </h1>

          <p className="hero-description">
            M.Tech CSE Graduate Student at <strong>NSUT Delhi</strong> with proven industry experience in full-stack web development, microservices, cloud IaC on Azure with Terraform, and deep learning AI deployments.
          </p>

          {/* Tech Stack Pills */}
          <div className="tech-stack-row">
            {techStack.map((tech, idx) => (
              <TechPill key={idx} name={tech.name} icon={tech.icon} />
            ))}
          </div>

          {/* Action CTAs */}
          <div className="hero-cta-group">
            <Link to="/portfolio" className="btn-hero btn-hero-primary">
              <FaRocket /> Projects Showcase <FaArrowRight style={{ fontSize: '0.8rem' }} />
            </Link>
            <Link to="/profile" className="btn-hero btn-hero-secondary">
              <FaBriefcase /> Work & Education
            </Link>
          </div>
        </div>

        {/* Profile Card */}
        <div className="hero-profile-card">
          <div className="profile-card-glass">
            <div className="profile-avatar-wrapper">
              <img src={ProfilePic} alt="Anirudh Shankar Yagnik" className="profile-avatar-img" />
              <div className="verified-badge" title="Verified Software Engineer">✓</div>
            </div>

            <div className="profile-info">
              <h3 className="profile-name">Anirudh Shankar Yagnik</h3>
              <p className="profile-role">Full Stack SDE & ML Specialist</p>
              <p className="profile-location">📍 Delhi, India • M.Tech CSE @ NSUT</p>
            </div>

            <div className="profile-highlights">
              {highlights.map((item, idx) => (
                <div className="highlight-item" key={idx}>
                  <span className="highlight-dot">•</span>
                  <span>{item}</span>
                </div>
              ))}
            </div>

            {/* Quick Contact & Socials Bar */}
            <div className="profile-socials">
              <a href="https://www.linkedin.com/in/anirudhyagnik/" target="_blank" rel="noreferrer" className="social-icon-btn" title="LinkedIn Profile">
                <FaLinkedin />
              </a>
              <a href="https://github.com/aniyagnik" target="_blank" rel="noreferrer" className="social-icon-btn" title="GitHub Repositories">
                <FaGithub />
              </a>
              <a href="https://leetcode.com/u/ani789yagnik/" target="_blank" rel="noreferrer" className="social-icon-btn" title="LeetCode Competitive Coding">
                <SiLeetcode />
              </a>
              <button className="email-copy-btn" onClick={copyEmail} title="Copy Email Address">
                {copied ? <FaCheck style={{ color: '#34d399' }} /> : <FaCopy />}
                <span>{copied ? "Copied!" : "Copy Email"}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Metrics Counter Section */}
      <div className="metrics-banner">
        {metrics.map((m, idx) => (
          <MetricCard key={idx} value={m.value} label={m.label} desc={m.desc} />
        ))}
      </div>
    </div>
  );
}
