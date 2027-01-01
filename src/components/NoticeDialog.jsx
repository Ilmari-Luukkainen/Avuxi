import { useEffect, useRef, useState } from 'react'
import NoticeForm, { NOTICE_FORMS } from './NoticeForm.jsx'
import { NOTICE_TYPES } from './Notices.jsx'

function NoticeDialog({ initialType = null, onClose }) {
  const dialogRef = useRef(null)
  const safeInitialType =
    initialType && NOTICE_FORMS[initialType] ? initialType : null
  const hasChosenType = useRef(Boolean(safeInitialType))
  const [type, setType] = useState(safeInitialType)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return undefined

    const previouslyFocused = document.activeElement
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    if (typeof dialog.showModal === 'function') {
      dialog.showModal()
    } else {
      dialog.setAttribute('open', '')
    }

    const focusTarget = dialog.querySelector('[data-autofocus]')
    if (focusTarget) focusTarget.focus()

    return () => {
      document.body.style.overflow = previousOverflow
      if (dialog.open && typeof dialog.close === 'function') {
        dialog.close()
      }
      const openerIsVisible =
        previouslyFocused instanceof HTMLElement &&
        previouslyFocused.isConnected &&
        previouslyFocused.getClientRects().length > 0

      if (openerIsVisible) {
        previouslyFocused.focus()
      } else {
        const menuToggle = document.querySelector('.menu-toggle')
        if (
          menuToggle instanceof HTMLElement &&
          menuToggle.getClientRects().length > 0
        ) {
          menuToggle.focus()
        }
      }
    }
  }, [])

  useEffect(() => {
    if (type) {
      hasChosenType.current = true
      return
    }
    if (!hasChosenType.current) return

    const focusTarget = dialogRef.current?.querySelector('[data-autofocus]')
    if (focusTarget) focusTarget.focus()
  }, [type])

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
      className="quote-dialog notice-dialog"
      aria-labelledby="ilmoitus-title"
      onCancel={handleCancel}
      onKeyDown={handleKeyDown}
      onClick={handleBackdropClick}
    >
      <div className="quote-dialog-panel">
        <button
          type="button"
          className="dialog-close"
          aria-label="Sulje ilmoituslomake"
          onClick={onClose}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>

        {type ? (
          <NoticeForm key={type} type={type} onBack={() => setType(null)} />
        ) : (
          <div className="form-card quote-form">
            <h3 id="ilmoitus-title">Tee ilmoitus</h3>
            <p className="form-lead">
              Valitse ilmoitustyyppi. Avaamme valinnan jälkeen siihen sopivan
              lomakkeen. Kiireellisissä asioissa voit soittaa suoraan numeroon{' '}
              <a href="tel:+358407578500">040 7578 500</a>.
            </p>

            <div className="quote-choices">
              {NOTICE_TYPES.map((notice, index) => (
                <button
                  key={notice.id}
                  type="button"
                  className="quote-choice"
                  autoFocus={index === 0}
                  data-autofocus={index === 0 ? '' : undefined}
                  onClick={() => setType(notice.id)}
                >
                  <span className="quote-choice-title">{notice.title}</span>
                  <span className="quote-choice-desc">
                    {notice.description}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </dialog>
  )
}

export default NoticeDialog
