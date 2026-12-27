import React from 'react'
import { createPortal } from 'react-dom'

const FOCUSABLE = [
  'a[href]', 'button:not([disabled])', 'input:not([disabled]):not([type="hidden"])',
  'select:not([disabled])', 'textarea:not([disabled])', '[tabindex]:not([tabindex="-1"])'
].join(',')

let scrollLocks = 0
function lockScroll() {
  scrollLocks += 1
  document.body.classList.add('modal-open')
}
function unlockScroll() {
  scrollLocks = Math.max(0, scrollLocks - 1)
  if (!scrollLocks) document.body.classList.remove('modal-open')
}

/**
 * Accessible dialog used for every VESILA modal.
 * Handles Escape, backdrop click, body scroll lock, focus trap and focus restore.
 *
 * Usage:
 *   <Modal onClose={() => setOpen(false)} cardClassName="reference-form" labelledBy="dialog-title">
 *     ...card content (keep the existing .modal-close button)...
 *   </Modal>
 * For form dialogs pass as="form" and onSubmit; extra props go to the card element.
 */
export function Modal({ onClose, children, cardClassName = '', labelledBy, as: Card = 'div', className = '', ...rest }) {
  const cardRef = React.useRef(null)
  const lastFocused = React.useRef(null)

  React.useEffect(() => {
    lastFocused.current = document.activeElement
    lockScroll()
    const node = cardRef.current
    if (node) {
      const first = node.querySelector(FOCUSABLE)
      if (first) first.focus({ preventScroll: true })
      else { node.setAttribute('tabindex', '-1'); node.focus({ preventScroll: true }) }
    }
    return () => {
      unlockScroll()
      const previous = lastFocused.current
      if (previous && typeof previous.focus === 'function' && previous.isConnected) previous.focus({ preventScroll: true })
    }
  }, [])

  React.useEffect(() => {
    function onKeyDown(event) {
      if (event.key === 'Escape') {
        event.stopPropagation()
        onClose?.()
        return
      }
      if (event.key !== 'Tab') return
      const node = cardRef.current
      if (!node) return
      const items = [...node.querySelectorAll(FOCUSABLE)].filter(item => item.offsetParent !== null || item === document.activeElement)
      if (!items.length) { event.preventDefault(); return }
      const first = items[0]
      const last = items[items.length - 1]
      if (event.shiftKey && (document.activeElement === first || !node.contains(document.activeElement))) {
        event.preventDefault(); last.focus()
      } else if (!event.shiftKey && (document.activeElement === last || !node.contains(document.activeElement))) {
        event.preventDefault(); first.focus()
      }
    }
    document.addEventListener('keydown', onKeyDown, true)
    return () => document.removeEventListener('keydown', onKeyDown, true)
  }, [onClose])

  function handleBackdropMouseDown(event) {
    if (event.target === event.currentTarget) onClose?.()
  }

  const content = (
    <div className={`modal-backdrop ${className}`.trim()} onMouseDown={handleBackdropMouseDown}>
      <Card
        ref={cardRef}
        className={`modal-card ${cardClassName}`.trim()}
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
        onClick={event => event.stopPropagation()}
        {...rest}
      >
        {children}
      </Card>
    </div>
  )

  return typeof document === 'undefined' ? content : createPortal(content, document.body)
}
