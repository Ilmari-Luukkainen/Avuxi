import { useState } from 'react'

const TOPICS = {
  isannointi: {
    label: 'Isännöinti',
    subject: 'Tarjouspyyntö – Isännöinti',
    organizationLabel: 'Taloyhtiön nimi',
    organizationBodyLabel: 'Taloyhtiö',
  },
  tilitoimisto: {
    label: 'Tilitoimisto',
    subject: 'Tarjouspyyntö – Tilitoimisto',
    organizationLabel: 'Yrityksen nimi',
    organizationBodyLabel: 'Yritys',
  },
}

const EMPTY_FORM = {
  company: '',
  name: '',
  email: '',
  phone: '',
  apartments: '',
  managerNow: '',
  accountingNow: '',
  message: '',
}

function buildMailto(topic, form) {
  const lines = [
    `Aihe: ${TOPICS[topic].label}`,
    `${TOPICS[topic].organizationBodyLabel}: ${form.company.trim()}`,
    `Yhteyshenkilö: ${form.name.trim()}`,
    `Sähköposti: ${form.email.trim()}`,
  ]

  if (form.phone.trim()) {
    lines.push(`Puhelin: ${form.phone.trim()}`)
  }

  if (topic === 'isannointi') {
    if (form.apartments.trim()) {
      lines.push(`Huoneistojen lukumäärä: ${form.apartments.trim()}`)
    }
    if (form.managerNow) {
      lines.push(`Isännöitsijä tällä hetkellä: ${form.managerNow}`)
    }
  } else if (form.accountingNow) {
    lines.push(`Kirjanpito tällä hetkellä: ${form.accountingNow}`)
  }

  lines.push('', 'Viesti:', form.message.trim())

  const subject = `${TOPICS[topic].subject}: ${
    form.company.trim() || form.name.trim()
  }`

  return `mailto:ilmari.luukkainen@gmail.com?subject=${encodeURIComponent(
    subject,
  )}&body=${encodeURIComponent(lines.join('\n'))}`
}

function QuoteForm({ topic, onBack }) {
  const [form, setForm] = useState(EMPTY_FORM)
  const [sent, setSent] = useState(false)
  const [mailtoHref, setMailtoHref] = useState('')

  const topicConfig = TOPICS[topic]

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (sent) setSent(false)
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const href = buildMailto(topic, form)
    setMailtoHref(href)
    setSent(true)
    window.location.href = href
  }

  return (
    <div id="tarjouslomake" className="form-card quote-form">
      <button type="button" className="form-back" onClick={onBack}>
        <span aria-hidden="true">←</span> Takaisin valintoihin
      </button>

      <h3 id="tarjouslomake-title">Pyydä tarjous: {topicConfig.label}</h3>
      <p className="form-lead">
        Täytä alla olevat tiedot, niin tarjouspyyntösi avautuu omaan
        sähköpostiohjelmaasi valmiiksi täytettynä.
      </p>

      <form className="contact-form" onSubmit={handleSubmit}>
        <div className="field">
          <label htmlFor="contact-company">{topicConfig.organizationLabel}</label>
          <input
            id="contact-company"
            name="company"
            type="text"
            autoComplete="organization"
            autoFocus
            required
            value={form.company}
            onChange={handleChange}
          />
        </div>

        <div className="field">
          <label htmlFor="contact-name">Yhteyshenkilö</label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            value={form.name}
            onChange={handleChange}
          />
        </div>

        <div className="field">
          <label htmlFor="contact-email">Sähköposti</label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={form.email}
            onChange={handleChange}
          />
        </div>

        <div className="field">
          <label htmlFor="contact-phone">
            Puhelin <span className="optional">(valinnainen)</span>
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={form.phone}
            onChange={handleChange}
          />
        </div>

        {topic === 'isannointi' && (
          <>
            <div className="field">
              <label htmlFor="contact-apartments">
                Huoneistojen lukumäärä{' '}
                <span className="optional">(valinnainen)</span>
              </label>
              <input
                id="contact-apartments"
                name="apartments"
                type="text"
                inputMode="numeric"
                value={form.apartments}
                onChange={handleChange}
              />
            </div>

            <div className="field">
              <label htmlFor="contact-manager">
                Onko taloyhtiöllä tällä hetkellä isännöitsijä?{' '}
                <span className="optional">(valinnainen)</span>
              </label>
              <select
                id="contact-manager"
                name="managerNow"
                value={form.managerNow}
                onChange={handleChange}
              >
                <option value="">Valitse tarvittaessa</option>
                <option value="Kyllä">Kyllä</option>
                <option value="Ei">Ei</option>
                <option value="En osaa sanoa">En osaa sanoa</option>
              </select>
            </div>
          </>
        )}

        {topic === 'tilitoimisto' && (
          <div className="field">
            <label htmlFor="contact-accounting">
              Miten yrityksen kirjanpito hoidetaan tällä hetkellä?{' '}
              <span className="optional">(valinnainen)</span>
            </label>
            <select
              id="contact-accounting"
              name="accountingNow"
              value={form.accountingNow}
              onChange={handleChange}
            >
              <option value="">Valitse tarvittaessa</option>
              <option value="Itse">Itse</option>
              <option value="Ulkopuolinen tilitoimisto">
                Ulkopuolinen tilitoimisto
              </option>
              <option value="Muu / en osaa sanoa">
                Muu / en osaa sanoa
              </option>
            </select>
          </div>
        )}

        <div className="field">
          <label htmlFor="contact-message">Viesti</label>
          <textarea
            id="contact-message"
            name="message"
            rows="4"
            required
            value={form.message}
            onChange={handleChange}
          />
        </div>

        <div className="form-actions">
          <button type="submit" className="button button-primary">
            Lähetä tarjouspyyntö
          </button>
        </div>

        {sent && (
          <p className="form-status" role="status">
            Sähköpostiohjelmasi pitäisi avautua valmiiksi täytetyllä
            tarjouspyynnöllä. Jos se ei avautunut,{' '}
            <a href={mailtoHref}>avaa viesti uudelleen</a> tai lähetä
            sähköpostia suoraan osoitteeseen{' '}
            <a href="mailto:ilmari.luukkainen@gmail.com">ilmari.luukkainen@gmail.com</a>.
          </p>
        )}
      </form>

      <p className="form-note">
        Lomake ei lähetä eikä tallenna tietoja palvelimelle. Lähetys avaa oman
        sähköpostiohjelmasi esitäytetyllä viestillä.
      </p>
    </div>
  )
}

export default QuoteForm
