import { useEffect, useRef, useState } from 'react'

const NAV_LINKS = [
  { href: '#palvelut', label: 'Palvelut' },
  { href: '#ilmoitukset', label: 'Ilmoitukset' },
  { href: '#ukk', label: 'UKK' },
  { href: '#yhteystiedot', label: 'Yhteystiedot' },
  { href: '#tarjous', label: 'Pyydä tarjous', cta: true },
]

function Navbar({ onOpenQuoteForm }) {
  const [open, setOpen] = useState(false)
  const menuButtonRef = useRef(null)

  useEffect(() => {
    if (!open) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpen(false)
        menuButtonRef.current?.focus()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [open])

  const closeMenu = () => setOpen(false)

  const handleNavClick = (event, link) => {
    closeMenu()
    if (link.cta) {
      event.preventDefault()
      onOpenQuoteForm()
    }
  }

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a className="brand" href="#alku" onClick={closeMenu}>
          <span className="brand-mark" aria-hidden="true">
            A
          </span>
          <span className="brand-text">
            Tili- ja Kiinteistö <strong>Avuxi Oy</strong>
          </span>
        </a>

        <button
          ref={menuButtonRef}
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="primary-navigation"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="menu-toggle-icon" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          <span className="sr-only">Valikko</span>
        </button>

        <nav
          id="primary-navigation"
          className={`primary-nav${open ? ' is-open' : ''}`}
          aria-label="Päävalikko"
        >
          <ul>
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={link.cta ? 'nav-cta' : undefined}
                  onClick={(event) => handleNavClick(event, link)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}

export default Navbar
