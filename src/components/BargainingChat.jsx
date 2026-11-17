/**
 * BargainingChat.jsx — Realistic Hyperlocal Bargaining Chat Interface.
 *
 * Implements Section 4.3 & M1-S6:
 * - Product/shop context header with listed price and seller shop.
 * - System messages and text bubbles.
 * - Dynamic OfferCard with Accept/Reject/Counter/Withdraw controls.
 * - Expiry deadline display.
 * - Illustrative AI suggestion chip (clearly labeled with basis).
 * - Contact info detector & privacy mask alert (DPDP Act compliance).
 * - 1,000 character limit counter.
 * - Network status banner (online / reconnecting / offline simulator).
 * - Voice negotiation placeholder (clearly labeled unavailable in pilot).
 * - Report action button for moderation queue.
 */
import { useState, useRef, useEffect } from 'react'
import { formatPaise } from '../utils/money'
import OfferCard from './OfferCard'
import CounterOfferModal from './CounterOfferModal'
import '../styles/BargainingChat.css'

// Simple regex to catch phone numbers (+91, 10-digit) and email addresses
const PHONE_OR_EMAIL_REGEX = /(\+?91[\s-]?)?[6-9]\d{9}|[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/i

export default function BargainingChat({
  session,
  currentRole = 'buyer', // 'buyer' or 'seller'
  onBack,
  _onSessionUpdated,
}) {
  const [messages, setMessages] = useState(session?.messages || [])
  const [inputVal, setInputVal] = useState('')
  const [showMaskWarning, setShowMaskWarning] = useState(false)
  const [networkStatus, setNetworkStatus] = useState('online') // 'online' | 'reconnecting' | 'offline'
  const [isCounterModalOpen, setIsCounterModalOpen] = useState(false)
  const [counterTargetOffer, setCounterTargetOffer] = useState(null)
  const [reportFeedback, setReportFeedback] = useState('')

  const streamEndRef = useRef(null)

  useEffect(() => {
    if (typeof streamEndRef.current?.scrollIntoView === 'function') {
      streamEndRef.current.scrollIntoView({ behavior: 'smooth' })
    }
  }, [messages])

  if (!session) {
    return (
      <div className="bargaining-chat-wrapper" style={{ padding: '2rem', textAlign: 'center' }}>
        <p>No active bargaining session selected.</p>
        {onBack && (
          <button type="button" className="btn-chat-header-action" onClick={onBack}>
            Return to Marketplace
          </button>
        )}
      </div>
    )
  }

  const {
    productName,
    productImage,
    unit = 'kg',
    basePricePaise = 4000,
    shopName,
    aiSuggestion,
    minOrderQty = 1,
    stock = 100,
  } = session

  const handleInputChange = (e) => {
    const text = e.target.value
    if (text.length <= 1000) {
      setInputVal(text)
      if (PHONE_OR_EMAIL_REGEX.test(text)) {
        setShowMaskWarning(true)
      } else {
        setShowMaskWarning(false)
      }
    }
  }

  const handleSendMessage = (e) => {
    e?.preventDefault()
    const trimmed = inputVal.trim()
    if (!trimmed) return

    // Mask phone/emails to conform with DPDP Act 2023 direct-contact masking rules
    const sanitizedText = trimmed.replace(PHONE_OR_EMAIL_REGEX, '[CONTACT MASKED BY ZERO POLICY]')

    const newMsg = {
      id: `msg-${Date.now()}`,
      senderRole: currentRole,
      type: 'text',
      content: sanitizedText,
      timestamp: 'Just now',
      status: 'sent',
    }

    setMessages((prev) => [...prev, newMsg])
    setInputVal('')
    setShowMaskWarning(false)
  }

  // Handle Offer Actions
  const handleAcceptOffer = (offer) => {
    setMessages((prev) =>
      prev.map((msg) =>
        msg.offer?.id === offer.id
          ? { ...msg, offer: { ...msg.offer, status: 'accepted' } }
          : msg
      ).concat({
        id: `sys-${Date.now()}`,
        senderRole: 'system',
        type: 'system',
        content: `Offer of ${formatPaise(offer.unitPricePaise)}/${unit} for ${offer.quantity} ${unit} was ACCEPTED. Agreement recorded.`,
        timestamp: 'Just now',
      })
    )
  }

  const handleRejectOffer = (offer) => {
    setMessages((prev) =>
      prev.map((msg) =>
        msg.offer?.id === offer.id
          ? { ...msg, offer: { ...msg.offer, status: 'rejected' } }
          : msg
      ).concat({
        id: `sys-${Date.now()}`,
        senderRole: 'system',
        type: 'system',
        content: `Offer of ${formatPaise(offer.unitPricePaise)}/${unit} was rejected.`,
        timestamp: 'Just now',
      })
    )
  }

  const handleWithdrawOffer = (offer) => {
    setMessages((prev) =>
      prev.map((msg) =>
        msg.offer?.id === offer.id
          ? { ...msg, offer: { ...msg.offer, status: 'withdrawn' } }
          : msg
      ).concat({
        id: `sys-${Date.now()}`,
        senderRole: 'system',
        type: 'system',
        content: `Proposer withdrew the pending offer of ${formatPaise(offer.unitPricePaise)}/${unit}.`,
        timestamp: 'Just now',
      })
    )
  }

  const handleOpenCounter = (offer) => {
    setCounterTargetOffer(offer)
    setIsCounterModalOpen(true)
  }

  const handleSubmitNewOffer = ({ unitPricePaise, quantity, totalPaise }) => {
    // If countering, mark parent offer as countered
    if (counterTargetOffer) {
      setMessages((prev) =>
        prev.map((msg) =>
          msg.offer?.id === counterTargetOffer.id
            ? { ...msg, offer: { ...msg.offer, status: 'countered' } }
            : msg
        )
      )
    }

    const newOfferMsg = {
      id: `msg-${Date.now()}`,
      senderRole: currentRole,
      type: 'offer',
      offer: {
        id: `off-${Date.now()}`,
        parentOfferId: counterTargetOffer?.id || null,
        unitPricePaise,
        quantity,
        totalPaise,
        status: 'pending',
        proposerRole: currentRole,
        recipientRole: currentRole === 'buyer' ? 'seller' : 'buyer',
        expiresIn: '24 hours',
        timestamp: 'Just now',
      },
    }

    setMessages((prev) => [...prev, newOfferMsg])
    setCounterTargetOffer(null)
  }

  const handleApplyAiSuggestion = () => {
    if (!aiSuggestion) return
    setCounterTargetOffer(null)
    setIsCounterModalOpen(true)
  }

  const handleReport = () => {
    setReportFeedback('Session reported to Trust & Safety moderation queue.')
    setTimeout(() => setReportFeedback(''), 4000)
  }

  return (
    <div className="bargaining-chat-wrapper" data-testid="bargaining-chat-view">
      {/* Context Header */}
      <header className="chat-context-header">
        <div className="chat-product-info">
          {productImage && (
            <img src={productImage} alt={productName} className="chat-product-thumb" />
          )}
          <div className="chat-product-details">
            <h2 className="chat-product-title">{productName}</h2>
            <div className="chat-product-sub">
              <span>{shopName}</span>
              <span>•</span>
              <span className="chat-listed-price">Listed: {formatPaise(basePricePaise)}/{unit}</span>
            </div>
          </div>
        </div>

        <div className="chat-header-actions">
          {reportFeedback ? (
            <span style={{ fontSize: '11px', color: '#10b981', fontWeight: 'bold' }}>
              ✓ {reportFeedback}
            </span>
          ) : (
            <button
              type="button"
              className="btn-chat-header-action report"
              onClick={handleReport}
              title="Report suspicious behavior"
            >
              🚩 Report
            </button>
          )}

          {onBack && (
            <button
              type="button"
              className="btn-chat-header-action"
              onClick={onBack}
              aria-label="Back to listings"
            >
              ✕ Close
            </button>
          )}
        </div>
      </header>

      {/* Network simulator banner (visible if offline or reconnecting) */}
      {networkStatus !== 'online' && (
        <div className={`chat-network-banner ${networkStatus}`} role="alert">
          <span aria-hidden="true">⚠️</span>
          <span>
            {networkStatus === 'reconnecting'
              ? 'Reconnecting to negotiation server... Synching state.'
              : 'You are currently offline. Message delivery queued.'}
          </span>
          <button
            type="button"
            onClick={() => setNetworkStatus('online')}
            style={{ marginLeft: '8px', cursor: 'pointer', fontSize: '10px' }}
          >
            [Simulate Reconnect]
          </button>
        </div>
      )}

      {/* DPDP Act Safety Notice */}
      <div className="chat-privacy-notice">
        <span>🛡️ <strong>Zero Safety Protocol:</strong> Direct contact sharing is prohibited under DPDP Act 2023. Phone & email are masked.</span>
        <button
          type="button"
          onClick={() =>
            setNetworkStatus(networkStatus === 'online' ? 'reconnecting' : 'online')
          }
          style={{
            background: 'none',
            border: 'none',
            color: 'var(--color-primary)',
            fontSize: '10px',
            cursor: 'pointer',
            textDecoration: 'underline',
          }}
        >
          {networkStatus === 'online' ? 'Test Network Drop' : 'Restore Connection'}
        </button>
      </div>

      {/* Message Stream */}
      <main className="chat-message-stream" role="log" aria-label="Bargaining messages stream">
        {messages.map((msg) => {
          if (msg.type === 'system') {
            return (
              <div key={msg.id} className="chat-system-event">
                <span aria-hidden="true">ℹ️ </span>
                {msg.content}
              </div>
            )
          }

          if (msg.type === 'offer' && msg.offer) {
            const isMine = msg.senderRole === currentRole
            return (
              <div
                key={msg.id}
                className={`chat-msg-row ${isMine ? 'mine' : 'theirs'}`}
              >
                <span className="chat-msg-sender">
                  {isMine ? 'You' : msg.senderRole === 'buyer' ? 'Buyer' : 'Seller'}
                </span>
                <OfferCard
                  offer={msg.offer}
                  unit={unit}
                  currentRole={currentRole}
                  onAccept={handleAcceptOffer}
                  onReject={handleRejectOffer}
                  onCounter={handleOpenCounter}
                  onWithdraw={handleWithdrawOffer}
                />
              </div>
            )
          }

          const isMine = msg.senderRole === currentRole
          return (
            <div
              key={msg.id}
              className={`chat-msg-row ${isMine ? 'mine' : 'theirs'}`}
            >
              <span className="chat-msg-sender">
                {isMine ? 'You' : msg.senderRole === 'buyer' ? 'Buyer' : 'Seller'}
              </span>
              <div className="chat-msg-bubble">{msg.content}</div>
              <div className="chat-msg-footer">
                <span>{msg.timestamp}</span>
                {isMine && <span>• Delivered</span>}
              </div>
            </div>
          )
        })}

        {/* Illustrative AI Suggestion Chip */}
        {aiSuggestion && (
          <aside className="chat-ai-chip" aria-label="AI pricing advisory">
            <div className="chat-ai-chip-header">
              <span className="chat-ai-badge">
                <span aria-hidden="true">✨</span> Illustrative AI Pricing Advisory
              </span>
              <span className="chat-ai-suggested-rate">
                Target: {formatPaise(aiSuggestion.suggestedUnitPricePaise)}/{unit}
              </span>
            </div>
            <p className="chat-ai-basis">
              <strong>Grounding Basis:</strong> {aiSuggestion.basis}
            </p>
            <span className="chat-ai-disclaimer">{aiSuggestion.disclaimer}</span>
            <button
              type="button"
              className="btn-ai-apply"
              onClick={handleApplyAiSuggestion}
            >
              Propose AI Estimated Price ({formatPaise(aiSuggestion.suggestedUnitPricePaise)})
            </button>
          </aside>
        )}

        <div ref={streamEndRef} />
      </main>

      {/* Input Bar */}
      <footer className="chat-input-bar">
        <div className="chat-input-actions-top">
          <button
            type="button"
            className="btn-make-offer-trigger"
            onClick={() => {
              setCounterTargetOffer(null)
              setIsCounterModalOpen(true)
            }}
          >
            <span aria-hidden="true">🏷️</span> Make Formal Offer
          </button>

          <span
            className={`chat-char-counter ${
              inputVal.length > 950
                ? 'at-limit'
                : inputVal.length > 800
                ? 'near-limit'
                : ''
            }`}
          >
            {inputVal.length} / 1000
          </span>
        </div>

        {showMaskWarning && (
          <div className="chat-mask-warning" role="status">
            ⚠️ <strong>DPDP Act Warning:</strong> Phone number or email detected. Contact details will be masked automatically upon sending to preserve transaction privacy.
          </div>
        )}

        <form onSubmit={handleSendMessage} className="chat-input-row">
          <textarea
            className="chat-textarea"
            placeholder="Type your negotiation message... (Enter to send, Shift+Enter for new line)"
            value={inputVal}
            onChange={handleInputChange}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault()
                handleSendMessage()
              }
            }}
            rows={1}
            aria-label="Negotiation message input"
          />

          <button
            type="button"
            className="btn-chat-voice-disabled"
            title="Voice negotiation is unavailable in pilot mode"
            aria-label="Voice input unavailable"
            disabled
          >
            🎙️
          </button>

          <button
            type="submit"
            className="btn-chat-send"
            disabled={!inputVal.trim()}
            aria-label="Send message"
          >
            ➤
          </button>
        </form>
      </footer>

      {/* Counter Offer Modal */}
      <CounterOfferModal
        isOpen={isCounterModalOpen}
        onClose={() => {
          setIsCounterModalOpen(false)
          setCounterTargetOffer(null)
        }}
        onSubmitOffer={handleSubmitNewOffer}
        basePricePaise={basePricePaise}
        unit={unit}
        minOrderQty={minOrderQty}
        stock={stock}
        initialQuantity={counterTargetOffer?.quantity || 10}
        initialUnitPricePaise={
          counterTargetOffer
            ? counterTargetOffer.unitPricePaise
            : aiSuggestion?.suggestedUnitPricePaise || null
        }
        isCounter={Boolean(counterTargetOffer)}
      />
    </div>
  )
}
