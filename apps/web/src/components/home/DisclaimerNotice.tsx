'use client'

import { useSyncExternalStore } from 'react'

import styles from './DisclaimerNotice.module.css'
import { DisclaimerText } from './DisclaimerText'

const storageKey = 'abod:aviso-ia:v1'
const listeners = new Set<() => void>()
// Se o navegador bloquear o localStorage, o aviso fica fechado até a página ser recarregada.
let dismissedInMemory = false

function isDismissed() {
  try {
    return dismissedInMemory || window.localStorage.getItem(storageKey) !== null
  } catch {
    return dismissedInMemory
  }
}

function dismiss() {
  dismissedInMemory = true
  try {
    window.localStorage.setItem(storageKey, 'fechado')
  } catch {
    // Sem armazenamento, basta a variável em memória.
  }
  for (const listener of listeners) {
    listener()
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  window.addEventListener('storage', listener)
  return () => {
    listeners.delete(listener)
    window.removeEventListener('storage', listener)
  }
}

/**
 * Aviso que se pode fechar; a escolha fica guardada no navegador. No servidor conta como fechado,
 * para não aparecer por instantes a quem já o fechou. Fica fixo em baixo, sem empurrar a página.
 */
export function DisclaimerNotice() {
  const dismissed = useSyncExternalStore(subscribe, isDismissed, () => true)
  if (dismissed) {
    return null
  }

  return (
    <aside aria-label="Aviso sobre o site" className={styles.notice}>
      <p>
        <DisclaimerText />
      </p>
      <button onClick={dismiss} type="button">
        Percebi
      </button>
    </aside>
  )
}
