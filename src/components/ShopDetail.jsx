/**
 * ShopDetail.jsx — Milestone 1 Step 7: Standalone Local Shop Profile & Catalog Page.
 *
 * Requirements per ZERO_DIRECTIVE.md §9 M1-S7:
 * - Cover banner photo
 * - Shop name & verified badge
 * - Non-contact seller biography (strictly zero personal phone/email per DPDP Act 2023)
 * - Hyperlocal location (District, Ward, State, and radius)
 * - Rating placeholder (Verified rating basis) & settled deals count
 * - Shop product grid allowing direct start-bargaining initiation
 */
import ProductCard from './ProductCard'
import '../styles/ShopDetail.css'

export default function ShopDetail({
  shop,
  products = [],
  onBack,
  onStartBargain,
}) {
  if (!shop) return null

  const {
    id,
    name,
    category,
    district,
    state,
    ward,
    distanceKm,
    rating,
    reviewsCount = 30,
    dealsCount,
    badge,
    banner,
    description,
    sellerName,
    sellerTitle,
    memberSince,
    operatingHours,
    certifications = [],
  } = shop

  // Filter products that belong to this shop
  const shopProducts = products.filter(p => p.shopId === id)

  return (
    <div className="shop-detail-page" data-testid="shop-detail-view" aria-label={`Shop Profile for ${name}`}>
      {/* Return navigation & status pill */}
      <nav className="shop-breadcrumb-bar" aria-label="Shop Navigation">
        <button
          type="button"
          className="btn-shop-back"
          onClick={onBack}
          aria-label="Return to marketplace"
        >
          ← Return to Marketplace
        </button>
        <span className="shop-status-pill">
          ● Active Local Storefront
        </span>
      </nav>

      {/* Hero Showcase Card */}
      <section className="shop-hero-card" aria-label="Storefront Overview">
        <div className="shop-hero-banner-wrap">
          <img
            src={banner}
            alt={`${name} cover storefront`}
            className="shop-hero-banner-img"
          />
          <div className="shop-hero-banner-gradient" aria-hidden="true" />
          <div className="shop-hero-header-overlay">
            <div className="shop-title-cluster">
              <div className="shop-badge-cluster">
                <span className="shop-verified-tag">✓ {badge}</span>
                <span className="shop-distance-tag">📍 {distanceKm} km from your ward</span>
              </div>
              <h1 className="shop-hero-title">{name}</h1>
              <span className="shop-hero-category">{category} • Verified Hyperlocal Vendor</span>
            </div>
          </div>
        </div>

        <div className="shop-hero-body">
          {/* Shop Biography */}
          <div className="shop-bio-section">
            <h2 className="shop-bio-heading">About This Local Store</h2>
            <p className="shop-bio-text">{description}</p>
          </div>

          {/* Non-Contact Seller Bio & Governance Strip */}
          <div className="seller-profile-strip" aria-label="Non-Contact Seller Information">
            <div className="seller-profile-item">
              <span className="seller-profile-label">Authorized Proprietor</span>
              <span className="seller-profile-value">{sellerName || 'Verified Merchant'}</span>
            </div>
            <div className="seller-profile-item">
              <span className="seller-profile-label">Role &amp; Cluster</span>
              <span className="seller-profile-value">{sellerTitle || 'Local Producer'}</span>
            </div>
            <div className="seller-profile-item">
              <span className="seller-profile-label">Registered Ward &amp; District</span>
              <span className="seller-profile-value">{ward ? `${ward}, ` : ''}{district}, {state}</span>
            </div>
            <div className="seller-profile-item">
              <span className="seller-profile-label">Operating Schedule</span>
              <span className="seller-profile-value">{operatingHours || 'Standard Market Hours'}</span>
            </div>
            <div className="seller-profile-item">
              <span className="seller-profile-label">Member Since</span>
              <span className="seller-profile-value">{memberSince || 'Verified Pilot Store'}</span>
            </div>
            {certifications.length > 0 && (
              <div className="seller-profile-item">
                <span className="seller-profile-label">Certifications / ID</span>
                <span className="seller-profile-value">{certifications.join(' • ')}</span>
              </div>
            )}
          </div>

          {/* DPDP Act 2023 Masking Notice */}
          <div className="shop-dpdp-privacy-box" role="note">
            <span aria-hidden="true">🛡️</span>
            <div>
              <strong>DPDP Act 2023 Privacy Standard:</strong> Direct personal contact details (phone numbers and emails) are strictly masked. Negotiations, inquiries, and pickup appointments are routed securely through Zero&apos;s authenticated sessions.
            </div>
          </div>

          {/* Verified Reputation Ribbon */}
          <div className="shop-stats-ribbon" aria-label="Shop Trust Statistics">
            <div className="shop-stat-card">
              <span className="shop-stat-num">⭐ {rating}</span>
              <span className="shop-stat-label">Verified Rating ({reviewsCount} reviews)</span>
            </div>
            <div className="shop-stat-card">
              <span className="shop-stat-num">🤝 {dealsCount}</span>
              <span className="shop-stat-label">Settled Negotiations</span>
            </div>
            <div className="shop-stat-card">
              <span className="shop-stat-num">📦 {shopProducts.length}</span>
              <span className="shop-stat-label">Active Listed Products</span>
            </div>
            <div className="shop-stat-card">
              <span className="shop-stat-num">⚡ 100%</span>
              <span className="shop-stat-label">Direct From Source</span>
            </div>
          </div>
        </div>
      </section>

      {/* Shop Products Catalog Grid */}
      <section className="shop-catalog-section" aria-label={`Products offered by ${name}`}>
        <div className="shop-catalog-header">
          <h2 className="shop-catalog-title">Store Catalog</h2>
          <span className="shop-catalog-count">
            Showing {shopProducts.length} items from this vendor
          </span>
        </div>

        {shopProducts.length > 0 ? (
          <div className="shop-product-grid">
            {shopProducts.map(product => (
              <ProductCard
                key={product.id}
                product={product}
                onStartBargain={onStartBargain}
              />
            ))}
          </div>
        ) : (
          <div className="shop-empty-catalog">
            <p>No active products currently listed for this shop.</p>
          </div>
        )}
      </section>
    </div>
  )
}
