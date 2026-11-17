/**
 * Foundation smoke test — verifies the test framework itself works.
 * Real component tests will be added in M1-S2+.
 */
import { describe, it, expect } from 'vitest'

describe('Foundation', () => {
  it('test framework is operational', () => {
    expect(true).toBe(true)
  })

  it('i18n English locale has required keys', async () => {
    const en = await import('../i18n/locales/en.json')
    expect(en.app).toBeDefined()
    expect(en.app.name).toBe('Zero')
    expect(en.nav).toBeDefined()
    expect(en.common).toBeDefined()
    expect(en.common.demoData).toContain('Demo data')
  })
})
