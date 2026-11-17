/**
 * OtpInput.jsx — Accessible 6-Box OTP Input Component
 * Meets government-grade accessibility: auto-advance, backspace navigation, paste handling, and ARIA labels.
 */
import { useRef } from 'react'
import '../styles/OtpInput.css'

export default function OtpInput({ length = 6, value = '', onChange, hasError = false, disabled = false }) {
  const inputRefs = useRef([])

  const digits = value.split('').slice(0, length)
  while (digits.length < length) {
    digits.push('')
  }

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace') {
      if (!digits[index] && index > 0) {
        inputRefs.current[index - 1]?.focus()
      }
    } else if (e.key === 'ArrowLeft' && index > 0) {
      e.preventDefault()
      inputRefs.current[index - 1]?.focus()
    } else if (e.key === 'ArrowRight' && index < length - 1) {
      e.preventDefault()
      inputRefs.current[index + 1]?.focus()
    }
  }

  const handleChange = (index, e) => {
    const rawVal = e.target.value
    // Extract only digits
    const cleanDigit = rawVal.replace(/\D/g, '').slice(-1)

    const newDigits = [...digits]
    newDigits[index] = cleanDigit
    const newOtp = newDigits.join('')
    onChange(newOtp)

    if (cleanDigit && index < length - 1) {
      inputRefs.current[index + 1]?.focus()
    }
  }

  const handlePaste = e => {
    e.preventDefault()
    const pastedData = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, length)
    if (pastedData) {
      onChange(pastedData)
      const targetIndex = Math.min(pastedData.length, length - 1)
      inputRefs.current[targetIndex]?.focus()
    }
  }

  return (
    <div
      className="otp-input-container"
      role="group"
      aria-label="Six-digit one-time verification password"
      onPaste={handlePaste}
    >
      {digits.map((digit, i) => (
        <input
          key={i}
          ref={el => (inputRefs.current[i] = el)}
          type="text"
          inputMode="numeric"
          autoComplete="one-time-code"
          pattern="[0-9]*"
          maxLength={1}
          value={digit}
          disabled={disabled}
          className={`otp-box ${digit ? 'filled' : ''} ${hasError ? 'error' : ''}`}
          aria-label={`Digit ${i + 1} of ${length}`}
          aria-invalid={hasError ? 'true' : 'false'}
          onChange={e => handleChange(i, e)}
          onKeyDown={e => handleKeyDown(i, e)}
          onFocus={e => e.target.select()}
        />
      ))}
    </div>
  )
}
