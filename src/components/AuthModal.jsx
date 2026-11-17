/**
 * AuthModal.jsx — Elite Authentication Dialog
 * Includes: Mode tabs (Login / Register), Identifier toggle (Phone / Email),
 * Role selector (Buyer vs Registered Seller), DPDP 18+ declaration, and 6-box OTP step.
 */
import { useState, useEffect } from 'react'
import '../styles/AuthModal.css'
import OtpInput from './OtpInput'

export default function AuthModal({ isOpen, onClose, initialMode = 'login', initialRole = 'buyer' }) {
  const [authMode, setAuthMode] = useState(initialMode) // 'login' | 'register'
  const [role, setRole] = useState(initialRole) // 'buyer' | 'seller'
  const [identifierType, setIdentifierType] = useState('phone') // 'phone' | 'email'
  const [identifier, setIdentifier] = useState('')
  const [password, setPassword] = useState('')
  const [shopName, setShopName] = useState('')
  const [isAdultEligible, setIsAdultEligible] = useState(false)
  const [hasConsented, setHasConsented] = useState(false)

  // Step state: 'credentials' | 'otp' | 'success'
  const [currentStep, setCurrentStep] = useState('credentials')
  const [otpValue, setOtpValue] = useState('')
  const [otpCooldown, setOtpCooldown] = useState(60)
  const [isLoading, setIsLoading] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  // Reset when dialog opens/closes
  const [prevIsOpen, setPrevIsOpen] = useState(isOpen)
  if (isOpen !== prevIsOpen) {
    setPrevIsOpen(isOpen)
    if (isOpen) {
      setAuthMode(initialMode)
      setRole(initialRole)
      setCurrentStep('credentials')
      setErrorMessage('')
    }
  }

  // OTP Cooldown timer countdown
  useEffect(() => {
    let timer
    if (currentStep === 'otp' && otpCooldown > 0) {
      timer = setInterval(() => setOtpCooldown(c => c - 1), 1000)
    }
    return () => clearInterval(timer)
  }, [currentStep, otpCooldown])

  if (!isOpen) return null

  const handleCredentialsSubmit = e => {
    e.preventDefault()
    setErrorMessage('')

    if (!identifier.trim()) {
      setErrorMessage(`Please enter a valid ${identifierType === 'phone' ? 'phone number' : 'email address'}.`)
      return
    }

    if (authMode === 'register') {
      if (!isAdultEligible) {
        setErrorMessage('Under the DPDP Act 2023, you must confirm you are 18 years or older.')
        return
      }
      if (!hasConsented) {
        setErrorMessage('Please accept the Terms of Use and Privacy Notice to proceed.')
        return
      }
      if (role === 'seller' && !shopName.trim()) {
        setErrorMessage('Please provide your registered Shop Name.')
        return
      }
    }

    setIsLoading(true)
    setTimeout(() => {
      setIsLoading(false)
      setCurrentStep('otp')
      setOtpCooldown(60)
    }, 600)
  }

  const handleOtpVerify = e => {
    e.preventDefault()
    if (otpValue.length < 6) {
      setErrorMessage('Please enter the full 6-digit verification code.')
      return
    }

    setIsLoading(true)
    setTimeout(() => {
      setIsLoading(false)
      setCurrentStep('success')
    }, 800)
  }

  return (
    <div
      className="auth-backdrop"
      role="presentation"
    >
      <div
        className="auth-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="auth-modal-title"
      >
        <header className="auth-modal-header">
          <button
            type="button"
            className="auth-close-btn"
            onClick={onClose}
            aria-label="Close authentication modal"
          >
            ✕
          </button>

          <h2 id="auth-modal-title" className="auth-title">
            {currentStep === 'credentials'
              ? authMode === 'login'
                ? 'Welcome Back to Zero'
                : 'Create Sovereign Account'
              : currentStep === 'otp'
              ? 'Verify Your Identity'
              : 'Authentication Successful'}
          </h2>

          <p className="auth-subtitle">
            {currentStep === 'credentials'
              ? 'Hyperlocal negotiation platform • Zero-middleman trade'
              : currentStep === 'otp'
              ? `6-digit code sent via simulated DLT gateway to ${identifier}`
              : 'Your secure credentials have been verified.'}
          </p>
        </header>

        {currentStep === 'credentials' && (
          <>
            <div className="auth-mode-tabs" role="tablist">
              <button
                type="button"
                role="tab"
                aria-selected={authMode === 'login'}
                className={`auth-tab-btn ${authMode === 'login' ? 'active' : ''}`}
                onClick={() => {
                  setAuthMode('login')
                  setErrorMessage('')
                }}
              >
                Sign In
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={authMode === 'register'}
                className={`auth-tab-btn ${authMode === 'register' ? 'active' : ''}`}
                onClick={() => {
                  setAuthMode('register')
                  setErrorMessage('')
                }}
              >
                Register
              </button>
            </div>

            <form className="auth-body" onSubmit={handleCredentialsSubmit}>
              {/* Role Selection for Registration */}
              {authMode === 'register' && (
                <div className="auth-field-group">
                  <span className="auth-label">Select Account Role</span>
                  <div className="role-selector-grid">
                    <button
                      type="button"
                      className={`role-card ${role === 'buyer' ? 'selected' : ''}`}
                      onClick={() => setRole('buyer')}
                      aria-pressed={role === 'buyer'}
                    >
                      <span className="role-card-title">
                        <span>🛍️</span> Buyer Account
                      </span>
                      <span className="role-card-desc">
                        Browse, haggle with local vendors, and make offers.
                      </span>
                    </button>

                    <button
                      type="button"
                      className={`role-card ${role === 'seller' ? 'selected' : ''}`}
                      onClick={() => setRole('seller')}
                      aria-pressed={role === 'seller'}
                    >
                      <span className="role-card-title">
                        <span>🏪</span> Seller Storefront
                      </span>
                      <span className="role-card-desc">
                        List local products and set secret floor pricing.
                      </span>
                    </button>
                  </div>
                </div>
              )}

              {/* Shop name field for sellers */}
              {authMode === 'register' && role === 'seller' && (
                <div className="auth-field-group">
                  <label htmlFor="shop-name-input" className="auth-label">
                    Default Shop / Store Name *
                  </label>
                  <input
                    id="shop-name-input"
                    type="text"
                    className="auth-input"
                    placeholder="e.g. Sri Lakshmi Organic Farm"
                    value={shopName}
                    onChange={e => setShopName(e.target.value)}
                  />
                </div>
              )}

              {/* Identifier Tab Selector */}
              <div className="auth-field-group">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <label htmlFor="auth-identifier" className="auth-label">
                    {identifierType === 'phone' ? 'Mobile Phone Number (+91)' : 'Email Address'} *
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      setIdentifierType(t => (t === 'phone' ? 'email' : 'phone'))
                      setIdentifier('')
                    }}
                    style={{
                      fontSize: 'var(--font-size-2xs)',
                      color: 'var(--color-primary)',
                      fontWeight: '600',
                    }}
                  >
                    Use {identifierType === 'phone' ? 'Email instead' : 'Phone instead'}
                  </button>
                </div>

                <input
                  id="auth-identifier"
                  type={identifierType === 'phone' ? 'tel' : 'email'}
                  className="auth-input"
                  placeholder={identifierType === 'phone' ? '+91 98765 43210' : 'name@example.com'}
                  value={identifier}
                  onChange={e => setIdentifier(e.target.value)}
                  autoComplete={identifierType === 'phone' ? 'tel' : 'email'}
                />
              </div>

              {/* Password field */}
              <div className="auth-field-group">
                <label htmlFor="auth-password" className="auth-label">
                  Security Passphrase (min 10 characters) *
                </label>
                <input
                  id="auth-password"
                  type="password"
                  className="auth-input"
                  placeholder="••••••••••••"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  autoComplete="current-password"
                />
              </div>

              {/* DPDP Legal & Compliance Checklist (Registration Only) */}
              {authMode === 'register' && (
                <div className="compliance-checklist">
                  <label className="compliance-item">
                    <input
                      type="checkbox"
                      checked={isAdultEligible}
                      onChange={e => setIsAdultEligible(e.target.checked)}
                      id="checkbox-18-plus"
                    />
                    <span>
                      <strong>Age Eligibility (18+):</strong> I solemnly declare that I am an adult
                      eligible to contract under the Indian Contract Act.
                    </span>
                  </label>

                  <label className="compliance-item">
                    <input
                      type="checkbox"
                      checked={hasConsented}
                      onChange={e => setHasConsented(e.target.checked)}
                      id="checkbox-dpdp-consent"
                    />
                    <span>
                      <strong>DPDP Act 2023 Notice:</strong> I consent to data minimization for
                      negotiation routing only. No data is sold or shared with third parties.
                    </span>
                  </label>
                </div>
              )}

              {errorMessage && (
                <div
                  role="alert"
                  style={{
                    color: 'var(--color-error-text)',
                    backgroundColor: 'var(--color-error-bg)',
                    padding: 'var(--space-2) var(--space-3)',
                    borderRadius: 'var(--radius-md)',
                    fontSize: 'var(--font-size-xs)',
                  }}
                >
                  ⚠️ {errorMessage}
                </div>
              )}

              <button type="submit" className="btn-auth-submit" disabled={isLoading}>
                {isLoading ? 'Processing...' : authMode === 'login' ? 'Sign In & Request OTP' : 'Create Account & Continue'}
              </button>
            </form>
          </>
        )}

        {currentStep === 'otp' && (
          <form className="auth-body" onSubmit={handleOtpVerify}>
            <div style={{ textAlign: 'center', padding: 'var(--space-2) 0' }}>
              <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', margin: 0 }}>
                Enter the 6-digit confirmation code:
              </p>
              <p style={{ fontSize: 'var(--font-size-2xs)', color: 'var(--color-accent-text)', marginTop: '4px' }}>
                (Demo Prototype: Enter any 6 numbers e.g. <strong>123456</strong>)
              </p>
            </div>

            <OtpInput value={otpValue} onChange={setOtpValue} hasError={Boolean(errorMessage)} />

            {errorMessage && (
              <div
                role="alert"
                style={{
                  color: 'var(--color-error-text)',
                  backgroundColor: 'var(--color-error-bg)',
                  padding: 'var(--space-2) var(--space-3)',
                  borderRadius: 'var(--radius-md)',
                  fontSize: 'var(--font-size-xs)',
                  textAlign: 'center',
                }}
              >
                ⚠️ {errorMessage}
              </div>
            )}

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 'var(--font-size-xs)' }}>
              <button
                type="button"
                onClick={() => {
                  setCurrentStep('credentials')
                  setErrorMessage('')
                }}
                style={{ color: 'var(--color-text-muted)', textDecoration: 'underline' }}
              >
                ← Back to Edit Details
              </button>

              <button
                type="button"
                disabled={otpCooldown > 0}
                onClick={() => {
                  setOtpCooldown(60)
                  alert('A fresh OTP has been dispatched to your identifier.')
                }}
                style={{
                  color: otpCooldown > 0 ? 'var(--color-text-muted)' : 'var(--color-primary)',
                  fontWeight: '600',
                }}
              >
                {otpCooldown > 0 ? `Resend Code in ${otpCooldown}s` : 'Resend Code'}
              </button>
            </div>

            <button type="submit" className="btn-auth-submit" disabled={isLoading}>
              {isLoading ? 'Verifying Secure Token...' : 'Verify & Authorize'}
            </button>
          </form>
        )}

        {currentStep === 'success' && (
          <div className="auth-body" style={{ textAlign: 'center', padding: 'var(--space-8) var(--space-6)' }}>
            <div
              style={{
                width: 64,
                height: 64,
                borderRadius: '50%',
                background: 'var(--color-success-bg)',
                color: 'var(--color-success)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '2rem',
                margin: '0 auto var(--space-4) auto',
              }}
            >
              ✓
            </div>

            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--font-size-xl)', margin: '0 0 var(--space-2) 0' }}>
              Identity Confirmed
            </h3>
            <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', margin: '0 0 var(--space-6) 0' }}>
              Authenticated as <strong>{role === 'seller' ? 'Registered Merchant' : 'Verified Buyer'}</strong>. In Milestone 2, this will persist atomic JWT refresh tokens with rotation.
            </p>

            <button type="button" className="btn-auth-submit" onClick={onClose}>
              Proceed to Marketplace
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
