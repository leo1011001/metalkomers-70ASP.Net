import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'

export default function Home() {
  const { t } = useTranslation()
  const newsItems = t('home.news.items', { returnObjects: true }) as Array<{ title: string; description: string }>

  return (
    <main className="page-home">
      {/* Hero */}
      <section className="hero">
        <div className="hero__overlay" />
        <div className="hero__content">
          <p className="hero__eyebrow">Plovdiv, Bulgaria</p>
          <h1 className="hero__title">{t('home.welcome.title')}</h1>
          <p className="hero__desc">{t('home.welcome.description')}</p>
          <div className="hero__actions">
            <Link to="/services" className="btn btn--primary">{t('nav.services')}</Link>
            <Link to="/contact" className="btn btn--outline">{t('nav.contact')}</Link>
          </div>
        </div>
        <div className="hero__scroll-hint">
          <span />
        </div>
      </section>

      {/* Features strip */}
      <section className="features">
        <div className="features__inner">
          {[
            { icon: '🏗️', label: t('services.installation') },
            { icon: '📦', label: t('services.supply') },
            { icon: '✅', label: 'ISO' },
            { icon: '📍', label: 'Plovdiv' },
          ].map(f => (
            <div key={f.label} className="feature-chip">
              <span className="feature-chip__icon">{f.icon}</span>
              <span className="feature-chip__label">{f.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* News */}
      <section className="section news-section">
        <div className="section__inner">
          <h2 className="section__title">{t('home.news.title')}</h2>
          <div className="news-grid">
            {newsItems.map((item, i) => (
              <article key={i} className="news-card">
                <div className="news-card__num">{String(i + 1).padStart(2, '0')}</div>
                <h3 className="news-card__title">{item.title}</h3>
                <p className="news-card__desc">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-banner">
        <div className="cta-banner__inner">
          <h2 className="cta-banner__title">{t('home.cta.title')}</h2>
          <p className="cta-banner__desc">{t('home.cta.description')}</p>
          <Link to="/contact" className="btn btn--primary btn--lg">{t('home.cta.button')}</Link>
        </div>
      </section>
    </main>
  )
}
