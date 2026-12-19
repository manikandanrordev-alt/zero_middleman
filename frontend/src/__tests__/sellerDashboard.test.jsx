/**
 * SellerDashboard.test.jsx — Unit tests for Seller Dashboard & KPI Cards
 */
import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import SellerDashboard from '../components/SellerDashboard'

describe('Milestone 1 Step 5 Seller Dashboard & Analytics Specimen', () => {
  it('renders all four required KPI cards with exact non-revenue naming', () => {
    render(<SellerDashboard />)

    // 1. Total Inquiries
    expect(screen.getByRole('article', { name: /total inquiries/i })).toBeDefined()
    expect(screen.getByText('108')).toBeDefined()

    // 2. Acceptance Rate
    expect(screen.getByRole('article', { name: /acceptance rate/i })).toBeDefined()
    expect(screen.getByText('64.2%')).toBeDefined()

    // 3. Products Listed
    expect(screen.getByRole('article', { name: /products listed/i })).toBeDefined()
    expect(screen.getByText('28')).toBeDefined()

    // 4. Negotiated Value (strictly not Revenue)
    expect(screen.getByRole('article', { name: /negotiated value/i })).toBeDefined()
    expect(screen.getByText('₹58,100')).toBeDefined()
    expect(screen.getByText(/settled volume \(non-revenue\)/i)).toBeDefined()
  })

  it('displays explicit sample data notices on charts per Section 9', () => {
    render(<SellerDashboard />)
    const disclaimer = screen.getByText(/sample data — live data in milestone 3/i)
    expect(disclaimer).toBeDefined()
  })

  it('switches to empty state when empty state option is chosen', () => {
    render(<SellerDashboard />)
    const stateSelect = screen.getByRole('combobox', { name: /toggle dashboard state/i })
    fireEvent.change(stateSelect, { target: { value: 'empty' } })

    expect(screen.getByText(/no inquiries yet\. share your products to get started\./i)).toBeDefined()
  })
})
