import { useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { useReveal } from '../hooks/useReveal';

const aboutCards = [
  {
    icon: '🛡️',
    title: 'Safety & Compliance First',
    desc: 'Every installation follows strict electrical safety codes and government regulations. We are fully licensed and inspected, ensuring zero compromise on safety.',
  },
  {
    icon: '🔌',
    title: 'End-to-End Capability',
    desc: 'From HT/LT substations to internal wiring and maintenance — we handle the complete scope of electrical work under one roof, saving you coordination hassle.',
  },
  {
    icon: '🏛️',
    title: 'Government Project Experience',
    desc: 'With deep experience in CIDCO, PMAY, Mhada and other government-tendered projects, we understand the compliance, documentation and timelines required.',
  },
  {
    icon: '⏱️',
    title: 'On-Time Delivery',
    desc: 'Our project management processes ensure timely completion. We plan, schedule and execute every project milestone with commitment to deadlines.',
  },
  {
    icon: '🏭',
    title: 'Industrial Expertise',
    desc: 'Specialized in MIDC industrial electrical installations including high-capacity power supply, panel work, and compliance-driven industrial wiring.',
  },
  {
    icon: '📋',
    title: 'Full Liaisoning Support',
    desc: 'We assist with electrical licensing, government approvals, and statutory liaisoning — making your project smooth from sanction to handover.',
  },
];

export default function About() {
  useReveal();

  useEffect(() => {
    document.title = 'About – Gayatri Electrical Corporation';
  }, []);

  return (
    <>
      {/* Page Hero */}
      <section className="page-hero">
        <div className="container">
          <div className="page-hero-content">
            <span className="page-hero-tag">Who We Are</span>
            <h1 className="page-hero-title">
              Electrical partners you can trust with critical infrastructure.
            </h1>
            <p className="page-hero-desc">
              24+ years of proven expertise across Mumbai & Navi Mumbai — private, government, and industrial projects.
            </p>
          </div>
        </div>
      </section>

      {/* About Content */}
      <section className="section about-section-bg">
        <div className="container">
          <div className="about-layout">
            {/* Left Header Col */}
            <div className="about-header-col reveal">
              <span className="section-tag">Our Story</span>
              <h2 className="section-title" style={{ marginBottom: 24 }}>
                Trusted electrical contractors since 2000.
              </h2>

              <div className="about-stat-row">
                <div className="about-stat">
                  <span className="about-stat-num">24+</span>
                  <span className="about-stat-label">Years in Business</span>
                </div>
                <div className="about-stat">
                  <span className="about-stat-num">100+</span>
                  <span className="about-stat-label">Projects Completed</span>
                </div>
                <div className="about-stat">
                  <span className="about-stat-num">2</span>
                  <span className="about-stat-label">Sectors Served</span>
                </div>
              </div>

              <div style={{ marginTop: 24, display: 'flex', flexDirection: 'column', gap: 12 }}>
                <NavLink to="/contact" className="btn btn-primary" style={{ width: 'fit-content' }}>
                  Get a Free Quote →
                </NavLink>
                <NavLink to="/services" className="btn btn-dark" style={{ width: 'fit-content' }}>
                  Explore Our Services
                </NavLink>
              </div>
            </div>

            {/* Right Content Col */}
            <div>
              <p className="section-desc reveal" style={{ maxWidth: '100%', marginBottom: 20 }}>
                Gayatri Electrical Corporation was founded in 2002 by <strong>Sunil O. Bijagare</strong>, with a clear vision —
                to deliver electrical contracting services that are safe, code-compliant, and built to last. Based in
                Ghansoli, Navi Mumbai, we have grown from local residential projects to executing large-scale government
                housing schemes and industrial electrical installations.
              </p>
              <p className="section-desc reveal" style={{ maxWidth: '100%', marginBottom: 20 }}>
                Over two-plus decades, we have built a reputation for reliability, technical excellence, and the ability to
                handle complex scopes — including HT/LT substations, CIDCO mass housing, PMAY projects, MIDC industrial
                complexes, and commercial high-rises in Mumbai and Navi Mumbai.
              </p>
              <p className="section-desc reveal" style={{ maxWidth: '100%', marginBottom: 32 }}>
                Our approach is straightforward: understand the project requirements fully, plan meticulously, execute
                safely, and deliver on time. We work as a true partner to builders, developers, and government agencies —
                not just a contractor.
              </p>

              {/* Info Cards */}
              <div className="about-cards">
                {aboutCards.map((card, i) => (
                  <div className="about-card reveal" key={i}>
                    <div className="about-card-icon">{card.icon}</div>
                    <div className="about-card-title">{card.title}</div>
                    <p className="about-card-desc">{card.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Director Highlight */}
      <section className="section" style={{ background: 'var(--bg-elevated)' }}>
        <div className="container">
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'auto 1fr',
            gap: 40,
            alignItems: 'center',
            maxWidth: 800,
            margin: '0 auto',
            background: 'linear-gradient(135deg, var(--primary) 0%, #0d3060 100%)',
            borderRadius: 'var(--radius-lg)',
            padding: 'clamp(28px, 5vw, 48px)',
          }}>
            <div style={{
              width: 90,
              height: 90,
              borderRadius: '50%',
              background: 'rgba(255,193,7,0.15)',
              border: '3px solid rgba(255,193,7,0.35)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '2.5rem',
              flexShrink: 0,
            }}>
              👨‍💼
            </div>
            <div>
              <div style={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: 8 }}>
                Managing Director
              </div>
              <div style={{ fontSize: '1.375rem', fontWeight: 800, color: '#fff', marginBottom: 8 }}>
                Sunil O. Bijagare
              </div>
              <p style={{ fontSize: '0.9375rem', color: 'rgba(255,255,255,0.7)', lineHeight: 1.7 }}>
                With over 24 years in the electrical contracting industry, Sunil Bijagare leads every project
                with hands-on expertise and an unwavering commitment to quality. His deep knowledge of
                government compliance, site execution, and client relations has been the backbone of
                Gayatri Electrical Corporation's growth.
              </p>
              <div style={{ marginTop: 16, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <a href="tel:+919820972266" className="btn btn-primary" style={{ fontSize: '0.875rem', padding: '10px 20px' }}>
                  📞 +91 98209 72266
                </a>
                <a href="https://wa.me/919820972266" target="_blank" rel="noopener noreferrer" className="btn" style={{ background: '#25D366', color: '#fff', fontSize: '0.875rem', padding: '10px 20px', borderRadius: '999px' }}>
                  💬 WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
