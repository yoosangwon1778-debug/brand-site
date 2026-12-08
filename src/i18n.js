import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import ko from './locales/ko.json'
import en from './locales/en.json'

const LS_KEY = 'brand-site-lang'

i18n.use(initReactI18next).init({
  resources: {
    ko: { translation: ko },
    en: { translation: en },
  },
  lng: localStorage.getItem(LS_KEY) || 'ko',
  fallbackLng: 'ko',
  interpolation: { escapeValue: false },
})

const applyLang = (lng) => {
  document.documentElement.lang = lng
  document.title = i18n.t('title')
}

applyLang(i18n.language)

i18n.on('languageChanged', (lng) => {
  localStorage.setItem(LS_KEY, lng)
  applyLang(lng)
})

export default i18n
