/**
 * SellerSidebar.jsx — Responsive Off-Canvas Drawer on Mobile, Sticky Pillar on Desktop
 */
import '../styles/SellerSidebar.css'

const NAV_ITEMS = [
  { id: 'overview', label: 'Overview & KPIs', icon: '📊' },
  { id: 'products', label: 'Inventory & Floor Prices', icon: '📦' },
  { id: 'shop-profile', label: 'Shop Identity & Geofence', icon: '🏪' },
  { id: 'chats', label: 'Negotiations & Offers', icon: '💬' },
  { id: 'analytics', label: 'Settlement Analytics', icon: '📈' },
]

export default function SellerSidebar({
  activeTab = 'overview',
  onSelectTab,
  mobileOpen = false,
  onCloseMobile,
}) {
  return (
    <>
      {/* Mobile Backdrop */}
      {mobileOpen && (
        <div
          className="seller-sidebar-backdrop"
          onClick={onCloseMobile}
          role="presentation"
        />
      )}

      <aside
        className={`seller-sidebar ${mobileOpen ? 'mobile-open' : ''}`}
        aria-label="Seller Management Navigation"
      >
        {/* Mobile Close Bar */}
        <div className="seller-sidebar-mobile-close">
          <span style={{ fontSize: 'var(--font-size-xs)', fontWeight: 'bold', color: 'var(--color-text-secondary)' }}>
            Vendor Modules
          </span>
          <button
            type="button"
            onClick={onCloseMobile}
            style={{
              padding: 'var(--space-1) var(--space-2)',
              fontSize: 'var(--font-size-sm)',
              color: 'var(--color-text-primary)',
              background: 'var(--color-surface-elevated)',
              border: '1px solid var(--color-border)',
              borderRadius: 'var(--radius-sm)',
              cursor: 'pointer',
            }}
            aria-label="Close seller sidebar"
          >
            ✕
          </button>
        </div>

        <div className="seller-sidebar-card">
          <div className="seller-status-chip">
            <span className="seller-status-dot" aria-hidden="true" />
            <span>Vendor Verified</span>
          </div>
          <p className="seller-shop-name">Sri Lakshmi Organics</p>
          <p className="seller-shop-geo">📍 Coimbatore District (Ward 12)</p>
        </div>

        <nav aria-label="Seller workspace modules">
          <ul className="seller-nav-list">
            {NAV_ITEMS.map(item => (
              <li key={item.id}>
                <button
                  type="button"
                  className={`seller-nav-btn ${activeTab === item.id ? 'active' : ''}`}
                  onClick={() => {
                    onSelectTab && onSelectTab(item.id)
                    onCloseMobile && onCloseMobile()
                  }}
                  aria-current={activeTab === item.id ? 'page' : undefined}
                >
                  <span style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                    <span aria-hidden="true">{item.icon}</span>
                    <span>{item.label}</span>
                  </span>
                  <span aria-hidden="true" style={{ fontSize: 'var(--font-size-2xs)' }}>
                    →
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="seller-sidebar-footer">
          <div className="seller-quota-card">
            <p style={{ fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)', margin: '0 0 var(--space-1) 0' }}>
              Data Residency &amp; Audit
            </p>
            <p style={{ margin: 0, fontSize: 'var(--font-size-2xs)', color: 'var(--color-text-secondary)' }}>
              Logged via append-only audit trail. In-state replication active.
            </p>
          </div>
        </div>
      </aside>
    </>
  )
}
