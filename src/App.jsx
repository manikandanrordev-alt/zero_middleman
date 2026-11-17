/**
 * App.jsx — Elite Hyperlocal Marketplace Presentation
 * Features responsive editorial hero, interactive perspective switch, and prime aesthetics.
 */
import { useState, useEffect } from 'react'
import '../tokens.css'
import '../base.css'
import StorefrontLayout from './layouts/StorefrontLayout'
import SellerLayout from './layouts/SellerLayout'

function useTheme() {
  const [theme, setTheme] = useState(() => {
    try {
      const persisted = localStorage.getItem('zero-theme')
      if (persisted === 'dark' || persisted === 'light') return persisted
    } catch {
      // fallback
    }
    if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
    }
    return 'light'
  })

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    try {
      localStorage.setItem('zero-theme', theme)
    } catch {
      // fallback
    }
  }, [theme])

  const toggleTheme = () => setTheme(t => (t === 'light' ? 'dark' : 'light'))

  return { theme, toggleTheme }
}

export default function App() {
  const { theme, toggleTheme } = useTheme()
  const [currentRoleView, setCurrentRoleView] = useState('storefront') // 'storefront' | 'seller'
  const [activeTab, setActiveTab] = useState('browse')

  return (
    <div className="app-root">
      {/* Top Glass Switcher Pill for Testing */}
      <aside
        aria-label="Perspective Review Controller"
        style={{
          background: 'var(--color-bg-subtle)',
          borderBottom: '1px solid var(--color-border)',
          padding: 'var(--space-2) var(--space-4)',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 'var(--space-2)',
          fontSize: 'var(--font-size-xs)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
          <span style={{ fontSize: '1rem' }}>🏛️</span>
          <span style={{ fontWeight: 'var(--font-weight-medium)', color: 'var(--color-text-secondary)' }}>
            <strong>Milestone 1 Architecture:</strong> Switch between sovereign buyer &amp; multi-vendor layouts
          </span>
        </div>

        <div style={{ display: 'flex', gap: 'var(--space-1-5)' }}>
          <button
            type="button"
            onClick={() => {
              setCurrentRoleView('storefront')
              setActiveTab('browse')
            }}
            style={{
              padding: 'var(--space-1) var(--space-3)',
              backgroundColor: currentRoleView === 'storefront' ? 'var(--color-primary)' : 'var(--color-surface)',
              color: currentRoleView === 'storefront' ? '#ffffff' : 'var(--color-text-secondary)',
              border: '1px solid var(--color-border)',
              borderRadius: 'var(--radius-full)',
              cursor: 'pointer',
              fontWeight: currentRoleView === 'storefront' ? '600' : '500',
              boxShadow: currentRoleView === 'storefront' ? '0 2px 8px var(--color-primary-tint)' : 'none',
              transition: 'all var(--transition-fast)',
            }}
          >
            Buyer Marketplace
          </button>

          <button
            type="button"
            onClick={() => {
              setCurrentRoleView('seller')
              setActiveTab('overview')
            }}
            style={{
              padding: 'var(--space-1) var(--space-3)',
              backgroundColor: currentRoleView === 'seller' ? 'var(--color-primary)' : 'var(--color-surface)',
              color: currentRoleView === 'seller' ? '#ffffff' : 'var(--color-text-secondary)',
              border: '1px solid var(--color-border)',
              borderRadius: 'var(--radius-full)',
              cursor: 'pointer',
              fontWeight: currentRoleView === 'seller' ? '600' : '500',
              boxShadow: currentRoleView === 'seller' ? '0 2px 8px var(--color-primary-tint)' : 'none',
              transition: 'all var(--transition-fast)',
            }}
          >
            Seller Management
          </button>
        </div>
      </aside>

      {currentRoleView === 'storefront' ? (
        <StorefrontLayout
          theme={theme}
          onToggleTheme={toggleTheme}
          activeTab={activeTab}
          onSelectTab={setActiveTab}
        >
          {/* Prime Editorial Hero */}
          <section
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 'var(--space-4)',
              marginBottom: 'var(--space-10)',
            }}
          >
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-2)' }}>
              <span
                style={{
                  display: 'inline-block',
                  fontSize: 'var(--font-size-2xs)',
                  fontWeight: 'var(--font-weight-bold)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  color: 'var(--color-accent-text)',
                  backgroundColor: 'var(--color-primary-tint)',
                  padding: 'var(--space-1) var(--space-3)',
                  borderRadius: 'var(--radius-full)',
                }}
              >
                Hyperlocal Direct Trade
              </span>
              <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-muted)' }}>
                • Zero Middleman Fee
              </span>
            </div>

            <h1
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'var(--font-size-4xl)',
                fontWeight: 'var(--font-weight-bold)',
                color: 'var(--color-text-primary)',
                lineHeight: 'var(--line-height-tight)',
                maxWidth: '48rem',
                margin: 0,
              }}
            >
              Negotiate directly with local producers in real-time.
            </h1>

            <p
              style={{
                fontSize: 'var(--font-size-md)',
                color: 'var(--color-text-secondary)',
                lineHeight: 'var(--line-height-relaxed)',
                maxWidth: '40rem',
                margin: 0,
              }}
            >
              Connect with verified neighborhood grocers, organic farmers, and artisans. Make realistic
              counter-offers governed by transparent market safeguards.
            </p>
          </section>

          {/* Interactive Showcase Preview */}
          <section
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: 'var(--space-6)',
              marginBottom: 'var(--space-10)',
            }}
          >
            <div
              style={{
                background: 'var(--color-surface)',
                border: '1px solid var(--color-border)',
                borderRadius: 'var(--radius-xl)',
                padding: 'var(--space-6)',
                boxShadow: 'var(--shadow-sm)',
                display: 'flex',
                flexDirection: 'column',
                gap: 'var(--space-3)',
              }}
            >
              <div style={{ fontSize: '2rem' }}>🌿</div>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--font-size-lg)', margin: 0 }}>
                Hyperlocal Fresh Groceries
              </h3>
              <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', margin: 0 }}>
                Zero-cold-chain vegetables and native farm produce sourced within your 15km district radius.
              </p>
              <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-accent-text)', fontWeight: '600' }}>
                Wired in Step 3 →
              </span>
            </div>

            <div
              style={{
                background: 'var(--color-surface)',
                border: '1px solid var(--color-border)',
                borderRadius: 'var(--radius-xl)',
                padding: 'var(--space-6)',
                boxShadow: 'var(--shadow-sm)',
                display: 'flex',
                flexDirection: 'column',
                gap: 'var(--space-3)',
              }}
            >
              <div style={{ fontSize: '2rem' }}>🤝</div>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--font-size-lg)', margin: 0 }}>
                Rule-Governed Haggling
              </h3>
              <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', margin: 0 }}>
                Lowball guard (50% base cutoff), counter-round limits (5 max), and private seller floor secrecy.
              </p>
              <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-accent-text)', fontWeight: '600' }}>
                Wired in Step 6 →
              </span>
            </div>

            <div
              style={{
                background: 'var(--color-surface)',
                border: '1px solid var(--color-border)',
                borderRadius: 'var(--radius-xl)',
                padding: 'var(--space-6)',
                boxShadow: 'var(--shadow-sm)',
                display: 'flex',
                flexDirection: 'column',
                gap: 'var(--space-3)',
              }}
            >
              <div style={{ fontSize: '2rem' }}>🛡️</div>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--font-size-lg)', margin: 0 }}>
                Advisory AI Pricing
              </h3>
              <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', margin: 0 }}>
                Grounded market benchmarks with explicit confidence and evidence basis. Model is untrusted.
              </p>
              <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-accent-text)', fontWeight: '600' }}>
                Wired in Step 6 / M3 →
              </span>
            </div>
          </section>
        </StorefrontLayout>
      ) : (
        <SellerLayout
          theme={theme}
          onToggleTheme={toggleTheme}
          activeTab={activeTab}
          onSelectTab={setActiveTab}
        >
          {/* Seller Workspace Hero */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)', marginBottom: 'var(--space-8)' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 'var(--space-4)' }}>
              <div>
                <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--font-size-3xl)', margin: 0 }}>
                  Seller Portal: {activeTab.toUpperCase()}
                </h1>
                <p style={{ color: 'var(--color-text-secondary)', fontSize: 'var(--font-size-sm)', margin: 'var(--space-1) 0 0 0' }}>
                  Manage catalog, calibrate floor prices, and handle incoming buyer offers with atomic locking.
                </p>
              </div>

              <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 'var(--space-1-5)',
                    padding: 'var(--space-2) var(--space-3)',
                    background: 'var(--color-surface)',
                    border: '1px solid var(--color-border)',
                    borderRadius: 'var(--radius-md)',
                    fontSize: 'var(--font-size-xs)',
                    color: 'var(--color-text-secondary)',
                  }}
                >
                  <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--color-success)' }} />
                  Replication Healthy
                </span>
              </div>
            </div>

            {/* Quick KPI Specimen Preview */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: 'var(--space-4)',
                marginTop: 'var(--space-4)',
              }}
            >
              <div
                style={{
                  background: 'var(--color-surface)',
                  padding: 'var(--space-4)',
                  borderRadius: 'var(--radius-lg)',
                  border: '1px solid var(--color-border)',
                  boxShadow: 'var(--shadow-xs)',
                }}
              >
                <p style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-muted)', textTransform: 'uppercase', margin: 0 }}>
                  Active Bargains
                </p>
                <p style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--font-size-2xl)', fontWeight: 'bold', margin: 'var(--space-1) 0 0 0' }}>
                  14
                </p>
                <span style={{ fontSize: 'var(--font-size-2xs)', color: 'var(--color-success-text)' }}>
                  Sample specimen
                </span>
              </div>

              <div
                style={{
                  background: 'var(--color-surface)',
                  padding: 'var(--space-4)',
                  borderRadius: 'var(--radius-lg)',
                  border: '1px solid var(--color-border)',
                  boxShadow: 'var(--shadow-xs)',
                }}
              >
                <p style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-muted)', textTransform: 'uppercase', margin: 0 }}>
                  Acceptance Rate
                </p>
                <p style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--font-size-2xl)', fontWeight: 'bold', margin: 'var(--space-1) 0 0 0' }}>
                  64.2%
                </p>
                <span style={{ fontSize: 'var(--font-size-2xs)', color: 'var(--color-accent-text)' }}>
                  Past 30 days
                </span>
              </div>

              <div
                style={{
                  background: 'var(--color-surface)',
                  padding: 'var(--space-4)',
                  borderRadius: 'var(--radius-lg)',
                  border: '1px solid var(--color-border)',
                  boxShadow: 'var(--shadow-xs)',
                }}
              >
                <p style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-muted)', textTransform: 'uppercase', margin: 0 }}>
                  Listed Products
                </p>
                <p style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--font-size-2xl)', fontWeight: 'bold', margin: 'var(--space-1) 0 0 0' }}>
                  28 items
                </p>
                <span style={{ fontSize: 'var(--font-size-2xs)', color: 'var(--color-text-muted)' }}>
                  All with private floor
                </span>
              </div>
            </div>
          </div>
        </SellerLayout>
      )}
    </div>
  )
}
