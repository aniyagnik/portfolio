import React, { useState } from 'react';
import { FaHome, FaMobile, FaPaperPlane, FaLinkedin, FaGithub, FaCopy, FaCheck } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import '../styles/contact.css';

export default function Contact() {
  const [copiedField, setCopiedField] = useState(null);
  const [formData, setFormData] = useState({
    senderEmail: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleCopy = (text, fieldName) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.senderEmail || !formData.message) {
      alert("Please enter your email and message.");
      return;
    }
    const mailtoSubject = encodeURIComponent(formData.subject || 'Portfolio Contact Inquiry');
    const mailtoBody = encodeURIComponent(`From: ${formData.senderEmail}\n\n${formData.message}`);
    window.location.href = `mailto:ani789yagnik@gmail.com?subject=${mailtoSubject}&body=${mailtoBody}`;
    setSubmitted(true);
  };

  const contactList = [
    {
      id: 'email',
      title: 'Email Address',
      value: 'ani789yagnik@gmail.com',
      icon: <MdEmail style={{ color: '#10b981' }} />,
      actionText: 'Copy Email'
    },
    {
      id: 'location',
      title: 'Location',
      value: 'Delhi, India (Open to Relocation)',
      icon: <FaHome style={{ color: '#34d399' }} />,
      actionText: 'Copy Location'
    }
  ];

  return (
    <div className="contact-container">
      <div className="contact-header">
        <h2>Let's Connect & Collaborate</h2>
        <p>Feel free to reach out for software engineering roles, project inquiries, or AI/ML technical discussions.</p>
      </div>

      <div className="contact-grid">
        {/* Left Side: Message Inquiry Form */}
        <div className="contact-form-card">
          <h3>Send a Message</h3>
          {submitted ? (
            <div className="contact-success-msg">
              <FaCheck style={{ fontSize: '2rem', color: '#34d399' }} />
              <h4>Message Received!</h4>
              <p>Thank you for reaching out. Anirudh will review your message and reply promptly.</p>
              <button className="btn-reset-form" onClick={() => { setSubmitted(false); setFormData({ senderEmail: '', subject: '', message: '' }); }}>
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="contact-form-group">
                <label>Recipient</label>
                <input type="text" disabled value="Anirudh Shankar Yagnik (ani789yagnik@gmail.com)" className="input-disabled" />
              </div>

              <div className="contact-form-group">
                <label>Your Email Address *</label>
                <input 
                  type="email" 
                  placeholder="name@company.com" 
                  value={formData.senderEmail}
                  onChange={(e) => setFormData({ ...formData, senderEmail: e.target.value })}
                  required 
                />
              </div>

              <div className="contact-form-group">
                <label>Subject</label>
                <input 
                  type="text" 
                  placeholder="Job Opportunity / Project Collaboration" 
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                />
              </div>

              <div className="contact-form-group">
                <label>Message *</label>
                <textarea 
                  placeholder="Hi Anirudh, I'd like to discuss an engineering role..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  required
                ></textarea>
              </div>

              <button type="submit" className="btn-contact-submit">
                <FaPaperPlane /> Send Message
              </button>
            </form>
          )}
        </div>

        {/* Right Side: Quick Contact Details & Social Links */}
        <div className="contact-info-card">
          <div className="info-card-header">
            <h3>Direct Contact Channels</h3>
          </div>

          <div className="contact-items-list">
            {contactList.map((item) => (
              <div className="contact-item" key={item.id}>
                <div className="contact-item-icon">{item.icon}</div>
                <div className="contact-item-text">
                  <span className="contact-item-title">{item.title}</span>
                  <span className="contact-item-val">{item.value}</span>
                </div>
                <button className="btn-copy-mini" onClick={() => handleCopy(item.value, item.id)}>
                  {copiedField === item.id ? <FaCheck style={{ color: '#34d399' }} /> : <FaCopy />}
                </button>
              </div>
            ))}
          </div>

          <div className="contact-socials-section">
            <h4>Online Professional Profiles</h4>
            <div className="social-links-grid">
              <a href="https://linkedin.com/in/anirudhyagnik" target="_blank" rel="noreferrer" className="social-pill linkedin">
                <FaLinkedin /> LinkedIn Profile
              </a>
              <a href="https://github.com/aniyagnik" target="_blank" rel="noreferrer" className="social-pill github">
                <FaGithub /> GitHub Portfolio
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
