import { useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { useReveal } from '../hooks/useReveal';

const recentWorks = [
  { company: 'B.G. Shirke Construction Technology', work: 'CIDCO Mass Housing Project – Dronagiri', type: 'Govt' },
  { company: 'B.G. Shirke Construction Technology', work: 'Nhuva Housing Project – Khoni', type: 'Govt' },
  { company: 'B.G. Shirke Construction Technology', work: 'PMAY Project Mahada – Ambarnath', type: 'Govt' },
  { company: 'B.G. Shirke Construction Technology', work: 'PMAY Mass Housing Project – Nawade', type: 'Govt' },
  { company: 'Shapoorji Pallonji & Co.', work: 'Commercial Project – Andheri', type: 'Private' },
  { company: 'Shree Sawan Builders', work: 'Residential Electrical Works', type: 'Private' },
  { company: 'Shree Sawan Buildicon', work: 'Nerul Housing Project', type: 'Private' },
  { company: 'Shree Sawan Enterprises', work: 'Kharghar Residential Complex', type: 'Private' },
  { company: 'Ambika Enterprises', work: 'Sanpada Commercial Works', type: 'Private' },
  { company: 'Ravechi Enterprises', work: 'Kharghar Electrical Installations', type: 'Private' },
  { company: 'Sadguru Builders', work: 'Nerul Residential Project', type: 'Private' },
  { company: 'R.S. Builders', work: 'Kharghar Housing Project', type: 'Private' },
  { company: 'R.S. Builders', work: 'Sec-34B Electrical Works', type: 'Private' },
  { company: 'N.M.S. Builders', work: 'Sec-18 Residential Electrical', type: 'Private' },
  { company: 'Fleet Management', work: 'Nerul Office Electrical Works', type: 'Industrial' },
  { company: 'Neogen Chemicals', work: 'M.I.D.C. Industrial Electrical', type: 'Industrial' },
  { company: 'MOTS Realtors', work: 'TTC Industrial Area Electrical', type: 'Industrial' },
];

export default function Home() {
  useReveal();

  useEffect(() => {
    document.title = 'Gayatri Electrical Corporation – Licensed Electrical Contractors, Mumbai';
  }, []);

  return (
    <>
      {/* ===== HERO ===== */}
      <section className="hero">
        <div className="container">
          <div className="hero-inner">
            {/* Left Column */}
            <div className="hero-left">
              <div className="hero-badge">
                ⚡ Govt. Licensed Electrical Contractors
              </div>

              <h1 className="hero-title">
                Powering spaces with <span>safe, certified</span> electrical solutions.
              </h1>

              <p className="hero-desc">
                Gayatri Electrical Corporation brings 24+ years of expertise in indoor &amp; outdoor electrical works,
                serving both private and government projects across Mumbai &amp; Navi Mumbai with precision and compliance.
              </p>

              <div className="hero-highlight">
                🏛️ &nbsp;Govt. License Electrical Contractors – Trusted Since 2000
              </div>

              <div className="hero-ctas">
                <a href="tel:+919820972266" className="btn btn-primary">
                  📞 Call Now
                </a>
                <NavLink to="/contact" className="btn btn-outline">
                  Request a Project Quote →
                </NavLink>
              </div>

              <div className="hero-meta">
                <div className="hero-meta-item">
                  <span className="hero-meta-value">24+</span>
                  <span className="hero-meta-label">Years Experience</span>
                </div>
                <div className="hero-meta-item">
                  <span className="hero-meta-value">Private &amp; Govt</span>
                  <span className="hero-meta-label">Project Types</span>
                </div>
                <div className="hero-meta-item">
                  <span className="hero-meta-value">Safety · Reliability</span>
                  <span className="hero-meta-label">Our Core Values</span>
                </div>
              </div>
            </div>

            {/* Right Column – Cards */}
            <div className="hero-cards">
              <div className="hero-card hero-card-primary">
                <div className="hero-card-icon">⚡</div>
                <div className="hero-card-title">End-to-End Electrical Contracting</div>
                <ul className="hero-card-list">
                  <li>HT / LT Substation Installation</li>
                  <li>Indoor &amp; Outdoor Electrical Works</li>
                  <li>Industrial &amp; Commercial Projects</li>
                  <li>Government Tender Execution</li>
                  <li>Electrical Maintenance Services</li>
                </ul>
              </div>

              <div className="hero-card hero-card-secondary">
                <div className="hero-card-icon">🏆</div>
                <div className="hero-card-title">Why Choose Gayatri Electrical?</div>
                <p className="hero-card-text">
                  Licensed, experienced and compliance-driven. We deliver every project on time, within budget, and
                  with full adherence to electrical safety standards — from single residential units to large-scale
                  government housing and MIDC industrial complexes.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== RECENT WORKS TABLE ===== */}
      <section className="section" style={{ background: 'var(--bg)' }}>
        <div className="container">
          <div className="section-header reveal">
            <span className="section-tag">Track Record</span>
            <h2 className="section-title">Recent Electrical Works &amp; Contracts</h2>
            <div className="section-divider"></div>
            <p className="section-desc" style={{ marginTop: 0 }}>
              A snapshot of projects executed across Mumbai &amp; Navi Mumbai — spanning government housing, private residential and industrial electrical installations.
            </p>
          </div>

          <div className="works-overflow reveal">
            <div className="works-table-wrap">
              <table className="works-table">
                <thead>
                  <tr>
                    <th>Company / Client</th>
                    <th>Work Executed</th>
                    <th>Project Type</th>
                  </tr>
                </thead>
                <tbody>
                  {recentWorks.map((row, i) => (
                    <tr key={i}>
                      <td>{row.company}</td>
                      <td>{row.work}</td>
                      <td>
                        <span
                          className={`badge ${row.type === 'Govt' ? 'badge-accent' : row.type === 'Industrial' ? '' : 'badge-muted'}`}
                          style={row.type === 'Industrial' ? {
                            background: 'rgba(10,37,64,0.08)',
                            color: 'var(--primary)',
                            border: '1px solid rgba(10,37,64,0.15)',
                            fontSize: '0.75rem',
                            fontWeight: 600,
                            padding: '4px 12px',
                            borderRadius: '999px',
                          } : {}}
                        >
                          {row.type}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div style={{ textAlign: 'center', marginTop: 32 }}>
            <NavLink to="/projects" className="btn btn-dark">
              View All Projects →
            </NavLink>
          </div>
        </div>
      </section>

      {/* ===== CTA BAND ===== */}
      <section style={{
        background: 'linear-gradient(135deg, var(--primary) 0%, #0d3060 100%)',
        padding: 'clamp(48px,7vw,80px) 0',
      }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <span className="section-tag" style={{ color: 'var(--accent)', display: 'block', marginBottom: 12 }}>
            Let's Work Together
          </span>
          <h2 style={{ fontSize: 'clamp(1.5rem,3vw,2.25rem)', fontWeight: 800, color: '#fff', marginBottom: 16, letterSpacing: '-0.02em' }}>
            Have an electrical project in mind?
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '1.0625rem', marginBottom: 32, maxWidth: 500, margin: '0 auto 32px' }}>
            Call us, WhatsApp, or fill out our contact form. We'll provide a clear plan and quote.
          </p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href="tel:+919820972266" className="btn btn-primary">📞 Call +91 98209 72266</a>
            <NavLink to="/contact" className="btn btn-outline">Request a Quote →</NavLink>
            <a href="https://wa.me/919820972266" target="_blank" rel="noopener noreferrer" className="btn" style={{ background: '#25D366', color: '#fff', borderRadius: '999px' }}>
              💬 WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
