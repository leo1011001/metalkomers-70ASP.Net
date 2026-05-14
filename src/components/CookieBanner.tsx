import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { NavLink } from 'react-router-dom'

const KEY = 'mk70-cookie'

export default function CookieBanner() {
  const { t } = useTranslation()
  const [dismissed, setDismissed] = useState(() => !!localStorage.getItem(KEY))

  const handle = (accept: boolean) => {
    localStorage.setItem(KEY, accept ? 'accepted' : 'declined')
    setDismissed(true)
  }

  if (dismissed) return null

  return (
    <div className="cookie-banner">
      <p className="cookie-banner__msg">
        {t('cookie.message')}{' '}
        <NavLink to="/privacy" className="cookie-banner__link">
          {t('footer.privacy')}
        </NavLink>
      </p>
      <div className="cookie-banner__actions">
        <button className="btn btn--primary btn--sm" onClick={() => handle(true)}>
          {t('cookie.accept')}
        </button>
        <button className="btn btn--ghost btn--sm" onClick={() => handle(false)}>
          {t('cookie.decline')}
        </button>
      </div>
    </div>
  )
}
