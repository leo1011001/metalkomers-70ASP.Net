import { useState, FormEvent } from 'react'
import { useTranslation } from 'react-i18next'

type Status = 'idle' | 'sending' | 'success' | 'error'

export default function Contact() {
  const { t } = useTranslation()
  const [status, setStatus] = useState<Status>('idle')

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setStatus('sending')
    const form = e.currentTarget
    const data = new FormData(form)

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: data,
      })
      if (res.ok) {
        setStatus('success')
        form.reset()
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <main className="page-contact">
      <section className="page-hero page-hero--contact">
        <div className="page-hero__overlay" />
        <div className="page-hero__content">
          <h1 className="page-hero__title">{t('contact.title')}</h1>
          <p className="page-hero__sub">{t('contact.description')}</p>
        </div>
      </section>

      <section className="section">
        <div className="section__inner contact-layout">
          {/* Info panel */}
          <aside className="contact-info">
            <div className="contact-info__block">
              <h2 className="contact-info__heading">{t('contact.office.title')}</h2>
              <p>
                <strong>{t('contact.office.addressLabel')}</strong><br />
                {t('contact.office.address')}
              </p>
            </div>

            <div className="contact-info__block">
              <h2 className="contact-info__heading">{t('contact.buildings.title')}</h2>
              <p>
                <strong>{t('contact.buildings.industrialLabel')}</strong><br />
                {t('contact.buildings.industrial')}
              </p>
              <p>
                <strong>{t('contact.buildings.konushLabel')}</strong><br />
                {t('contact.buildings.konush')}
              </p>
            </div>

            <div className="contact-info__block">
              <h2 className="contact-info__heading">{t('contact.email.title')}</h2>
              <p>
                <strong>{t('contact.email.email1Label')}</strong>{' '}
                <a href="mailto:metalkomers70@gmail.com" className="contact-info__email">
                  metalkomers70@gmail.com
                </a>
              </p>
              <p>
                <strong>{t('contact.email.email2Label')}</strong>{' '}
                <a href="mailto:metal_komers@abv.bg" className="contact-info__email">
                  metal_komers@abv.bg
                </a>
              </p>
            </div>
          </aside>

          {/* Form */}
          <div className="contact-form-wrap">
            <h2 className="contact-form-wrap__title">{t('contact.form.title')}</h2>

            {status === 'success' && (
              <div className="form-alert form-alert--success">{t('contact.form.success')}</div>
            )}
            {status === 'error' && (
              <div className="form-alert form-alert--error">{t('contact.form.error')}</div>
            )}

            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <input type="hidden" name="access_key" value="3f65838c-648a-46cc-876e-4d223d1d4e68" />

              <div className="form-group">
                <label className="form-label" htmlFor="name">{t('contact.form.name')}</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  className="form-input"
                  placeholder={t('contact.form.name')}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="email">{t('contact.form.email')}</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  className="form-input"
                  placeholder={t('contact.form.email')}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="phone">{t('contact.form.phone')}</label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  className="form-input"
                  placeholder={t('contact.form.phone')}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="message">{t('contact.form.message')}</label>
                <textarea
                  id="message"
                  name="message"
                  className="form-input form-input--textarea"
                  placeholder={t('contact.form.message')}
                  rows={5}
                  required
                />
              </div>

              <div className="form-actions">
                <button
                  type="submit"
                  className="btn btn--primary"
                  disabled={status === 'sending'}
                >
                  {status === 'sending' ? '...' : t('contact.form.send')}
                </button>
                <button type="reset" className="btn btn--ghost" onClick={() => setStatus('idle')}>
                  {t('contact.form.clear')}
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </main>
  )
}
