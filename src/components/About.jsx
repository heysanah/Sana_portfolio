import React from 'react';
import { Award, BookOpen, GraduationCap, ShieldCheck } from 'lucide-react';

export default function About() {
  const qualities = [
    {
      icon: <GraduationCap size={24} />,
      title: 'BSc Computer Science',
      desc: 'Graduated from MES Kalladi College, Mannarkkad (2022 - 2025).'
    },
    {
      icon: <BookOpen size={24} />,
      title: 'Self-Driven Learning',
      desc: 'Acquired end-to-end data skills (SQL, Python, Power BI, Tableau) through self-study.'
    },
    {
      icon: <ShieldCheck size={24} />,
      title: 'Hands-on Analyst',
      desc: 'Built dashboards analyzing shipments, UPI logs, and HR metrics.'
    }
  ];

  return (
    <section id="about" className="about-section">
      <h2 className="section-title reveal">About Me</h2>
      <p className="section-subtitle reveal">My background, my passion, and my journey in data analytics.</p>

      <div className="about-grid grid-2">
        <div className="about-text-content reveal">
          <h3 className="about-heading">
            Bridging the gap between <span>raw data</span> and <span>strategic decisions</span>.
          </h3>
          <p className="about-paragraph">
            I am a passionate and self-driven **Data Analyst** who independently acquired end-to-end data 
            analytical skills through intensive self-learning and hands-on projects. With a formal foundation 
            in Computer Science (BSc), I understand the technical structures behind databases, making my SQL 
            queries efficient and my Python scripts optimized.
          </p>
          <p className="about-paragraph">
            My experience at **Bridgeon Solutions** allowed me to apply my skills to real-world datasets. 
            I love finding the hidden story in rows of numbers—whether it's predicting loan approvals, 
            identifying bottlenecks in shipment deliveries, or finding trends in hundreds of thousands 
            of UPI transactions.
          </p>

          <div className="qualities-list">
            {qualities.map((item, index) => (
              <div key={index} className="quality-item">
                <div className="quality-icon-wrapper">{item.icon}</div>
                <div className="quality-info">
                  <h4 className="quality-title">{item.title}</h4>
                  <p className="quality-desc">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="about-media reveal">
          <div className="media-stack">
            {/* Photo 1 */}
            <div className="presentation-img-card">
              <div className="presentation-img-container">
                <img 
                  src="/images/presentation.jpg" 
                  alt="Sana Anas Presenting Insights" 
                  className="presentation-img"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?q=80&w=870&auto=format&fit=crop";
                  }}
                />
              </div>
              <div className="presentation-badge">
                <span>Presenting Insights @ Bridgeon</span>
              </div>
            </div>

            {/* Photo 2 */}
            <div className="presentation-img-card">
              <div className="presentation-img-container">
                <img 
                  src="/images/presentation2.jpg" 
                  alt="Sana Anas Interactive Session" 
                  className="presentation-img"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?q=80&w=870&auto=format&fit=crop";
                  }}
                />
              </div>
              <div className="presentation-badge">
                <span>Interactive Session @ Bridgeon</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .about-section {
          background-color: var(--bg-card);
          border-top: 1px solid var(--border-color);
          border-bottom: 1px solid var(--border-color);
          border-radius: var(--card-radius);
          margin-top: 40px;
          margin-bottom: 40px;
        }
        .about-heading {
          font-size: 1.8rem;
          margin-bottom: 10px;
          line-height: 1.3;
        }
        .about-heading span {
          color: var(--primary);
        }
        .about-paragraph {
          color: var(--text-muted);
          font-size: 1.05rem;
          margin-bottom: 10px;
        }
        .qualities-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
          margin-top: 16px;
        }
        .quality-item {
          display: flex;
          gap: 14px;
          align-items: flex-start;
        }
        .quality-icon-wrapper {
          background-color: var(--primary-glow);
          color: var(--primary);
          width: 42px;
          height: 42px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .quality-title {
          font-size: 1.05rem;
          font-weight: 700;
          margin-bottom: 2px;
        }
        .quality-desc {
          font-size: 0.95rem;
          color: var(--text-muted);
        }
        .about-media {
          display: flex;
          justify-content: center;
          align-items: flex-start;
        }
        .media-stack {
          display: flex;
          flex-direction: column;
          gap: 16px;
          width: 100%;
          max-width: 300px;
          align-items: center;
        }
        .presentation-img-card {
          position: relative;
          background-color: var(--bg-main);
          padding: 12px;
          border-radius: 20px;
          border: 1px solid var(--border-color);
          box-shadow: var(--shadow-lg);
          width: 100%;
        }
        .presentation-img-container {
          border-radius: 12px;
          overflow: hidden;
          aspect-ratio: 3 / 4;
          width: 100%;
        }
        .presentation-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          transition: transform 0.5s ease;
        }
        .presentation-img-card:hover .presentation-img {
          transform: scale(1.03);
        }
        .presentation-badge {
          position: absolute;
          bottom: 24px;
          left: 50%;
          transform: translateX(-50%);
          background: rgba(26, 37, 33, 0.85);
          backdrop-filter: blur(8px);
          color: #ffffff;
          padding: 8px 16px;
          border-radius: 20px;
          font-family: 'Outfit', sans-serif;
          font-size: 0.85rem;
          font-weight: 600;
          white-space: nowrap;
          border: 1px solid rgba(255, 255, 255, 0.15);
          box-shadow: 0 4px 10px rgba(0, 0, 0, 0.2);
        }
        @media (max-width: 968px) {
          .presentation-img-card {
            max-width: 100%;
            margin-top: 30px;
          }
        }
      `}</style>
    </section>
  );
}
