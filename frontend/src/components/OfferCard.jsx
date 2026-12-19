/**
 * OfferCard.jsx — Rule-governed bargaining offer card.
 *
 * Implements Section 4.1 & 4.2:
 * - Integer paise arithmetic formatted at presentation edge with en-IN.
 * - Explicit status transitions (pending -> accepted | rejected | countered | withdrawn | expired).
 * - Only recipient may Accept/Reject/Counter; only proposer may Withdraw.
 * - Clear expiry deadline.
 */
import { formatPaise } from '../utils/money'
import '../styles/OfferCard.css'

export default function OfferCard({
  offer,
  unit = 'kg',
  currentRole = 'buyer', // 'buyer' or 'seller'
  onAccept,
  onReject,
  onCounter,
  onWithdraw,
}) {
  if (!offer) return null

  const {
    id,
    unitPricePaise,
    quantity,
    totalPaise,
    status = 'pending',
    proposerRole,
    expiresIn,
    timestamp,
  } = offer

  const isProposer = currentRole === proposerRole
  const isRecipient = !isProposer
  const isPending = status === 'pending'

  return (
    <div
      className={`offer-card status-${status}`}
      data-testid={`offer-card-${id}`}
      aria-label={`Negotiation Offer: ${formatPaise(unitPricePaise)} per ${unit} for ${quantity} ${unit}`}
    >
      <div className="offer-card-header">
        <span className="offer-tag">
          <span aria-hidden="true">🏷️</span>
          {isProposer ? 'Your Offer' : `${proposerRole === 'buyer' ? 'Buyer' : 'Seller'} Proposal`}
        </span>
        <span className={`offer-status-badge ${status}`}>
          {status}
        </span>
      </div>

      <div className="offer-math-box">
        <div className="offer-breakdown">
          <span className="offer-unit-price">{formatPaise(unitPricePaise)}</span>
          <span className="offer-unit">/{unit}</span>
          <span className="offer-times">×</span>
          <span className="offer-quantity">{quantity} {unit}</span>
        </div>
        <div className="offer-total">
          <span className="offer-total-label">Total Proposed</span>
          <span className="offer-total-amount">{formatPaise(totalPaise)}</span>
        </div>
      </div>

      <div className="offer-meta">
        <span className="offer-expiry">
          <span aria-hidden="true">⏳</span>
          {isPending ? `Deadline: ${expiresIn || '24 hours'}` : `Concluded (${status})`}
        </span>
        <span className="offer-timestamp">{timestamp}</span>
      </div>

      {isPending && isRecipient && (
        <div className="offer-actions-bar">
          <button
            type="button"
            className="btn-offer-action accept"
            onClick={() => onAccept && onAccept(offer)}
            aria-label={`Accept offer of ${formatPaise(unitPricePaise)} per ${unit}`}
          >
            ✓ Accept
          </button>
          <button
            type="button"
            className="btn-offer-action counter"
            onClick={() => onCounter && onCounter(offer)}
            aria-label="Make counter-offer"
          >
            ⇄ Counter
          </button>
          <button
            type="button"
            className="btn-offer-action reject"
            onClick={() => onReject && onReject(offer)}
            aria-label="Reject offer"
          >
            ✕ Reject
          </button>
        </div>
      )}

      {isPending && isProposer && (
        <div className="offer-actions-bar">
          <button
            type="button"
            className="btn-offer-action withdraw"
            onClick={() => onWithdraw && onWithdraw(offer)}
            aria-label="Withdraw your pending offer"
          >
            Withdraw Offer
          </button>
        </div>
      )}

      {!isPending && (
        <div className="offer-audit-note">
          {status === 'accepted' && '✓ Legally non-binding price agreement locked in session'}
          {status === 'countered' && 'Superseded by counter-offer'}
          {status === 'rejected' && 'Offer was declined'}
          {status === 'withdrawn' && 'Withdrawn by proposer'}
          {status === 'expired' && 'Offer expired after 24h deadline'}
        </div>
      )}
    </div>
  )
}
