import { useEffect, useRef } from 'react'

function PrivacyDialog({ onClose }) {
  const dialogRef = useRef(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return undefined

    const previouslyFocused = document.activeElement
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    if (typeof dialog.showModal === 'function') {
      dialog.showModal()
    } else {
      dialog.setAttribute('open', '')
    }

    const closeButton = dialog.querySelector('.dialog-close')
    if (closeButton) closeButton.focus()

    return () => {
      document.body.style.overflow = previousOverflow
      if (dialog.open && typeof dialog.close === 'function') {
        dialog.close()
      }
      if (
        previouslyFocused instanceof HTMLElement &&
        previouslyFocused.isConnected
      ) {
        previouslyFocused.focus()
      }
    }
  }, [])

  const handleCancel = (event) => {
    event.preventDefault()
    onClose()
  }

  const handleBackdropClick = (event) => {
    if (event.target === event.currentTarget) onClose()
  }

  return (
    <dialog
      ref={dialogRef}
      className="privacy-dialog"
      aria-labelledby="tietosuoja-title"
      onCancel={handleCancel}
      onClick={handleBackdropClick}
    >
      <div className="privacy-dialog-panel">
        <button
          type="button"
          className="dialog-close"
          aria-label="Sulje tietosuojaseloste"
          onClick={onClose}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>

        <div className="privacy-content">
          <p className="eyebrow">Tietosuoja</p>
          <h2 id="tietosuoja-title">Tietosuojaseloste</h2>

          <p>
            Tili- ja Kiinteistö Avuxi Oy (Y-tunnus 2629219-5) vastaa tällä
            sivustolla tehtyjen yhteydenottojen tietosuojasta.
          </p>
          <p>
            Tämä sivusto on täysin evästevapaa: emme käytä evästeitä emmekä
            seurantaa. Sivusto ei tallenna käyttäjätietoja palvelimelle eikä
            selaimen tallennustilaan.
          </p>
          <p>
            Tarjous- ja ilmoituslomakkeet eivät lähetä tietoja palvelimelle,
            vaan avaavat oman sähköpostiohjelmasi esitäytetyllä viestillä.
            Lähetät tiedot itse, ja käsittelemme niitä vain yhteydenottoosi tai
            ilmoitukseesi vastaamiseksi.
          </p>
          <p>
            Ilmoituksissa ei tule kirjoittaa tarpeettomia henkilötietoja tai
            henkilöiden nimiä. Häiriöilmoituksessa kuvaile tilanne neutraalisti
            ilman syytöksiä.
          </p>
          <p>
            Jos haluat tarkastaa, oikaista tai poistaa sinua koskevia tietoja,
            ota yhteyttä sähköpostitse osoitteeseen{' '}
            <a href="mailto:toimisto@avuxi.fi">toimisto@avuxi.fi</a> tai
            puhelimitse numeroon{' '}
            <a href="tel:+358407578500">040 7578 500</a>.
          </p>
        </div>
      </div>
    </dialog>
  )
}

export default PrivacyDialog
