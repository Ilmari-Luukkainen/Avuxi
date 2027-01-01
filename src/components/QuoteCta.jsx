function QuoteCta({ onOpenQuoteForm }) {
  return (
    <section className="quote-section" aria-labelledby="tarjous-title">
      <div className="container">
        <div id="tarjous" className="quote-card">
          <p className="eyebrow">Maksuton tarjouspyyntö</p>
          <h2 id="tarjous-title">Pyydä tarjous</h2>
          <p className="quote-text">
            Pyydä tarjous taloyhtiön isännöinnistä tai yrityksen
            kirjanpitopalveluista Uudessakaupungissa, Laitilassa ja
            Vakka-Suomessa. Hinnoittelu ja palvelun sisältö esitellään
            selkeästi. Tarjous ei sido eikä aiheuta kuluja.
          </p>
          <div className="quote-actions">
            <button
              type="button"
              className="button button-light"
              onClick={onOpenQuoteForm}
            >
              Pyydä tarjous
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default QuoteCta
