import { useRef, useState } from 'react'

const RECIPIENT = 'toimisto@avuxi.fi'
const PHONE_HREF = 'tel:+358407578500'

const COMMON_FIELDS = [
  {
    name: 'name',
    label: 'Nimesi',
    type: 'text',
    autoComplete: 'name',
    optional: true,
  },
  {
    name: 'contact',
    label: 'Puhelin tai sähköposti',
    type: 'text',
    optional: true,
  },
]

const NOTICE_FORMS = {
  muutto: {
    title: 'Muuttoilmoitus',
    subject: 'Muuttoilmoitus',
    fields: [
      {
        name: 'moveDirection',
        label: 'Muuton suunta',
        type: 'radio',
        required: true,
        hint: 'Valitse ensin, onko kyse sisään- vai ulosmuutosta.',
        options: [
          { value: 'sisaan', label: 'Sisäänmuutto' },
          { value: 'ulos', label: 'Ulosmuutto' },
        ],
      },
      {
        name: 'company',
        label: 'Taloyhtiö',
        type: 'text',
        autoComplete: 'organization',
        required: true,
      },
      {
        name: 'apartment',
        label: 'Huoneistonumero',
        type: 'text',
        required: true,
      },
      {
        name: 'moveDate',
        label: 'Muuttopäivä',
        type: 'date',
        required: true,
      },
      {
        name: 'newResidents',
        label: 'Muuttavat sisään (uudet asukkaat)',
        type: 'textarea',
        rows: 2,
        required: true,
        hint: 'Nimet ja tarvittaessa puhelinnumerot.',
        dependsOn: { moveDirection: 'sisaan' },
      },
      {
        name: 'wishes',
        label: 'Saunavuoro- ja pysäköintitoiveet',
        type: 'textarea',
        rows: 2,
        optional: true,
        dependsOn: { moveDirection: 'sisaan' },
      },
      {
        name: 'leavingResidents',
        label: 'Muuttavat pois (poistuvat asukkaat)',
        type: 'textarea',
        rows: 2,
        required: true,
        dependsOn: { moveDirection: 'ulos' },
      },
      {
        name: 'moveOutDetails',
        label: 'Avaimen palautus tai muut poistumistiedot',
        type: 'textarea',
        rows: 2,
        optional: true,
        dependsOn: { moveDirection: 'ulos' },
      },
    ],
  },
  vika: {
    title: 'Vikailmoitus',
    subject: 'Vikailmoitus',
    fields: [
      {
        name: 'company',
        label: 'Taloyhtiö',
        type: 'text',
        autoComplete: 'organization',
        required: true,
      },
      {
        name: 'location',
        label: 'Sijainti / huoneisto',
        type: 'text',
        placeholder: 'Esim. porrashuone B, kellari tai huoneisto A 12',
        required: true,
      },
      {
        name: 'description',
        label: 'Kuvaus',
        type: 'textarea',
        rows: 4,
        required: true,
      },
      {
        name: 'urgency',
        label: 'Kiireellisyys',
        type: 'select',
        required: true,
        placeholder: 'Valitse kiireellisyys',
        options: [
          'Kiireellinen – vaatii heti toimenpiteitä',
          'Melko kiireellinen – korjattava pian',
          'Ei kiireellinen – normaali korjaus',
        ],
      },
      {
        name: 'maintenance',
        label: 'Huolto- tai päivystyshuomiot',
        type: 'textarea',
        rows: 2,
        optional: true,
        hint: 'Kerro, jos tilanne on jo ilmoitettu huoltoon tai päivystykseen.',
      },
    ],
  },
  hairio: {
    title: 'Häiriöilmoitus',
    subject: 'Häiriöilmoitus',
    fields: [
      {
        name: 'company',
        label: 'Taloyhtiö',
        type: 'text',
        autoComplete: 'organization',
        required: true,
      },
      {
        name: 'time',
        label: 'Ajankohta',
        type: 'text',
        placeholder: 'Esim. tänään klo 22.30 tai 5.12. klo 23',
        required: true,
      },
      {
        name: 'description',
        label: 'Lyhyt kuvaus',
        type: 'textarea',
        rows: 3,
        required: true,
        hint: 'Kuvaile tilanne neutraalisti ilman henkilöiden nimiä tai syytöksiä.',
      },
    ],
  },
  muutostyo: {
    title: 'Osakasmuutostyöilmoitus',
    subject: 'Osakasmuutostyöilmoitus',
    fields: [
      {
        name: 'company',
        label: 'Taloyhtiö',
        type: 'text',
        autoComplete: 'organization',
        required: true,
      },
      {
        name: 'apartment',
        label: 'Huoneisto',
        type: 'text',
        required: true,
      },
      {
        name: 'workType',
        label: 'Työn tyyppi',
        type: 'text',
        placeholder: 'Esim. kylpyhuoneen remontti',
        required: true,
      },
      {
        name: 'schedule',
        label: 'Arvioitu aikataulu',
        type: 'text',
        placeholder: 'Esim. maaliskuu 2027 tai kesto 2 viikkoa',
        required: true,
      },
    ],
  },
  mittarilukema: {
    title: 'Vesi- ja sähkömittarilukemat',
    subject: 'Vesi- ja sähkömittarilukemat',
    fields: [
      {
        name: 'company',
        label: 'Taloyhtiö',
        type: 'text',
        autoComplete: 'organization',
        required: true,
      },
      {
        name: 'apartment',
        label: 'Huoneisto',
        type: 'text',
        required: true,
      },
      {
        name: 'waterReading',
        label: 'Vesimittarin lukema',
        type: 'text',
        placeholder: 'Esim. 1234,5 m³',
        optional: true,
        hint: 'Voit ilmoittaa vain toisen lukeman tai molemmat.',
      },
      {
        name: 'electricityReading',
        label: 'Sähkömittarin lukema',
        type: 'text',
        placeholder: 'Esim. 45678 kWh',
        optional: true,
      },
      {
        name: 'readingDate',
        label: 'Lukeman päivämäärä',
        type: 'date',
        optional: true,
      },
      {
        name: 'message',
        label: 'Huomiot / lisätiedot',
        type: 'textarea',
        rows: 2,
        optional: true,
      },
    ],
  },
  hallitus: {
    title: 'Hallituksen / osakkaan ilmoitus tai tiedustelu',
    subject: 'Hallituksen / osakkaan ilmoitus tai tiedustelu',
    fields: [
      {
        name: 'company',
        label: 'Taloyhtiö',
        type: 'text',
        autoComplete: 'organization',
        required: true,
      },
      {
        name: 'apartment',
        label: 'Huoneisto',
        type: 'text',
        optional: true,
      },
      {
        name: 'topic',
        label: 'Ilmoituksen aihe',
        type: 'text',
        placeholder:
          'Esim. hallituksen kokous, isännöitsijäntodistuspyyntö tai muu tiedustelu',
        required: true,
      },
      {
        name: 'schedule',
        label: 'Toivottu ajankohta tai määräaika',
        type: 'text',
        optional: true,
      },
      {
        name: 'message',
        label: 'Viesti / lisätiedot',
        type: 'textarea',
        rows: 4,
        required: true,
      },
    ],
  },
}

