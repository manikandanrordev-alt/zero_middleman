/**
 * ProductCard.jsx — Prime product showcase card
 * Strictly formats money from paise at UI edge with Intl.NumberFormat('en-IN')
 */
import '../styles/ProductCard.css'

export default function ProductCard({ product, onStartBargain }) {
  const { name, shopName, unit, basePricePaise, distanceKm, image, description, minOrderQty } = product

  const formattedPrice = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(basePricePaise / 100)

  return (
    <article className="product-card" aria-label={`Product listing for ${name}`}>
      <div className="product-card-image-wrapper">
        <img src={image} alt={name} className="product-card-img" loading="lazy" />
        <div className="product-badge-stack">
          <span className="badge-demo">Demo Listing</span>
          <span className="badge-distance">📍 {distanceKm} km away</span>
        </div>
      </div>

      <div className="product-card-content">
        <div className="product-card-shop">{shopName}</div>
        <h3 className="product-card-name">{name}</h3>
        <p className="product-card-desc">{description}</p>

        <div className="product-card-price-row">
          <div>
            <span className="product-price-val">{formattedPrice}</span>
            <span className="product-price-unit"> / {unit}</span>
          </div>
          <span style={{ fontSize: 'var(--font-size-2xs)', color: 'var(--color-text-muted)' }}>
            Min: {minOrderQty} {unit}
          </span>
        </div>

        <button
          type="button"
          className="btn-start-bargain"
          onClick={() => {
            if (onStartBargain) {
              onStartBargain(product)
            } else {
              alert(`Authentication Required:\nLogin or register to open a rule-governed bargaining room for "${name}".`)
            }
          }}
          aria-label={`Start bargaining for ${name} from ${shopName}`}
        >
          <span>💬 Start Bargaining</span>
        </button>
      </div>
    </article>
  )
}
