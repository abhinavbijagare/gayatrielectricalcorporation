import { useEffect, useState } from 'react';
import { useReveal } from '../hooks/useReveal';

type FormState = {
  name: string;
  phone: string;
  email: string;
  workType: string;
  details: string;
};

type Errors = Partial<Record<keyof FormState, string>>;

const workTypes = [
  'HT / LT Substation & Power Supply',
  'Indoor Electrical Work',
  'Outdoor Electrical Work',
  'Electrical Maintenance (AMC)',
  'Full Contract Electrical Project',
  'Industrial Electrical Solutions',
  'Government Tender Work',
  'Wiring, Fittings & Panels',
  'Liaisoning & Licensing',
  'Other / Custom Requirement',
];

function validate(form: FormState): Errors {
  const errors: Errors = {};
  if (!form.name.trim()) errors.name = 'Name is required.';
  if (!form.phone.trim()) {
    errors.phone = 'Phone number is required.';
  } else if (!/^\d{7,15}$/.test(form.phone.replace(/[\s+\-()]/g, ''))) {
    errors.phone = 'Enter a valid phone number (7–15 digits).';
  }
  if (!form.email.trim()) {
    errors.email = 'Email is required.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = 'Enter a valid email address.';
  }
  if (!form.workType) errors.workType = 'Please select a work type.';
  if (!form.details.trim()) errors.details = 'Please provide project details.';
  return errors;
}

