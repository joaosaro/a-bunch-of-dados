'use client'

import { useState, type CSSProperties } from 'react'

import { ChartContainer } from '@/components/charts/ChartContainer'
import {
  cristasShareLabels,
  cristasShares,
  describeStage,
  ruleAtStage,
  type LawStage,
  type MechanismStatus,
  type ProposalStatus,
} from '@/lib/rentlaw/rentlaw'

import { ModeToggle } from '@/components/article/ModeToggle'
import local from './LeiRendas.module.css'
import { mechanisms } from './rent-law-data'

const stageOptions: ReadonlyArray<{ label: string; value: LawStage }> = [
  { label: '2006', value: 'antes' },
  { label: '2012', value: 'cristas' },
  { label: 'Hoje', value: 'hoje' },
  { label: 'Proposta', value: 'proposta' },
]

// O estado vai sempre escrito: o símbolo e a cor só reforçam.
const statusText: Record<MechanismStatus, { icon: string; text: string; className: string }> = {
  'em vigor': { icon: '●', text: 'Ficou como em 2012', className: local.chipKept },
  'revertido em parte': { icon: '◐', text: 'Caiu em parte', className: local.chipPartly },
  revertido: { icon: '○', text: 'Caiu', className: local.chipReverted },
}
const proposalText: Record<ProposalStatus, string> = {
  'repõe 2012': 'Repõe a regra de 2012',
  'repõe em parte': 'Volta a mexer, a meio caminho',
  'não mexe': 'Não mexe',
  'vai além': 'Vai além de 2012',
}

const steps: ReadonlyArray<{
  stage: LawStage
  label: string
  text: (mechanism: (typeof mechanisms)[number]) => string
}> = [
  { stage: 'antes', label: 'Antes (2006)', text: (mechanism) => mechanism.before },
  { stage: 'cristas', label: 'Lei Cristas (2012)', text: (mechanism) => mechanism.cristas },
  { stage: 'hoje', label: 'Depois', text: (mechanism) => mechanism.after },
  { stage: 'proposta', label: 'Proposta do Governo', text: (mechanism) => mechanism.pl103 },
]

/**
 * As regras da Lei Cristas num pêndulo: cada linha é uma regra e o ponto diz quanto da mudança de 2012 se aplica no
 * momento escolhido. Ao mudar de momento, o ponto desliza a partir de onde estava; o círculo vazio fica a marcar esse
 * sítio. Cada linha abre-se para mostrar o texto das quatro versões.
 */
