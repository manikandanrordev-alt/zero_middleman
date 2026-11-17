/**
 * Layouts and Shared Components Test Suite
 * Updated to verify prime editorial microcopy and accessible attributes.
 */
import '../i18n'
import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import App from '../App'
import StorefrontHeader from '../components/StorefrontHeader'
import BuyerNav from '../components/BuyerNav'
import SellerSidebar from '../components/SellerSidebar'
import Footer from '../components/Footer'
import SkipLink from '../components/SkipLink'

describe('Milestone 1 Step 2 Shared Layouts and Components', () => {
  it('renders SkipLink pointing to main content', () => {
    render(<SkipLink targetId="test-main" />)
    const link = screen.getByText('Skip to main content')
    expect(link).toBeDefined()
    expect(link.getAttribute('href')).toBe('#test-main')
  })

  it('renders StorefrontHeader with brand, search input, and theme toggle', () => {
    let toggled = false
    render(
      <StorefrontHeader
        theme="light"
        onToggleTheme={() => {
          toggled = true
        }}
      />
    )
    expect(screen.getByRole('banner')).toBeDefined()
    expect(screen.getByRole('search')).toBeDefined()
    expect(screen.getByPlaceholderText(/search farm produce/i)).toBeDefined()

    const themeBtn = screen.getByRole('button', { name: /switch to dark theme/i })
    expect(themeBtn).toBeDefined()
    fireEvent.click(themeBtn)
    expect(toggled).toBe(true)
  })

  it('renders BuyerNav with accessible links and demo chat badge', () => {
    render(<BuyerNav activeTab="browse" />)
    const nav = screen.getByRole('navigation', { name: /buyer primary navigation/i })
    expect(nav).toBeDefined()
    expect(screen.getByRole('button', { name: /explore marketplace/i })).toBeDefined()
    expect(screen.getByText(/live bargaining/i)).toBeDefined()
    expect(screen.getByText(/demo \/ m3/i)).toBeDefined()
  })

  it('renders SellerSidebar with all 5 required navigation items', () => {
    render(<SellerSidebar activeTab="overview" />)
    const sidebar = screen.getByRole('complementary', { name: /seller management navigation/i })
    expect(sidebar).toBeDefined()

    const items = [/overview/i, /inventory/i, /shop identity/i, /negotiations/i, /settlement/i]
    items.forEach(regex => {
      expect(screen.getByRole('button', { name: regex })).toBeDefined()
    })
  })

  it('renders Footer with DPDP legal placeholders and grievance redressal notice', () => {
    render(<Footer />)
    const footer = screen.getByRole('contentinfo')
    expect(footer).toBeDefined()
    expect(screen.getByRole('button', { name: /privacy policy/i })).toBeDefined()
    expect(screen.getByRole('button', { name: /terms of public use/i })).toBeDefined()
    expect(screen.getByRole('button', { name: /grievance redressal/i })).toBeDefined()
    expect(screen.getByRole('note')).toBeDefined()
  })

  it('allows switching between Storefront and Seller perspectives in App view', () => {
    render(<App />)
    expect(screen.getByText(/direct hyperlocal negotiation/i)).toBeDefined()

    const sellerBtn = screen.getByRole('button', { name: /seller console/i })
    fireEvent.click(sellerBtn)
    expect(screen.getByText(/vendor performance & settlement console/i)).toBeDefined()

    const buyerBtn = screen.getByRole('button', { name: /buyer storefront/i })
    fireEvent.click(buyerBtn)
    expect(screen.getByText(/direct hyperlocal negotiation/i)).toBeDefined()
  })
})
