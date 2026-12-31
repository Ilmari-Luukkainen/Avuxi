function Contact() {
  return (
    <section
      id="yhteystiedot"
      className="section contact"
      aria-labelledby="yhteystiedot-title"
    >
      <div className="container">
        <div className="contact-info">
          <p className="eyebrow">Yhteystiedot</p>
          <h2 id="yhteystiedot-title">Yhteystiedot</h2>

          <p className="contact-greeting">Yhteistyöterveisin</p>
          <p className="contact-person">Jaana Luomaniemi</p>
          <p className="contact-role">Toimitusjohtaja</p>

          <dl className="contact-list">
            <div>
              <dt>Yritys</dt>
              <dd>Tili- ja Kiinteistö Avuxi Oy</dd>
            </div>
            <div>
              <dt>Y-tunnus</dt>
              <dd>2629219-5</dd>
            </div>
            <div>
              <dt>Osoite</dt>
              <dd>Rauhankatu 2 LH 1, 23500 Uusikaupunki</dd>
            </div>
            <div>
              <dt>Puhelin</dt>
              <dd>
                <a href="tel:+358407578500">040 7578 500</a>
              </dd>
            </div>
            <div>
              <dt>Sähköposti</dt>
              <dd>
                <a href="mailto:toimisto@avuxi.fi">toimisto@avuxi.fi</a>
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  )
}

export default Contact
