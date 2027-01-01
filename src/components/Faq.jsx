const FAQ_ITEMS = [
  {
    question: 'Missä Avuxi toimii?',
    answer:
      'Tili- ja Kiinteistö Avuxi Oy toimii Uudessakaupungissa, Laitilassa, Uudenkaupungin lähialueilla ja koko Vakka-Suomessa. Toimistomme sijaitsee Uudessakaupungissa osoitteessa Rauhankatu 2 LH 1. Palvelemme alueella taloyhtiöitä isännöinnissä ja yrityksiä kirjanpidossa.',
  },
  {
    question: 'Mitä isännöinti ja taloushallinto pitävät sisällään?',
    answer:
      'Hoidamme isännöimiemme taloyhtiöiden taloushallinnon itse, joten asukkaiden ja hallitusten jäsenten on helppo tietää taloyhtiönsä taloudellinen tilanne. Tekninen isännöinti hoidetaan laajan yhteistyöverkoston avulla, eikä taloyhtiö maksa ylimääräisestä varallaolosta. Palvelun tarkka sisältö esitellään taloyhtiölle yksiselitteisesti tarjouksen yhteydessä.',
  },
  {
    question: 'Miten tarjouksen pyytäminen etenee?',
    answer:
      'Ottakaa yhteyttä puhelimitse numeroon 040 7578 500 tai sähköpostilla osoitteeseen toimisto@avuxi.fi. Hinnoittelumme on selkeää ja läpinäkyvää, ja palvelun sisältö esitellään taloyhtiölle yksiselitteisesti. Tarjous ei sido taloyhtiötä mihinkään eikä aiheuta sille kuluja.',
  },
  {
    question: 'Miten teen ilmoituksen isännöitsijälle?',
    answer:
      'Valitse Ilmoitukset-osiossa sopiva ilmoitustyyppi (muutto-, vika-, häiriö-, osakasmuutostyö- tai mittarilukemailmoitus taikka hallituksen/osakkaan ilmoitus) ja täytä lomake. Viesti avautuu oman sähköpostiohjelmasi esitäytettynä osoitteeseen toimisto@avuxi.fi, eikä tietoja tallenneta palvelimelle. Kiireellisissä asioissa soita numeroon 040 7578 500.',
  },
  {
    question: 'Miten saan yhteyden Avuxiin?',
    answer:
      'Soita numeroon 040 7578 500, lähetä sähköpostia osoitteeseen toimisto@avuxi.fi tai jätä yhteydenottopyyntö sivun lomakkeella. Lomake avaa oman sähköpostiohjelmasi valmiiksi täytetyllä viestillä, eikä tietoja tallenneta palvelimelle.',
  },
]

function Faq() {
  return (
    <section id="ukk" className="section faq" aria-labelledby="ukk-title">
      <div className="container faq-grid">
        <div>
          <p className="eyebrow">UKK</p>
          <h2 id="ukk-title">Usein kysytyt kysymykset</h2>
        </div>

        <div className="faq-list">
          {FAQ_ITEMS.map((item) => (
            <details key={item.question} className="faq-item" name="ukk">
              <summary>{item.question}</summary>
              <p className="faq-answer">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Faq
