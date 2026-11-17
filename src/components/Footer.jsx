/**
 * Footer.jsx — Government-grade accessible footer with DPDP notice and Grievance redressal placeholders
 */
import '../styles/Footer.css'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const handleLegalModal = docName => {
    alert(
      `${docName} placeholder: To be populated with department legal counsel confirmed text per DPDP Act & IT Rules.`
    )
  }

  return (
    <footer className="site-footer" role="contentinfo">
      <div className="site-footer-inner">
        <div className="footer-top">
          <div className="footer-brand">
            <p className="footer-title">Zero</p>
            <p className="footer-desc">
              A multi-vendor hyperlocal marketplace with realistic rule-governed price negotiation
              and grounded advisory AI pricing.
            </p>
          </div>

          <div className="footer-nav-group">
            <h2 className="footer-heading">Legal & Compliance</h2>
            <ul className="footer-links">
              <li>
                <button
                  type="button"
                  className="footer-link"
                  onClick={() => handleLegalModal('Privacy Policy (DPDP Act 2023)')}
                >
                  Privacy Policy & Data Notice
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="footer-link"
                  onClick={() => handleLegalModal('Terms of Use')}
                >
                  Terms of Use
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="footer-link"
                  onClick={() => handleLegalModal('Grievance Redressal Mechanism')}
                >
                  Grievance Officer Redressal
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-banner-disclaimer" role="note">
          <strong>Public Pilot Note:</strong> Demonstrator prototype with mock seed data. Non-binding
          negotiation; transaction fulfilment and payment occur offline.
        </div>

        <div className="footer-bottom">
          <p>© {currentYear} Zero Marketplace. Public Sector Architecture.</p>
          <p>WCAG 2.2 AA &amp; GIGW 3.0 Standard Target</p>
        </div>
      </div>
    </footer>
  )
}
