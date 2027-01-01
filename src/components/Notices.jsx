const NOTICE_TYPES = [
  {
    id: 'muutto',
    title: 'Muuttoilmoitus',
    description:
      'Valitse sisään- tai ulosmuutto ja ilmoita muuttopäivä sekä muuton suuntaan sopivat tiedot.',
  },
  {
    id: 'vika',
    title: 'Vikailmoitus',
    description:
      'Ilmoita taloyhtiön tiloissa tai huoneistossa havaitusta viasta. Kiireellisissä tilanteissa soita.',
  },
  {
    id: 'hairio',
    title: 'Häiriöilmoitus',
    description:
      'Ilmoita häiritsevästä tilanteesta neutraalisti ilman henkilöiden nimiä tai syytöksiä.',
  },
  {
    id: 'muutostyo',
    title: 'Osakasmuutostyöilmoitus',
    description:
      'Ilmoita huoneistossa tehtävästä muutostyöstä ja sen arvioidusta aikataulusta.',
  },
  {
    id: 'mittarilukema',
    title: 'Vesi- ja sähkömittarilukemat',
    description:
      'Ilmoita vesimittarin ja/tai sähkömittarin lukema. Kumpi tahansa riittää, molempia ei tarvitse täyttää.',
  },
  {
    id: 'hallitus',
    title: 'Hallituksen / osakkaan ilmoitus tai tiedustelu',
    description:
      'Hallituksen kokous- ja yhteydenottopyynnöt, isännöitsijäntodistuspyynnöt sekä osakkaiden tiedustelut.',
  },
]

function Notices({ onOpenNotice }) {
  return (
    <section
      id="ilmoitukset"
      className="section notices"
      aria-labelledby="ilmoitukset-title"
    >
      <div className="container">
        <div className="notices-header">
          <div>
            <p className="eyebrow">Ilmoitukset</p>
            <h2 id="ilmoitukset-title">Ilmoitukset isännöitsijälle</h2>
          </div>

          <div className="notices-intro">
            <p>
              Tarvitsetko toimenpiteitä isännöitsijältä tai haluatko ilmoittaa
              taloyhtiötäsi koskevasta asiasta? Voit tehdä esimerkiksi
              muutto-, vika-, häiriö- tai osakasmuutostyöilmoituksen, ilmoittaa
              vesi- ja/tai sähkömittarilukemat sekä lähettää hallituksen tai
              osakkaan ilmoituksen tai tiedustelun vaikkapa hallituksen
              kokouksesta tai isännöitsijäntodistuksesta. Paina{' '}
              <strong>Tee ilmoitus</strong>, valitse ilmoitustyyppi ja täytä
              lomake. Viestistäsi muodostuu esitäytetty sähköposti, jonka
              lähetät omasta sähköpostiohjelmastasi.
            </p>
            <p className="notices-urgent">
              <strong>Kiireellinen asia?</strong> Soita suoraan numeroon{' '}
              <a href="tel:+358407578500">040 7578 500</a>. Välittömässä
              vaarassa soita aina hätänumeroon 112.
            </p>
            <div className="notices-select-wrap">
              <button
                type="button"
                className="button button-primary"
                onClick={() => onOpenNotice()}
              >
                Tee ilmoitus
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export { NOTICE_TYPES }
export default Notices
