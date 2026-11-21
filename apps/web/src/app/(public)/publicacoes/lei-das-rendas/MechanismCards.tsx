'use client'

import { useState } from 'react'

import type { MechanismStatus, ProposalStatus } from '@/lib/rentlaw/rentlaw'

import { ModeToggle } from '../preco-das-casas/ModeToggle'
import local from './LeiRendas.module.css'
import { mechanisms } from './rent-law-data'

type Filter = 'todos' | 'em vigor' | 'caiu' | 'proposta'

const filters: ReadonlyArray<{ label: string; value: Filter }> = [
  { label: 'Todas', value: 'todos' },
  { label: 'Ficou como em 2012', value: 'em vigor' },
  { label: 'Caiu', value: 'caiu' },
  { label: 'A proposta volta a mexer', value: 'proposta' },
]

// O estado vai sempre escrito: o símbolo e a cor só reforçam.
const statusText: Record<MechanismStatus, { icon: string; text: string; className: string }> = {
  'em vigor': { icon: '●', text: 'Ficou como em 2012', className: local.chipKept },
  'revertido em parte': { icon: '◐', text: 'Caiu em parte', className: local.chipPartly },
  revertido: { icon: '○', text: 'Caiu', className: local.chipReverted },
}
const proposalText: Record<ProposalStatus, string> = {
  'repõe 2012': 'repõe a regra de 2012',
  'repõe em parte': 'volta a mexer, a meio caminho',
  'não mexe': 'não mexe',
  'vai além': 'vai além de 2012',
}

export function MechanismCards() {
  const [filter, setFilter] = useState<Filter>('todos')
  const shown = mechanisms.filter((mechanism) =>
    filter === 'todos'
      ? true
      : filter === 'em vigor'
        ? mechanism.status === 'em vigor'
        : filter === 'caiu'
          ? mechanism.status !== 'em vigor'
          : mechanism.pl103Status !== 'não mexe',
  )

  return (
    <section aria-labelledby="mecanismos-title" className={local.mechanisms}>
      <header className={local.mechanismsHeader}>
        <h3 id="mecanismos-title">A Lei Cristas, regra a regra</h3>
        <p>
          O que dizia a lei antes (NRAU de 2006), o que a Lei Cristas mudou em 2012, o que lhe aconteceu depois e o que faria a
          proposta do Governo que está no Parlamento.
        </p>
        <ModeToggle label="Filtrar regras" onChange={setFilter} options={filters} value={filter} />
        <p aria-live="polite" className={local.mechanismsCount}>
          {shown.length} de {mechanisms.length} regras
        </p>
      </header>
      <ol className={local.mechanismList}>
        {shown.map((mechanism) => {
          const status = statusText[mechanism.status]
          return (
            <li className={local.mechanismCard} key={mechanism.id}>
              <div className={local.mechanismTitle}>
                <h4>{mechanism.name}</h4>
                <span className={`${local.chip} ${status.className}`}>
                  <span aria-hidden="true">{status.icon}</span> {status.text}
                </span>
              </div>
              <dl className={local.mechanismSteps}>
                <div>
                  <dt>Antes (2006)</dt>
                  <dd>{mechanism.before}</dd>
                </div>
                <div className={local.stepCristas}>
                  <dt>Lei Cristas (2012)</dt>
                  <dd>{mechanism.cristas}</dd>
                </div>
                <div>
                  <dt>Depois</dt>
                  <dd>{mechanism.after}</dd>
                </div>
                <div>
                  <dt>Proposta do Governo</dt>
                  <dd>
                    {mechanism.pl103} <span className={local.proposalNote}>({proposalText[mechanism.pl103Status]})</span>
                  </dd>
                </div>
              </dl>
              <p className={local.mechanismSource}>{mechanism.article}</p>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
