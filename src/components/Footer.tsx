import { NavLink } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

export default function Footer() {
  const { t } = useTranslation()
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer__inner">
        {/* Brand */}
        <div className="footer__brand">
          <span className="footer__title">{t('header.title')}</span>
          <p className="footer__tagline">{t('footer.tagline')}</p>
          <div className="footer__emails">
            <a href="mailto:metalkomers70@gmail.com" className="footer__email">
              <span className="footer__email-icon">✉</span>
              metalkomers70@gmail.com
            </a>
            <a href="mailto:metal_komers@abv.bg" className="footer__email">
              <span className="footer__email-icon">✉</span>
              metal_komers@abv.bg
            </a>
          </div>
        </div>

        {/* Nav */}
        <div className="footer__col">
          <h4 className="footer__col-title">{t('nav.home')}</h4>
          <nav className="footer__nav">
            <NavLink to="/"        end className="footer__link">{t('nav.home')}</NavLink>
            <NavLink to="/services"    className="footer__link">{t('nav.services')}</NavLink>
            <NavLink to="/gallery"     className="footer__link">{t('nav.gallery')}</NavLink>
            <NavLink to="/contact"     className="footer__link">{t('nav.contact')}</NavLink>
            <NavLink to="/privacy"     className="footer__link">{t('footer.privacy')}</NavLink>
          </nav>
        </div>

        {/* Address */}
        <div className="footer__col">
          <h4 className="footer__col-title">Plovdiv</h4>
          <p className="footer__addr">ul. 'Kiril Hristov' №8</p>
          <p className="footer__addr">Plovdiv, Bulgaria</p>
          <div className="footer__badge">
            <span className="footer__badge-dot" />
            ISO Certified
          </div>
        </div>
      </div>

      <div className="footer__copy">
        <p>{t('footer.copyright').replace('2024', String(year))}</p>
      </div>
    </footer>
  )
}
