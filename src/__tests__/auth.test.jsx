/**
 * Authentication and OTP Component Test Suite
 */
import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import OtpInput from '../components/OtpInput'
import AuthModal from '../components/AuthModal'

describe('Milestone 1 Step 4 Authentication & Accessible OTP', () => {
  it('renders 6 distinct digit input boxes in OtpInput', () => {
    let otpVal = ''
    render(<OtpInput length={6} value={otpVal} onChange={val => (otpVal = val)} />)

    const inputs = screen.getAllByRole('textbox')
    expect(inputs.length).toBe(6)
    expect(inputs[0].getAttribute('aria-label')).toBe('Digit 1 of 6')
    expect(inputs[5].getAttribute('aria-label')).toBe('Digit 6 of 6')
  })

  it('renders AuthModal with Role selection and DPDP 18+ declaration in register mode', () => {
    render(<AuthModal isOpen={true} onClose={() => {}} initialMode="register" initialRole="buyer" />)

    expect(screen.getByRole('heading', { name: /create sovereign account/i })).toBeDefined()
    expect(screen.getByRole('button', { name: /buyer account/i })).toBeDefined()
    expect(screen.getByRole('button', { name: /seller storefront/i })).toBeDefined()

    // 18+ check
    const ageCheckbox = screen.getByRole('checkbox', { name: /age eligibility \(18\+\)/i })
    expect(ageCheckbox).toBeDefined()
    expect(ageCheckbox.checked).toBe(false)
  })

  it('enforces 18+ eligibility declaration before allowing registration submission', () => {
    render(<AuthModal isOpen={true} onClose={() => {}} initialMode="register" initialRole="buyer" />)

    // Type identifier and submit without checking 18+
    const input = screen.getByPlaceholderText(/\+91 98765 43210/i)
    fireEvent.change(input, { target: { value: '+919988776655' } })

    const submitBtn = screen.getByRole('button', { name: /create account & continue/i })
    fireEvent.click(submitBtn)

    expect(screen.getByRole('alert')).toBeDefined()
    expect(screen.getByText(/under the dpdp act 2023, you must confirm you are 18 years or older/i)).toBeDefined()
  })

  it('switches between phone and email identifier methods', () => {
    render(<AuthModal isOpen={true} onClose={() => {}} initialMode="login" />)

    expect(screen.getByPlaceholderText(/\+91 98765 43210/i)).toBeDefined()

    const toggleBtn = screen.getByRole('button', { name: /use email instead/i })
    fireEvent.click(toggleBtn)

    expect(screen.getByPlaceholderText(/name@example.com/i)).toBeDefined()
  })
})
