import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import bg from './bg'
import en from './en'
import de from './de'

const savedLang = localStorage.getItem('mk70-lang') || 'bg'

i18n.use(initReactI18next).init({
  resources: {
    bg: { translation: bg },
    en: { translation: en },
    de: { translation: de },
  },
  lng: savedLang,
  fallbackLng: 'bg',
  interpolation: {
    escapeValue: false,
  },
})

export default i18n
