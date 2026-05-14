import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useScrollReveal } from '../hooks/useScrollReveal'

const SERVICE_IMAGES: Record<string, string> = {
  'saraybond': '/images/saraybond.jpg',
  'saraybond-cotta': '/images/saraybond-cotta.jpg',
  'saraybond-a2': '/images/saraybond-a2.jpg',
  'aluface-fr': '/images/aluface-fr.jpg',
}

interface ServiceItem {
  id: string
  name: string
  badge: string
  shortDesc: string
  description: string
}

export default function Services() {
  const { t } = useTranslation()
  const [expanded, setExpanded] = useState<string | null>(null)
  const items = t('services.items', { returnObjects: true }) as ServiceItem[]
  const gridRef = useScrollReveal()

  return (
    <main className="page-services">
      <section className="page-hero page-hero--services">
        <div className="page-hero__overlay" />
        <div className="page-hero__content">
          <h1 className="page-hero__title">{t('services.title')}</h1>
          <p className="page-hero__sub">{t('services.subtitle')}</p>
        </div>
      </section>

      <section className="section">
        <div className="section__inner">
          <div
            className="services-grid reveal-target"
            ref={gridRef as React.RefObject<HTMLDivElement>}
          >
            {items.map(item => (
              <article
                key={item.id}
                className={`service-card${expanded === item.id ? ' service-card--expanded' : ''}`}
              >
                <div className="service-card__img-wrap">
                  <img
                    src={SERVICE_IMAGES[item.id]}
                    alt={item.name}
                    className="service-card__img"
                    loading="lazy"
                    onError={e => {
                      (e.currentTarget as HTMLImageElement).src = '/images/placeholder.jpg'
                    }}
                  />
                  <div className="service-card__img-overlay" />
                  <span className="service-card__badge">{item.badge}</span>
                </div>
                <div className="service-card__body">
                  <h3 className="service-card__name">{item.name}</h3>
                  <p className="service-card__short">{item.shortDesc}</p>
                  {expanded === item.id && (
                    <p className="service-card__desc">{item.description}</p>
                  )}
                  <button
                    className="service-card__toggle"
                    onClick={() => setExpanded(expanded === item.id ? null : item.id)}
                  >
                    {expanded === item.id ? t('services.seeLess') : t('services.seeMore')}
                    <span className={`service-card__arrow${expanded === item.id ? ' service-card__arrow--up' : ''}`}>↓</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
