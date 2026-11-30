import type { WorkflowStep } from '@/lib/workflow/workflow'

import styles from './workflow.module.css'

/** O diagrama é uma lista ordenada: lê-se bem sem estilos, no telemóvel e num leitor de ecrã. */
export function FlowDiagram({ steps }: { steps: readonly WorkflowStep[] }) {
  return (
    <ol aria-label="Etapas do fluxo editorial" className={styles.flow}>
      {steps.map((step, index) => (
        <li className={styles.step} key={step.title}>
          <span aria-hidden="true" className={styles.number}>
            {index}
          </span>
          <div className={styles.card}>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
            <ul aria-label="Quem faz" className={styles.uses}>
              {step.uses.map((name) => (
                <li key={name}>{name}</li>
              ))}
            </ul>
            <p className={styles.output}>Resultado: {step.output}</p>
            {step.back ? (
              <p className={styles.back}>
                <span aria-hidden="true">↺ </span>
                {step.back}
              </p>
            ) : null}
          </div>
          {step.stop ? (
            <p className={styles.stop}>
              <strong>Paragem</strong>
              {step.stop}
            </p>
          ) : null}
        </li>
      ))}
    </ol>
  )
}
