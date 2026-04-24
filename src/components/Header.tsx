import { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/projects', label: 'Projects' },
  { to: '/contact', label: 'Contact' },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  // Close menu on route change
  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location.pathname]);

  return (
    <>
      <header className="header">
        <div className="container">
          <div className="header-inner">
            {/* Logo */}
            <NavLink to="/" className="header-logo">
              <img
                src="/images/logo.png"
                alt="Gayatri Electrical Corporation Logo"
                className="header-logo-img"
              />
              <div className="header-logo-text">
                <span className="header-logo-name">Gayatri Electrical Corporation</span>
                <span className="header-logo-sub">Electrical Contractors</span>
                <span className="header-logo-md">MD: Sunil O. Bijagare</span>
              </div>
            </NavLink>

            {/* Desktop Nav */}
            <nav className="header-nav">
              {navLinks.map(link => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>

            {/* Desktop Contact */}
            <div className="header-contact">
              <a href="tel:+919820972266" className="header-phone">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
                </svg>
                +91 98209 72266
              </a>
              <a href="mailto:gayatrielectricalcorporation@gmail.com" className="header-email">
                gayatrielectricalcorporation@gmail.com
              </a>
            </div>

            {/* Hamburger */}
            <button
              className={`hamburger${menuOpen ? ' open' : ''}`}
              onClick={() => setMenuOpen(v => !v)}
              aria-label="Toggle navigation menu"
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Nav Drawer */}
      <nav className={`mobile-nav${menuOpen ? ' open' : ''}`}>
        {navLinks.map(link => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.to === '/'}
            className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
            onClick={() => setMenuOpen(false)}
          >
            {link.label}
          </NavLink>
        ))}
        <div style={{ marginTop: 12, padding: '12px 16px', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
          <a href="tel:+919820972266" style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.875rem', display: 'flex', alignItems: 'center', gap: 8 }}>
            📞 +91 98209 72266
          </a>
        </div>
      </nav>

      {/* Overlay */}
      {menuOpen && (
        <div
          style={{ position: 'fixed', inset: 0, zIndex: 998, background: 'rgba(0,0,0,0.35)', backdropFilter: 'blur(2px)' }}
          onClick={() => setMenuOpen(false)}
        />
      )}
    </>
  );
}
