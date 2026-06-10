import React, { useState } from 'react';
import { Database, LineChart, Code, Cloud, Library, Brain } from 'lucide-react';

export default function Skills() {
  const [activeTab, setActiveTab] = useState('All');

  const categories = ['All', 'Languages', 'Visualization', 'Databases', 'Libraries', 'Statistics & ML', 'Cloud & Tools'];

  const skillsData = [
    // Languages
    { name: 'Python', category: 'Languages', level: 90, icon: <Code size={18} />, details: 'Data cleaning, statistical analysis, automation' },
    { name: 'SQL', category: 'Languages', level: 92, icon: <Code size={18} />, details: 'Complex querying, CTEs, Joins, subqueries' },
    
    // Visualization
    { name: 'Power BI', category: 'Visualization', level: 95, icon: <LineChart size={18} />, details: 'Interactive dashboard design, DAX, KPI tracking' },
    { name: 'Tableau', category: 'Visualization', level: 88, icon: <LineChart size={18} />, details: 'HR analytics, Storytelling, visual mapping' },
    { name: 'Advanced Excel', category: 'Visualization', level: 92, icon: <LineChart size={18} />, details: 'Pivot Tables, VLOOKUP, Charting, cleanups' },
    
    // Databases
    { name: 'MySQL', category: 'Databases', level: 88, icon: <Database size={18} />, details: 'Database querying, Joins, grouping & aggregation' },
    
    // Libraries
    { name: 'Pandas', category: 'Libraries', level: 90, icon: <Library size={18} />, details: 'Dataframes, manipulations, exploratory data analysis' },
    { name: 'NumPy', category: 'Libraries', level: 85, icon: <Library size={18} />, details: 'Mathematical calculations, array processing' },
    { name: 'Matplotlib', category: 'Libraries', level: 88, icon: <Library size={18} />, details: 'Custom plots, charting, data visualization' },
    { name: 'Seaborn', category: 'Libraries', level: 90, icon: <Library size={18} />, details: 'Statistical plot styles, heatmaps, distributions' },
    
    // Statistics & ML
    { name: 'Machine Learning', category: 'Statistics & ML', level: 85, icon: <Brain size={18} />, details: 'Supervised/Unsupervised learning, Regression, Classification, Clustering' },
    { name: 'Statistical Inference', category: 'Statistics & ML', level: 88, icon: <Brain size={18} />, details: 'Hypothesis testing, A/B testing, regression analysis, probability' },

    // Cloud & Tools
    { name: 'Microsoft Azure', category: 'Cloud & Tools', level: 80, icon: <Cloud size={18} />, details: 'Azure Fundamentals, cloud data concepts' },
    { name: 'Web Scraping', category: 'Cloud & Tools', level: 82, icon: <Cloud size={18} />, details: 'Extracting data from web sources' },
    { name: 'Git & GitHub', category: 'Cloud & Tools', level: 85, icon: <Cloud size={18} />, details: 'Version control, collaborative workflows' }
  ];

  const filteredSkills = activeTab === 'All' 
    ? skillsData 
    : skillsData.filter(skill => skill.category === activeTab);

  return (
    <section id="skills" className="skills-section">
      <h2 className="section-title reveal">Technical Skills</h2>
      <p className="section-subtitle reveal">My toolbox for data cleaning, modeling, and insights generation.</p>

      {/* Filter Tabs */}
      <div className="skills-tabs reveal">
        {categories.map((tab) => (
          <button
            key={tab}
            className={`skills-tab-btn ${activeTab === tab ? 'active' : ''}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Skills Grid */}
      <div className="skills-grid">
        {filteredSkills.map((skill, index) => (
          <div key={index} className="skill-card glass-panel reveal">
            <div className="skill-header">
              <div className="skill-icon-box">{skill.icon}</div>
              <span className="skill-cat-tag">{skill.category}</span>
            </div>
            <h4 className="skill-name">{skill.name}</h4>
            <p className="skill-details">{skill.details}</p>
            
            {/* Level indicator */}
            <div className="skill-progress-container">
              <div className="skill-progress-bar" style={{ width: `${skill.level}%` }}></div>
            </div>
            <div className="skill-footer">
              <span className="skill-proficiency">Proficiency</span>
              <span className="skill-percentage">{skill.level}%</span>
            </div>
          </div>
        ))}
      </div>

      <style>{`
        .skills-section {
          padding-bottom: 80px;
        }
        .skills-tabs {
          display: flex;
          gap: 12px;
          margin-bottom: 40px;
          flex-wrap: wrap;
          justify-content: center;
        }
        .skills-tab-btn {
          background-color: var(--bg-card);
          border: 1px solid var(--border-color);
          color: var(--text-muted);
          padding: 8px 20px;
          border-radius: 20px;
          font-weight: 600;
          font-size: 0.9rem;
          cursor: pointer;
          transition: var(--transition-smooth);
        }
        .skills-tab-btn:hover {
          color: var(--primary);
          border-color: var(--primary);
          background-color: var(--primary-glow);
        }
        .skills-tab-btn.active {
          background-color: var(--primary);
          color: var(--text-on-primary);
          border-color: var(--primary);
          box-shadow: 0 4px 12px rgba(46, 90, 68, 0.2);
        }
        .skills-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
          gap: 14px;
        }
        .skill-card {
          padding: 16px;
          border-radius: var(--card-radius);
          display: flex;
          flex-direction: column;
          transition: var(--transition-smooth);
        }
        .skill-card:hover {
          transform: translateY(-4px);
          box-shadow: var(--shadow-md);
          border-color: var(--primary);
        }
        .skill-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 10px;
        }
        .skill-icon-box {
          background-color: var(--primary-glow);
          color: var(--primary);
          width: 28px;
          height: 28px;
          border-radius: 6px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .skill-cat-tag {
          font-size: 0.75rem;
          font-weight: 700;
          color: var(--primary);
          background-color: var(--primary-glow);
          padding: 4px 10px;
          border-radius: 12px;
          letter-spacing: 0.5px;
        }
        .skill-name {
          font-size: 1rem;
          margin-bottom: 4px;
        }
        .skill-details {
          font-size: 0.78rem;
          color: var(--text-muted);
          margin-bottom: 12px;
          flex-grow: 1;
        }
        .skill-progress-container {
          background-color: var(--border-color);
          height: 6px;
          border-radius: 3px;
          overflow: hidden;
          margin-bottom: 8px;
        }
        .skill-progress-bar {
          background-color: var(--primary);
          height: 100%;
          border-radius: 3px;
          transition: width 1s ease-in-out;
        }
        .skill-footer {
          display: flex;
          justify-content: space-between;
          font-size: 0.75rem;
          color: var(--text-muted);
          font-weight: 600;
        }
      `}</style>
    </section>
  );
}
