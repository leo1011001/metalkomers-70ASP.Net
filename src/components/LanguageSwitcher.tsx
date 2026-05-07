import { useTranslation } from 'react-i18next'

const LANGS = [
  { code: 'bg', label: 'БГ' },
  { code: 'en', label: 'EN' },
  { code: 'de', label: 'DE' },
]

export default function LanguageSwitcher() {
  const { i18n } = useTranslation()

  const change = (code: string) => {
    i18n.changeLanguage(code)
    localStorage.setItem('mk70-lang', code)
  }

  return (
    <div className="lang-switcher">
      {LANGS.map(({ code, label }) => (
        <button
          key={code}
          className={`lang-btn${i18n.language === code ? ' lang-btn--active' : ''}`}
          onClick={() => change(code)}
          aria-label={`Switch to ${code.toUpperCase()}`}
        >
          {label}
        </button>
      ))}
    </div>
  )
}
