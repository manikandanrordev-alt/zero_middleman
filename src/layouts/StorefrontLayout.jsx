/**
 * StorefrontLayout.jsx — Buyer-facing public marketplace layout
 */
import SkipLink from '../components/SkipLink'
import StorefrontHeader from '../components/StorefrontHeader'
import BuyerNav from '../components/BuyerNav'
import Footer from '../components/Footer'

export default function StorefrontLayout({
  children,
  theme,
  onToggleTheme,
  activeTab,
  onSelectTab,
}) {
  return (
    <div className="layout-storefront" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <SkipLink targetId="storefront-main" />
      <StorefrontHeader theme={theme} onToggleTheme={onToggleTheme} />
      <BuyerNav activeTab={activeTab} onSelectTab={onSelectTab} />
      <main id="storefront-main" tabIndex="-1" style={{ flex: 1, padding: 'var(--space-6) 0' }}>
        <div style={{ maxWidth: 'var(--max-width-body)', margin: '0 auto', padding: '0 var(--space-6)' }}>
          {children}
        </div>
      </main>
      <Footer />
    </div>
  )
}
