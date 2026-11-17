/**
 * StorefrontHeader.jsx — Accessible header with search, theme toggle, and auth placeholders
 */
import '../styles/StorefrontHeader.css'

export default function StorefrontHeader({ theme, onToggleTheme }) {
  return (
    <header className="storefront-header" role="banner">
      <div className="storefront-header-inner">
        <div className="brand-section">
          <a href="/" className="brand-title" aria-label="Zero Marketplace Home">
            Zero
          </a>
          <span className="brand-badge" aria-label="Government pilot environment">
            Hyperlocal
          </span>
        </div>

        <form
          className="header-search"
          role="search"
          onSubmit={e => {
            e.preventDefault()
          }}
        >
          <label htmlFor="storefront-search" className="visually-hidden">
            Search products, shops, or local categories
          </label>
          <input
            id="storefront-search"
            type="search"
            className="search-input"
            placeholder="Search products, shops, or categories..."
            autoComplete="off"
          />
        </form>

        <div className="header-actions">
          <button
            type="button"
            className="btn-theme-toggle"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
          >
            {theme === 'light' ? '🌙 Dark' : '☀️ Light'}
          </button>

          <button
            type="button"
            className="btn-auth btn-auth-secondary"
            onClick={() => alert('Log In action placeholder — Milestone 2 will connect real auth')}
          >
            Log In
          </button>

          <button
            type="button"
            className="btn-auth btn-auth-primary"
            onClick={() => alert('Register action placeholder — Milestone 2 will connect real auth')}
          >
            Register
          </button>
        </div>
      </div>
    </header>
  )
}