export function RuleSwingChart() {
  const [stage, setStage] = useState<LawStage>('hoje')
  // Só anima depois de o leitor mudar de momento: ao carregar a página, os pontos já estão no sítio.
  const [moved, setMoved] = useState(false)

  const choose = (next: LawStage) => {
    setStage(next)
    setMoved(true)
  }

  const controls = (
    <div className={local.swingControls}>
      <ModeToggle
        label="Escolher o momento"
        onChange={choose}
        options={stageOptions}
        value={stage}
      />
      <p aria-live="polite" className={local.swingStatus}>
        {describeStage(mechanisms, stage)}
      </p>
      <p aria-hidden="true" className={local.swingLegend}>
        <span className={local.swingLegendItem}>
          <span className={local.swingLegendDot} /> onde está a regra
        </span>
        <span className={local.swingLegendItem}>
          <span className={local.swingLegendRing} /> onde estava no momento anterior
        </span>
      </p>
    </div>
  )

  return (
    <ChartContainer
      caption="Cada linha é uma regra. O ponto mostra quanto da mudança feita pela Lei Cristas se aplica em cada momento: nada, uma parte, tudo ou mais do que isso. O círculo vazio mostra onde a regra estava no momento anterior. A classificação é nossa, regra a regra. As quatro posições são uma ordem, não uma medida: «uma parte» quer dizer que a regra ficou entre a versão de 2012 e a anterior, ou que só mudou um dos seus elementos; «nada» quer dizer que a mudança de 2012 já não se aplica, não que a regra voltou a ser a de 2006. Toca ou clica numa regra para ler as quatro versões e o artigo da lei; a tabela completa está no separador Dados. A proposta do Governo não está em vigor e ainda pode mudar no Parlamento. Fontes: Código Civil e NRAU, nas versões de cada data; Lei n.º 31/2012 e as leis que a alteraram, indicadas em cada regra; Proposta de Lei n.º 103/XVII."
      controls={controls}
      description="O que dizia a lei antes (NRAU de 2006), o que a Lei Cristas mudou em 2012, o que lhe aconteceu depois e o que faria a proposta do Governo que está no Parlamento. Escolhe um momento e vê como as regras mudam."
      title="A Lei Cristas, regra a regra"
    >
      <div aria-hidden="true" className={local.swingScale}>
        <span className={local.swingScaleTitle}>Quanto da mudança de 2012 se aplica</span>
        <span className={local.swingScaleTicks}>
          {cristasShares.map((share) => (
            <span key={share}>{cristasShareLabels[share]}</span>
          ))}
        </span>
        <span className={local.swingScaleText}>O que diz a regra</span>
      </div>
      <ol className={local.swingList} data-animate={moved ? 'true' : undefined}>
        {mechanisms.map((mechanism) => {
          const rule = ruleAtStage(mechanism, stage)
          const from = rule.previousShare ?? rule.share
          const status = statusText[mechanism.status]
          const trackStyle = {
            '--share': rule.share,
            '--from': from,
            '--low': Math.min(from, rule.share),
            '--span': Math.abs(rule.share - from),
          } as CSSProperties

          return (
            <li
              className={local.swingRow}
              data-same={stage !== 'antes' && !rule.changed ? 'true' : undefined}
              key={mechanism.id}
            >
              <details>
                <summary className={local.swingSummary}>
                  <span className={local.swingName}>{mechanism.name}</span>
                  {/* A chave muda com o momento: o traçado volta a montar-se e a animação parte do momento anterior. */}
                  <span
                    aria-hidden="true"
                    className={local.swingTrack}
                    data-direction={rule.share < from ? 'back' : 'forward'}
                    key={stage}
                    style={trackStyle}
                  >
                    {rule.share !== from ? <span className={local.swingPath} /> : null}
                    {rule.share !== from ? <span className={local.swingFrom} /> : null}
                    <span className={local.swingDot} />
                  </span>
                  <span className={local.swingText}>
                    <span className={local.srOnly}>
                      Da mudança de 2012 aplica-se: {cristasShareLabels[rule.share].toLowerCase()}
                      .{' '}
                    </span>
                    {stage === 'hoje' ? (
                      <span className={`${local.chip} ${status.className}`}>
                        <span aria-hidden="true">{status.icon}</span> {status.text}
                      </span>
                    ) : null}
                    {stage === 'proposta' ? (
                      <span className={`${local.chip} ${local.chipProposal}`}>
                        {proposalText[mechanism.pl103Status]}
                      </span>
                    ) : null}
                    <span>{rule.text}</span>
                  </span>
                </summary>
                <div className={local.swingDetails}>
                  <dl className={local.mechanismSteps}>
                    {steps.map((step) => (
                      <div
                        className={step.stage === stage ? local.stepCurrent : undefined}
                        key={step.stage}
                      >
                        <dt>{step.label}</dt>
                        <dd>
                          {step.text(mechanism)}
                          {step.stage === 'proposta' ? (
                            <span className={local.proposalNote}>
                              {' '}
                              ({proposalText[mechanism.pl103Status].toLowerCase()})
                            </span>
                          ) : null}
                        </dd>
                      </div>
                    ))}
                  </dl>
                  <p className={local.mechanismSource}>
                    {mechanism.article}. Hoje: {status.text.toLowerCase()}.
                  </p>
                </div>
              </details>
            </li>
          )
        })}
      </ol>
    </ChartContainer>
  )
}
