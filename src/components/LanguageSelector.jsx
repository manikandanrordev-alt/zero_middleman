/**
 * LanguageSelector.jsx — Accessible language dropdown component
 */
import { useTranslation } from 'react-i18next'

const LANGUAGES = [
  { code: 'en', label: 'English', native: 'English' },
  { code: 'ta', label: 'Tamil', native: 'தமிழ்' },
  { code: 'hi', label: 'Hindi', native: 'हिन्दी' },
]

export default function LanguageSelector() {
  const { i18n } = useTranslation()

  const handleLanguageChange = langCode => {
    i18n.changeLanguage(langCode)
    try {
      localStorage.setItem('zero-lang', langCode)
    } catch {
      // storage unavailable
    }
  }

  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 'var(--space-1-5)',
        background: 'var(--color-surface)',
        border: '1px solid var(--color-border)',
        borderRadius: 'var(--radius-full)',
        padding: '2px 8px',
        fontSize: 'var(--font-size-xs)',
      }}
    >
      <span aria-hidden="true" style={{ fontSize: '0.875rem' }}>
        🌐
      </span>
      <label htmlFor="language-select" className="visually-hidden">
        Select Language
      </label>
      <select
        id="language-select"
        value={i18n.language || 'en'}
        onChange={e => handleLanguageChange(e.target.value)}
        style={{
          background: 'transparent',
          border: 'none',
          color: 'var(--color-text-primary)',
          fontSize: 'var(--font-size-xs)',
          fontWeight: 'var(--font-weight-semibold)',
          cursor: 'pointer',
          outline: 'none',
        }}
      >
        {LANGUAGES.map(lang => (
          <option key={lang.code} value={lang.code}>
            {lang.native}
          </option>
        ))}
      </select>
    </div>
  )
}
