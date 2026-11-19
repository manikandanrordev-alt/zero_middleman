/**
 * shopDetail.test.jsx — Unit tests for Milestone 1 Step 7: Standalone Shop Detail Page.
 *
 * Verifies ZERO_DIRECTIVE.md §9 M1-S7 requirements:
 * - Cover banner photo
 * - Shop name, category & verified badge
 * - Non-contact seller biography (strictly zero personal phone/email per DPDP Act 2023)
 * - Hyperlocal location (District, Ward, State, and radius)
 * - Rating placeholder (Verified rating basis) & settled deals count
 * - Shop product grid rendering products belonging to the shop
 * - Negotiation initiation from shop product cards
 */
import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import ShopDetail from '../components/ShopDetail'
import { DEMO_SHOPS, DEMO_PRODUCTS } from '../fixtures/marketplace'

describe('Milestone 1 Step 7 Shop Detail Page', () => {
  const targetShop = DEMO_SHOPS[0] // Sri Lakshmi Organics

  it('renders shop banner, name, category, and verified badge', () => {
    render(
      <ShopDetail
        shop={targetShop}
        products={DEMO_PRODUCTS}
        onBack={() => {}}
      />
    )

    // Store name check
    expect(screen.getByRole('heading', { level: 1, name: targetShop.name })).toBeDefined()

    // Verified badge check
    expect(screen.getByText(`✓ ${targetShop.badge}`)).toBeDefined()

    // Distance & category
    const distanceMatches = screen.getAllByText(new RegExp(`${targetShop.distanceKm} km`, 'i'))
    expect(distanceMatches.length).toBeGreaterThan(0)
    expect(screen.getByText(new RegExp(targetShop.category, 'i'))).toBeDefined()

    // Banner image
    const bannerImg = screen.getByAltText(`${targetShop.name} cover storefront`)
    expect(bannerImg).toBeDefined()
    expect(bannerImg.getAttribute('src')).toBe(targetShop.banner)
  })

  it('renders non-contact seller bio and DPDP Act privacy masking warning', () => {
    render(
      <ShopDetail
        shop={targetShop}
        products={DEMO_PRODUCTS}
        onBack={() => {}}
      />
    )

    // Non-contact proprietor name and role
    expect(screen.getByText(targetShop.sellerName)).toBeDefined()
    expect(screen.getByText(targetShop.sellerTitle)).toBeDefined()

    // Ward & District location
    expect(screen.getByText(new RegExp(targetShop.district, 'i'))).toBeDefined()

    // DPDP Act 2023 notice
    expect(screen.getByText(/DPDP Act 2023 Privacy Standard:/i)).toBeDefined()
    expect(screen.getByText(/Direct personal contact details .* are strictly masked/i)).toBeDefined()

    // Ensure NO private phone numbers or personal emails are exposed in bio text
    const wholePageText = document.body.textContent
    expect(wholePageText).not.toMatch(/\+91\d{10}/)
    expect(wholePageText).not.toMatch(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/)
  })

  it('renders rating placeholder, review count, and settled negotiations count', () => {
    render(
      <ShopDetail
        shop={targetShop}
        products={DEMO_PRODUCTS}
        onBack={() => {}}
      />
    )

    // Rating and deal stats
    expect(screen.getByText(new RegExp(String(targetShop.rating)))).toBeDefined()
    expect(screen.getByText(new RegExp(String(targetShop.dealsCount)))).toBeDefined()
    expect(screen.getByText(/Settled Negotiations/i)).toBeDefined()
  })

  it('renders shop product catalog grid and triggers negotiation callback', () => {
    const handleStartBargain = vi.fn()
    const handleBack = vi.fn()

    render(
      <ShopDetail
        shop={targetShop}
        products={DEMO_PRODUCTS}
        onBack={handleBack}
        onStartBargain={handleStartBargain}
      />
    )

    // Expected products for shop-01 are Native Country Tomatoes and Organic Red Onions
    const expectedProducts = DEMO_PRODUCTS.filter(p => p.shopId === targetShop.id)
    expect(expectedProducts.length).toBeGreaterThan(0)

    for (const prod of expectedProducts) {
      expect(screen.getByText(prod.name)).toBeDefined()
    }

    // Trigger start bargain on first product card
    const bargainBtns = screen.getAllByRole('button', { name: /start bargaining/i })
    expect(bargainBtns.length).toBeGreaterThan(0)
    fireEvent.click(bargainBtns[0])

    expect(handleStartBargain).toHaveBeenCalledWith(expectedProducts[0])

    // Trigger return back
    const backBtn = screen.getByRole('button', { name: /return to marketplace/i })
    fireEvent.click(backBtn)
    expect(handleBack).toHaveBeenCalled()
  })
})
