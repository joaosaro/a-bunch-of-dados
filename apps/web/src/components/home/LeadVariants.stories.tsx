import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import type { ReactNode } from 'react'

import { allPosts, isNewPost, seriesTitleOf } from '@/app/(public)/content'
import styles from '@/app/(public)/home.module.css'
import { isoDate } from '@/lib/catalog/catalog'
import { longDate } from '@/lib/catalog/dates'

import { LeadGrid, type LeadGridItem } from './LeadGrid'
import { LeadGridFiltered } from './LeadGridFiltered'
import { LeadThumbnails } from './LeadThumbnails'
import { DuotoneFilters } from './PostCover'

/**
 * Dados reais do site: os artigos de `content.ts`, do mais recente para o mais antigo, com o «Novo» e a série
 * calculados como na primeira página. O tempo de leitura é ilustrativo (a página inicial ainda não o sabe).
 */
const illustrativeMinutes = (slug: string) => 3 + (slug.length % 7)

const everyItem: LeadGridItem[] = allPosts.map((post) => ({
  post,
  isNew: isNewPost(post),
  seriesTitle: seriesTitleOf(post),
  readingMinutes: illustrativeMinutes(post.slug),
}))

/** O destaque e as miniaturas de hoje: o mais recente e os quatro seguintes. */
const currentItems = everyItem.slice(0, 5)

/** A primeira página à volta da área em teste: título, e a coluna lateral (série e «O número») sem alterações. */
function HomeFrame({ children }: { children: ReactNode }) {
  return (
    <main className={styles.container}>
      <DuotoneFilters />
      <div className={styles.top}>
        <p className={styles.eyebrow}>Atualizado a {longDate(isoDate(allPosts[0]!))}</p>
        <h1 className={styles.pageTitle}>O que há de novo</h1>
      </div>
      <div className={styles.lead}>
        {children}
        <div className={styles.side}>
          <div className={styles.seriesCard}>
            <p className={styles.cardEyebrow}>Série</p>
            <p className={styles.seriesTitle}>Cartão da série (como hoje)</p>
          </div>
          <div className={styles.seriesCard}>
            <p className={styles.cardEyebrow}>O número</p>
            <p className={styles.seriesTitle}>Cartão «O número» (como hoje)</p>
          </div>
        </div>
      </div>
    </main>
  )
}

const mobile = {
  globals: { viewport: { value: 'mobile360', isRotated: false } },
  parameters: { docs: { story: { height: '1500px' } } },
} as const

const meta = {
  title: 'Home/Destaque',
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    viewport: {
      options: {
        mobile360: {
          name: 'Telemóvel 360 px',
          styles: { width: '360px', height: '780px' },
          type: 'mobile',
        },
      },
    },
    docs: {
      story: { inline: false, height: '1000px' },
      description: {
        component: [
          'Quatro propostas para a área principal da primeira página («O que há de novo»), comparadas com a atual.',
          'A série, «O número», o Arquivo e as coleções ficam como estão; aqui só muda a área à esquerda.',
          'Em todas: nada roda sozinho, vários artigos à vista, cada cartão é uma ligação direta (um clique para ler),',
          'capa 16:9 (a mesma proporção em todos os cartões, para a zona segura das capas valer em todo o lado),',
          'e as colunas seguem a largura da própria área (4, 3, 2 e 1), não a do ecrã.',
          'Dados reais de `content.ts`; o tempo de leitura é ilustrativo.',
        ].join(' '),
      },
    },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const V0Atual: Story = {
  name: '0. Atual (referência)',
  render: () => (
    <HomeFrame>
      <LeadThumbnails items={currentItems} />
    </HomeFrame>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'O que existe hoje: um destaque grande e quatro miniaturas. Clicar numa miniatura só a troca com o destaque; ler pede um segundo clique. Mostra cinco artigos.',
      },
    },
  },
}

