const HERO_IMAGE = `url("${import.meta.env.BASE_URL}images/uusikaupunki-satama.jpg")`

function Hero({ onOpenQuoteForm }) {
  return (
    <section
      id="alku"
      className="hero"
      style={{ '--hero-image': HERO_IMAGE }}
      aria-labelledby="hero-title"
    >
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">
            Isännöinti ja taloushallinto · Uusikaupunki ja Vakka-Suomi
          </p>
          <h1 id="hero-title">
            Ihmisläheistä isännöintipalvelua Uudessakaupungissa ja Vakka-Suomessa
          </h1>
          <p className="hero-slogan">
            Kaikki lähtee isännöitsijästä... jotta menosi saadaan kuriin.
          </p>
          <div className="hero-actions">
            <a
              className="button button-light"
              href="#tarjous"
              onClick={(event) => {
                event.preventDefault()
                onOpenQuoteForm()
              }}
            >
              Pyydä tarjous
            </a>
            <a className="button button-ghost" href="#palvelut">
              Tutustu palveluihin
            </a>
          </div>
        </div>

        <aside className="hero-card" aria-label="Avuxi lyhyesti">
          <p className="hero-card-label">Avuxi lyhyesti</p>
          <dl className="fact-list">
            <div>
              <dt>Perustettu</dt>
              <dd>2014</dd>
            </div>
            <div>
              <dt>Toiminta-alue</dt>
              <dd>Uusikaupunki ja Vakka-Suomi</dd>
            </div>
            <div>
              <dt>Palvelut</dt>
              <dd>Isännöinti ja taloushallinto</dd>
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
        </aside>
      </div>
    </section>
  )
}

export default Hero
