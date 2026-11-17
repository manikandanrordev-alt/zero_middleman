/**
 * SellerSidebar.jsx — Accessible navigation sidebar for seller portal
 * Modules: Overview, Products, Shop Profile, Chats, Analytics
 */
import '../styles/SellerSidebar.css'

const NAV_ITEMS = [
  { id: 'overview', label: 'Overview' },
  { id: 'products', label: 'Products' },
  { id: 'shop-profile', label: 'Shop Profile' },
  { id: 'chats', label: 'Chats' },
  { id: 'analytics', label: 'Analytics' },
]

export default function SellerSidebar({ activeTab = 'overview', onSelectTab }) {
  return (
    <aside className="seller-sidebar" aria-label="Seller Management Navigation">
      <div className="seller-sidebar-header">
        <p className="seller-sidebar-title">Seller Portal</p>
        <p className="seller-shop-name">Demo Vendor Shop</p>
      </div>

      <nav aria-label="Seller sections">
        <ul className="seller-nav-list">
          {NAV_ITEMS.map(item => (
            <li key={item.id} className="seller-nav-item">
              <button
                type="button"
                className={`seller-nav-btn ${activeTab === item.id ? 'active' : ''}`}
                onClick={() => onSelectTab && onSelectTab(item.id)}
                aria-current={activeTab === item.id ? 'page' : undefined}
              >
                <span>{item.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <div className="seller-sidebar-footer">
        <span className="seller-badge-demo" aria-label="Sample layout demonstration">
          Sample Interface
        </span>
      </div>
    </aside>
  )
}
