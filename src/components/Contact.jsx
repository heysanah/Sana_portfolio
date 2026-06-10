import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const GithubIcon = ({ size = 20 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
);

const LinkedinIcon = ({ size = 20 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
);

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const mailtoUrl = `mailto:sanaanas6033@gmail.com?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`)}`;
    window.location.href = mailtoUrl;
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 4000);
  };

  const contactInfo = [
    {
      icon: <Mail size={20} />,
      label: 'Email',
      value: 'sanaanas6033@gmail.com',
      href: 'mailto:sanaanas6033@gmail.com'
    },
    {
      icon: <Phone size={20} />,
      label: 'Phone',
      value: '+91 7559059865',
      href: 'tel:+917559059865'
    },
    {
      icon: <MapPin size={20} />,
      label: 'Location',
      value: 'Kerala, India',
      href: '#'
    }
  ];

  return (
    <section id="contact" className="contact-section">
      <h2 className="section-title reveal">Get In Touch</h2>
      <p className="section-subtitle reveal">Have an opportunity, a project, or just want to say hi? Let's connect.</p>

      <div className="contact-grid grid-2">
        {/* Left Side: Contact Information */}
        <div className="contact-info-panel reveal">
          <h3 className="contact-title">Let's talk about <span>data</span>!</h3>
          <p className="contact-desc">
            I am open to full-time opportunities, remote work, and freelance analytics projects. 
            If you want to collaborate or have questions about my work, feel free to reach out.
          </p>

          <div className="contact-cards">
            {contactInfo.map((info, index) => (
              <a 
                key={index} 
                href={info.href} 
                className="contact-card-item glass-panel"
                onClick={info.href === '#' ? (e) => e.preventDefault() : undefined}
              >
                <div className="contact-card-icon">{info.icon}</div>
                <div className="contact-card-details">
                  <span className="contact-card-label">{info.label}</span>
                  <span className="contact-card-value">{info.value}</span>
                </div>
              </a>
            ))}
          </div>

          <div className="social-links-footer">
            <a href="https://github.com/heysanah" target="_blank" rel="noopener noreferrer" className="footer-social-btn">
              <GithubIcon size={20} /> GitHub
            </a>
            <a href="https://www.linkedin.com/in/sanaanas" target="_blank" rel="noopener noreferrer" className="footer-social-btn">
              <LinkedinIcon size={20} /> LinkedIn
            </a>
          </div>
        </div>

        {/* Right Side: Form */}
        <div className="contact-form-panel glass-panel reveal">
          {isSubmitted ? (
            <div className="success-message">
              <div className="success-icon-wrapper">
                <Send size={32} />
              </div>
              <h4>Message Prepared!</h4>
              <p>Thank you for reaching out! Opening your email client to send the message to sanaanas6033@gmail.com.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-group">
                <label htmlFor="name">Your Name</label>
                <input 
                  type="text" 
                  id="name" 
                  name="name" 
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Doe" 
                  required 
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Your Email</label>
                <input 
                  type="email" 
                  id="email" 
                  name="email" 
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="john@example.com" 
                  required 
                />
              </div>

              <div className="form-group">
                <label htmlFor="subject">Subject</label>
                <input 
                  type="text" 
                  id="subject" 
                  name="subject" 
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Job Opportunity / Project Discussion" 
                  required 
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea 
                  id="message" 
                  name="message" 
                  rows="5" 
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message here..." 
                  required
                ></textarea>
              </div>

              <button type="submit" className="submit-btn btn-primary btn">
                Send Message <Send size={18} />
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Footer copyright */}
      <footer className="main-footer">
        <p>&copy; {new Date().getFullYear()} Sana Anas M. All Rights Reserved.</p>
        <p className="footer-credits">Data Analyst Portfolio | Built with React & CSS</p>
      </footer>

      <style>{`
        .contact-section {
          padding-bottom: 40px;
        }
        .contact-title {
          font-size: 1.8rem;
          margin-bottom: 16px;
        }
        .contact-title span {
          color: var(--primary);
        }
        .contact-desc {
          color: var(--text-muted);
          font-size: 1rem;
          margin-bottom: 30px;
          max-width: 480px;
        }
        .contact-cards {
          display: flex;
          flex-direction: column;
          gap: 16px;
          margin-bottom: 30px;
        }
        .contact-card-item {
          display: flex;
          align-items: center;
          gap: 16px;
          padding: 16px 20px;
          border-radius: var(--card-radius);
          transition: var(--transition-smooth);
        }
        .contact-card-item:hover {
          transform: translateY(-2px);
          border-color: var(--primary);
          box-shadow: var(--shadow-sm);
        }
        .contact-card-icon {
          width: 44px;
          height: 44px;
          background-color: var(--primary-glow);
          color: var(--primary);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .contact-card-details {
          display: flex;
          flex-direction: column;
        }
        .contact-card-label {
          font-size: 0.75rem;
          font-weight: 700;
          color: var(--text-muted);
          text-transform: uppercase;
        }
        .contact-card-value {
          font-size: 0.95rem;
          font-weight: 600;
          color: var(--text-main);
        }
        .social-links-footer {
          display: flex;
          gap: 16px;
        }
        .footer-social-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 10px 20px;
          border-radius: 20px;
          border: 1px solid var(--border-color);
          font-size: 0.9rem;
          font-weight: 600;
          color: var(--text-muted);
          background-color: var(--bg-card);
        }
        .footer-social-btn:hover {
          color: var(--primary);
          border-color: var(--primary);
          background-color: var(--primary-glow);
          transform: translateY(-2px);
        }
        .contact-form-panel {
          padding: 32px;
          border-radius: var(--card-radius);
        }
        .contact-form {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        .form-group {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .form-group label {
          font-size: 0.85rem;
          font-weight: 700;
          color: var(--text-muted);
          text-transform: uppercase;
        }
        .form-group input, .form-group textarea {
          padding: 12px 16px;
          border-radius: 8px;
          border: 1px solid var(--border-color);
          background-color: var(--bg-main);
          color: var(--text-main);
          font-size: 0.95rem;
          transition: var(--transition-smooth);
        }
        .form-group input:focus, .form-group textarea:focus {
          border-color: var(--primary);
          box-shadow: 0 0 0 3px var(--primary-glow);
          background-color: var(--bg-card);
        }
        .submit-btn {
          width: 100%;
          justify-content: center;
          padding: 14px 28px;
          font-size: 1rem;
        }
        .success-message {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 40px 20px;
          gap: 16px;
        }
        .success-icon-wrapper {
          width: 72px;
          height: 72px;
          border-radius: 50%;
          background-color: var(--primary-glow);
          color: var(--primary);
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 8px;
        }
        .success-message h4 {
          font-size: 1.5rem;
          color: var(--primary);
        }
        .success-message p {
          color: var(--text-muted);
          font-size: 0.95rem;
        }
        .main-footer {
          margin-top: 80px;
          border-top: 1px solid var(--border-color);
          padding-top: 30px;
          text-align: center;
          color: var(--text-muted);
          font-size: 0.9rem;
        }
        .footer-credits {
          font-size: 0.8rem;
          margin-top: 6px;
          opacity: 0.8;
        }
        @media (max-width: 968px) {
          .contact-grid {
            gap: 40px;
          }
        }
      `}</style>
    </section>
  );
}
