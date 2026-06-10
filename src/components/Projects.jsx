import React, { useState } from 'react';
import { Database, LineChart, Layers, Cloud, GitBranch, HeartPulse } from 'lucide-react';

export default function Projects() {
  const [activeAzureTab, setActiveAzureTab]         = useState('executive');
  const [activeDashboardTab, setActiveDashboardTab] = useState('engagement');
  const [activeSuperstoreTab, setActiveSuperstoreTab] = useState('customer');

  /* ─── Azure End-to-End Project Tabs ─── */
  const azureTabs = [
    {
      id: 'executive',
      label: 'Executive Sales Overview',
      image: '/images/azure_executive.png',
      insights: [
        'Built on a full Azure pipeline: Data Lake Storage → Databricks → Data Factory → Azure SQL → Power BI.',
        'Dashboarded $13.76M in total sales, $3.30M profit, 25K orders, and a 32.94% profit margin.',
        'Category breakdown: Furniture, Technology & Office Supplies sales visualized with bar & line charts.',
        'State-level sales trends mapped with a smooth line chart to uncover regional growth patterns.'
      ]
    },
    {
      id: 'product',
      label: 'Product & Regional Analysis',
      image: '/images/azure_product.png',
      insights: [
        'Tracked 10K products, 2K customers, average order value of $550.67, and 3M total quantity sold.',
        'Regional sales breakdown: East led all regions, followed by West, South, and Central.',
        'Segment analysis: Consumer (57.11%) dominated, followed by Corporate (29.5%) and Home Office (18.39%).',
        'Sub-category analysis revealed Paper and Envelopes as top-volume items across order lines.'
      ]
    },
    {
      id: 'architecture',
      label: 'Azure Architecture',
      image: '/images/azure_architecture.png',
      insights: [
        'Deployed 5 Azure resources under the "Azuresana" Resource Group in Central India region.',
        'Azure SQL Database (Azuresanadb) used as the final analytical data warehouse.',
        'Azure Data Factory (V2) orchestrated the automated ETL pipeline for scheduled data loads.',
        'Azure Databricks (databricksana) performed PySpark-based data cleaning and Star Schema modeling.',
        'Azure Storage Account (azuresanastg) served as the raw Data Lake landing zone.'
      ]
    }
  ];

  /* ─── HR Analytics Tabs ─── */
  const hrTabs = [
    {
      id: 'engagement',
      label: 'Engagement Analysis',
      image: '/images/engagement_analysis.png',
      insights: [
        'Analyzed Average Engagement Score (294.17%) across 10 business units including BPC, CCDR, EW, and WBL.',
        'Tracked training outcomes and their correlation with performance and engagement scores.',
        'Identified high-engagement percentages (38.98%) to target retention risk departments.'
      ]
    },
    {
      id: 'employee',
      label: 'Employee Analysis',
      image: '/images/employee_analysis.png',
      insights: [
        'Monitored 2,845 total employees, identifying 2,458 active staff and 387 terminations.',
        'Mapped Gender Distribution (57.92% Female, 42.08% Male) and age distribution histograms.',
        'Correlated tenure length (12,572 total years) with employee performance scores.'
      ]
    },
    {
      id: 'training',
      label: 'Training Analysis',
      image: '/images/training_analysis.png',
      insights: [
        'Tracked completions (25.91%) across 5 sessions, evaluating technical and soft skill outcomes.',
        'Evaluated Avg Training Cost (₹559.28) and Cost per Successful Completion (₹565.03).',
        'Visualized monthly training counts to match training sessions with hiring spikes.'
      ]
    }
  ];

  /* ─── Superstore Sales Dashboard Tabs ─── */
  const superstoreTabs = [
    {
      id: 'customer',
      label: 'Customer Performance',
      image: '/images/superstore_customer.png',
      insights: [
        'Analyzed $2.30M in Total Sales and $286.40K Total Profits across 793 customers.',
        'Segmented customers by Consumer (50.56%), Corporate (30.74%), and Home Office (18.7%).',
        'Tracked Sum of Sales by Customer ID to identify top-value clients like ZC-21910 ($8K).'
      ]
    },
    {
      id: 'shipment',
      label: 'Shipment Efficiency',
      image: '/images/superstore_shipment.png',
      insights: [
        'Managed 9,994 total orders shipped with an average profit of $28.66 per shipment.',
        'Standard Class dominated at 59.72% of shipments, followed by Second Class (19.46%).',
        'Mapped geographic sales distribution using Microsoft Azure Maps to identify regional concentrations.'
      ]
    },
    {
      id: 'product',
      label: 'Product & Profitability',
      image: '/images/superstore_product.png',
      insights: [
        'Technology led sales at $0.84M, followed by Furniture ($0.74M) and Office Supplies ($0.72M).',
        'Identified 299 loss-making products — Furniture (122) and Office Supplies (121) as top loss categories.',
        'Drilled down sales by sub-category; Phones and Chairs were the highest revenue sub-categories.'
      ]
    }
  ];

  const currentAzureTab      = azureTabs.find(t => t.id === activeAzureTab);
  const currentHRTab         = hrTabs.find(t => t.id === activeDashboardTab);
  const currentSuperstoreTab = superstoreTabs.find(t => t.id === activeSuperstoreTab);

  /* ─── Smaller projects ─── */
  const otherProjects = [
    {
      title: 'Heart Attack Risk Prediction',
      tech: 'Python | Scikit-Learn | ML',
      desc: 'Predictive classification model analyzing health, lifestyle, and medical factors to assess cardiovascular risk.',
      details: [
        'Built a Logistic Regression classification model to predict binary risk outcomes.',
        'Conducted preprocessing, feature engineering, and EDA on 27 patient attributes.',
        'Analyzed key medical indicators including Cholesterol, Heart Rate, CK-MB, and Troponin.'
      ],
      icon: <HeartPulse size={22} />,
      color: 'green'
    },
    {
      title: 'Loan Approval EDA',
      tech: 'Python | Pandas | Seaborn',
      desc: 'Comprehensive EDA on a loan approval dataset to uncover approval patterns and risk factors.',
      details: [
        'Applied T-test, ANOVA, and Chi-square to validate statistical hypotheses.',
        'Feature engineering identified CIBIL score and income as dominant approval factors.',
        'Visualized distributions, outliers, and correlations across 10+ features.'
      ],
      icon: <Layers size={22} />,
      color: 'green'
    },
    {
      title: 'UPI Transaction Analysis',
      tech: 'SQL (MySQL)',
      desc: 'Analyzed 40,000+ UPI records across 22 cities for regional behaviour insights.',
      details: [
        'Complex SQL with Joins, CTEs, window functions, and aggregations.',
        'Identified peak transaction periods and city-level trends.',
        'Uncovered regional payment preferences for merchant optimization.'
      ],
      icon: <Database size={22} />,
      color: 'green'
    }
  ];

  /* helper: render a featured dashboard card */
  const FeaturedCard = ({ badge, badgeClass, tabs, activeTab, setTab, currentTab, techTag, techTagClass, title, desc, takeaway }) => (
    <div className="featured-project-card glass-panel">
      <div className={`project-badge ${badgeClass}`}>{badge}</div>
      <div className="featured-grid">
        {/* Left – screenshot viewer */}
        <div className="dashboard-viewer">
          <div className="dashboard-tabs">
            {tabs.map(tab => (
              <button
                key={tab.id}
                className={`dash-tab-btn ${activeTab === tab.id ? 'active' : ''}`}
                onClick={() => setTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>
          <div className="dashboard-screen-container">
            <img
              key={currentTab.id}
              src={currentTab.image}
              alt={currentTab.label}
              className="dashboard-screen"
            />
          </div>
        </div>

        {/* Right – info */}
        <div className="project-info">
          <span className={`project-tech-tag ${techTagClass}`}>{techTag}</span>
          <h3 className="project-title">{title}</h3>
          <p className="project-desc">{desc}</p>
          <div className="insight-box">
            <h4 className="insight-title">Key Insights — {currentTab.label}:</h4>
            <ul className="insight-list">
              {currentTab.insights.map((ins, i) => <li key={i}>{ins}</li>)}
            </ul>
          </div>
          <div className="project-takeaway">
            <strong>Impact:</strong> {takeaway}
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <section id="projects" className="projects-section">
      <h2 className="section-title reveal">Featured Projects</h2>
      <p className="section-subtitle reveal">Interactive dashboards, data pipelines, and business insights.</p>

      {/* ════ MAJOR PROJECT BANNER ════ */}
      <div className="major-project-banner">
        <div className="major-banner-left">
          <span className="major-badge">⭐ Major Project</span>
          <h3 className="major-banner-title">Azure End-to-End Sales Analytics</h3>
          <p className="major-banner-desc">
            Built a complete cloud data pipeline on Microsoft Azure and delivered executive-ready
            Power BI dashboards — from raw data ingestion to a Star Schema model and interactive visuals.
          </p>
          <div className="major-tech-pills">
            {['Azure Data Lake', 'Azure Databricks', 'Data Factory', 'Azure SQL', 'Power BI', 'PySpark', 'Star Schema'].map(t => (
              <span key={t} className="tech-pill">{t}</span>
            ))}
          </div>
        </div>
        <div className="major-banner-right">
          <div className="pipeline-steps">
            {[
              { icon: '🗄️', label: 'Data Lake Storage', sub: 'Raw ingestion' },
              { icon: '⚡', label: 'Azure Databricks', sub: 'PySpark cleaning' },
              { icon: '🔄', label: 'Data Factory', sub: 'ETL automation' },
              { icon: '🛢️', label: 'Azure SQL', sub: 'Star Schema DW' },
              { icon: '📊', label: 'Power BI', sub: 'Live dashboards' }
            ].map((step, i, arr) => (
              <React.Fragment key={step.label}>
                <div className="pipeline-step">
                  <div className="pipeline-icon">{step.icon}</div>
                  <span className="pipeline-label">{step.label}</span>
                  <span className="pipeline-sub">{step.sub}</span>
                </div>
                {i < arr.length - 1 && <div className="pipeline-arrow">→</div>}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>

      {/* Azure featured card */}
      <FeaturedCard
        badge="Azure · Power BI · End-to-End"
        badgeClass="project-badge--blue"
        tabs={azureTabs}
        activeTab={activeAzureTab}
        setTab={setActiveAzureTab}
        currentTab={currentAzureTab}
        techTag="Microsoft Azure + Power BI"
        techTagClass="project-tech-tag--blue"
        title="Azure End-to-End Sales Analytics"
        desc="Full cloud data pipeline from raw CSV ingestion → Azure Data Lake → Databricks PySpark transformations → Data Factory automation → Azure SQL Star Schema → Power BI executive dashboards."
        takeaway="Delivered a fully automated, cloud-native analytics solution processing 3M+ quantity records into live executive dashboards tracking $13.76M in sales and 32.94% profit margin."
      />

      {/* ════ HR Analytics ════ */}
      <div className="section-divider">
        <span>More Dashboard Projects</span>
      </div>

      <FeaturedCard
        badge="Tableau · HR Analytics"
        badgeClass=""
        tabs={hrTabs}
        activeTab={activeDashboardTab}
        setTab={setActiveDashboardTab}
        currentTab={currentHRTab}
        techTag="Tableau"
        techTagClass=""
        title="HR Analytics Dashboard"
        desc="Multi-page interactive Tableau dashboard to monitor employee metrics, training outcomes, and attrition — enabling HR teams to identify retention risks and department-level performance gaps."
        takeaway="Replaced static Excel tracking with an interactive tool, cutting report compilation time by 40% and giving stakeholders drill-down capabilities."
      />

      {/* ════ Superstore Sales ════ */}
      <FeaturedCard
        badge="Power BI · Sales Analytics"
        badgeClass="project-badge--amber"
        tabs={superstoreTabs}
        activeTab={activeSuperstoreTab}
        setTab={setActiveSuperstoreTab}
        currentTab={currentSuperstoreTab}
        techTag="Power BI"
        techTagClass="project-tech-tag--amber"
        title="Superstore Sales Dashboard"
        desc="3-page interactive Power BI dashboard analyzing $2.30M in sales across Customer Performance, Shipment Efficiency, and Product Profitability — with Microsoft Azure Maps geo-visuals."
        takeaway="Enabled executives to drill from national totals to individual customers, identifying $286K in profits and 299 loss-making product lines."
      />

      {/* ════ Other small projects ════ */}
      <h3 className="sub-section-title">More Analytics Projects</h3>
      <div className="projects-grid">
        {otherProjects.map((project, index) => (
          <div key={index} className="project-card glass-panel">
            <div className="project-card-header">
              <div className="project-icon-wrapper">{project.icon}</div>
              <span className="project-tech-label">{project.tech}</span>
            </div>
            <h4 className="project-card-title">{project.title}</h4>
            <p className="project-card-desc">{project.desc}</p>
            <div className="project-bullet-container">
              <h5 className="bullet-title">Key Work:</h5>
              <ul className="project-bullets">
                {project.details.map((detail, idx) => <li key={idx}>{detail}</li>)}
              </ul>
            </div>
          </div>
        ))}
      </div>

      <style>{`
        /* ── Section ── */
        .projects-section { padding-bottom: 80px; }
        .section-divider {
          display: flex; align-items: center; gap: 16px;
          margin: 48px 0 32px;
          color: var(--text-muted); font-size: 0.9rem; font-weight: 600;
        }
        .section-divider::before, .section-divider::after {
          content: ''; flex: 1; height: 1px; background: var(--border-color);
        }
        .sub-section-title { font-size: 1.8rem; margin: 52px 0 28px; text-align: center; }

        /* ── Major Banner ── */
        .major-project-banner {
          display: grid;
          grid-template-columns: 1fr 1.1fr;
          gap: 40px;
          align-items: center;
          background: linear-gradient(135deg, #0f2027 0%, #1a3a2a 50%, #0f2027 100%);
          border-radius: 20px;
          padding: 36px 40px;
          margin-bottom: 20px;
          border: 1px solid rgba(82,138,111,0.3);
          box-shadow: 0 8px 40px rgba(0,0,0,0.25);
          position: relative;
          overflow: hidden;
        }
        .major-project-banner::before {
          content: '';
          position: absolute; top: -60px; right: -60px;
          width: 240px; height: 240px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(46,90,68,0.3) 0%, transparent 70%);
        }
        .major-badge {
          display: inline-block;
          background: linear-gradient(90deg, #f0c040, #e09820);
          color: #1a0e00;
          font-size: 0.75rem; font-weight: 800;
          padding: 5px 14px; border-radius: 20px;
          letter-spacing: 0.5px; text-transform: uppercase;
          margin-bottom: 14px;
        }
        .major-banner-title {
          font-size: 1.9rem; color: #ffffff;
          margin-bottom: 12px; line-height: 1.2;
        }
        .major-banner-desc {
          color: rgba(255,255,255,0.7); font-size: 0.95rem;
          line-height: 1.6; margin-bottom: 20px;
        }
        .major-tech-pills { display: flex; flex-wrap: wrap; gap: 8px; }
        .tech-pill {
          background: rgba(82,138,111,0.25);
          border: 1px solid rgba(82,138,111,0.4);
          color: #a8d5bb;
          font-size: 0.75rem; font-weight: 600;
          padding: 4px 12px; border-radius: 20px;
        }

        /* ── Pipeline steps ── */
        .pipeline-steps {
          display: flex; align-items: center;
          flex-wrap: wrap; gap: 6px;
          justify-content: center;
        }
        .pipeline-step {
          display: flex; flex-direction: column; align-items: center;
          gap: 4px; text-align: center;
          background: rgba(255,255,255,0.06);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 12px; padding: 12px 14px; min-width: 88px;
        }
        .pipeline-icon { font-size: 1.6rem; }
        .pipeline-label { font-size: 0.72rem; font-weight: 700; color: #ffffff; }
        .pipeline-sub { font-size: 0.65rem; color: rgba(255,255,255,0.5); }
        .pipeline-arrow { color: rgba(82,138,111,0.8); font-size: 1.2rem; font-weight: 700; }

        /* ── Featured cards ── */
        .featured-project-card {
          padding: 32px; border-radius: var(--card-radius);
          position: relative; overflow: hidden;
          border: 1px solid var(--primary-light);
          margin-bottom: 28px;
        }
        .project-badge {
          position: absolute; top: 16px; right: 16px;
          background-color: var(--primary); color: var(--text-on-primary);
          font-size: 0.72rem; font-weight: 700;
          padding: 6px 14px; border-radius: 20px;
          text-transform: uppercase; letter-spacing: 0.5px;
          white-space: nowrap;
        }
        .project-badge--blue  { background-color: #1a6bb5; }
        .project-badge--amber { background-color: #c97c2e; }

        .featured-grid {
          display: grid; grid-template-columns: 1.2fr 0.8fr;
          gap: 40px; align-items: flex-start; margin-top: 24px;
        }

        /* ── Viewer ── */
        .dashboard-viewer { display: flex; flex-direction: column; gap: 14px; }
        .dashboard-tabs {
          display: flex; gap: 8px; flex-wrap: wrap;
          border-bottom: 1px solid var(--border-color); padding-bottom: 8px;
        }
        .dash-tab-btn {
          background: none; border: none;
          color: var(--text-muted);
          padding: 7px 14px; font-weight: 600; font-size: 0.82rem;
          cursor: pointer; border-radius: 6px 6px 0 0;
          transition: var(--transition-smooth);
        }
        .dash-tab-btn:hover { color: var(--primary); background: var(--primary-glow); }
        .dash-tab-btn.active {
          color: var(--primary); background: var(--primary-glow);
          border-bottom: 2px solid var(--primary);
        }
        .dashboard-screen-container {
          border-radius: 12px; overflow: hidden;
          border: 1px solid var(--border-color);
          box-shadow: var(--shadow-md);
          background-color: #fff; aspect-ratio: 16 / 10;
        }
        .dashboard-screen {
          width: 100%; height: 100%;
          object-fit: cover; display: block;
          transition: transform 0.4s ease;
        }
        .dashboard-screen:hover { transform: scale(1.01); }

        /* ── Info panel ── */
        .project-info { display: flex; flex-direction: column; gap: 16px; }
        .project-tech-tag {
          font-size: 0.78rem; font-weight: 700;
          color: var(--primary); text-transform: uppercase; letter-spacing: 1px;
        }
        .project-tech-tag--blue  { color: #1a6bb5; }
        .project-tech-tag--amber { color: #c97c2e; }
        .project-title { font-size: 1.75rem; line-height: 1.2; }
        .project-desc  { font-size: 0.93rem; color: var(--text-muted); }

        .insight-box {
          background-color: var(--primary-glow); padding: 18px;
          border-radius: 12px; border-left: 4px solid var(--primary);
        }
        .insight-title { font-size: 0.88rem; font-weight: 700; margin-bottom: 10px; }
        .insight-list { list-style: none; display: flex; flex-direction: column; gap: 7px; }
        .insight-list li {
          font-size: 0.82rem; color: var(--text-muted);
          position: relative; padding-left: 14px;
        }
        .insight-list li::before { content: '•'; position: absolute; left: 0; color: var(--primary); font-weight: bold; }

        .project-takeaway {
          font-size: 0.83rem; color: var(--text-muted);
          border-top: 1px solid var(--border-color); padding-top: 14px;
        }

        /* ── Other project cards ── */
        .projects-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 26px;
        }
        .project-card {
          padding: 24px; border-radius: var(--card-radius);
          display: flex; flex-direction: column;
          transition: var(--transition-smooth);
        }
        .project-card:hover { transform: translateY(-4px); box-shadow: var(--shadow-md); border-color: var(--primary); }
        .project-card-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 18px; }
        .project-icon-wrapper {
          width: 44px; height: 44px;
          background: var(--primary-glow); color: var(--primary);
          border-radius: 10px;
          display: flex; align-items: center; justify-content: center;
        }
        .project-tech-label {
          font-size: 0.72rem; font-weight: 700;
          color: var(--primary); background: var(--primary-glow);
          padding: 4px 10px; border-radius: 12px;
        }
        .project-card-title  { font-size: 1.25rem; margin-bottom: 10px; }
        .project-card-desc   { font-size: 0.84rem; color: var(--text-muted); margin-bottom: 18px; }
        .project-bullet-container { border-top: 1px solid var(--border-color); padding-top: 14px; flex-grow: 1; }
        .bullet-title { font-size: 0.84rem; font-weight: 700; margin-bottom: 8px; }
        .project-bullets { list-style: none; display: flex; flex-direction: column; gap: 6px; }
        .project-bullets li { font-size: 0.79rem; color: var(--text-muted); position: relative; padding-left: 14px; }
        .project-bullets li::before { content: '→'; position: absolute; left: 0; color: var(--primary); }

        /* ── Responsive ── */
        @media (max-width: 968px) {
          .major-project-banner { grid-template-columns: 1fr; }
          .pipeline-steps { justify-content: flex-start; }
          .featured-grid { grid-template-columns: 1fr; gap: 28px; }
          .project-title { font-size: 1.5rem; }
          .major-banner-title { font-size: 1.6rem; }
        }
        @media (max-width: 576px) {
          .major-project-banner { padding: 24px 20px; }
          .pipeline-step { min-width: 72px; padding: 10px; }
          .pipeline-label { font-size: 0.65rem; }
        }
      `}</style>
    </section>
  );
}
