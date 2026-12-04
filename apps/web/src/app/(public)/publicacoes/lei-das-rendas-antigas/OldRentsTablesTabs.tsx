import { TablesTabs, type DataTable } from '@/components/article/TablesTabs'
import { formatDecimal, formatInteger, formatPct } from '@/lib/format'
import { rentBandRows } from '@/lib/oldrents/oldrents'

import { figures } from './article-data'
import { cutoffYear, planappStudy, proofPeriod } from './context-data'
import { censuses, planapp } from './old-rents-data'
import local from './OldRents.module.css'

/**
 * As linhas do estudo da PlanAPP que o artigo usa. As outras três (pedidos, pessoas distintas e pessoas fora dos Censos)
 * estão só no CSV para descarregar; o editor pode pedir a tabela completa (nota no rascunho).
 */
const usedPlanappKeys = new Set([
  'alojamentos_ate_1990',
  'alojamentos_ate_1990_senhorio_publico_ou_sem_fins_lucrativos',
  'alojamentos_ate_1990_restantes',
  'residentes_nos_restantes',
  'arrendatarios_rabc_nos_censos',
  'arrendatarios_rabc_senhorio_publico',
  'arrendatarios_rabc_senhorio_privado',
  'renda_media_rabc_senhorio_privado',
])

const unitNames: Record<string, string> = {
  alojamentos: 'casas',
  pessoas: 'pessoas',
  pedidos: 'pedidos',
  '€ por mês': 'euros por mês',
}

const [first, last] = censuses

/** As tabelas do separador Dados, uma por CSV, já calculadas no servidor. */
export function OldRentsTablesTabs() {
  const oldBands = rentBandRows(last!.bands, last!.upTo1990ByBand)
  const recentBands = rentBandRows(last!.bands, last!.latestByBand)

  const tables: DataTable[] = [
    {
      key: 'contratos',
      label: `Contratos até ${cutoffYear}, ${first!.year} e ${last!.year}`,
      caption: `Casas arrendadas de residência habitual com contrato celebrado até ${cutoffYear}, total de casas arrendadas e peso, nos Censos ${first!.year} e ${last!.year}, com as épocas do contrato somadas em cada ano.`,
      head: [
        'Censos',
        `Contratos até ${cutoffYear}`,
        'Casas arrendadas',
        'Peso (%)',
        'Épocas somadas',
      ],
      rows: censuses.map((census) => [
        String(census.year),
        formatInteger(census.upTo1990),
        formatInteger(census.rented),
        formatPct(census.year === first!.year ? figures.share2011 : figures.share2021),
        census.periodsUpTo1990.join(' + '),
      ]),
    },
    {
      key: 'renda',
      label: `Renda em ${last!.year}`,
      caption: `Contratos celebrados até ${cutoffYear} e entre ${figures.recentSpan.replace('–', ' e ')}, por escalão de renda mensal do INE: número de casas, percentagem do grupo e percentagem acumulada. Euros de ${last!.year}. Inclui senhorios públicos e sem fins lucrativos.`,
      head: [
        'Escalão de renda mensal',
        `Até ${cutoffYear}: casas`,
        `Até ${cutoffYear}: %`,
        `Até ${cutoffYear}: % acumulada`,
        `${figures.recentSpan}: casas`,
        `${figures.recentSpan}: %`,
        `${figures.recentSpan}: % acumulada`,
      ],
      rows: oldBands.map((row, index) => {
        const recent = recentBands[index]!
        return [
          row.label,
          formatInteger(row.count),
          formatDecimal(row.share),
          formatDecimal(row.cumulative),
          formatInteger(recent.count),
          formatDecimal(recent.share),
          formatDecimal(recent.cumulative),
        ]
      }),
    },
    {
      key: 'planapp',
      label: 'Estudo da PlanAPP',
      caption: `Números do estudo da PlanAPP (${planappStudy.when}) sobre os contratos anteriores a ${cutoffYear}: casas por tipo de senhorio, pessoas que lá viviam e inquilinos que pediram o comprovativo de baixo rendimento pelo menos uma vez entre ${proofPeriod.from} e ${proofPeriod.to}. Os valores em pessoas e em casas não se comparam a direito. Os pedidos do comprovativo não contam quem está protegido pela idade ou pela deficiência.`,
      head: ['O que mede', 'Valor', 'Unidade', 'Página'],
      rows: planapp
        .filter((row) => usedPlanappKeys.has(row.key))
        .map((row) => [
          row.what,
          row.unit.startsWith('€') ? formatDecimal(row.value, 2) : formatInteger(row.value),
          unitNames[row.unit] ?? row.unit,
          row.page,
        ]),
    },
  ]

  return <TablesTabs tables={tables} wrapClassName={local.captionFit} />
}
