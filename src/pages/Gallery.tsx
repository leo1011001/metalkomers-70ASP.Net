import { useState, useEffect, useCallback } from 'react'
import { useTranslation } from 'react-i18next'
import { useScrollReveal } from '../hooks/useScrollReveal'

const IMAGES = [
  '/images/gallery-1.jpg',
  '/images/gallery-2.jpg',
  '/images/gallery-3.jpg',
  '/images/gallery-4.jpg',
  '/images/gallery-5.jpg',
  '/images/gallery-6.jpg',
  '/images/gallery-7.jpg',
  '/images/gallery-8.jpg',
]

interface GalleryItem { caption: string }

export default function Gallery() {
  const { t } = useTranslation()
  const [lightbox, setLightbox] = useState<number | null>(null)
  const items = t('gallery.items', { returnObjects: true }) as GalleryItem[]

  const revealRef = useScrollReveal()

  const prev = useCallback(() => {
    setLightbox(i => (i === null ? null : (i - 1 + IMAGES.length) % IMAGES.length))
  }, [])

  const next = useCallback(() => {
    setLightbox(i => (i === null ? null : (i + 1) % IMAGES.length))
  }, [])

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (lightbox === null) return
      if (e.key === 'Escape') setLightbox(null)
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'ArrowRight') next()
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [lightbox, prev, next])

  // Prevent body scroll when lightbox open
  useEffect(() => {
    document.body.style.overflow = lightbox !== null ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [lightbox])

  return (
    <main className="page-gallery">
      <section className="page-hero page-hero--gallery">
        <div className="page-hero__overlay" />
        <div className="page-hero__content">
          <h1 className="page-hero__title">{t('gallery.title')}</h1>
          <p className="page-hero__sub">{t('gallery.subtitle')}</p>
        </div>
      </section>

      <section className="section">
        <div className="section__inner">
          <div
            className="gallery-grid reveal-target"
            ref={revealRef as React.RefObject<HTMLDivElement>}
          >
            {IMAGES.map((src, i) => (
              <button
                key={i}
                className="gallery-cell"
                onClick={() => setLightbox(i)}
                aria-label={items[i]?.caption || `Image ${i + 1}`}
              >
                <img
                  src={src}
                  alt={items[i]?.caption || `Gallery image ${i + 1}`}
                  className="gallery-cell__img"
                  loading="lazy"
                />
                <div className="gallery-cell__overlay">
                  <span className="gallery-cell__caption">{items[i]?.caption}</span>
                  <span className="gallery-cell__zoom">⊕</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightbox !== null && (
        <div className="lightbox" onClick={() => setLightbox(null)} role="dialog" aria-modal="true">
          <button
            className="lightbox__close"
            onClick={() => setLightbox(null)}
            aria-label={t('gallery.close')}
          >✕</button>

          <button
            className="lightbox__nav lightbox__nav--prev"
            onClick={e => { e.stopPropagation(); prev() }}
            aria-label={t('gallery.prev')}
          >‹</button>

          <div className="lightbox__content" onClick={e => e.stopPropagation()}>
            <img
              src={IMAGES[lightbox]}
              alt={items[lightbox]?.caption}
              className="lightbox__img"
            />
            <p className="lightbox__caption">{items[lightbox]?.caption}</p>
            <p className="lightbox__counter">{lightbox + 1} / {IMAGES.length}</p>
          </div>

          <button
            className="lightbox__nav lightbox__nav--next"
            onClick={e => { e.stopPropagation(); next() }}
            aria-label={t('gallery.next')}
          >›</button>
        </div>
      )}
    </main>
  )
}
