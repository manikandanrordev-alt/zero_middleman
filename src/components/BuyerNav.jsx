/**
 * BuyerNav.jsx — Responsive category and role sub-navigation
 */
import '../styles/BuyerNav.css'

export default function BuyerNav({ activeTab = 'browse', onSelectTab }) {
  return (
    <nav className="buyer-nav" aria-label="Buyer primary navigation">
      <div className="container-prime buyer-nav-inner">
        <ul className="buyer-nav-list">
          <li>
            <button
              type="button"
              className={`buyer-nav-btn ${activeTab === 'browse' ? 'active' : ''}`}
              onClick={() => onSelectTab && onSelectTab('browse')}
              aria-current={activeTab === 'browse' ? 'page' : undefined}
            >
              <span>Explore Marketplace</span>
            </button>
          </li>
          <li>
            <button
              type="button"
              className={`buyer-nav-btn ${activeTab === 'shops' ? 'active' : ''}`}
              onClick={() => onSelectTab && onSelectTab('shops')}
              aria-current={activeTab === 'shops' ? 'page' : undefined}
            >
              <span>Verified Local Shops</span>
            </button>
          </li>
          <li>
            <button
              type="button"
              className={`buyer-nav-btn ${activeTab === 'chats' ? 'active' : ''}`}
              onClick={() => onSelectTab && onSelectTab('chats')}
              aria-current={activeTab === 'chats' ? 'page' : undefined}
            >
              <span>Live Bargaining</span>
              <span className="chat-placeholder-badge">Demo / M3</span>
            </button>
          </li>
        </ul>

        <div className="hyperlocal-location-pill" aria-label="Detected local delivery perimeter">
          <span>📍</span>
          <span>Hyperlocal Radius: <strong>Within 15 km</strong></span>
        </div>
      </div>
    </nav>
  )
}
