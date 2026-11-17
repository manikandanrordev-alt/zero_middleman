/**
 * SellerLayout.jsx — Seller management workspace layout with sticky sidebar
 */
import SkipLink from '../components/SkipLink'
import StorefrontHeader from '../components/StorefrontHeader'
import SellerSidebar from '../components/SellerSidebar'
import Footer from '../components/Footer'

export default function SellerLayout({
  children,
  theme,
  onToggleTheme,
  activeTab,
  onSelectTab,
}) {
  return (
    <div className="layout-seller" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <SkipLink targetId="seller-main" />
      <StorefrontHeader theme={theme} onToggleTheme={onToggleTheme} />
      <div style={{ display: 'flex', flex: 1, minHeight: 'calc(100vh - 120px)' }}>
        <SellerSidebar activeTab={activeTab} onSelectTab={onSelectTab} />
        <main id="seller-main" tabIndex="-1" style={{ flex: 1, padding: 'var(--space-6)', backgroundColor: 'var(--color-bg)' }}>
          <div style={{ maxWidth: 'var(--max-width-body)' }}>{children}</div>
        </main>
      </div>
      <Footer />
    </div>
  )
}
