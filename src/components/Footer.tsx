import { NavLink } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

export default function Footer() {
  const { t } = useTranslation()

  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__brand">
          <span className="footer__title">{t('header.title')}</span>
          <p className="footer__tagline">{t('footer.tagline')}</p>
        </div>

        <nav className="footer__nav">
          <NavLink to="/" end className="footer__link">{t('nav.home')}</NavLink>
          <NavLink to="/services" className="footer__link">{t('nav.services')}</NavLink>
          <NavLink to="/contact" className="footer__link">{t('nav.contact')}</NavLink>
        </nav>

        <div className="footer__contact">
          <a href="mailto:metalkomers70@gmail.com" className="footer__email">
            metalkomers70@gmail.com
          </a>
          <a href="mailto:metal_komers@abv.bg" className="footer__email">
            metal_komers@abv.bg
          </a>
        </div>
      </div>

      <div className="footer__copy">
        <p>{t('footer.copyright')}</p>
      </div>
    </footer>
  )
}
