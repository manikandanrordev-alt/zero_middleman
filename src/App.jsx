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
import ShopDetail from './components/ShopDetail'
import AuthModal from './components/AuthModal'
import SellerDashboard from './components/SellerDashboard'
import BargainingChat from './components/BargainingChat'
import './styles/FilterBar.css'
import { DEMO_PRODUCTS, DEMO_SHOPS, DEMO_CHAT_SESSIONS } from './fixtures/marketplace'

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
  const [selectedSession, setSelectedSession] = useState(DEMO_CHAT_SESSIONS[0])
  const [selectedShop, setSelectedShop] = useState(null)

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
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 'var(--space-2)',
            width: '100%',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
            <span style={{ fontSize: '1rem' }}>🏛️</span>
            <span style={{ fontWeight: 'var(--font-weight-medium)', color: 'var(--color-text-secondary)' }}>
              <strong>Zero:</strong> Hyperlocal Prototype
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
                fontSize: 'var(--font-size-2xs)',
                fontWeight: currentRoleView === 'storefront' ? '600' : '500',
                transition: 'all var(--transition-fast)',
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
                backgroundColor: currentRoleView === 'seller' ? 'var(--color-primary)' : 'var(--color-surface)',
                color: currentRoleView === 'seller' ? '#ffffff' : 'var(--color-text-secondary)',
                border: '1px solid var(--color-border)',
                borderRadius: 'var(--radius-full)',
                cursor: 'pointer',
                fontSize: 'var(--font-size-2xs)',
                fontWeight: currentRoleView === 'seller' ? '600' : '500',
                transition: 'all var(--transition-fast)',
              }}
            >
              Seller Console
            </button>
          </div>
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
          <section aria-label="Marketplace Filters" className="filter-container">
            {/* Category Pills */}
            <div className="category-pills-scroll-wrapper">
              {categories.map(cat => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategoryFilter(cat.id)}
                  className={`category-pill-btn ${categoryFilter === cat.id ? 'active' : ''}`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Distance Slider Control */}
            <div className="radius-control-box">
              <label htmlFor="distance-slider" className="radius-label">
                Radius: <span className="radius-value-highlight">{maxDistance} km</span>
              </label>
              <input
                id="distance-slider"
                type="range"
                min="1"
                max="30"
                value={maxDistance}
                onChange={e => setMaxDistance(Number(e.target.value))}
                className="radius-range-slider"
              />
            </div>
          </section>

          {/* Content Switching between Products, Shops, ShopDetail, or Chat tab */}
          {selectedShop ? (
            <ShopDetail
              shop={selectedShop}
              products={DEMO_PRODUCTS}
              onBack={() => setSelectedShop(null)}
              onStartBargain={(product) => {
                const existing = DEMO_CHAT_SESSIONS.find(s => s.productId === product.id)
                if (existing) {
                  setSelectedSession(existing)
                } else {
                  setSelectedSession({
                    id: `session-${Date.now()}`,
                    productId: product.id,
                    productName: product.name,
                    productImage: product.image,
                    unit: product.unit,
                    basePricePaise: product.basePricePaise,
                    minOrderQty: product.minOrderQty,
                    stock: product.stock,
                    shopId: product.shopId,
                    shopName: product.shopName,
                    buyerName: 'Selvam R.',
                    sellerName: product.shopName,
                    status: 'active',
                    lastMessageAt: 'Just now',
                    counterRoundCount: 0,
                    messages: [
                      {
                        id: `msg-start-${Date.now()}`,
                        senderRole: 'system',
                        type: 'system',
                        content: `Negotiation session started for ${product.name}. Propose a fair offer per unit.`,
                        timestamp: 'Just now',
                      },
                    ],
                    aiSuggestion: {
                      suggestedUnitPricePaise: Math.round(product.basePricePaise * 0.88),
                      rangeMinPaise: Math.round(product.basePricePaise * 0.82),
                      rangeMaxPaise: Math.round(product.basePricePaise * 0.92),
                      basis: `Based on regional retail price trends and MOQ of ${product.minOrderQty} ${product.unit}.`,
                      disclaimer: 'Illustrative AI advisory estimate — non-binding.',
                    },
                  })
                }
                setSelectedShop(null)
                setActiveTab('chats')
              }}
            />
          ) : activeTab === 'browse' ? (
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
                      onStartBargain={() => {
                        const existing = DEMO_CHAT_SESSIONS.find(s => s.productId === product.id)
                        if (existing) {
                          setSelectedSession(existing)
                        } else {
                          setSelectedSession({
                            id: `session-${Date.now()}`,
                            productId: product.id,
                            productName: product.name,
                            productImage: product.image,
                            unit: product.unit,
                            basePricePaise: product.basePricePaise,
                            minOrderQty: product.minOrderQty,
                            stock: product.stock,
                            shopId: product.shopId,
                            shopName: product.shopName,
                            buyerName: 'Selvam R.',
                            sellerName: product.shopName,
                            status: 'active',
                            lastMessageAt: 'Just now',
                            counterRoundCount: 0,
                            messages: [
                              {
                                id: `msg-start-${Date.now()}`,
                                senderRole: 'system',
                                type: 'system',
                                content: `Negotiation session started for ${product.name}. Propose a fair offer per unit.`,
                                timestamp: 'Just now',
                              },
                            ],
                            aiSuggestion: {
                              suggestedUnitPricePaise: Math.round(product.basePricePaise * 0.88),
                              rangeMinPaise: Math.round(product.basePricePaise * 0.82),
                              rangeMaxPaise: Math.round(product.basePricePaise * 0.92),
                              basis: `Based on regional retail price trends and MOQ of ${product.minOrderQty} ${product.unit}.`,
                              disclaimer: 'Illustrative AI advisory estimate — non-binding.',
                            },
                          })
                        }
                        setActiveTab('chats')
                      }}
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
          ) : activeTab === 'shops' ? (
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
                  <ShopCard
                    key={shop.id}
                    shop={shop}
                    onViewShop={(s) => setSelectedShop(s)}
                  />
                ))}
              </div>
            </section>
          ) : activeTab === 'chats' ? (
            <section aria-label="Live Bargaining Chat" style={{ maxWidth: '52rem', margin: '0 auto' }}>
              <div style={{ marginBottom: 'var(--space-4)' }}>
                <div style={{ fontSize: 'var(--font-size-xs)', fontWeight: 'bold', color: 'var(--color-text-secondary)', marginBottom: 'var(--space-2)' }}>
                  Switch Bargaining Session (Inspect All Negotiation States):
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-2)' }}>
                  {DEMO_CHAT_SESSIONS.map(s => {
                    const statusEmoji = {
                      active: '🟢 Pending Offer',
                      agreed: '🤝 Agreed (Accepted)',
                      rejected: '❌ Declined',
                      expired: '⏳ Expired (24h)',
                      withdrawn: '↩️ Withdrawn',
                    }[s.status] || s.status

                    const isSelected = selectedSession?.id === s.id
                    return (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setSelectedSession(s)}
                        style={{
                          padding: 'var(--space-2) var(--space-3)',
                          borderRadius: 'var(--radius-lg)',
                          border: isSelected ? '1.5px solid var(--color-primary)' : '1px solid var(--color-border)',
                          background: isSelected ? 'var(--color-primary-tint)' : 'var(--color-surface)',
                          color: isSelected ? 'var(--color-primary)' : 'var(--color-text-secondary)',
                          fontSize: 'var(--font-size-xs)',
                          fontWeight: isSelected ? 'bold' : 'normal',
                          cursor: 'pointer',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '6px',
                          transition: 'all var(--transition-fast)',
                        }}
                      >
                        <span>{s.productName.split(' ')[0]}</span>
                        <span style={{ fontSize: '10px', opacity: 0.85, padding: '1px 6px', background: 'var(--color-bg)', borderRadius: 'var(--radius-full)' }}>
                          {statusEmoji}
                        </span>
                      </button>
                    )
                  })}
                </div>
              </div>
              <BargainingChat
                session={selectedSession}
                currentRole="buyer"
                onBack={() => setActiveTab('browse')}
              />
            </section>
          ) : null}
        </StorefrontLayout>
      ) : (
        <SellerLayout
          theme={theme}
          onToggleTheme={toggleTheme}
          activeTab={activeTab}
          onSelectTab={setActiveTab}
          onOpenAuth={handleOpenAuth}
        >
          {activeTab === 'overview' || activeTab === 'analytics' ? (
            <SellerDashboard />
          ) : activeTab === 'offers' ? (
            <section aria-label="Seller Inquiries and Offers" style={{ maxWidth: '52rem', margin: '0 auto' }}>
              <div style={{ marginBottom: 'var(--space-4)' }}>
                <div style={{ fontSize: 'var(--font-size-xs)', fontWeight: 'bold', color: 'var(--color-text-secondary)', marginBottom: 'var(--space-2)' }}>
                  Vendor Inquiries &amp; Active Negotiations (All States):
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-2)' }}>
                  {DEMO_CHAT_SESSIONS.map(s => {
                    const statusEmoji = {
                      active: '🟢 Pending Response',
                      agreed: '🤝 Deal Agreed',
                      rejected: '❌ Declined',
                      expired: '⏳ Expired (24h)',
                      withdrawn: '↩️ Withdrawn',
                    }[s.status] || s.status

                    const isSelected = selectedSession?.id === s.id
                    return (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setSelectedSession(s)}
                        style={{
                          padding: 'var(--space-2) var(--space-3)',
                          borderRadius: 'var(--radius-lg)',
                          border: isSelected ? '1.5px solid var(--color-primary)' : '1px solid var(--color-border)',
                          background: isSelected ? 'var(--color-primary-tint)' : 'var(--color-surface)',
                          color: isSelected ? 'var(--color-primary)' : 'var(--color-text-secondary)',
                          fontSize: 'var(--font-size-xs)',
                          fontWeight: isSelected ? 'bold' : 'normal',
                          cursor: 'pointer',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '6px',
                          transition: 'all var(--transition-fast)',
                        }}
                      >
                        <span>Buyer: {s.buyerName}</span>
                        <span style={{ fontSize: '10px', opacity: 0.85, padding: '1px 6px', background: 'var(--color-bg)', borderRadius: 'var(--radius-full)' }}>
                          {statusEmoji}
                        </span>
                      </button>
                    )
                  })}
                </div>
              </div>
              <BargainingChat
                session={selectedSession}
                currentRole="seller"
                onBack={() => setActiveTab('overview')}
              />
            </section>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 'var(--space-2)' }}>
                <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--font-size-3xl)', margin: 0 }}>
                  Vendor Workspace: {activeTab.toUpperCase()}
                </h1>
                <span className="dashboard-specimen-pill" style={{ background: 'var(--color-secondary)', color: '#000' }}>
                  Demo Specimen
                </span>
              </div>
              <p style={{ color: 'var(--color-text-secondary)', margin: 0 }}>
                Catalog manager and private floor settings for registered vendors.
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
          )}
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
