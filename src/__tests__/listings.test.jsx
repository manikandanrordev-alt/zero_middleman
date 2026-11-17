/**
 * Listings and Card Component Test Suite
 */
import '../i18n'
import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import ProductCard from '../components/ProductCard'
import ShopCard from '../components/ShopCard'
import LanguageSelector from '../components/LanguageSelector'
import App from '../App'
import { DEMO_PRODUCTS, DEMO_SHOPS } from '../fixtures/marketplace'

describe('Milestone 1 Step 3 Listings and Localization', () => {
  it('renders ProductCard with Indian Rupee formatting from paise and demo badge', () => {
    const product = DEMO_PRODUCTS[0]
    render(<ProductCard product={product} />)

    expect(screen.getByText(product.name)).toBeDefined()
    expect(screen.getByText(product.shopName)).toBeDefined()
    expect(screen.getByText(/demo listing/i)).toBeDefined()
    // 4000 paise should format as ₹40
    expect(screen.getByText(/₹40/)).toBeDefined()
    expect(screen.getByRole('button', { name: /start bargaining/i })).toBeDefined()
  })

  it('renders ShopCard with location, rating, and settled deals statistics', () => {
    const shop = DEMO_SHOPS[0]
    render(<ShopCard shop={shop} />)

    expect(screen.getByText(shop.name)).toBeDefined()
    expect(screen.getByText(new RegExp(shop.district, 'i'))).toBeDefined()
    expect(screen.getByText(new RegExp(`${shop.dealsCount} settled deals`, 'i'))).toBeDefined()
  })

  it('renders LanguageSelector with English, Tamil, and Hindi choices', () => {
    render(<LanguageSelector />)
    const select = screen.getByRole('combobox', { name: /select language/i })
    expect(select).toBeDefined()
    expect(screen.getByText('English')).toBeDefined()
    expect(screen.getByText('தமிழ்')).toBeDefined()
    expect(screen.getByText('हिन्दी')).toBeDefined()
  })

  it('filters products by category and interactive radius slider', () => {
    render(<App />)

    // Category button click
    const vegBtn = screen.getByRole('button', { name: /vegetables & fruits/i })
    fireEvent.click(vegBtn)
    expect(screen.getByText(/native country tomatoes/i)).toBeDefined()

    // Slider adjustment
    const slider = screen.getByLabelText(/radius:/i)
    fireEvent.change(slider, { target: { value: 1 } })
    // With 1km radius, our sample products (>=2.4km) should show the empty state
    expect(screen.getByText(/no items found within 1 km/i)).toBeDefined()
  })
})