function getAllFields(type) {
  return [...NOTICE_FORMS[type].fields, ...COMMON_FIELDS]
}

function getFields(type, form = {}) {
  return getAllFields(type).filter(
    (field) =>
      !field.dependsOn ||
      Object.entries(field.dependsOn).every(
        ([name, value]) => form[name] === value,
      ),
  )
}

function buildSubject(type, form) {
  const spec = NOTICE_FORMS[type]
  const target = form.company.trim()
  return target
    ? `Ilmoitus – ${spec.subject}: ${target}`
    : `Ilmoitus – ${spec.subject}`
}

function buildBody(type, form) {
  return getFields(type, form)
    .filter((field) => form[field.name]?.trim())
    .map((field) => {
      const raw = form[field.name].trim()
      const value =
        field.type === 'radio' && field.options
          ? field.options.find((option) => option.value === raw)?.label ?? raw
          : raw
      return `${field.label}: ${value}`
    })
    .join('\n')
}

function buildMailto(type, form) {
  const subject = buildSubject(type, form)
  const body = buildBody(type, form)
  return `mailto:${RECIPIENT}?subject=${encodeURIComponent(
    subject,
  )}&body=${encodeURIComponent(body)}`
}

function NoticeForm({ type, onBack }) {
  const spec = NOTICE_FORMS[type]
  const formRef = useRef(null)
  const [form, setForm] = useState(() =>
    Object.fromEntries(getAllFields(type).map((field) => [field.name, ''])),
  )
  const [sent, setSent] = useState(false)
  const fields = getFields(type, form)

  const mailtoHref = buildMailto(type, form)

  const handleChange = (event) => {
    const { name, value } = event.target
    if (name === 'waterReading' || name === 'electricityReading') {
      for (const fieldName of ['waterReading', 'electricityReading']) {
        const input = formRef.current?.elements.namedItem(fieldName)
        if (input instanceof HTMLInputElement) input.setCustomValidity('')
      }
    }
    setForm((prev) =>
      type === 'muutto' && name === 'moveDirection'
        ? {
            ...prev,
            moveDirection: value,
            newResidents: '',
            wishes: '',
            leavingResidents: '',
            moveOutDetails: '',
          }
        : { ...prev, [name]: value },
    )
    if (sent) setSent(false)
  }

  const validateForm = () => {
    const formElement = formRef.current
    if (!formElement) return true

    if (type === 'mittarilukema') {
      const water = formElement.elements.namedItem('waterReading')
      const electricity = formElement.elements.namedItem('electricityReading')
      const target =
        water instanceof HTMLInputElement ? water : electricity
      if (target instanceof HTMLInputElement) {
        const other = target === water ? electricity : water
        const hasWater =
          water instanceof HTMLInputElement && Boolean(water.value.trim())
        const hasElectricity =
          electricity instanceof HTMLInputElement &&
          Boolean(electricity.value.trim())
        target.setCustomValidity(
          hasWater || hasElectricity
            ? ''
            : 'Täytä vähintään vesi- tai sähkömittarin lukema.',
        )
        if (other instanceof HTMLInputElement) {
          other.setCustomValidity('')
        }
      }
    }

    return formElement.reportValidity()
  }

  const handleMailtoClick = (event) => {
    if (!validateForm()) {
      event.preventDefault()
      return
    }
    setSent(true)
  }

  const handleFormSubmit = (event) => {
    event.preventDefault()
    if (!validateForm()) return
    setSent(true)
    window.location.href = mailtoHref
  }

  return (
    <div id="ilmoituslomake" className="form-card quote-form">
      <button type="button" className="form-back" onClick={onBack}>
        <span aria-hidden="true">←</span> Takaisin valintoihin
      </button>

      <h3 id="ilmoitus-title">Ilmoitus: {spec.title}</h3>
      <p className="form-lead">
        Täytä tiedot, niin viestistäsi muodostuu esitäytetty sähköposti
        osoitteeseen {RECIPIENT}. Viesti avautuu omassa
        sähköpostiohjelmassasi.
      </p>

      {type === 'vika' && (
        <p className="form-alert">
          <strong>Kiireellinen tai vaaraa aiheuttava tilanne?</strong> Soita
          numeroon <a href={PHONE_HREF}>040 7578 500</a>. Välittömässä vaarassa
          soita aina hätänumeroon 112.
        </p>
      )}

      <form
        ref={formRef}
        className="contact-form"
        onSubmit={handleFormSubmit}
      >
        {fields.map((field, index) => {
          const id = `notice-${field.name}`
          const hintId = field.hint ? `${id}-hint` : undefined
          const isFirst = index === 0
          const label = (
            <>
              {field.label}
              {!field.required && (
                <span className="optional"> (valinnainen)</span>
              )}
            </>
          )

          return (
            <div key={field.name} className="field">
              {field.type === 'radio' ? (
                <fieldset
                  className="radio-field"
                  aria-describedby={hintId}
                >
                  <legend>{label}</legend>
                  <div className="radio-options">
                    {field.options.map((option, optionIndex) => (
                      <label key={option.value} className="radio-option">
                        <input
                          type="radio"
                          name={field.name}
                          value={option.value}
                          required={field.required}
                          checked={form[field.name] === option.value}
                          onChange={handleChange}
                          autoFocus={isFirst && optionIndex === 0}
                          data-autofocus={
                            isFirst && optionIndex === 0 ? '' : undefined
                          }
                        />
                        <span>{option.label}</span>
                      </label>
                    ))}
                  </div>
                  {field.hint && (
                    <p id={hintId} className="field-hint">
                      {field.hint}
                    </p>
                  )}
                </fieldset>
              ) : (
                <>
                  <label htmlFor={id}>{label}</label>

                  {field.type === 'textarea' && (
                    <textarea
                      id={id}
                      name={field.name}
                      rows={field.rows ?? 3}
                      required={field.required}
                      value={form[field.name]}
                      onChange={handleChange}
                      placeholder={field.placeholder}
                      aria-describedby={hintId}
                      autoFocus={isFirst}
                      data-autofocus={isFirst ? '' : undefined}
                    />
                  )}

                  {field.type === 'select' && (
                    <select
                      id={id}
                      name={field.name}
                      required={field.required}
                      value={form[field.name]}
                      onChange={handleChange}
                      aria-describedby={hintId}
                      autoFocus={isFirst}
                      data-autofocus={isFirst ? '' : undefined}
                    >
                      <option value="">{field.placeholder}</option>
                      {field.options.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  )}

                  {field.type !== 'textarea' && field.type !== 'select' && (
                    <input
                      id={id}
                      name={field.name}
                      type={field.type}
                      required={field.required}
                      autoComplete={field.autoComplete}
                      value={form[field.name]}
                      onChange={handleChange}
                      placeholder={field.placeholder}
                      aria-describedby={hintId}
                      autoFocus={isFirst}
                      data-autofocus={isFirst ? '' : undefined}
                    />
                  )}

                  {field.hint && (
                    <p id={hintId} className="field-hint">
                      {field.hint}
                    </p>
                  )}
                </>
              )}
            </div>
          )
        })}

        <div className="form-actions">
          <a
            className="button button-primary"
            href={mailtoHref}
            onClick={handleMailtoClick}
          >
            Lähetä
          </a>
        </div>

        {sent && (
          <p className="form-status" role="status">
            Sähköpostiohjelmasi pitäisi avautua valmiiksi täytetyllä viestillä.
            Jos se ei avautunut, <a href={mailtoHref}>avaa viesti uudelleen</a>{' '}
            tai lähetä viesti suoraan osoitteeseen{' '}
            <a href={`mailto:${RECIPIENT}`}>{RECIPIENT}</a>.
          </p>
        )}
      </form>

      <p className="form-privacy">
        <strong>Tietosuoja:</strong> Viestin vastaanottaja on {RECIPIENT}.
        Tietoja ei tallenneta sivustolle eikä lähetetä palvelimelle. Viesti
        avautuu omaan sähköpostiohjelmaasi, ja lähetät sen itse.
      </p>
    </div>
  )
}

export { NOTICE_FORMS }
export default NoticeForm
