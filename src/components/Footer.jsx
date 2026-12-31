function Footer({ onOpenPrivacy }) {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p className="footer-text">
          © 2026 Tili- ja Kiinteistö Avuxi Oy | Y-tunnus: 2629219-5 |
          Rauhankatu 2 LH 1, 23500 Uusikaupunki
        </p>
        <button type="button" className="footer-link" onClick={onOpenPrivacy}>
          Tietosuoja
        </button>
      </div>
    </footer>
  )
}

export default Footer
