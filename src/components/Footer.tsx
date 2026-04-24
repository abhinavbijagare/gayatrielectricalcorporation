import { NavLink } from 'react-router-dom';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/services', label: 'Our Services' },
  { to: '/projects', label: 'Projects' },
  { to: '/contact', label: 'Contact Us' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          {/* Brand */}
          <div>
            <div className="footer-brand-logo">
              <img src="/images/logo.png" alt="GEC Logo" className="footer-brand-img" />
              <div>
                <div className="footer-brand-name">Gayatri Electrical<br />Corporation</div>
                <div className="footer-brand-sub">Est. 2002</div>
              </div>
            </div>
            <p className="footer-brand-desc">
              Licensed electrical contractors delivering safe, certified electrical solutions across Mumbai &amp; Navi Mumbai for 24+ years.
            </p>
          </div>

          {/* Contact */}
          <div>
            <div className="footer-col-title">Contact</div>
            <div className="footer-contact-item">
              <span className="footer-contact-label">Contact Person</span>
              <span className="footer-contact-val">Sunil O. Bijagare</span>
            </div>
            <div className="footer-contact-item">
              <span className="footer-contact-label">Phone</span>
              <span className="footer-contact-val"><a href="tel:+919820972266">+91 98209 72266</a></span>
            </div>
            <div className="footer-contact-item">
              <span className="footer-contact-label">Alt Phone</span>
              <span className="footer-contact-val"><a href="tel:+918779882202">+91 87798 82202</a></span>
            </div>
            <div className="footer-contact-item">
              <span className="footer-contact-label">WhatsApp</span>
              <span className="footer-contact-val">
                <a href="https://wa.me/919820972266" target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>
              </span>
            </div>
            <div className="footer-contact-item">
              <span className="footer-contact-label">Email</span>
              <span className="footer-contact-val" style={{ wordBreak: 'break-all', fontSize: '0.8rem' }}>
                <a href="mailto:gayatrielectricalcorporation@gmail.com">gayatrielectricalcorporation@gmail.com</a>
              </span>
            </div>
            <div className="footer-contact-item">
              <span className="footer-contact-label">Office</span>
              <span className="footer-contact-val" style={{ fontSize: '0.8125rem', lineHeight: 1.5 }}>
                G-7/304, Sec-9, Ghansoli,<br />Navi Mumbai – 400 701
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <div className="footer-col-title">Quick Links</div>
            <ul className="footer-links">
              {navLinks.map(link => (
                <li key={link.to}>
                  <NavLink to={link.to} className="footer-link">{link.label}</NavLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Actions */}
          <div>
            <div className="footer-col-title">Get In Touch</div>
            <div className="footer-action-btns">
              <a href="tel:+919820972266" className="footer-action-btn">
                📞 Call Now
              </a>
              <a href="https://wa.me/919820972266" target="_blank" rel="noopener noreferrer" className="footer-action-btn">
                💬 WhatsApp Chat
              </a>
              <a href="mailto:gayatrielectricalcorporation@gmail.com" className="footer-action-btn">
                ✉️ Send Email
              </a>
              <NavLink to="/contact" className="footer-action-btn">
                📋 Request Quote
              </NavLink>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom">
          <span className="footer-copy">
            © {year} Gayatri Electrical Corporation. All rights reserved.
          </span>
          <span className="footer-tagline">
            "Powering spaces with safety & reliability."
          </span>
        </div>
      </div>
    </footer>
  );
}
