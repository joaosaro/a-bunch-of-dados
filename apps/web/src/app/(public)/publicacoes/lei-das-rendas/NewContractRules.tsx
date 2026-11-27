'use client'

import { useId, useState } from 'react'

import { ModeToggle } from '@/components/article/ModeToggle'
import local from './LeiRendas.module.css'
import styles from '../../page.module.css'
import { newContractRules, regimes } from './rent-law-data'

type RegimeId = (typeof regimes)[number]['id']

const todayIndex = regimes.findIndex((regime) => regime.id === 'hoje')

/** O Tiago (personagem fictícia) assina um contrato novo. Que regras teria, consoante o ano? */
export function NewContractRules() {
  const id = useId()
  const [regime, setRegime] = useState<RegimeId>('hoje')
  const index = regimes.findIndex((item) => item.id === regime)
  const options = regimes.map((item) => ({ label: item.label, value: item.id }))
  const differences = newContractRules.filter(
    (rule) => rule.values[index] !== rule.values[todayIndex],
  ).length

  return (
    <section aria-labelledby={`${id}-title`} className={local.contractBox}>
      <p className={styles.kicker}>E tu?</p>
      <h3 id={`${id}-title`}>
        Se assinasses hoje o contrato do Tiago, que regras terias? E noutros anos?
      </h3>
      <ModeToggle
        label="Escolhe quando é assinado o contrato"
        onChange={setRegime}
        options={options}
        value={regime}
      />
      <p aria-live="polite" className={local.contractSummary}>
        {regime === 'hoje'
          ? 'As regras de um contrato de habitação permanente assinado hoje.'
          : `${differences} das ${newContractRules.length} regras eram${regime === 'pl103' ? ' (seriam)' : ''} diferentes das de hoje. As diferentes estão marcadas.`}
      </p>
      <dl className={local.contractRules}>
        {newContractRules.map((rule) => {
          const value = rule.values[index]!
          const changed = value !== rule.values[todayIndex]
          return (
            <div className={changed ? local.contractChanged : undefined} key={rule.rule}>
              <dt>{rule.rule}</dt>
              <dd>
                {value}
                {changed ? <span className={local.contractBadge}>diferente de hoje</span> : null}
              </dd>
            </div>
          )
        })}
      </dl>
      <p className={local.contractNote}>
        Regras para um contrato novo de habitação permanente com prazo, no momento em que é
        assinado. Algumas a lei impõe (as rendas em atraso que permitem pôr fim ao contrato, o
        despejo, a caução, o limite à renda inicial); outras só se aplicam quando o contrato não diz
        outra coisa (a renovação, por exemplo). Contratos antigos e mudanças a meio do contrato
        seguem regras de transição próprias. A proposta do Governo ainda pode mudar no Parlamento.
        Fontes: Código Civil, arts. 1076.º, 1083.º, 1095.º a 1097.º, nas versões de cada data; NRAU,
        arts. 15.º e seguintes; Lei n.º 56/2023, art. 34.º; Proposta de Lei n.º 103/XVII.
      </p>
    </section>
  )
}
