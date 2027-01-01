import { useEffect, useRef, useState } from 'react'
import QuoteForm from './QuoteForm.jsx'

function QuoteFormDialog({ onClose }) {
  const dialogRef = useRef(null)
  const hasChosenTopic = useRef(false)
  const [topic, setTopic] = useState(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return undefined

    const previouslyFocused = document.activeElement
    const previousOverflow = document.body.style.overflow
    const previousScrollY = window.scrollY
    document.body.style.overflow = 'hidden'

    if (typeof dialog.showModal === 'function') {
      dialog.showModal()
    } else {
      dialog.setAttribute('open', '')
    }

    const focusTarget = dialog.querySelector('[data-autofocus]')
    if (focusTarget) focusTarget.focus({ preventScroll: true })

    return () => {
      document.body.style.overflow = previousOverflow
      if (dialog.open && typeof dialog.close === 'function') {
        dialog.close()
      } else {
        dialog.removeAttribute('open')
      }

      const openerIsVisible =
        previouslyFocused instanceof HTMLElement &&
        previouslyFocused !== document.body &&
        previouslyFocused !== document.documentElement &&
        previouslyFocused.isConnected &&
        previouslyFocused.getClientRects().length > 0

      const menuToggle = document.querySelector('.menu-toggle')
      const restoreTarget = openerIsVisible
        ? previouslyFocused
        : menuToggle instanceof HTMLElement &&
            menuToggle.getClientRects().length > 0
          ? menuToggle
          : null

      if (restoreTarget && document.activeElement !== restoreTarget) {
        restoreTarget.focus({ preventScroll: true })
      }

      if (window.scrollY !== previousScrollY) {
        const previousScrollBehavior =
          document.documentElement.style.scrollBehavior
        document.documentElement.style.scrollBehavior = 'auto'
        window.scrollTo(0, previousScrollY)
        document.documentElement.style.scrollBehavior = previousScrollBehavior
      }
    }
  }, [])

  useEffect(() => {
    if (topic) {
      hasChosenTopic.current = true
      return
    }
    if (!hasChosenTopic.current) return

    const focusTarget = dialogRef.current?.querySelector('[data-autofocus]')
    if (focusTarget) focusTarget.focus({ preventScroll: true })
  }, [topic])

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
      className="quote-dialog"
      aria-labelledby="tarjouslomake-title"
      onCancel={handleCancel}
      onKeyDown={handleKeyDown}
      onClick={handleBackdropClick}
    >
      <div className="quote-dialog-panel">
        <button
          type="button"
          className="dialog-close"
          aria-label="Sulje lomake"
          onClick={onClose}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>

        {topic ? (
          <QuoteForm
            key={topic}
            topic={topic}
            onBack={() => setTopic(null)}
          />
        ) : (
          <div className="form-card quote-form">
            <h3 id="tarjouslomake-title">Pyydä tarjous</h3>
            <p className="form-lead">
              Valitse, kumpaa palvelua tarjouspyyntösi koskee. Avaamme valinnan
              jälkeen siihen sopivan lomakkeen.
            </p>

            <div className="quote-choices">
              <button
                type="button"
                className="quote-choice"
                data-autofocus
                onClick={() => setTopic('isannointi')}
              >
                <span className="quote-choice-title">Isännöinti</span>
                <span className="quote-choice-desc">
                  Taloyhtiön isännöintipalvelut
                </span>
              </button>

              <button
                type="button"
                className="quote-choice"
                onClick={() => setTopic('tilitoimisto')}
              >
                <span className="quote-choice-title">Tilitoimisto</span>
                <span className="quote-choice-desc">
                  Kirjanpito ja taloushallinto yrityksille
                </span>
              </button>
            </div>
          </div>
        )}
      </div>
    </dialog>
  )
}

export default QuoteFormDialog
