/**
 * i18n/index.js — Multi-language localization for Zero Marketplace
 * Supports English (en), Tamil (ta), and Hindi (hi).
 * Persists language preference in localStorage.
 */
import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import en from './locales/en.json'
import ta from './locales/ta.json'
import hi from './locales/hi.json'

const savedLanguage = typeof window !== 'undefined' ? localStorage.getItem('zero-lang') || 'en' : 'en'

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    ta: { translation: ta },
    hi: { translation: hi },
  },
  lng: savedLanguage,
  fallbackLng: 'en',
  interpolation: {
    escapeValue: false,
  },
  react: {
    useSuspense: false,
  },
})

export default i18n