export const V1Grelha: Story = {
  name: '1. Grelha tipo YouTube',
  render: () => (
    <HomeFrame>
      <LeadGrid items={everyItem} variant="grelha" />
    </HomeFrame>
  ),
  parameters: {
    docs: {
      description: {
        story: [
          '**O que muda:** seis a oito cartões iguais (8 em 4 colunas, 6 nas restantes), cada um uma ligação direta: capa 16:9, título em duas linhas no máximo, «categoria · data · leitura» e selo «Novo». O mais recente vem primeiro. Passar o rato ou focar sublinha o título e aproxima a capa (sem movimento com «reduzir movimento»).',
          '**Vantagem:** um clique para ler, mais artigos à vista, leitura uniforme e previsível.',
          '**Custo:** perde a hierarquia (nada é «o» destaque) e o resumo; o artigo mais importante vale o mesmo que os outros.',
        ].join(' '),
      },
    },
  },
}

export const V1GrelhaMobile: Story = {
  ...V1Grelha,
  name: '1. Grelha tipo YouTube (360 px)',
  ...mobile,
}

export const V2Destaque: Story = {
  name: '2. Grelha com o primeiro cartão maior',
  render: () => (
    <HomeFrame>
      <LeadGrid items={everyItem} variant="destaque" />
    </HomeFrame>
  ),
  parameters: {
    docs: {
      description: {
        story: [
          '**O que muda:** como a 1, mas o primeiro cartão ocupa duas colunas (e duas filas, quando há espaço), com título maior, resumo e, se for caso disso, a série e o crédito da foto. Mostra 9 cartões em 4 colunas e 6 em 3. Em 2 colunas o grande ocupa a fila toda; em 1 coluna é um cartão como os outros, com título maior.',
          '**Vantagem:** mantém a hierarquia do destaque de hoje, mas com todos os cartões a levarem ao artigo.',
          '**Custo:** o cartão grande leva o resumo e ocupa espaço dos outros (menos cartões com a mesma altura); a capa continua em 16:9, por isso cabe na zona segura das capas.',
        ].join(' '),
      },
    },
  },
}

export const V2DestaqueMobile: Story = {
  ...V2Destaque,
  name: '2. Primeiro cartão maior (360 px)',
  ...mobile,
}

export const V3Filtros: Story = {
  name: '3. Grelha com filtros por categoria',
  render: () => (
    <HomeFrame>
      <LeadGridFiltered items={everyItem} variant="destaque" />
    </HomeFrame>
  ),
  parameters: {
    docs: {
      description: {
        story: [
          '**O que muda:** a variante 2 com «chips» por cima («Tudo» e as categorias que têm artigos): botões com `aria-pressed`, que filtram na hora entre todos os artigos. Com uma categoria escolhida aparece a ligação «Ver a categoria».',
          '**Vantagem:** quem vem por um tema chega lá sem sair da página; a primeira página deixa de ser só «os mais recentes».',
          '**Custo:** mais uma linha de controlos acima do conteúdo e um componente com estado (cliente). Com poucos artigos por categoria o filtro devolve poucos cartões; os filtrados repetem artigos do Arquivo.',
        ].join(' '),
      },
    },
  },
}

export const V3FiltrosMobile: Story = {
  ...V3Filtros,
  name: '3. Filtros por categoria (360 px)',
  ...mobile,
}

export const V3FiltrosSobreGrelha: Story = {
  name: '3b. Filtros sobre a grelha igual',
  render: () => (
    <HomeFrame>
      <LeadGridFiltered items={everyItem} variant="grelha" />
    </HomeFrame>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Os mesmos filtros, sobre a variante 1 (cartões todos iguais, sem resumo).',
      },
    },
  },
}

export const V3FiltrosCategoriaVazia: Story = {
  name: '3c. Filtros com categorias sem artigos',
  render: () => (
    <HomeFrame>
      <LeadGridFiltered includeEmpty items={everyItem.slice(0, 6)} variant="destaque" />
    </HomeFrame>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'Mostra também as categorias sem artigos (aqui, só com os seis mais recentes) para ver a mensagem de lista vazia. Escolhe «Cultura».',
      },
    },
  },
}
