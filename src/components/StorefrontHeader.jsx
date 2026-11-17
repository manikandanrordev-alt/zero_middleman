/**
 * StorefrontHeader.jsx — Elite glassmorphic header
 */
import '../styles/StorefrontHeader.css'
import LanguageSelector from './LanguageSelector'

export default function StorefrontHeader({ theme, onToggleTheme, onOpenAuth }) {
  return (
    <header className="storefront-header" role="banner">
      <div className="container-prime storefront-header-inner">
        <a href="/" className="brand-section" aria-label="Zero Marketplace — Home">
          <div className="brand-logo-mark" aria-hidden="true">
            Z
          </div>
          <div className="brand-text-group">
            <span className="brand-title">Zero</span>
            <span className="brand-badge">Hyperlocal Exchange</span>
          </div>
        </a>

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

        <div className="header-actions">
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
      </div>
    </header>
  )
}
