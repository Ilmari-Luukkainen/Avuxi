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

  const handleKeyDown = (event) => {
    if (event.key === 'Escape') {
      event.preventDefault()
      onClose()
    }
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
      onKeyDown={handleKeyDown}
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
          <p className="privacy-updated">Viimeksi päivitetty 1.1.2027</p>

          <h3>Rekisterinpitäjä ja yhteystiedot</h3>
          <p>
            Rekisterinpitäjä on Tili- ja Kiinteistö Avuxi Oy (Y-tunnus
            2629219-5), Rauhankatu 2 LH 1, 23500 Uusikaupunki. Puhelin{' '}
            <a href="tel:+358407578500">040 7578 500</a>, sähköposti{' '}
            <a href="mailto:toimisto@avuxi.fi">toimisto@avuxi.fi</a>.
            Yhteyshenkilö ja toimitusjohtaja on Jaana Luomaniemi.
          </p>
          <p>
            Toimialueemme on Uusikaupunki, Laitila, Uudenkaupungin lähialueet ja
            koko Vakka-Suomi. Tarjoamme taloyhtiöiden isännöintiä ja yritysten
            kirjanpitopalveluja näillä alueilla.
          </p>

          <h3>Käsiteltävät tiedot ja oikeusperuste (GDPR 6 art.)</h3>
          <p>
            Käsittelemme tietoja, jotka lähetät meille sähköpostitse tai
            puhelimitse: yhteydenottoja, tarjouspyyntöjä sekä isännöinnin
            ilmoituksia. Käsittelyn oikeusperuste on oikeutettu etu (GDPR 6
            art. 1 kohdan f alakohta) yhteydenottoon vastaamiseksi sekä
            sopimuksen valmistelu tai täyttäminen (6 art. 1 kohdan b alakohta),
            kun asia koskee palvelun tarjoamista.
          </p>
          <p>
            Sivuston lomakkeet eivät lähetä tietoja palvelimelle, vaan
            muodostavat esitäytetyn sähköpostiviestin osoitteeseen{' '}
            <a href="mailto:toimisto@avuxi.fi">toimisto@avuxi.fi</a>. Lähetät
            viestin itse omasta sähköpostiohjelmastasi, ja käsittelemme sitä
            vain yhteydenottoosi tai ilmoitukseesi vastaamiseksi.
          </p>
          <p>
            Ilmoituksiin ei tule kirjoittaa tarpeettomia henkilötietoja eikä
            muiden henkilöiden nimiä. Häiriöilmoitus laaditaan neutraalisti
            ilman henkilöiden nimiä tai syytöksiä.
          </p>

          <h3>Evästeet, selaintallennus ja tekninen jakelu</h3>
          <p>
            Sivusto on evästevapaa: sivuston oma koodi ei aseta seuranta-,
            mainos- tai analytiikkaevästeitä eikä tallenna tietoja selaimen
            Local storage- tai Session storage -tilaan. Tämän vuoksi sivustolla
            ei ole evästebanneria.
          </p>
          <p>
            Sivuston toimittaa Cloudflare (Workers &amp; Pages). Cloudflare
            tuottaa teknisiä reunalaskennan loki- ja mittaritietoja palvelun
            toiminnan ja tietoturvan varmistamiseksi. Nämä tekniset tiedot eivät
            ole sivuston asettamia evästeitä, eikä niitä käytetä mainontaan tai
            käyttäjän seurantaan.
          </p>

          <h3>Säilytysajat</h3>
          <p>
            Yhteydenottoihin liittyviä viestejä säilytetään vain niin kauan kuin
            asian hoitaminen ja lakisääteiset velvoitteet edellyttävät, minkä
            jälkeen ne poistetaan. Taloyhtiöiden isännöinti- ja yritysten
            kirjanpitoaineistoihin sovelletaan erillistä lainsäädäntöä ja sen
            mukaisia säilytysaikoja; näitä aineistoja käsitellään erillään
            verkkosivun yhteydenotoista.
          </p>

          <h3>Rekisteröidyn oikeudet</h3>
          <p>
            Sinulla on oikeus tarkastaa, oikaista, rajoittaa ja poistaa sinua
            koskevia tietoja sekä vastustaa oikeutettuun etuun perustuvaa
            käsittelyä. Ota yhteyttä sähköpostitse osoitteeseen{' '}
            <a href="mailto:toimisto@avuxi.fi">toimisto@avuxi.fi</a> tai
            puhelimitse numeroon{' '}
            <a href="tel:+358407578500">040 7578 500</a>. Jos katsot, että
            tietojasi käsitellään virheellisesti, voit tehdä valituksen
            Tietosuojavaltuutetun toimistolle.
          </p>
        </div>
      </div>
    </dialog>
  )
}

export default PrivacyDialog
