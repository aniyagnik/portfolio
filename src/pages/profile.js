import React from 'react';
import { RiSuitcaseFill } from "react-icons/ri";
import { FaBookOpen, FaAward, FaCalendarAlt, FaMapMarkerAlt, FaCheckCircle, FaBuilding } from "react-icons/fa";
import { initialResumeData } from '../data/resumeData';
import '../styles/profile.css';

export default function Profile() {
  const exp = initialResumeData.experience;
  const education = initialResumeData.education;
  const certs = initialResumeData.certifications;

  return (
    <div className="profile-wrapper">
      <div className="profile-header-bar">
        <h2>Career & Academic Track Record</h2>
        <p>Detailed timeline of professional engineering roles, education, and technical certifications.</p>
      </div>

      <div className="profile">
        {/* Work Experience Column */}
        <div className='workex'>
          <div className='head'>
            <span><RiSuitcaseFill style={{ color: '#10b981' }} /> Work Experience</span>
            <span className="count-pill">{exp.length} Roles</span>
          </div>

          <div className="workContent">
            {exp.map(work => (
              <div className="workCard" key={work.company}>
                <div className="company-row">
                  <div className="company-name">
                    <FaBuilding style={{ color: '#34d399' }} /> {work.company}
                  </div>
                  <span className="role-type-badge">{work.type}</span>
                </div>

                <div className="role-title-row">
                  <span className="role-text">{work.role}</span>
                  <span className="duration-tag">
                    <FaCalendarAlt /> {work.duration}
                  </span>
                </div>

                <div className="location-tag">
                  <FaMapMarkerAlt /> {work.location} • {work.description}
                </div>

                <div className='text'>
                  {work.highlights.map((line, index) => (
                    <div key={index} className="bullet-point-line">
                      <FaCheckCircle className="check-icon" />
                      <span>{line}</span>
                    </div>
                  ))}
                </div>

                <div className="skills-pill-row">
                  {work.skills.map((s, idx) => (
                    <span key={idx} className="skill-pill-item">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Education & Certifications Column */}
        <div className='education'>
          <div className='head'>
            <span><FaBookOpen style={{ color: '#10b981' }} /> Education</span>
            <span className="count-pill">{education.length} Degrees</span>
          </div>

          <div className="eduContent">
            {education.map((edu, index) => (
              <div className="eduCard" key={index}>
                <div className="eduInfo">
                  <div className="eduYear"><FaCalendarAlt /> {edu.year}</div>
                  <div className="eduLoc"><FaMapMarkerAlt /> {edu.location}</div>
                  <div className="eduScoreBadge">CGPA: {edu.score}</div>
                </div>
                <div className="studyContent">
                  <div className="degree">{edu.degree}</div>
                  <div className="institute">{edu.institution}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Certifications Section */}
          <div className='head' style={{ marginTop: '35px' }}>
            <span><FaAward style={{ color: '#34d399' }} /> Certifications & Credentials</span>
            <span className="count-pill">{certs.length} Certified</span>
          </div>

          <div className="certContent">
            <div className="certGrid">
              {certs.map((c, idx) => (
                <div key={idx} className="cert-item-card">
                  <span className="cert-icon">📜</span>
                  <span className="cert-text">{c}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
