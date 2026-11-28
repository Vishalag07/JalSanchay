import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import LanguageDetector from 'i18next-browser-languagedetector'

// Load JSON locale files at build time
import en from '../locales/en/translation.json'
import hi from '../locales/hi/translation.json'
import bn from '../locales/bn/translation.json'
import ta from '../locales/ta/translation.json'
import te from '../locales/te/translation.json'
import kn from '../locales/kn/translation.json'
import ml from '../locales/ml/translation.json'
import mr from '../locales/mr/translation.json'
import gu from '../locales/gu/translation.json'
import pa from '../locales/pa/translation.json'
import or from '../locales/or/translation.json'

const resources = { en: { translation: en }, hi: { translation: hi }, bn: { translation: bn }, ta: { translation: ta }, te: { translation: te }, kn: { translation: kn }, ml: { translation: ml }, mr: { translation: mr }, gu: { translation: gu }, pa: { translation: pa }, or: { translation: or } }

// Initialize i18next (detector + react). Translations come from src/locales JSON imports.
i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    // Keep bundled resources as a safety fallback; primary load via HTTP backend
    resources,
    fallbackLng: 'en',
    returnEmptyString: false,
    interpolation: { escapeValue: false },
    detection: { order: ['querystring', 'localStorage', 'navigator'], caches: ['localStorage'] },
    partialBundledLanguages: true
  })
  .then(() => {
    console.log('i18next initialized successfully')
    // Set initial <html lang> attribute
    if (typeof document !== 'undefined') {
      document.documentElement.lang = i18n.language || 'en'
    }
  })
  .catch((error) => {
    console.error('i18next initialization failed:', error)
  })

// Update <html lang> and persist on language change
i18n.on('languageChanged', (lng) => {
  try {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = lng || 'en'
    }
    if (typeof window !== 'undefined') {
      // Persist selection and reflect in URL without reload
      window.localStorage.setItem('i18nextLng', lng)
      const url = new URL(window.location.href)
      url.searchParams.set('lng', lng)
      window.history.replaceState({}, '', url.toString())
    }
  } catch {}
})

export default i18n


