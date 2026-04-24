import { useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { useReveal } from '../hooks/useReveal';

const projects = [
  {
    abbr: 'BGS',
    client: 'B.G. Shirke Construction',
    title: 'CIDCO Mass Housing – Dronagiri',
    desc: 'Full electrical installation for CIDCO mass housing scheme including HT/LT substation, internal wiring, and external electrical infrastructure.',
    type: 'Government',
  },
  {
    abbr: 'BGS',
    client: 'B.G. Shirke Construction',
    title: 'Nhuva Housing Project – Khani',
    desc: 'Electrical contracting for multi-block housing project with substation, distribution panels and complete internal works.',
    type: 'Government',
  },
  {
    abbr: 'BGS',
    client: 'B.G. Shirke Construction',
    title: 'PMAY Project Mhada – Ambarnath',
    desc: 'PMAY scheme electrical work under Mhada including wiring, DB panels, external lighting and load sanction liaisoning.',
    type: 'Government',
  },
  {
    abbr: 'BGS',
    client: 'B.G. Shirke Construction',
    title: 'PMAY Mass Housing – Nawade',
    desc: 'Mass housing project electrical works — substations, wiring, fittings, external infrastructure and electrical completion certificates.',
    type: 'Government',
  },
  {
    abbr: 'SP',
    client: 'Shapoorji Pallonji & Co.',
    title: 'Commercial Project – Andheri',
    desc: 'Large-scale commercial electrical works including HT/LT systems, office wiring, emergency systems, and full panel installations.',
    type: 'Private',
  },
  {
    abbr: 'SSB',
    client: 'Shree Sawan Builders',
    title: 'Residential Electrical Works',
    desc: 'Complete residential complex electrical installation covering all units, common areas, staircases and compound lighting.',
    type: 'Private',
  },
  {
    abbr: 'SSB',
    client: 'Shree Sawan Buildicon',
    title: 'Nerul Housing Project',
    desc: 'Multi-storey residential electrical works in Nerul — internal wiring, DB panels, external cable and electrical commissioning.',
    type: 'Private',
  },
  {
    abbr: 'SSE',
    client: 'Shree Sawan Enterprises',
    title: 'Kharghar Residential Complex',
    desc: 'Electrical contracting for residential complex in Kharghar including substation coordination, internal wiring and finishes.',
    type: 'Private',
  },
  {
    abbr: 'AE',
    client: 'Ambika Enterprises',
    title: 'Sanpada Commercial Works',
    desc: 'Commercial building electrical works in Sanpada — panel installation, wiring, AC points, lighting circuits and safety systems.',
    type: 'Private',
  },
  {
    abbr: 'RE',
    client: 'Ravechi Enterprises',
    title: 'Kharghar Electrical Installations',
    desc: 'Residential and commercial electrical installation scope in Kharghar with complete wiring, fittings and infrastructure.',
    type: 'Private',
  },
  {
    abbr: 'SGB',
    client: 'Sadguru Builders',
    title: 'Nerul Residential Project',
    desc: 'End-to-end electrical works for Sadguru Builders residential project in Nerul — design, supply, installation and handover.',
    type: 'Private',
  },
  {
    abbr: 'RSB',
    client: 'R.S. Builders',
    title: 'Kharghar Housing Project',
    desc: 'Full electrical contracting for housing project in Kharghar. Includes substation works, wiring and external infrastructure.',
    type: 'Private',
  },
  {
    abbr: 'RSB',
    client: 'R.S. Builders',
    title: 'Sec-34B Electrical Works',
    desc: 'Residential electrical project at Sector 34B — all wiring, lighting, DB panels, external cable and finishing works.',
    type: 'Private',
  },
  {
    abbr: 'NMS',
    client: 'N.M.S. Builders',
    title: 'Sec-18 Residential Electrical',
    desc: 'Electrical works for N.M.S. Builders residential project at Sector 18 including all internal and external electrical works.',
    type: 'Private',
  },
  {
    abbr: 'FM',
    client: 'Fleet Management',
    title: 'Nerul Office Electrical Works',
    desc: 'Office complex electrical works in Nerul — power distribution, lighting, UPS wiring, DB panels and electrical safety compliance.',
    type: 'Industrial',
  },
  {
    abbr: 'NGC',
    client: 'Neogen Chemicals',
    title: 'M.I.D.C. Industrial Electrical',
    desc: 'Industrial electrical installation at MIDC facility for Neogen Chemicals — high-capacity wiring, motor connections and panels.',
    type: 'Industrial',
  },
  {
    abbr: 'MOT',
    client: 'MOTS Realtors',
    title: 'TTC Industrial Area Electrical',
    desc: 'Industrial area electrical contract at TTC — substation, HT/LT works, power distribution and MIDC compliance liaisoning.',
    type: 'Industrial',
  },
];

const typeColors: Record<string, React.CSSProperties> = {
  Government: {
    background: 'rgba(255,193,7,0.12)',
    color: '#b45309',
    border: '1px solid rgba(255,193,7,0.3)',
  },
  Private: {
    background: 'rgba(10,37,64,0.07)',
    color: '#64748b',
    border: '1px solid rgba(10,37,64,0.12)',
  },
  Industrial: {
    background: 'rgba(59,130,246,0.1)',
    color: '#1d4ed8',
    border: '1px solid rgba(59,130,246,0.2)',
  },
};

export default function Projects() {
  useReveal();

  useEffect(() => {
    document.title = 'Projects – Gayatri Electrical Corporation';
  }, []);

  return (
    <>
      {/* Page Hero */}
      <section className="page-hero">
        <div className="container">
          <div className="page-hero-content">
            <span className="page-hero-tag">Our Work</span>
            <h1 className="page-hero-title">
              Recent electrical works &amp; contract executions.
            </h1>
            <p className="page-hero-desc">
              17+ major projects across government housing, private residential and industrial sectors in Mumbai &amp; Navi Mumbai.
            </p>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="section">
        <div className="container">
          <div className="section-header centered reveal">
            <span className="section-tag">Portfolio</span>
            <h2 className="section-title">Completed Projects</h2>
            <div className="section-divider"></div>
            <p className="section-desc">
              Each project represents our commitment to quality, safety and timely delivery — backed by our 24+ years of electrical contracting experience.
            </p>
          </div>

          {/* Legend */}
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 40 }}>
            {(['Government', 'Private', 'Industrial'] as const).map(t => (
              <span key={t} className="badge" style={{ ...typeColors[t], padding: '6px 14px', fontSize: '0.8125rem', fontWeight: 600, borderRadius: '999px' }}>
                {t} Project
              </span>
            ))}
          </div>

          <div className="projects-grid">
            {projects.map((p, i) => (
              <div className="project-card reveal" key={i}>
                <div className="project-card-img">
                  <div className="project-card-abbr">{p.abbr}</div>
                </div>
                <div className="project-card-body">
                  <div className="project-card-badge">
                    <span className="badge" style={{ ...typeColors[p.type], fontSize: '0.6875rem', fontWeight: 700, padding: '3px 10px', borderRadius: '999px' }}>
                      {p.type}
                    </span>
                  </div>
                  <h3 className="project-card-title">{p.title}</h3>
                  <div style={{ fontSize: '0.75rem', color: 'var(--accent-strong)', fontWeight: 600, marginBottom: 6 }}>
                    {p.client}
                  </div>
                  <p className="project-card-desc">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div style={{ textAlign: 'center', marginTop: 56 }}>
            <p style={{ color: 'var(--muted)', fontSize: '1rem', marginBottom: 20 }}>
              Looking to add your project to our portfolio?
            </p>
            <NavLink to="/contact" className="btn btn-primary">
              Request a Quote →
            </NavLink>
          </div>
        </div>
      </section>
    </>
  );
}
