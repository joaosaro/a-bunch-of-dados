import { useEffect, useRef, type FocusEvent } from 'react'

/**
 * O comportamento comum dos popovers: fecha com Escape (e devolve o foco ao botão), com um clique fora ou quando o foco
 * sai. Quem o usa guarda se está aberto e põe `rootRef` à volta do botão e do painel.
 */
export function usePopover<Root extends HTMLElement>(open: boolean, close: () => void) {
  const rootRef = useRef<Root>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const closeRef = useRef(close)

  useEffect(() => {
    closeRef.current = close
  })

  useEffect(() => {
    if (!open) {
      return
    }
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        closeRef.current()
      }
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeRef.current()
        buttonRef.current?.focus()
      }
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  const onBlur = (event: FocusEvent<Root>) => {
    if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
      closeRef.current()
    }
  }
  return { rootRef, buttonRef, onBlur }
}
