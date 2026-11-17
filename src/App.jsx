/**
 * App.jsx — Main Application Root
 * Milestone 1 Step 2: Shared Layouts & Component Integration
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
      // localStorage fallback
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
      // localStorage fallback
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
      {/* Perspective / Role Switcher for Milestone 1 Review */}
      <section
        aria-label="Milestone 1 Layout Inspector"
        style={{
          backgroundColor: 'var(--color-surface-interactive, #1a1d27)',
          color: '#ffffff',
          padding: 'var(--space-2) var(--space-6)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          fontSize: 'var(--font-size-xs)',
          borderBottom: '1px solid var(--color-border)',
        }}
      >
        <span>
          <strong>Milestone 1 Demo:</strong> Switch perspectives to inspect layout implementations
        </span>
        <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
          <button
            type="button"
            onClick={() => {
              setCurrentRoleView('storefront')
              setActiveTab('browse')
            }}
            style={{
              padding: 'var(--space-1) var(--space-3)',
              backgroundColor: currentRoleView === 'storefront' ? 'var(--color-primary)' : 'transparent',
              color: '#ffffff',
              border: '1px solid #ffffff',
              borderRadius: 'var(--radius-sm)',
              cursor: 'pointer',
              fontWeight: currentRoleView === 'storefront' ? 'bold' : 'normal',
            }}
          >
            Buyer Storefront
          </button>
          <button
            type="button"
            onClick={() => {
              setCurrentRoleView('seller')
              setActiveTab('overview')
            }}
            style={{
              padding: 'var(--space-1) var(--space-3)',
              backgroundColor: currentRoleView === 'seller' ? 'var(--color-primary)' : 'transparent',
              color: '#ffffff',
              border: '1px solid #ffffff',
              borderRadius: 'var(--radius-sm)',
              cursor: 'pointer',
              fontWeight: currentRoleView === 'seller' ? 'bold' : 'normal',
            }}
          >
            Seller Portal
          </button>
        </div>
      </section>

      {currentRoleView === 'storefront' ? (
        <StorefrontLayout
          theme={theme}
          onToggleTheme={toggleTheme}
          activeTab={activeTab}
          onSelectTab={setActiveTab}
        >
          <div style={{ padding: 'var(--space-4) 0' }}>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--font-size-3xl)' }}>
              Hyperlocal Storefront
            </h1>
            <p style={{ color: 'var(--color-text-secondary)', maxWidth: '40rem', margin: 'var(--space-2) 0 var(--space-6) 0' }}>
              Discover local vendors, fresh produce, handicrafts, and negotiate prices via direct
              rule-governed bargaining.
            </p>
            <div
              style={{
                border: '1px dashed var(--color-border)',
                borderRadius: 'var(--radius-md)',
                padding: 'var(--space-8)',
                textAlign: 'center',
                backgroundColor: 'var(--color-surface)',
              }}
            >
              <p style={{ fontWeight: 'var(--font-weight-medium)', margin: 0 }}>
                Active section: <strong>{activeTab.toUpperCase()}</strong>
              </p>
              <p style={{ color: 'var(--color-text-muted)', fontSize: 'var(--font-size-sm)', margin: 'var(--space-2) 0 0 0' }}>
                Listing cards, category filters, and search grids will be wired in Step 3.
              </p>
            </div>
          </div>
        </StorefrontLayout>
      ) : (
        <SellerLayout
          theme={theme}
          onToggleTheme={toggleTheme}
          activeTab={activeTab}
          onSelectTab={setActiveTab}
        >
          <div>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--font-size-3xl)' }}>
              Seller Workspace: {activeTab.toUpperCase()}
            </h1>
            <p style={{ color: 'var(--color-text-secondary)', margin: 'var(--space-2) 0 var(--space-6) 0' }}>
              Multi-vendor portal for registered local merchants. All data is vendor-scoped.
            </p>
            <div
              style={{
                border: '1px dashed var(--color-border)',
                borderRadius: 'var(--radius-md)',
                padding: 'var(--space-8)',
                textAlign: 'center',
                backgroundColor: 'var(--color-surface)',
              }}
            >
              <p style={{ fontWeight: 'var(--font-weight-medium)', margin: 0 }}>
                Workspace view: <strong>{activeTab}</strong>
              </p>
              <p style={{ color: 'var(--color-text-muted)', fontSize: 'var(--font-size-sm)', margin: 'var(--space-2) 0 0 0' }}>
                Dashboard KPIs, charts, and product inventory managers will be wired in Steps 5 &amp; 7.
              </p>
            </div>
          </div>
        </SellerLayout>
      )}
    </div>
  )
}
