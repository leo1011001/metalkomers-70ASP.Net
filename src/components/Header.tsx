import { useState, useEffect } from 'react'
import { NavLink } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import LanguageSwitcher from './LanguageSwitcher'

export default function Header() {
  const { t } = useTranslation()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`header${scrolled ? ' header--scrolled' : ''}`}>
      <div className="header__inner">
        <NavLink to="/" className="header__logo" onClick={() => setMenuOpen(false)}>
          <span className="header__logo-text">{t('header.title')}</span>
          <span className="header__logo-sub">{t('header.subtitle')}</span>
        </NavLink>

        <button
          className={`header__burger${menuOpen ? ' header__burger--open' : ''}`}
          onClick={() => setMenuOpen(o => !o)}
          aria-label="Toggle menu"
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={`header__nav${menuOpen ? ' header__nav--open' : ''}`}>
          <ul className="header__nav-list">
            {(['/', '/services', '/contact'] as const).map((path, i) => {
              const keys = ['nav.home', 'nav.services', 'nav.contact'] as const
              return (
                <li key={path}>
                  <NavLink
                    to={path}
                    end={path === '/'}
                    className={({ isActive }) => `header__nav-link${isActive ? ' header__nav-link--active' : ''}`}
                    onClick={() => setMenuOpen(false)}
                  >
                    {t(keys[i])}
                  </NavLink>
                </li>
              )
            })}
          </ul>
          <LanguageSwitcher />
        </nav>
      </div>
    </header>
  )
}