export default function Contact() {
  useReveal();

  useEffect(() => {
    document.title = 'Contact – Gayatri Electrical Corporation';
  }, []);

  const [form, setForm] = useState<FormState>({
    name: '',
    phone: '',
    email: '',
    workType: '',
    details: '',
  });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<{ type: 'success' | 'error'; msg: string } | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
    setErrors(er => ({ ...er, [name]: undefined }));
  };

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate(form);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      setStatus({ type: 'error', msg: 'Please fix the errors above before submitting.' });
      return;
    }
    const subject = encodeURIComponent(`Electrical Work Enquiry – ${form.workType}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nPhone: ${form.phone}\nEmail: ${form.email}\n\nWork Type: ${form.workType}\n\nProject Details:\n${form.details}`
    );
    window.location.href = `mailto:gayatrielectricalcorporation@gmail.com?subject=${subject}&body=${body}`;
    setStatus({ type: 'success', msg: '✅ Your email client has been opened. Please send the email to complete your enquiry.' });
  };

  const handleWhatsApp = () => {
    const errs = validate(form);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      setStatus({ type: 'error', msg: 'Please fill in all required fields before sending via WhatsApp.' });
      return;
    }
    const text = encodeURIComponent(
      `*Electrical Work Enquiry*\n\nName: ${form.name}\nPhone: ${form.phone}\nEmail: ${form.email}\n\nWork Type: ${form.workType}\n\nProject Details:\n${form.details}`
    );
    window.open(`https://wa.me/919820972266?text=${text}`, '_blank');
    setStatus({ type: 'success', msg: '✅ WhatsApp opened! Your enquiry details are pre-filled.' });
  };

  return (
    <>
      {/* Page Hero */}
      <section className="page-hero">
        <div className="container">
          <div className="page-hero-content">
            <span className="page-hero-tag">Contact Us</span>
            <h1 className="page-hero-title">
              Share your electrical requirement. We'll respond with a clear plan.
            </h1>
            <p className="page-hero-desc">
              Call, WhatsApp, or fill the form — we respond quickly and provide a no-obligation project quote.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="section" style={{ background: 'var(--bg)' }}>
        <div className="container">
          <div className="contact-layout">
            {/* LEFT: Info */}
            <div className="reveal">
              <span className="section-tag">Get In Touch</span>
              <h2 className="section-title" style={{ marginBottom: 16 }}>
                We're ready to help.
              </h2>
              <p className="section-desc" style={{ marginBottom: 0 }}>
                Our team is available for site visits, project discussions, and quotations across Mumbai and Navi Mumbai.
              </p>

              {/* Info Grid */}
              <div className="contact-info-grid">
                <div className="contact-info-item">
                  <div className="contact-info-label">Contact Person</div>
                  <div className="contact-info-value">Sunil O. Bijagare</div>
                </div>
                <div className="contact-info-item">
                  <div className="contact-info-label">Phone</div>
                  <div className="contact-info-value">
                    <a href="tel:+919820972266">+91 98209 72266</a>
                  </div>
                </div>
                <div className="contact-info-item">
                  <div className="contact-info-label">Alt Phone</div>
                  <div className="contact-info-value">
                    <a href="tel:+918779882202">+91 87798 82202</a>
                  </div>
                </div>
                <div className="contact-info-item">
                  <div className="contact-info-label">WhatsApp</div>
                  <div className="contact-info-value">
                    <a href="https://wa.me/919820972266" target="_blank" rel="noopener noreferrer">
                      Chat on WhatsApp →
                    </a>
                  </div>
                </div>
                <div className="contact-info-item full">
                  <div className="contact-info-label">Email Address</div>
                  <div className="contact-info-value" style={{ fontSize: '0.875rem', wordBreak: 'break-all' }}>
                    <a href="mailto:gayatrielectricalcorporation@gmail.com">
                      gayatrielectricalcorporation@gmail.com
                    </a>
                  </div>
                </div>
                <div className="contact-info-item full">
                  <div className="contact-info-label">Office Address</div>
                  <div className="contact-info-value" style={{ fontWeight: 500, lineHeight: 1.6 }}>
                    G-7/304, Sector-9, Ghansoli,<br />
                    Navi Mumbai – 400 701,<br />
                    Maharashtra, India
                  </div>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="contact-ctas">
                <a href="tel:+919820972266" className="btn btn-primary">📞 Call Us</a>
                <a
                  href="https://wa.me/919820972266"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp"
                >
                  💬 WhatsApp Chat
                </a>
              </div>

              {/* Google Map */}
              <div className="map-container">
                <iframe
                  title="Gayatri Electrical Corporation Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3769.8213!2d72.9925!3d19.1129!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c0d6a1a1a1a1%3A0x123456789abcdef!2sGhansoli+Sector+9%2C+Navi+Mumbai%2C+Maharashtra+400701!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </div>

            {/* RIGHT: Form */}
            <div className="reveal">
              <div className="contact-form-card">
                <div className="form-title">Request a Call Back / Quote</div>
                <div className="form-subtitle">
                  Fill in the form and we'll get back to you within 24 hours.
                </div>

                <form onSubmit={handleEmailSubmit} noValidate>
                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label" htmlFor="name">
                        Full Name <span>*</span>
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        className={`form-input${errors.name ? ' error' : ''}`}
                        placeholder="Your full name"
                        value={form.name}
                        onChange={handleChange}
                        autoComplete="name"
                      />
                      {errors.name && <div className="form-error show">{errors.name}</div>}
                    </div>
                    <div className="form-group">
                      <label className="form-label" htmlFor="phone">
                        Phone Number <span>*</span>
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        className={`form-input${errors.phone ? ' error' : ''}`}
                        placeholder="+91 XXXXX XXXXX"
                        value={form.phone}
                        onChange={handleChange}
                        autoComplete="tel"
                      />
                      {errors.phone && <div className="form-error show">{errors.phone}</div>}
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="email">
                      Email Address <span>*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      className={`form-input${errors.email ? ' error' : ''}`}
                      placeholder="your@email.com"
                      value={form.email}
                      onChange={handleChange}
                      autoComplete="email"
                    />
                    {errors.email && <div className="form-error show">{errors.email}</div>}
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="workType">
                      Type of Work <span>*</span>
                    </label>
                    <select
                      id="workType"
                      name="workType"
                      className={`form-select${errors.workType ? ' error' : ''}`}
                      value={form.workType}
                      onChange={handleChange}
                    >
                      <option value="">Select work type...</option>
                      {workTypes.map(t => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                    {errors.workType && <div className="form-error show">{errors.workType}</div>}
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="details">
                      Project Details <span>*</span>
                    </label>
                    <textarea
                      id="details"
                      name="details"
                      className={`form-textarea${errors.details ? ' error' : ''}`}
                      placeholder="Describe your project: location, scope, number of units, timeline, any specific requirements..."
                      value={form.details}
                      onChange={handleChange}
                      rows={5}
                    />
                    {errors.details && <div className="form-error show">{errors.details}</div>}
                  </div>

                  <div className="form-buttons">
                    <button type="submit" className="btn btn-primary">
                      ✉️ Submit Enquiry by Email
                    </button>
                    <button
                      type="button"
                      className="btn btn-whatsapp"
                      onClick={handleWhatsApp}
                    >
                      💬 Send Enquiry via WhatsApp
                    </button>
                  </div>

                  {status && (
                    <div className={`form-status show ${status.type}`}>
                      {status.msg}
                    </div>
                  )}

                  <p className="form-note">
                    By submitting, you agree to be contacted by Gayatri Electrical Corporation regarding your enquiry.
                    Your information will not be shared with third parties.
                  </p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
