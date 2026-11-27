'use client'

import { useEffect, useRef, useState } from 'react'

import { ChartContainer } from '@/components/charts/ChartContainer'
import {
  createYouDrawItChart,
  guessError,
  revealButtonLabel,
  type YouDrawItHandle,
} from '@/lib/charts/create-you-draw-it-chart'
import { formatDecimal } from '@/lib/format'

import { effortSeries, effortSeriesDeeds, firstIneYear, lastFullYear } from './article-data'
import local from './CasaSalarios.module.css'

const knownFrom = firstIneYear
const data = effortSeries
  .filter((row) => row.year <= lastFullYear)
  .map((row) => ({ year: row.year, value: row.yearsOfMeanWage }))
// A segunda versão dos anos a desenhar: a estimativa de preços de escritura. A verdade fica algures entre as duas.
const alternative = effortSeriesDeeds
  .filter((row) => row.year < knownFrom)
  .map((row) => ({ year: row.year, value: row.yearsOfMeanWage }))
const past = data.filter((row) => row.year < knownFrom)
const pastMax = past.reduce((best, row) => (row.value > best.value ? row : best))
const altAtMax = alternative.find((row) => row.year === pastMax.year)!
const latest = data.at(-1)!
const yMax = Math.ceil(pastMax.value + 3)

/** O comentário ao traço do leitor, comparado com a faixa entre as duas séries (vazio se não desenhou). */
function guessFeedback(error: number | null) {
  if (error === null) {
    return ''
  }
  if (Math.abs(error) < 0.5) {
    return 'Bem visto: o teu traço ficou dentro da faixa, ou muito perto. '
  }
  return error < 0
    ? `O teu traço ficou, em média, ${formatDecimal(-error)} anos abaixo da faixa. `
    : `O teu traço ficou, em média, ${formatDecimal(error)} anos acima da faixa. `
}

export function SalaryDrawIt() {
  const containerRef = useRef<HTMLDivElement>(null)
  const handleRef = useRef<YouDrawItHandle | null>(null)
  const guessesRef = useRef<ReadonlyMap<number, number>>(new Map())
  const [complete, setComplete] = useState(false)
  const [drawn, setDrawn] = useState(false)
  const [revealed, setRevealed] = useState(false)
  const revealedRef = useRef(false)

  useEffect(() => {
    const container = containerRef.current
    if (!container) {
      return
    }
    let frame = 0
    let lastWidth = 0

    const draw = () => {
      const width = Math.floor(container.getBoundingClientRect().width)
      if (width <= 0 || width === lastWidth) {
        return
      }
      lastWidth = width
      handleRef.current?.destroy()
      handleRef.current = createYouDrawItChart(container, {
        data,
        alternative,
        labels: { data: 'Preços anunciados', alternative: 'Escrituras (estimativa)' },
        knownFrom,
        width,
        height: width < 560 ? 320 : 380,
        yMax,
        yLabel: 'anos de salário médio',
        guesses: guessesRef.current,
        revealed: revealedRef.current,
        onGuess: (guesses, isComplete) => {
          guessesRef.current = guesses
          setDrawn(guesses.size > 0)
          setComplete(isComplete)
        },
      })
    }

    const observer = new ResizeObserver(() => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(draw)
    })
    observer.observe(container)
    draw()

    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      handleRef.current?.destroy()
      handleRef.current = null
    }
  }, [])

  const reveal = () => {
    revealedRef.current = true
    setRevealed(true)
    handleRef.current?.reveal()
  }

  const error = revealed ? guessError(past, guessesRef.current, alternative) : null

  return (
    <ChartContainer
      caption={`Anos de salário médio bruto (14 pagamentos) para pagar, sem crédito, a mesma casa: a casa média vendida em ${lastFullYear} (INE), levada a cada ano com o índice de preços da habitação. Antes de ${knownFrom}, duas versões: os preços anunciados (Confidencial Imobiliário, ligada ao INE em ${knownFrom} pelo BIS) e uma estimativa de preços de escritura, feita a partir do valor médio das escrituras de 2004 a ${knownFrom}. 1990 e 2001: salário interpolado. Fontes: BIS; Confidencial Imobiliário; INE; DGPJ; Quadros de Pessoal (GEP e DGCP/MTSSS, via PORDATA até 1999). Consulta: 27 de outubro de 2026.`}
      description={`Já sabes que a casa passou de ${formatDecimal(data.find((row) => row.year === knownFrom)!.value)} para ${formatDecimal(latest.value)} anos de salário desde ${knownFrom}. Arrasta o rato ou o dedo na zona tracejada e desenha como achas que era entre ${data[0]!.year} e ${knownFrom - 1}. Depois carrega em «Mostrar a resposta».`}
      title="Antes de 2008, a casa custava mais ou menos anos de salário?"
    >
      <div
        aria-label={`Gráfico interativo para adivinhar quantos anos de salário médio custava a casa entre ${data[0]!.year} e ${knownFrom - 1}`}
        className={local.drawArea}
        ref={containerRef}
        role="img"
      />
      <div className={local.drawActions}>
        <button className={local.revealButton} disabled={revealed} onClick={reveal} type="button">
          {revealButtonLabel(revealed, complete || !drawn, {
            revealed: 'Resposta à vista',
            reveal: 'Mostrar a resposta',
          })}
        </button>
      </div>
      <p aria-live="polite" className={local.drawResult}>
        {revealed
          ? `${guessFeedback(error)}Antes de ${knownFrom} só há preços anunciados; a linha tracejada estima os preços de escritura. Em ${pastMax.year}, a mesma casa custava entre ${formatDecimal(altAtMax.value)} (escrituras, estimativa) e ${formatDecimal(pastMax.value)} anos de salário (preços anunciados). Em ${latest.year}, ${formatDecimal(latest.value)}.`
          : ''}
      </p>
    </ChartContainer>
  )
}
