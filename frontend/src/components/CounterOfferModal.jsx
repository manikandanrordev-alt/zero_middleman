/**
 * CounterOfferModal.jsx — Modal for proposing an offer or counter-offer.
 *
 * Implements Section 4.1 client guards:
 * - Lowball guard: Rejects offers below 50% of listed price.
 * - No pointless offers: Rejects offers exceeding listed price.
 * - Integer paise arithmetic.
 */
import { useState, useId } from 'react'
import { formatPaise } from '../utils/money'
import '../styles/CounterOfferModal.css'

export default function CounterOfferModal({
  isOpen,
  onClose,
  onSubmitOffer,
  basePricePaise,
  unit = 'kg',
  minOrderQty = 1,
  stock = 100,
  initialQuantity = 1,
  initialUnitPricePaise = null,
  isCounter = false,
}) {
  const priceInputId = useId()
  const qtyInputId = useId()

  const defaultPriceRupees = initialUnitPricePaise
    ? initialUnitPricePaise / 100
    : (basePricePaise * 0.9) / 100

  const [priceRupees, setPriceRupees] = useState(defaultPriceRupees)
  const [quantity, setQuantity] = useState(initialQuantity || minOrderQty)
  const [error, setError] = useState('')

  if (!isOpen) return null

  const unitPricePaise = Math.round(Number(priceRupees || 0) * 100)
  const totalPaise = unitPricePaise * Number(quantity || 0)

  // Validation rules per Section 4.1
  const minAllowedPricePaise = Math.floor(basePricePaise * 0.5)

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')

    if (unitPricePaise < minAllowedPricePaise) {
      setError(
        `Lowball Guard: Proposed price (${formatPaise(unitPricePaise)}) is below the minimum allowable floor of 50% of listed price (${formatPaise(minAllowedPricePaise)}). Please propose a realistic offer.`
      )
      return
    }

    if (unitPricePaise > basePricePaise) {
      setError(
        `No Pointless Offers: Proposed price (${formatPaise(unitPricePaise)}) exceeds the current listed price (${formatPaise(basePricePaise)}). The listed price already applies.`
      )
      return
    }

    if (quantity < minOrderQty) {
      setError(`Minimum order quantity for this product is ${minOrderQty} ${unit}.`)
      return
    }

    if (quantity > stock) {
      setError(`Requested quantity exceeds available stock (${stock} ${unit}).`)
      return
    }

    onSubmitOffer({
      unitPricePaise,
      quantity: Number(quantity),
      totalPaise,
    })
    onClose()
  }

  return (
    <div
      className="counter-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="counter-modal-title"
    >
      <div className="counter-modal-card">
        <div className="counter-modal-header">
          <h2 id="counter-modal-title" className="counter-modal-title">
            {isCounter ? 'Counter Offer' : 'Propose Negotiation Offer'}
          </h2>
          <button
            type="button"
            className="counter-modal-close"
            onClick={onClose}
            aria-label="Close offer modal"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="counter-form-group">
            <label htmlFor={priceInputId} className="counter-label">
              Offer Unit Price (₹ / {unit})
            </label>
            <div className="counter-input-row">
              <span aria-hidden="true" style={{ fontWeight: 'bold' }}>₹</span>
              <input
                id={priceInputId}
                type="number"
                step="0.5"
                min="1"
                className="counter-input"
                value={priceRupees}
                onChange={(e) => {
                  setPriceRupees(e.target.value)
                  setError('')
                }}
                required
              />
              <span className="counter-calc-label">Listed: {formatPaise(basePricePaise)}</span>
            </div>
          </div>

          <div className="counter-form-group" style={{ marginTop: '0.75rem' }}>
            <label htmlFor={qtyInputId} className="counter-label">
              Quantity ({unit})
            </label>
            <input
              id={qtyInputId}
              type="number"
              min={minOrderQty}
              max={stock}
              className="counter-input"
              value={quantity}
              onChange={(e) => {
                setQuantity(e.target.value)
                setError('')
              }}
              required
            />
            <span className="counter-calc-label" style={{ fontSize: '10px' }}>
              MOQ: {minOrderQty} {unit} • Available: {stock} {unit}
            </span>
          </div>

          <div className="counter-calc-box" style={{ marginTop: '1rem' }}>
            <span className="counter-calc-label">Total Proposed Value:</span>
            <span className="counter-calc-val">{formatPaise(totalPaise)}</span>
          </div>

          {error && (
            <div className="counter-validation-error" role="alert" style={{ marginTop: '0.75rem' }}>
              <strong>Rule Check:</strong> {error}
            </div>
          )}

          <div className="counter-actions-row">
            <button type="button" className="btn-counter-cancel" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-counter-submit">
              {isCounter ? 'Submit Counter' : 'Send Offer'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
