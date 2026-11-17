/**
 * SellerLayout.jsx — Responsive Multi-Vendor Layout with Mobile Toggle Bar
 */
import { useState } from 'react'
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
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false)

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', width: '100%', overflowX: 'hidden' }}>
      <SkipLink targetId="seller-main" />
      <StorefrontHeader theme={theme} onToggleTheme={onToggleTheme} onOpenAuth={onOpenAuth} />

      {/* Mobile Seller Subheader to expand/collapse panel */}
      <div
        className="seller-mobile-toggle-bar"
        style={{
          background: 'var(--color-surface)',
          borderBottom: '1px solid var(--color-border)',
          padding: 'var(--space-2-5) var(--space-4)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <button
          type="button"
          onClick={() => setMobileSidebarOpen(true)}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 'var(--space-2)',
            background: 'var(--color-surface-elevated)',
            border: '1.5px solid var(--color-border)',
            padding: 'var(--space-1-5) var(--space-3)',
            borderRadius: 'var(--radius-md)',
            color: 'var(--color-text-primary)',
            fontSize: 'var(--font-size-xs)',
            fontWeight: 'bold',
            cursor: 'pointer',
          }}
          aria-expanded={mobileSidebarOpen}
          aria-label="Open seller modules menu"
        >
          <span>📑</span>
          <span>Vendor Modules Menu</span>
        </button>

        <span style={{ fontSize: 'var(--font-size-2xs)', color: 'var(--color-accent-text)', fontWeight: 'bold' }}>
          Active: {activeTab.toUpperCase()}
        </span>
      </div>

      <div style={{ display: 'flex', flex: 1, minHeight: 'calc(100vh - 140px)', width: '100%', position: 'relative' }}>
        <SellerSidebar
          activeTab={activeTab}
          onSelectTab={onSelectTab}
          mobileOpen={mobileSidebarOpen}
          onCloseMobile={() => setMobileSidebarOpen(false)}
        />
        <main
          id="seller-main"
          tabIndex="-1"
          style={{
            flex: 1,
            padding: 'var(--space-4)',
            backgroundColor: 'var(--color-bg)',
            overflowX: 'hidden',
            width: '100%',
            maxWidth: '100%',
          }}
        >
          <div style={{ maxWidth: 'var(--max-width-body)', margin: '0 auto', width: '100%' }}>
            {children}
          </div>
        </main>
      </div>
      <Footer />
    </div>
  )
}
