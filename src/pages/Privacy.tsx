import { useTranslation } from 'react-i18next'

export default function Privacy() {
  const { t } = useTranslation()

  return (
    <main className="page-privacy">
      <section className="page-hero page-hero--simple">
        <div className="page-hero__overlay" />
        <div className="page-hero__content">
          <h1 className="page-hero__title">{t('privacy.title')}</h1>
        </div>
      </section>
      <section className="section">
        <div className="section__inner section__inner--narrow">
          <p className="privacy-text">{t('privacy.content')}</p>
        </div>
      </section>
    </main>
  )
}
