'use client'

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react'

import { GuessQuiz, type GuessQuizProps } from '@/components/article/GuessQuiz'

type SeriesUnlock = { unlocked: boolean; unlock: () => void }

// Sem fornecedor (por exemplo, a espiral usada noutro sítio), está tudo disponível.
const SeriesUnlockContext = createContext<SeriesUnlock>({ unlocked: true, unlock: () => {} })

/**
 * O estado partilhado entre o palpite e a espiral: as máximas e as mínimas ficam disponíveis na espiral quando o
 * leitor responde ao palpite ou quando a revelação (V2) entra no ecrã. Não se guarda entre visitas.
 */
export function SeriesUnlockProvider({ children }: { children: ReactNode }) {
  const [unlocked, setUnlocked] = useState(false)
  const value = useMemo(() => ({ unlocked, unlock: () => setUnlocked(true) }), [unlocked])
  return <SeriesUnlockContext.Provider value={value}>{children}</SeriesUnlockContext.Provider>
}

export const useSeriesUnlock = () => useContext(SeriesUnlockContext)

/** O palpite, que ao responder desbloqueia as séries da espiral. */
export function UnlockingQuiz(props: Omit<GuessQuizProps, 'onAnswer'>) {
  const { unlock } = useSeriesUnlock()
  return <GuessQuiz {...props} onAnswer={unlock} />
}

/** Desbloqueia quando o conteúdo (a revelação) entra no ecrã: a resposta já está à vista. */
export function UnlockWhenVisible({ children }: { children: ReactNode }) {
  const { unlocked, unlock } = useSeriesUnlock()
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = ref.current
    if (!element || unlocked || !('IntersectionObserver' in window)) {
      return
    }
    const observer = new IntersectionObserver(
      (records) => {
        if (records.some((record) => record.isIntersecting)) {
          unlock()
        }
      },
      { threshold: 0.25 },
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [unlocked, unlock])

  return <div ref={ref}>{children}</div>
}
