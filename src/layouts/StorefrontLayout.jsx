/**
 * StorefrontLayout.jsx — Prime Buyer Layout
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
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <SkipLink targetId="storefront-main" />
      <StorefrontHeader theme={theme} onToggleTheme={onToggleTheme} />
      <BuyerNav activeTab={activeTab} onSelectTab={onSelectTab} />
      <main id="storefront-main" tabIndex="-1" style={{ flex: 1, padding: 'var(--space-8) 0' }}>
        <div className="container-prime">{children}</div>
      </main>
      <Footer />
    </div>
  )
}
