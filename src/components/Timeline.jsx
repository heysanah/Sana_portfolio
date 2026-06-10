import React from 'react';
import { Calendar, Briefcase, GraduationCap } from 'lucide-react';

export default function Timeline() {
  const experiences = [
    {
      type: 'work',
      role: 'Data Analyst',
      company: 'Bridgeon Solutions, Kozhikode',
      period: '2025 - 2026',
      icon: <Briefcase size={18} />,
      points: [
        'Built an Excel dashboard analyzing 5,000+ DTDC shipment records to identify delivery trends and revenue patterns.',
        'Performed SQL analysis on 40,000+ UPI transactions across 22 cities to uncover regional usage behaviors.',
        'Developed an interactive Power BI sales dashboard to analyze regional performance and customer segments.',
        'Created a Tableau HR analytics dashboard to track employee metrics, training outcomes, and attrition rates.',
        'Communicated data-driven findings and visual reports to stakeholders for strategic decision-making.'
      ]
    },
    {
      type: 'education',
      role: 'Bachelor of Science in Computer Science (BSc)',
      company: 'MES Kalladi College, Mannarkkad',
      period: '2022 - 2025',
      icon: <GraduationCap size={18} />,
      points: [
        'Studied core computer science topics including database management systems (DBMS), data structures, and object-oriented programming.',
        'Developed solid programming fundamentals in Python and database structures in SQL.',
        'Completed projects on database queries and basic scripting, establishing a technical foundation for data analysis.'
      ]
    }
  ];

  return (
    <section id="experience" className="experience-section">
      <h2 className="section-title reveal">Experience & Education</h2>
      <p className="section-subtitle reveal">My professional experience and academic foundation.</p>

      <div className="timeline-container reveal">
        <div className="timeline-line"></div>

        {experiences.map((exp, index) => (
          <div key={index} className={`timeline-item ${exp.type === 'work' ? 'work-item' : 'edu-item'}`}>
            <div className="timeline-marker">
              <div className="marker-icon-wrapper">{exp.icon}</div>
            </div>
            
            <div className="timeline-content-card glass-panel">
              <div className="timeline-header">
                <span className="timeline-period">
                  <Calendar size={14} style={{ marginRight: '6px' }} /> {exp.period}
                </span>
                <span className={`timeline-tag ${exp.type}`}>
                  {exp.type === 'work' ? 'Professional' : 'Academic'}
                </span>
              </div>
              
              <h3 className="timeline-role">{exp.role}</h3>
              <h4 className="timeline-company">{exp.company}</h4>
              
              <ul className="timeline-points">
                {exp.points.map((point, idx) => (
                  <li key={idx}>{point}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>

      <style>{`
        .experience-section {
          padding-bottom: 80px;
        }
        .timeline-container {
          position: relative;
          max-width: 800px;
          margin: 0 auto;
          padding: 20px 0;
        }
        .timeline-line {
          position: absolute;
          left: 40px;
          top: 0;
          height: 100%;
          width: 3px;
          background-color: var(--primary-light);
          opacity: 0.5;
        }
        .timeline-item {
          position: relative;
          padding-left: 80px;
          margin-bottom: 50px;
        }
        .timeline-item:last-child {
          margin-bottom: 0;
        }
        .timeline-marker {
          position: absolute;
          left: 20px;
          top: 20px;
          z-index: 5;
        }
        .marker-icon-wrapper {
          width: 44px;
          height: 44px;
          border-radius: 50%;
          background-color: var(--primary);
          color: var(--text-on-primary);
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 0 0 6px var(--bg-main), var(--shadow-sm);
          transition: var(--transition-smooth);
        }
        .timeline-item:hover .marker-icon-wrapper {
          transform: scale(1.1);
          background-color: var(--primary-light);
        }
        .timeline-content-card {
          padding: 28px;
          border-radius: var(--card-radius);
          transition: var(--transition-smooth);
        }
        .timeline-content-card:hover {
          transform: translateX(4px);
          box-shadow: var(--shadow-md);
          border-color: var(--primary);
        }
        .timeline-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 16px;
          flex-wrap: wrap;
          gap: 10px;
        }
        .timeline-period {
          font-size: 0.85rem;
          color: var(--text-muted);
          font-weight: 600;
          display: flex;
          align-items: center;
        }
        .timeline-tag {
          font-size: 0.75rem;
          font-weight: 700;
          padding: 4px 10px;
          border-radius: 12px;
          text-transform: uppercase;
        }
        .timeline-tag.work {
          color: var(--primary);
          background-color: var(--primary-glow);
        }
        .timeline-tag.education {
          color: var(--accent);
          background-color: rgba(212, 163, 115, 0.15);
        }
        .timeline-role {
          font-size: 1.4rem;
          margin-bottom: 6px;
        }
        .timeline-company {
          font-size: 1.05rem;
          color: var(--primary);
          font-weight: 600;
          margin-bottom: 16px;
        }
        .timeline-points {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .timeline-points li {
          font-size: 0.9rem;
          color: var(--text-muted);
          position: relative;
          padding-left: 16px;
        }
        .timeline-points li::before {
          content: '•';
          position: absolute;
          left: 0;
          color: var(--primary);
        }
        @media (max-width: 576px) {
          .timeline-line {
            left: 20px;
          }
          .timeline-item {
            padding-left: 55px;
          }
          .timeline-marker {
            left: 0px;
          }
          .marker-icon-wrapper {
            width: 38px;
            height: 38px;
          }
          .timeline-role {
            font-size: 1.2rem;
          }
        }
      `}</style>
    </section>
  );
}
