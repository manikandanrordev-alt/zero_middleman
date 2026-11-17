/**
 * i18n/index.js — Internationalization scaffolding for Zero marketplace.
 * Uses react-i18next with English as the default language.
 * Additional languages (Tamil, Hindi) to be added in Milestone 4 if approved (Decision H).
 */
import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import en from './locales/en.json'

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
  },
  lng: 'en',
  fallbackLng: 'en',
  interpolation: {
    escapeValue: false, // React already escapes output
  },
  // Do not load translations from a backend; bundle them
  react: {
    useSuspense: false,
  },
})

export default i18n
