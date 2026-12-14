import { useEffect, useRef } from 'react'

/** A native dialog, which gives focus trapping and Escape to close for free. */
export function Modal({ label, className, onClose, children }: { label: string; className: string; onClose: () => void; children: React.ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    if (dialog && !dialog.open) dialog.showModal()
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
      dialog?.close()
    }
  }, [])

  return (
    <dialog ref={ref} className={className} aria-label={label} onCancel={(e) => { e.preventDefault(); onClose() }} onClick={(e) => e.target === ref.current && onClose()}>
      <div className="modal-inner">
        <button className="ic close" onClick={onClose} aria-label="Close">✕</button>
        {children}
      </div>
    </dialog>
  )
}
