import React, { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    // Check local storage or system preference
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      setIsDark(true);
      document.body.classList.add('dark-theme');
    }
    
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    setIsDark(!isDark);
    if (!isDark) {
      document.body.classList.add('dark-theme');
      localStorage.setItem('theme', 'dark');
    } else {
      document.body.classList.remove('dark-theme');
      localStorage.setItem('theme', 'light');
    }
  };

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' }
  ];

  return (
    <nav className={`fixed-navbar ${isScrolled ? 'scrolled glass-panel' : ''}`}>
      <div className="nav-container">
        <a href="#home" className="nav-logo">
          SANA<span>ANAS</span>
        </a>

        {/* Desktop Links */}
        <div className="nav-links-desktop">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="nav-link">
              {link.name}
            </a>
          ))}
          <button onClick={toggleTheme} className="theme-toggle-btn" aria-label="Toggle theme">
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>

        {/* Mobile Toggle Button */}
        <div className="nav-mobile-controls">
          <button onClick={toggleTheme} className="theme-toggle-btn mobile-only" aria-label="Toggle theme">
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <button onClick={() => setIsOpen(!isOpen)} className="mobile-menu-btn" aria-label="Toggle menu">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div className={`nav-mobile-drawer glass-panel ${isOpen ? 'open' : ''}`}>
        {navLinks.map((link) => (
          <a
            key={link.name}
            href={link.href}
            onClick={() => setIsOpen(false)}
            className="mobile-nav-link"
          >
            {link.name}
          </a>
        ))}
      </div>

      <style>{`
        .fixed-navbar {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          z-index: 1000;
          padding: 24px 0;
          transition: var(--transition-smooth);
        }
        .fixed-navbar.scrolled {
          padding: 14px 0;
          border-bottom: 1px solid var(--border-color);
        }
        .nav-container {
          max-width: 1200px;
          margin: 0 auto;
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 0 24px;
        }
        .nav-logo {
          font-family: 'Outfit', sans-serif;
          font-size: 1.5rem;
          font-weight: 800;
          letter-spacing: 1px;
          color: var(--text-main);
        }
        .nav-logo span {
          color: var(--primary);
        }
        .nav-links-desktop {
          display: flex;
          align-items: center;
          gap: 32px;
        }
        .nav-link {
          font-weight: 500;
          font-size: 0.95rem;
          color: var(--text-muted);
          position: relative;
        }
        .nav-link:hover, .nav-link.active {
          color: var(--primary);
        }
        .nav-link::after {
          content: '';
          position: absolute;
          width: 0;
          height: 2px;
          bottom: -4px;
          left: 0;
          background-color: var(--primary);
          transition: var(--transition-smooth);
        }
        .nav-link:hover::after {
          width: 100%;
        }
        .theme-toggle-btn {
          background: none;
          border: none;
          color: var(--text-main);
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 8px;
          border-radius: 50%;
          transition: var(--transition-smooth);
          border: 1px solid var(--border-color);
        }
        .theme-toggle-btn:hover {
          background-color: var(--primary-glow);
          color: var(--primary);
        }
        .nav-mobile-controls {
          display: none;
          align-items: center;
          gap: 12px;
        }
        .mobile-menu-btn {
          background: none;
          border: none;
          color: var(--text-main);
          cursor: pointer;
          padding: 4px;
        }
        .nav-mobile-drawer {
          position: fixed;
          top: 70px;
          left: 0;
          width: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 24px 0;
          gap: 20px;
          transform: translateY(-120%);
          transition: var(--transition-smooth);
          border-bottom: 1px solid var(--border-color);
          box-shadow: var(--shadow-md);
        }
        .nav-mobile-drawer.open {
          transform: translateY(0);
        }
        .mobile-nav-link {
          font-size: 1.1rem;
          font-weight: 600;
          color: var(--text-main);
        }
        .mobile-nav-link:hover {
          color: var(--primary);
        }
        @media (max-width: 768px) {
          .nav-links-desktop {
            display: none;
          }
          .nav-mobile-controls {
            display: flex;
          }
          .fixed-navbar {
            padding: 16px 0;
            background: var(--bg-main);
            border-bottom: 1px solid var(--border-color);
          }
          .mobile-only {
            display: flex;
          }
        }
      `}</style>
    </nav>
  );
}
