function QuoteCta({ onOpenQuoteForm }) {
  return (
    <section className="quote-section" aria-labelledby="tarjous-title">
      <div className="container">
        <div id="tarjous" className="quote-card">
          <p className="eyebrow">Maksuton tarjouspyyntö</p>
          <h2 id="tarjous-title">Pyydä tarjous</h2>
          <p className="quote-text">
            Hinnoittelumme on selkeää ja läpinäkyvää. Palvelumme sisältö
            esitellään taloyhtiölle yksiselitteisesti. Jos kiinnostuit
            isännöintipalveluistamme, ota yhteyttä taloyhtiösi hallitukseen ja
            pyytäkää edullinen tarjous. Se ei sido mihinkään tai aiheuta
            taloyhtiölle kuluja.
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
