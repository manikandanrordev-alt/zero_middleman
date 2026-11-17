/**
 * StorefrontHeader.jsx — Fully Responsive Navigation with Mobile Drawer
 */
import { useState } from 'react'
import '../styles/StorefrontHeader.css'
import LanguageSelector from './LanguageSelector'

export default function StorefrontHeader({ theme, onToggleTheme, onOpenAuth }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="storefront-header" role="banner">
      <div className="container-prime storefront-header-inner">
        {/* Brand */}
        <a href="/" className="brand-section" aria-label="Zero Marketplace — Home">
          <div className="brand-logo-mark" aria-hidden="true">
            Z
          </div>
          <div className="brand-text-group">
            <span className="brand-title">Zero</span>
            <span className="brand-badge">Hyperlocal</span>
          </div>
        </a>

        {/* Desktop Search Bar */}
        <form
          className="header-search"
          role="search"
          onSubmit={e => {
            e.preventDefault()
          }}
        >
          <div className="search-input-wrapper">
            <span className="search-icon-left" aria-hidden="true">
              🔍
            </span>
            <label htmlFor="storefront-search" className="visually-hidden">
              Search local products, shops, or farm items
            </label>
            <input
              id="storefront-search"
              type="search"
              className="search-input"
              placeholder="Search farm produce, textiles, crafts..."
              autoComplete="off"
            />
            <span className="search-shortcut-hint">⌘K</span>
          </div>
        </form>

        {/* Desktop Actions */}
        <div className="header-actions-desktop">
          <LanguageSelector />

          <button
            type="button"
            className="btn-theme-toggle"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
          >
            <span>{theme === 'light' ? '🌙' : '☀️'}</span>
            <span>{theme === 'light' ? 'Dark' : 'Light'}</span>
          </button>

          <button
            type="button"
            className="btn-auth btn-auth-secondary"
            onClick={() => onOpenAuth && onOpenAuth('login', 'buyer')}
          >
            Log In
          </button>

          <button
            type="button"
            className="btn-auth btn-auth-primary"
            onClick={() => onOpenAuth && onOpenAuth('register', 'buyer')}
          >
            Join Marketplace
          </button>
        </div>

        {/* Mobile Header Controls */}
        <div className="header-actions-mobile">
          <button
            type="button"
            className="btn-mobile-join"
            onClick={() => onOpenAuth && onOpenAuth('register', 'buyer')}
          >
            Join
          </button>

          <button
            type="button"
            className="btn-mobile-menu-toggle"
            onClick={() => setMobileMenuOpen(o => !o)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? '✕' : '☰'}
          </button>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="mobile-nav-drawer" role="dialog" aria-label="Mobile Navigation Menu">
            <div className="mobile-drawer-controls">
              <LanguageSelector />

              <button
                type="button"
                className="btn-theme-toggle"
                onClick={onToggleTheme}
                aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
              >
                <span>{theme === 'light' ? '🌙' : '☀️'}</span>
                <span>{theme === 'light' ? 'Dark' : 'Light'}</span>
              </button>
            </div>

            <button
              type="button"
              className="btn-auth btn-auth-secondary"
              style={{ width: '100%', justifyContent: 'center' }}
              onClick={() => {
                setMobileMenuOpen(false)
                onOpenAuth && onOpenAuth('login', 'buyer')
              }}
            >
              Sign In to Account
            </button>
          </div>
        )}
      </div>
    </header>
  )
}
