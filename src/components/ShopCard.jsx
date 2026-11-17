/**
 * ShopCard.jsx — Prime local vendor showcase card
 */
import '../styles/ShopCard.css'

export default function ShopCard({ shop }) {
  const { name, category, district, state, distanceKm, rating, dealsCount, badge, banner, description } = shop

  return (
    <article className="shop-card" aria-label={`Shop profile for ${name}`}>
      <div className="shop-card-banner">
        <img src={banner} alt={`${name} storefront banner`} loading="lazy" />
      </div>

      <div className="shop-card-content">
        <div className="shop-badge-row">
          <span className="badge-tag-pill">{badge}</span>
          <span style={{ fontSize: 'var(--font-size-2xs)', color: 'var(--color-text-muted)' }}>
            📍 {distanceKm} km
          </span>
        </div>

        <h3 className="shop-card-name">{name}</h3>
        <p className="shop-card-geo">
          {district}, {state} • {category}
        </p>
        <p className="shop-card-desc">{description}</p>

        <div className="shop-stats-strip">
          <span>⭐ {rating} (Verified rating)</span>
          <span>🤝 {dealsCount} settled deals</span>
        </div>
      </div>
    </article>
  )
}
