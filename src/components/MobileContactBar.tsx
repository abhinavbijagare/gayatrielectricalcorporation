export default function MobileContactBar() {
  return (
    <div className="mobile-bar">
      <a href="tel:+919820972266" className="mobile-bar-btn mobile-bar-call">
        📞 Call Now
      </a>
      <a
        href="https://wa.me/919820972266"
        target="_blank"
        rel="noopener noreferrer"
        className="mobile-bar-btn mobile-bar-wa"
      >
        💬 WhatsApp
      </a>
    </div>
  );
}
