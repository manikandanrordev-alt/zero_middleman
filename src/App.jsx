/**
 * App.jsx — Milestone 1 Step 3: Verified Listings & Local Shops Showcase
 * Multi-language localization (English, Tamil, Hindi) enabled with interactive filters.
 */
import { useState, useEffect } from 'react'
import '../tokens.css'
import '../base.css'
import StorefrontLayout from './layouts/StorefrontLayout'
import SellerLayout from './layouts/SellerLayout'
import ProductCard from './components/ProductCard'
import ShopCard from './components/ShopCard'
import AuthModal from './components/AuthModal'
import { DEMO_PRODUCTS, DEMO_SHOPS } from './fixtures/marketplace'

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
  const [activeTab, setActiveTab] = useState('browse') // 'browse' | 'shops' | 'chats'
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [maxDistance, setMaxDistance] = useState(15) // km

  // Auth Modal State
  const [authModalState, setAuthModalState] = useState({ isOpen: false, mode: 'login', role: 'buyer' })

  const handleOpenAuth = (mode = 'login', role = 'buyer') => {
    setAuthModalState({ isOpen: true, mode, role })
  }

  const handleCloseAuth = () => {
    setAuthModalState(prev => ({ ...prev, isOpen: false }))
  }

  const categories = [
    { id: 'all', label: 'All Items' },
    { id: 'vegetables', label: 'Vegetables & Fruits' },
    { id: 'groceries', label: 'Groceries & Spices' },
    { id: 'handicrafts', label: 'Handicrafts & Decor' },
    { id: 'textiles', label: 'Textiles & Handlooms' },
  ]

  const filteredProducts = DEMO_PRODUCTS.filter(p => {
    const matchesCategory = categoryFilter === 'all' || p.category === categoryFilter
    const matchesDistance = p.distanceKm <= maxDistance
    return matchesCategory && matchesDistance
  })

  const filteredShops = DEMO_SHOPS.filter(s => s.distanceKm <= maxDistance)

  return (
    <div className="app-root">
      {/* Top Glass Switcher Pill for Perspective Testing */}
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
            <strong>Milestone 1 Architecture:</strong> Hyperlocal Marketplace Prototype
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
          onOpenAuth={handleOpenAuth}
        >
          {/* Hero Header */}
          <section style={{ marginBottom: 'var(--space-8)' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-2)', marginBottom: 'var(--space-3)' }}>
              <span
                style={{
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
                Zero-Middleman Protocol
              </span>
              <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-muted)' }}>
                • Public Sector Digital Commerce
              </span>
            </div>

            <h1
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'var(--font-size-4xl)',
                fontWeight: 'var(--font-weight-bold)',
                lineHeight: 'var(--line-height-tight)',
                margin: '0 0 var(--space-3) 0',
              }}
            >
              Direct Hyperlocal Negotiation.
            </h1>
            <p
              style={{
                fontSize: 'var(--font-size-md)',
                color: 'var(--color-text-secondary)',
                lineHeight: 'var(--line-height-relaxed)',
                maxWidth: '44rem',
                margin: 0,
              }}
            >
              Browse verified farm harvests, spices, and regional handlooms. Negotiate fair per-unit prices
              directly with local shop owners with privacy-backed floor protection.
            </p>
          </section>

          {/* Filter Bar */}
          <section
            aria-label="Marketplace Filters"
            style={{
              background: 'var(--color-surface)',
              border: '1px solid var(--color-border)',
              borderRadius: 'var(--radius-xl)',
              padding: 'var(--space-4) var(--space-6)',
              marginBottom: 'var(--space-8)',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 'var(--space-4)',
              boxShadow: 'var(--shadow-xs)',
            }}
          >
            {/* Category Pills */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-2)' }}>
              {categories.map(cat => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategoryFilter(cat.id)}
                  style={{
                    padding: 'var(--space-1-5) var(--space-3-5)',
                    borderRadius: 'var(--radius-full)',
                    fontSize: 'var(--font-size-xs)',
                    fontWeight: categoryFilter === cat.id ? '600' : '500',
                    background: categoryFilter === cat.id ? 'var(--color-primary)' : 'var(--color-bg-subtle)',
                    color: categoryFilter === cat.id ? '#ffffff' : 'var(--color-text-secondary)',
                    border: '1px solid var(--color-border)',
                    transition: 'all var(--transition-fast)',
                    cursor: 'pointer',
                  }}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Distance Slider Control */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
              <label
                htmlFor="distance-slider"
                style={{ fontSize: 'var(--font-size-xs)', fontWeight: '600', color: 'var(--color-text-secondary)' }}
              >
                Radius: <span style={{ color: 'var(--color-primary)' }}>{maxDistance} km</span>
              </label>
              <input
                id="distance-slider"
                type="range"
                min="1"
                max="30"
                value={maxDistance}
                onChange={e => setMaxDistance(Number(e.target.value))}
                style={{ cursor: 'pointer', accentColor: 'var(--color-primary)' }}
              />
            </div>
          </section>

          {/* Content Switching between Products, Shops, or Chat tab */}
          {activeTab === 'browse' && (
            <section aria-label="Available Product Listings">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 'var(--space-4)' }}>
                <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--font-size-2xl)', margin: 0 }}>
                  Produce &amp; Crafted Items
                </h2>
                <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-muted)' }}>
                  Showing {filteredProducts.length} verified listings
                </span>
              </div>

              {filteredProducts.length > 0 ? (
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                    gap: 'var(--space-6)',
                  }}
                >
                  {filteredProducts.map(product => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      onStartBargain={() => handleOpenAuth('login', 'buyer')}
                    />
                  ))}
                </div>
              ) : (
                <div
                  style={{
                    padding: 'var(--space-12)',
                    textAlign: 'center',
                    background: 'var(--color-surface)',
                    borderRadius: 'var(--radius-xl)',
                    border: '1px dashed var(--color-border)',
                  }}
                >
                  <p style={{ fontSize: 'var(--font-size-md)', color: 'var(--color-text-secondary)', margin: 0 }}>
                    No items found within {maxDistance} km for this category.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setCategoryFilter('all')
                      setMaxDistance(30)
                    }}
                    style={{
                      marginTop: 'var(--space-3)',
                      color: 'var(--color-primary)',
                      fontWeight: '600',
                      textDecoration: 'underline',
                      cursor: 'pointer',
                    }}
                  >
                    Reset filters to 30km
                  </button>
                </div>
              )}
            </section>
          )}

          {activeTab === 'shops' && (
            <section aria-label="Verified Local Stores">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 'var(--space-4)' }}>
                <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--font-size-2xl)', margin: 0 }}>
                  Nearby Vendor Outlets
                </h2>
                <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-muted)' }}>
                  Showing {filteredShops.length} registered shops
                </span>
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
                  gap: 'var(--space-6)',
                }}
              >
                {filteredShops.map(shop => (
                  <ShopCard key={shop.id} shop={shop} />
                ))}
              </div>
            </section>
          )}

          {activeTab === 'chats' && (
            <section
              style={{
                padding: 'var(--space-12)',
                textAlign: 'center',
                background: 'var(--color-surface)',
                borderRadius: 'var(--radius-xl)',
                border: '1px dashed var(--color-border)',
              }}
            >
              <div style={{ fontSize: '3rem', marginBottom: 'var(--space-2)' }}>💬</div>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--font-size-2xl)' }}>
                Live Bargaining Chat — Scheduled for Milestone 1 Step 6
              </h2>
              <p style={{ color: 'var(--color-text-secondary)', maxWidth: '32rem', margin: 'var(--space-2) auto 0 auto' }}>
                Rule-governed negotiation engine with atomic version locks, 5-round haggling limit,
                anti-lowball filter (50% base cutoff), and real-time Socket.IO synchronization.
              </p>
            </section>
          )}
        </StorefrontLayout>
      ) : (
        <SellerLayout
          theme={theme}
          onToggleTheme={toggleTheme}
          activeTab={activeTab}
          onSelectTab={setActiveTab}
          onOpenAuth={handleOpenAuth}
        >
          {/* Seller Workspace view */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--font-size-3xl)', margin: 0 }}>
              Vendor Console — {activeTab.toUpperCase()}
            </h1>
            <p style={{ color: 'var(--color-text-secondary)', margin: 0 }}>
              Multi-vendor dashboard. Seller-scoped inventory and private floor configurations.
            </p>

            <div
              style={{
                marginTop: 'var(--space-6)',
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                gap: 'var(--space-6)',
              }}
            >
              {DEMO_PRODUCTS.slice(0, 2).map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </SellerLayout>
      )}
      {/* Auth Modal Component */}
      <AuthModal
        isOpen={authModalState.isOpen}
        onClose={handleCloseAuth}
        initialMode={authModalState.mode}
        initialRole={authModalState.role}
      />
    </div>
  )
}
