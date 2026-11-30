import Link from 'next/link'

import { SiteShell } from '@/components/home/SiteChrome'
import { shareMetadata } from '@/lib/social/metadata'
import {
  currentFileGroups,
  currentVersion,
  fileUrl,
  repositoryUrl,
  versionAnchor,
  workflowSteps,
  workflowVersions,
} from '@/lib/workflow/workflow'

import { shellData } from '../content'
import pageStyles from '../pages.module.css'
import { FlowDiagram } from './FlowDiagram'
import styles from './workflow.module.css'

export const metadata = shareMetadata({
  title: 'Como fazemos os artigos',
  description:
    'O fluxo editorial do A Bunch of Dados, etapa a etapa, com as skills públicas no GitHub e o histórico de versões.',
  path: '/como-fazemos',
})

const stopCount = workflowSteps.filter((step) => step.stop).length

export default function ComoFazemosPage() {
  return (
    <SiteShell active="sobre" {...shellData}>
      <header className={pageStyles.aboutBand}>
        <div className={pageStyles.aboutInner}>
          <p className={pageStyles.eyebrow}>Fluxo editorial · versão {currentVersion.version}</p>
          <h1 className={pageStyles.aboutTitle}>Como fazemos os artigos</h1>
          <p className={pageStyles.aboutLead}>
            A inteligência artificial investiga, escreve, revê e programa. Uma pessoa, o editor,
            escolhe, orienta e decide o que se publica. As instruções que a IA segue são públicas e
            têm versões: cada artigo diz com qual foi feito.
          </p>
        </div>
      </header>

      <div className={pageStyles.aboutBody}>
        <h2 id="fluxo">O fluxo, etapa a etapa</h2>
        <p>
          São {workflowSteps.length} etapas, com {stopCount} paragens em que o trabalho só avança
          com uma decisão do editor.
        </p>
        <FlowDiagram steps={workflowSteps} />

        <h2 id="skills">As instruções, no GitHub</h2>
        <p>
          Uma <em>skill</em> é um documento com as instruções que o assistente segue numa tarefa. Um{' '}
          <em>agente</em> é um assistente separado, com as suas próprias instruções. Estão todos no{' '}
          <a href={repositoryUrl} rel="noreferrer" target="_blank">
            repositório do site
          </a>
          .
        </p>
        {currentFileGroups.map((group) => (
          <section className={styles.group} key={group.title}>
            <h3>{group.title}</h3>
            <p>{group.description}</p>
            <ul>
              {group.files.map((file) => (
                <li key={file.path}>
                  <a href={fileUrl(currentVersion.ref, file.path)} rel="noreferrer" target="_blank">
                    {file.name}
                  </a>
                  <span>{file.role}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}

        <h2 id="versoes">Versões</h2>
        <p>
          Quando as etapas, os papéis ou as regras mudam, o fluxo ganha um número novo. Um artigo
          mantém o número com que foi feito. O número descreve o processo; não garante que o artigo
          não tenha erros.
        </p>
        <ol className={styles.versions}>
          {workflowVersions.map((version, index) => (
            <li id={versionAnchor(version.version)} key={version.version}>
              <h3>
                Versão {version.version}
                {index === 0 ? <span className={styles.current}>atual</span> : null}
              </h3>
              <p className={styles.date}>Desde {version.date}</p>
              <p>{version.summary}</p>
              <ul>
                {version.changes.map((change) => (
                  <li key={change}>{change}</li>
                ))}
              </ul>
              <p>
                <strong>Modelos:</strong> {version.models}
              </p>
              {'files' in version ? (
                <p>
                  Ficheiros desta versão:{' '}
                  {version.files.map((file) => (
                    <a
                      href={fileUrl(version.ref, file.path)}
                      key={file.path}
                      rel="noreferrer"
                      target="_blank"
                    >
                      {file.name}
                    </a>
                  ))}
                </p>
              ) : (
                <p>
                  Os ficheiros desta versão são os da <a href="#skills">lista acima</a>.
                </p>
              )}
            </li>
          ))}
        </ol>
        <p>
          Os artigos publicados antes de 21 de novembro de 2026 não seguiram um fluxo com versões e
          não têm número. Os princípios que valem para todos estão na{' '}
          <Link href="/sobre#como-fazemos">página Sobre</Link>.
        </p>
      </div>
    </SiteShell>
  )
}
