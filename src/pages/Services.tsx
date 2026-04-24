import { useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { useReveal } from '../hooks/useReveal';

const services = [
  {
    icon: '🔋',
    title: 'HT / LT Substation & Power Supply',
    desc: 'Complete design, supply, installation and commissioning of High Tension and Low Tension substations for residential, commercial and industrial projects.',
    points: ['HT Line Installation', 'Transformer Setup', 'LT Panel & Distribution', 'Power Factor Correction'],
    featured: false,
  },
  {
    icon: '💡',
    title: 'Indoor Electrical Work',
    desc: 'Full scope internal electrical installations for residential apartments, housing societies, offices and commercial complexes.',
    points: ['Internal Wiring & Conduits', 'Light & Fan Points', 'DB Panel Installation', 'Fire Alarm Integration'],
    featured: false,
  },
  {
    icon: '🌐',
    title: 'Outdoor Electrical Work',
    desc: 'External electrical infrastructure including street lighting, compound lighting, external cable routing, and outdoor power distribution.',
    points: ['Street Light Poles & Wiring', 'External Cable Laying', 'Compound & Garden Lights', 'Overhead Line Works'],
    featured: false,
  },
  {
    icon: '🔧',
    title: 'Electrical Maintenance',
    desc: 'Preventive and corrective electrical maintenance services for housing societies, offices, industries and government buildings.',
    points: ['Scheduled Preventive AMC', 'Fault Detection & Repair', 'Panel Maintenance', 'Emergency Response'],
    featured: false,
  },
  {
    icon: '📋',
    title: 'Full Contract Electrical Projects',
    desc: 'Turnkey electrical contracting from project planning and material procurement to installation, testing and handover.',
    points: ['Project Planning', 'Material Procurement', 'Installation & Testing', 'Commissioning & Handover'],
    featured: false,
  },
  {
    icon: '🏭',
    title: 'Industrial Electrical Solutions',
    desc: 'Specialized high-capacity electrical installations for MIDC industrial estates, factories, chemical plants and manufacturing units.',
    points: ['Industrial Load Wiring', 'Motor & Drive Connections', 'Control Panel Work', 'MIDC Compliance'],
    featured: false,
  },
  {
    icon: '🏛️',
    title: 'Government Tender Work',
    desc: 'Experienced in executing government-tendered electrical projects including CIDCO, PMAY, Mhada and other public works department projects.',
    points: ['CIDCO & PMAY Projects', 'Mhada Housing Schemes', 'PWD Electrical Works', 'Documentation & Compliance'],
    featured: false,
  },
  {
    icon: '🔌',
    title: 'Wiring, Fittings & Panels',
    desc: 'Supply and installation of all types of electrical wiring, distribution boards, MCBs, MCCBs, switchgear and electrical fittings.',
    points: ['DB & MDB Panels', 'MCB / MCCB Installation', 'Switchgear & Contactors', 'Cable Management'],
    featured: false,
  },
  {
    icon: '📑',
    title: 'Liaisoning & Licensing Works',
    desc: 'End-to-end electrical licensing, approvals and statutory liaisoning with MSEDCL, CIDCO, municipal and state electricity boards.',
    points: ['MSEDCL Coordination', 'Electrical Inspector Clearance', 'Load Sanction Approval', 'Completion Certificates'],
    featured: false,
  },
  {
    icon: '✨',
    title: 'Custom Electrical Solutions',
    desc: 'Bespoke electrical solutions tailored to unique project requirements — from luxury residential to specialized industrial and commercial needs.',
    points: ['Custom Load Designs', 'Energy Audit & Savings', 'Smart Panel Integration', 'Specialized Consulting'],
    featured: true,
  },
];

export default function Services() {
  useReveal();

  useEffect(() => {
    document.title = 'Services – Gayatri Electrical Corporation';
  }, []);

  return (
    <>
      {/* Page Hero */}
      <section className="page-hero">
        <div className="container">
          <div className="page-hero-content">
            <span className="page-hero-tag">What We Do</span>
            <h1 className="page-hero-title">
              Specialised electrical services for every type of project.
            </h1>
            <p className="page-hero-desc">
              From HT substations to full turnkey electrical contracts — we deliver end-to-end electrical solutions with 24+ years of expertise.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section">
        <div className="container">
          <div className="section-header centered reveal">
            <span className="section-tag">Our Capabilities</span>
            <h2 className="section-title">10 Specialised Service Areas</h2>
            <div className="section-divider"></div>
            <p className="section-desc">
              Whether it's a single apartment block or a 1,000-unit government housing scheme, we have the expertise, license, and team to deliver.
            </p>
          </div>

          <div className="services-grid">
            {services.map((s, i) => (
              <div key={i} className={`service-card reveal${s.featured ? ' featured' : ''}`}>
                <div className="service-card-icon">{s.icon}</div>
                {s.featured && (
                  <span className="badge badge-accent" style={{ marginBottom: 10 }}>Featured Service</span>
                )}
                <h3 className="service-card-title">{s.title}</h3>
                <p className="service-card-desc">{s.desc}</p>
                <ul className="service-card-list">
                  {s.points.map((p, j) => <li key={j}>{p}</li>)}
                </ul>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div style={{ textAlign: 'center', marginTop: 56, padding: '40px', background: 'linear-gradient(135deg,var(--primary),#0d3060)', borderRadius: 'var(--radius-lg)' }}>
            <h3 style={{ fontSize: 'clamp(1.25rem,2.5vw,1.75rem)', fontWeight: 800, color: '#fff', marginBottom: 12 }}>
              Need a service not listed? Let's talk.
            </h3>
            <p style={{ color: 'rgba(255,255,255,0.65)', marginBottom: 28, fontSize: '1rem' }}>
              We handle all kinds of electrical works — get in touch and we'll advise the best solution.
            </p>
            <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
              <NavLink to="/contact" className="btn btn-primary">Request a Quote →</NavLink>
              <a href="tel:+919820972266" className="btn btn-outline">📞 Call Now</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
