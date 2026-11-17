/**
 * BuyerNav.jsx — Accessible navigation bar for buyers with placeholder indicators
 */
import '../styles/BuyerNav.css'

export default function BuyerNav({ activeTab = 'browse', onSelectTab }) {
  return (
    <nav className="buyer-nav" aria-label="Buyer primary navigation">
      <ul className="buyer-nav-list">
        <li>
          <button
            type="button"
            className={`buyer-nav-link ${activeTab === 'browse' ? 'active' : ''}`}
            onClick={() => onSelectTab && onSelectTab('browse')}
            aria-current={activeTab === 'browse' ? 'page' : undefined}
          >
            Browse Products
          </button>
        </li>
        <li>
          <button
            type="button"
            className={`buyer-nav-link ${activeTab === 'shops' ? 'active' : ''}`}
            onClick={() => onSelectTab && onSelectTab('shops')}
            aria-current={activeTab === 'shops' ? 'page' : undefined}
          >
            Local Shops
          </button>
        </li>
        <li>
          <button
            type="button"
            className={`buyer-nav-link ${activeTab === 'chats' ? 'active' : ''}`}
            onClick={() => onSelectTab && onSelectTab('chats')}
            aria-current={activeTab === 'chats' ? 'page' : undefined}
          >
            Negotiation Chats
            <span className="chat-placeholder-badge" title="Live chat in Milestone 3">
              Demo / M3
            </span>
          </button>
        </li>
      </ul>
    </nav>
  )
}
