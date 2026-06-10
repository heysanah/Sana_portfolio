import React, { useState, useEffect } from 'react';
import { ArrowRight, Download, Mail } from 'lucide-react';

const GithubIcon = ({ size = 20 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
);

const LinkedinIcon = ({ size = 20 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
);

export default function Hero() {
  const words = ['Data Analyst', 'Business Analyst', 'Data Engineer', 'Insights Creator', 'Dashboard Specialist'];
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(150);

  useEffect(() => {
    let timer;
    const currentWord = words[currentWordIndex];

    const handleType = () => {
      if (!isDeleting) {
        setDisplayedText(currentWord.substring(0, displayedText.length + 1));
        if (displayedText === currentWord) {
          timer = setTimeout(() => setIsDeleting(true), 1500); // Wait before deleting
          return;
        }
      } else {
        setDisplayedText(currentWord.substring(0, displayedText.length - 1));
        if (displayedText === '') {
          setIsDeleting(false);
          setCurrentWordIndex((prev) => (prev + 1) % words.length);
          setTypingSpeed(150);
          return;
        }
      }
      
      setTypingSpeed(isDeleting ? 50 : 100);
    };

    timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, currentWordIndex]);

  return (
    <section id="home" className="hero-section">
      <div className="hero-grid grid-2">
        <div className="hero-content">
          <h1 className="hero-name">SANA ANAS M</h1>
          <h2 className="hero-subtitle">DATA ANALYST</h2>
          <p className="hero-roles">
            <span className="typewriter">{displayedText}</span>
            <span className="cursor">|</span>
          </p>
          <p className="hero-desc">
            Passionate and self-driven data analyst with a background in Computer Science. I specialize in 
            transforming messy datasets into interactive dashboards and actionable insights using Python, 
            SQL, Tableau, and Power BI.
          </p>

          <div className="hero-ctas">
            <a href="#projects" className="btn btn-primary">
              View My Work <ArrowRight size={18} />
            </a>
            <a 
              href="/resume/SANA_ANAS_data_analyst.pdf" 
              download="Sana_Anas_Data_Analyst_Resume.pdf" 
              className="btn btn-secondary"
            >
              Download Resume <Download size={18} />
            </a>
          </div>

          <div className="hero-socials">
            <a href="https://github.com/heysanah" target="_blank" rel="noopener noreferrer" className="social-icon-btn" aria-label="GitHub">
              <GithubIcon size={20} />
            </a>
            <a href="https://www.linkedin.com/in/sanaanas" target="_blank" rel="noopener noreferrer" className="social-icon-btn" aria-label="LinkedIn">
              <LinkedinIcon size={20} />
            </a>
            <a href="mailto:sanaanas6033@gmail.com" className="social-icon-btn" aria-label="Email">
              <Mail size={20} />
            </a>
          </div>
        </div>

        <div className="hero-image-container">
          <div className="image-backdrop"></div>
          <div className="profile-img-wrapper animate-float">
            <img 
              src="/images/profile.jpg" 
              alt="Sana Anas M" 
              className="profile-img"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=776&auto=format&fit=crop"; // elegant default fallback if profile image fails to load
              }}
            />
          </div>
        </div>
      </div>

      <style>{`
        .hero-section {
          padding-top: 160px;
          padding-bottom: 60px;
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }
        .hero-grid {
          margin-bottom: 60px;
        }
        .hero-greeting {
          display: none;
        }
        .hero-name {
          font-size: 4.2rem;
          line-height: 1.05;
          margin-bottom: 14px;
          letter-spacing: 4px;
          font-weight: 800;
          background: linear-gradient(135deg, var(--text-main) 60%, var(--primary) 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .hero-subtitle {
          font-family: 'Outfit', sans-serif;
          font-size: 1.1rem;
          font-weight: 700;
          letter-spacing: 6px;
          color: var(--text-on-primary);
          background-color: var(--primary);
          display: inline-block;
          padding: 6px 20px;
          border-radius: 4px;
          margin-bottom: 20px;
          text-transform: uppercase;
        }
        .hero-roles {
          font-size: 1.15rem;
          color: var(--text-muted);
          font-weight: 500;
          margin-bottom: 28px;
          height: 30px;
          display: flex;
          align-items: center;
          gap: 2px;
        }
        .hero-roles span.typewriter {
          color: var(--primary);
          font-weight: 600;
        }
        .hero-roles span.cursor {
          animation: blink 0.8s infinite;
          font-weight: 300;
          color: var(--primary);
        }
        .hero-desc {
          font-size: 1.1rem;
          color: var(--text-muted);
          max-width: 520px;
          margin-bottom: 36px;
        }
        .hero-ctas {
          display: flex;
          gap: 16px;
          margin-bottom: 36px;
          flex-wrap: wrap;
        }
        .btn {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 12px 28px;
          font-weight: 600;
          border-radius: 30px;
          font-size: 0.95rem;
          cursor: pointer;
          transition: var(--transition-smooth);
        }
        .btn-primary {
          background-color: var(--primary);
          color: var(--text-on-primary);
          box-shadow: 0 4px 14px rgba(46, 90, 68, 0.25);
        }
        .btn-primary:hover {
          background-color: var(--primary-light);
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(46, 90, 68, 0.35);
        }
        .btn-secondary {
          background-color: transparent;
          color: var(--text-main);
          border: 2px solid var(--border-color);
        }
        .btn-secondary:hover {
          background-color: var(--primary-glow);
          border-color: var(--primary);
          transform: translateY(-2px);
        }
        .hero-socials {
          display: flex;
          gap: 16px;
        }
        .social-icon-btn {
          width: 44px;
          height: 44px;
          border-radius: 50%;
          border: 1px solid var(--border-color);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--text-muted);
          background-color: var(--bg-card);
        }
        .social-icon-btn:hover {
          color: var(--primary);
          border-color: var(--primary);
          background-color: var(--primary-glow);
          transform: translateY(-2px);
        }
        .hero-image-container {
          position: relative;
          display: flex;
          justify-content: center;
          align-items: center;
        }
        .image-backdrop {
          position: absolute;
          width: 80%;
          height: 80%;
          background: radial-gradient(circle, var(--primary-glow) 0%, transparent 70%);
          z-index: 1;
        }
        .profile-img-wrapper {
          width: 320px;
          height: 320px;
          border-radius: 50%;
          border: 8px solid var(--bg-card);
          box-shadow: var(--shadow-lg);
          overflow: hidden;
          z-index: 2;
          border: 4px solid var(--primary-light);
        }
        .profile-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center 20%;
        }
        @media (max-width: 968px) {
          .hero-section {
            padding-top: 120px;
          }
          .hero-name {
            font-size: 3rem;
          }
          .hero-title {
            font-size: 1.6rem;
          }
          .profile-img-wrapper {
            width: 260px;
            height: 260px;
          }
        }
        @media (max-width: 576px) {
          .hero-ctas {
            flex-direction: column;
          }
          .btn {
            width: 100%;
            justify-content: center;
          }
        }
      `}</style>
    </section>
  );
}
