/**
 * chat.test.jsx — Unit tests for Milestone 1 Step 6 Bargaining Chat & OfferCard.
 *
 * Verifies Section 4.1, 4.2 & 4.3 requirements:
 * - OfferCard renders unit price, quantity, total in paise, and status.
 * - Recipient sees Accept / Counter / Reject buttons; proposer sees Withdraw.
 * - Anti-lowball rule rejection (50% cutoff).
 * - Maximum price rejection (cannot exceed listed price).
 * - Illustrative AI chip with grounding basis and non-binding disclaimer.
 * - DPDP Act contact masking behavior.
 */
import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import OfferCard from '../components/OfferCard'
import CounterOfferModal from '../components/CounterOfferModal'
import BargainingChat from '../components/BargainingChat'
import { DEMO_CHAT_SESSIONS } from '../fixtures/marketplace'

describe('Milestone 1 Step 6 Bargaining Chat & Offer Engine Components', () => {
  const sampleOffer = {
    id: 'off-test-01',
    unitPricePaise: 3500, // ₹35.00
    quantity: 15,
    totalPaise: 52500, // ₹525.00
    status: 'pending',
    proposerRole: 'seller',
    recipientRole: 'buyer',
    expiresIn: '23h 45m',
    timestamp: '10:23 AM',
  }

  it('renders OfferCard with formatted paise breakdown and recipient action controls', () => {
    const handleAccept = vi.fn()
    const handleReject = vi.fn()
    const handleCounter = vi.fn()

    render(
      <OfferCard
        offer={sampleOffer}
        unit="kg"
        currentRole="buyer" // recipient
        onAccept={handleAccept}
        onReject={handleReject}
        onCounter={handleCounter}
      />
    )

    // Unit price check
    expect(screen.getByText('₹35.00')).toBeDefined()
    // Quantity check
    expect(screen.getByText('15 kg')).toBeDefined()
    // Total proposed
    expect(screen.getByText('₹525.00')).toBeDefined()
    // Deadline
    expect(screen.getByText(/Deadline: 23h 45m/i)).toBeDefined()

    // Recipient action buttons exist
    const acceptBtn = screen.getByRole('button', { name: /accept offer/i })
    const counterBtn = screen.getByRole('button', { name: /make counter-offer/i })
    const rejectBtn = screen.getByRole('button', { name: /reject offer/i })

    expect(acceptBtn).toBeDefined()
    expect(counterBtn).toBeDefined()
    expect(rejectBtn).toBeDefined()

    fireEvent.click(acceptBtn)
    expect(handleAccept).toHaveBeenCalledWith(sampleOffer)
  })

  it('renders Withdraw button when currentRole is the proposer of pending offer', () => {
    const handleWithdraw = vi.fn()

    render(
      <OfferCard
        offer={sampleOffer}
        unit="kg"
        currentRole="seller" // proposer
        onWithdraw={handleWithdraw}
      />
    )

    const withdrawBtn = screen.getByRole('button', { name: /withdraw your pending offer/i })
    expect(withdrawBtn).toBeDefined()

    fireEvent.click(withdrawBtn)
    expect(handleWithdraw).toHaveBeenCalledWith(sampleOffer)
  })

  it('enforces lowball guard in CounterOfferModal (rejects below 50% listed price)', () => {
    const handleSubmit = vi.fn()

    render(
      <CounterOfferModal
        isOpen={true}
        onClose={() => {}}
        onSubmitOffer={handleSubmit}
        basePricePaise={4000} // Listed ₹40.00 -> 50% cutoff is ₹20.00
        unit="kg"
        minOrderQty={1}
        stock={100}
      />
    )

    // Attempt lowball offer: ₹15 / kg
    const priceInput = screen.getByLabelText(/Offer Unit Price/i)
    fireEvent.change(priceInput, { target: { value: '15' } })

    const submitBtn = screen.getByRole('button', { name: /Send Offer/i })
    fireEvent.click(submitBtn)

    // Rule error must appear and submit must not be called
    expect(screen.getByText(/Lowball Guard:/i)).toBeDefined()
    expect(handleSubmit).not.toHaveBeenCalled()
  })

  it('enforces no pointless offers guard in CounterOfferModal (rejects above listed price)', () => {
    const handleSubmit = vi.fn()

    render(
      <CounterOfferModal
        isOpen={true}
        onClose={() => {}}
        onSubmitOffer={handleSubmit}
        basePricePaise={4000} // Listed ₹40.00
        unit="kg"
        minOrderQty={1}
        stock={100}
      />
    )

    // Propose ₹45 / kg (above listed ₹40)
    const priceInput = screen.getByLabelText(/Offer Unit Price/i)
    fireEvent.change(priceInput, { target: { value: '45' } })

    const submitBtn = screen.getByRole('button', { name: /Send Offer/i })
    fireEvent.click(submitBtn)

    expect(screen.getByText(/No Pointless Offers:/i)).toBeDefined()
    expect(handleSubmit).not.toHaveBeenCalled()
  })

  it('renders BargainingChat with header, illustrative AI chip, and DPDP masking alerts', () => {
    const session = DEMO_CHAT_SESSIONS[0]

    render(
      <BargainingChat
        session={session}
        currentRole="buyer"
      />
    )

    // Header context
    expect(screen.getByText('Native Country Tomatoes (நாட்டு தக்காளி)')).toBeDefined()
    expect(screen.getByText('Sri Lakshmi Organics')).toBeDefined()

    // Illustrative AI Advisory Chip
    expect(screen.getByText(/Illustrative AI Pricing Advisory/i)).toBeDefined()
    expect(screen.getByText(/Siruvani market APMC wholesale morning arrival trends/i)).toBeDefined()

    // Privacy notice
    expect(screen.getByText(/Zero Safety Protocol:/i)).toBeDefined()

    // Typing a phone number triggers the DPDP Act alert
    const textarea = screen.getByPlaceholderText(/Type your negotiation message/i)
    fireEvent.change(textarea, { target: { value: 'Call me at 9876543210 for quick deal' } })

    expect(screen.getByText(/DPDP Act Warning:/i)).toBeDefined()
  })
})
