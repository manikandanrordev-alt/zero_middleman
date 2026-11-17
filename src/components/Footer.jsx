/**
 * Footer.jsx — Elite compliance-grounded footer
 */
import '../styles/Footer.css'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const handleModal = title => {
    alert(
      `${title} Notice:\nDocument prepared for legal confirmation per Digital Personal Data Protection Act 2023 and TRAI regulations.`
    )
  }

  return (
    <footer className="site-footer" role="contentinfo">
      <div className="container-prime">
        <div className="footer-grid">
          <div className="footer-brand-column">
            <h2 className="footer-logo-title">Zero Hyperlocal</h2>
            <p className="footer-mission-text">
              Direct, transparent price bargaining connecting local neighborhood vendors with
              conscious consumers. Sovereign architecture with rule-governed AI price guidance.
            </p>
            <div className="footer-cert-tags">
              <span className="cert-tag">🇮🇳 Data Hosted in India</span>
              <span className="cert-tag">🔒 DPDP Act 2023 Architecture</span>
              <span className="cert-tag">♿ WCAG 2.2 AA Standard</span>
            </div>
          </div>

          <div>
            <h3 className="footer-nav-title">Legal &amp; Data Rights</h3>
            <ul className="footer-nav-list">
              <li>
                <button
                  type="button"
                  className="footer-action-link"
                  onClick={() => handleModal('DPDP Notice & Privacy Policy')}
                >
                  Privacy Policy &amp; Data Minimization
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="footer-action-link"
                  onClick={() => handleModal('Platform Terms of Use')}
                >
                  Terms of Public Use
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="footer-action-link"
                  onClick={() => handleModal('Grievance Redressal Officer')}
                >
                  Statutory Grievance Redressal
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="footer-nav-title">Marketplace Ethics</h3>
            <ul className="footer-nav-list">
              <li>
                <button
                  type="button"
                  className="footer-action-link"
                  onClick={() => handleModal('Fair Bargaining Code')}
                >
                  Anti-Lowball &amp; Fair Bargain Code
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="footer-action-link"
                  onClick={() => handleModal('Floor Price Privacy Guarantee')}
                >
                  Private Floor Price Confidentiality
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-disclaimer-card" role="note">
          <span style={{ fontSize: '1.25rem' }} aria-hidden="true">
            🏛️
          </span>
          <span>
            <strong>Public Sector Pilot Disclaimer:</strong> Demonstrator prototype operating with
            mock seed listings. Negotiated agreements are non-binding; fulfillment and settlements
            occur in-person.
          </span>
        </div>

        <div className="footer-bottom-row">
          <p>© {currentYear} Zero Engineering. Designed for Public Trust.</p>
          <p>Strict Integer-Paise Engine • Server-Authoritative State Machine</p>
        </div>
      </div>
    </footer>
  )
}
