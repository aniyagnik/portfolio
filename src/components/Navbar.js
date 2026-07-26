import React from 'react';
import { NavLink, Link } from "react-router-dom";
import { IoHomeOutline } from "react-icons/io5";
import { CgProfile } from "react-icons/cg";
import { FaRegCreditCard, FaRegPaperPlane } from "react-icons/fa";
import '../styles/navbar.css';

export default function Navbar() {
  const navLinks = [
    {
      title: 'Home',
      link: '/',
      icon: <IoHomeOutline />
    },
    {
      title: 'Profile',
      link: '/profile',
      icon: <CgProfile />
    },
    {
      title: 'Projects',
      link: '/portfolio',
      icon: <FaRegCreditCard />
    }
  ];

  return (
    <nav className="navbar">
      <div className="nav-brand">
        <Link to="/" className="brand-logo">
          <span className="brand-symbol">AY</span>
          <span className="brand-text">Anirudh Yagnik <span className="brand-tag">Studio</span></span>
        </Link>
        <div className="status-pill">
          <span className="status-dot"></span> Available for SDE / AI Roles
        </div>
      </div>

      <div className="nav-links">
        {navLinks.map((item, index) => (
          <NavLink 
            key={index} 
            to={item.link} 
            end={item.link === '/'}
            title={item.title}
            aria-label={item.title}
            className={({ isActive }) => `link ${isActive ? 'active' : ''}`}
          >
            <span className="nav-icon">{item.icon}</span>
            <span className="nav-title">{item.title}</span>
          </NavLink>
        ))}
      </div>

      <div className="nav-actions">
        <Link to="/contact" className="nav-cta-btn" title="Contact Me" aria-label="Contact Me">
          <FaRegPaperPlane /> <span className="cta-btn-text">Contact Me</span>
        </Link>
      </div>
    </nav>
  );
}
