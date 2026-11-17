/**
 * App.jsx — Root application component for Zero marketplace.
 * M1-S1: Minimal shell to verify foundation works.
 * Components will be added in M1-S2+.
 */
import { useState, useEffect } from 'react'
import '../tokens.css'
import '../base.css'

/** Theme toggle hook — system default, persisted, no flash */
function useTheme() {
  const [theme, setTheme] = useState(() => {
    try {
      const persisted = localStorage.getItem('zero-theme')
      if (persisted === 'dark' || persisted === 'light') return persisted
    } catch {
      // localStorage unavailable
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  })

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    try {
      localStorage.setItem('zero-theme', theme)
    } catch {
      // localStorage unavailable
    }
  }, [theme])

  const toggleTheme = () => setTheme(t => (t === 'light' ? 'dark' : 'light'))

  return { theme, toggleTheme }
}

export default function App() {
  const { theme, toggleTheme } = useTheme()

  return (
    <>
      {/* Skip link — accessibility */}
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <main id="main-content">
        <h1 style={{ fontFamily: 'var(--font-display)', padding: 'var(--space-8)' }}>
          Zero — Foundation Verified
        </h1>
        <p style={{ padding: '0 var(--space-8)', color: 'var(--color-text-secondary)' }}>
          M1-S1 foundation is working. Theme: {theme}.
        </p>
        <button
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
          style={{
            margin: 'var(--space-4) var(--space-8)',
            padding: 'var(--space-2) var(--space-4)',
            background: 'var(--color-primary)',
            color: 'var(--color-primary-text-on)',
            border: 'none',
            borderRadius: 'var(--radius-md)',
            cursor: 'pointer',
          }}
        >
          Toggle theme
        </button>
      </main>
    </>
  )
}
