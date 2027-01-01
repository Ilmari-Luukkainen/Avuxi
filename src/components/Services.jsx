const SERVICES = [
  {
    id: 'kirjanpito',
    title: 'Taloyhtiön kirjanpito',
    text: 'Hoidamme itse isännöimiemme taloyhtiöiden taloushallinnon, jolloin taloyhtiön asukkaiden ja hallitusten jäsenten on helpompi tietää taloyhtiönsä taloudellinen tilanne.',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d="M6 3.5h10.5a2 2 0 0 1 2 2V20.5H8a2 2 0 0 1-2-2V3.5Z" />
        <path d="M6 18.5a2 2 0 0 1 2-2h10.5" />
        <path d="M9.5 8h5M9.5 11.5h5" />
      </svg>
    ),
  },
  {
    id: 'avoimuus',
    title: 'Avoimuus',
    text: 'Avoimena, luotettavana ja helposti lähestyttävänä isännöintiyrityksenä olemme turvallinen ja luotettava yhteistyökumppani.',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d="M12 3.5 5.5 6v5.2c0 4 2.7 7.4 6.5 8.8 3.8-1.4 6.5-4.8 6.5-8.8V6L12 3.5Z" />
        <path d="m9.2 11.9 2 2 3.8-4.1" />
      </svg>
    ),
  },
  {
    id: 'tekninen',
    title: 'Tekninen isännöinti',
    text: 'Meillä on laaja yhteistyöverkosto, jonka avulla pystymme pitämään taloyhtiösi kunnossa. Et maksa ylimääräisestä varallaolosta.',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d="M14.6 6.6a4.2 4.2 0 0 0-5.5 5.2l-4.7 4.7a1.9 1.9 0 0 0 2.7 2.7l4.7-4.7a4.2 4.2 0 0 0 5.2-5.5l-2.5 2.5-2.4-2.4 2.5-2.5Z" />
      </svg>
    ),
  },
]

function Services() {
  return (
    <section
      id="palvelut"
      className="section services"
      aria-labelledby="palvelut-title"
    >
      <div className="container">
        <div className="services-header">
          <p className="eyebrow">Palvelut</p>
          <h2 id="palvelut-title">Palvelut taloyhtiöille ja yrityksille</h2>
        </div>

        <div className="services-grid">
          {SERVICES.map((service) => (
            <article key={service.id} className="service-card">
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services
