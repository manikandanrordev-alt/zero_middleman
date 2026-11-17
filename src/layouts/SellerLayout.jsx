/**
 * SellerLayout.jsx — Prime Multi-vendor Layout with responsive split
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
  onOpenAuth,
}) {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <SkipLink targetId="seller-main" />
      <StorefrontHeader theme={theme} onToggleTheme={onToggleTheme} onOpenAuth={onOpenAuth} />
      <div style={{ display: 'flex', flex: 1, minHeight: 'calc(100vh - 140px)' }}>
        <SellerSidebar activeTab={activeTab} onSelectTab={onSelectTab} />
        <main
          id="seller-main"
          tabIndex="-1"
          style={{
            flex: 1,
            padding: 'var(--space-8)',
            backgroundColor: 'var(--color-bg)',
            overflowX: 'hidden',
          }}
        >
          <div style={{ maxWidth: 'var(--max-width-body)', margin: '0 auto' }}>{children}</div>
        </main>
      </div>
      <Footer />
    </div>
  )
}
