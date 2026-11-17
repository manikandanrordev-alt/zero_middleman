/**
 * Layouts and Shared Components Test Suite
 */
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
    expect(screen.getByPlaceholderText(/search products/i)).toBeDefined()

    const themeBtn = screen.getByRole('button', { name: /switch to dark theme/i })
    expect(themeBtn).toBeDefined()
    fireEvent.click(themeBtn)
    expect(toggled).toBe(true)
  })

  it('renders BuyerNav with accessible links and demo chat badge', () => {
    render(<BuyerNav activeTab="browse" />)
    const nav = screen.getByRole('navigation', { name: /buyer primary navigation/i })
    expect(nav).toBeDefined()
    expect(screen.getByRole('button', { name: /browse products/i })).toBeDefined()
    expect(screen.getByText(/negotiation chats/i)).toBeDefined()
    expect(screen.getByText(/demo \/ m3/i)).toBeDefined()
  })

  it('renders SellerSidebar with all 5 required navigation items', () => {
    render(<SellerSidebar activeTab="overview" />)
    const sidebar = screen.getByRole('complementary', { name: /seller management navigation/i })
    expect(sidebar).toBeDefined()

    const items = ['Overview', 'Products', 'Shop Profile', 'Chats', 'Analytics']
    items.forEach(item => {
      expect(screen.getByRole('button', { name: item })).toBeDefined()
    })
  })

  it('renders Footer with DPDP legal placeholders and grievance redressal notice', () => {
    render(<Footer />)
    const footer = screen.getByRole('contentinfo')
    expect(footer).toBeDefined()
    expect(screen.getByRole('button', { name: /privacy policy/i })).toBeDefined()
    expect(screen.getByRole('button', { name: /terms of use/i })).toBeDefined()
    expect(screen.getByRole('button', { name: /grievance officer/i })).toBeDefined()
    expect(screen.getByRole('note')).toBeDefined()
  })

  it('allows switching between Storefront and Seller perspectives in App view', () => {
    render(<App />)
    expect(screen.getByText(/hyperlocal storefront/i)).toBeDefined()

    const sellerBtn = screen.getByRole('button', { name: /seller portal/i })
    fireEvent.click(sellerBtn)
    expect(screen.getByText(/seller workspace: OVERVIEW/i)).toBeDefined()

    const buyerBtn = screen.getByRole('button', { name: /buyer storefront/i })
    fireEvent.click(buyerBtn)
    expect(screen.getByText(/hyperlocal storefront/i)).toBeDefined()
  })
})
