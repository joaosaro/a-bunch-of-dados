import { TablesTabs, type DataTable } from '@/components/article/TablesTabs'
import { bandLabel } from '@/lib/evictions/evictions'
import { formatDecimal, formatInteger, formatList, formatPct } from '@/lib/format'

import { courtSeriesBreak, figures } from './article-data'
import local from './Despejos.module.css'
import {
  counterDuration,
  counterIndicators,
  counterReasons,
  courtEvictionDuration,
  courtEvictionDurationDgaj,
  courtEvictions,
  courtMinistryFigures,
  durationPercentiles,
  lastFullYear,
  lawChanges,
  pedCourt,
  scale,
} from './evictions-data'

const dash = '—'
const decimal = (value: number | null, digits = 1) =>
  value === null ? dash : formatDecimal(value, digits)
const approx = (value: number | null) => (value === null ? dash : `≈ ${formatDecimal(value)}`)
const ptDate = (value: string) =>
  new Intl.DateTimeFormat('pt-PT', { dateStyle: 'long', timeZone: 'UTC' }).format(
    new Date(`${value}T12:00:00Z`),
  )

const reasonNames: Record<string, string> = {
  falta_pagamento: 'Falta de pagamento',
  oposicao_renovacao_senhorio: 'Oposição do senhorio à renovação',
  caducidade: 'Caducidade',
  denuncia_senhorio: 'Denúncia pelo senhorio',
  revogacao: 'Revogação',
}
const ministryNames: Record<string, string> = {
  duracao_media_meses: 'Duração média (meses)',
  entradas: 'Ações entradas',
  findas: 'Ações findas',
  pendentes: 'Ações pendentes no fim do ano',
  titulos_executivos_desocupacao: 'Títulos executivos de desocupação',
}
const speciesNames: Record<string, string> = {
  bna_acao: 'BNA: ação especial (oposições e incidentes)',
  bas_acao: 'BAS: ação especial (oposições e incidentes)',
  bas_autorizacao: 'BAS: autorização de entrada no domicílio',
  acoes_declarativas_comuns: 'Ações declarativas comuns (só comparação)',
}
const band = (value: readonly [number | null, number | null]) => bandLabel(value)
/** A fonte, sem as ligações nem o aviso longo do relatório da DGAJ (ficam no CSV). */
const shortSource = (source: string) =>
  source
    .replace(/ \(junho de 2018;.*?»\), publicado em https?:\/\/\S+,/, ',')
    .replace(/,? https?:\/\/\S+/g, '')

const [coverageMin, coverageMax] = figures.bandCoverage

/** As tabelas do separador Dados, uma por CSV, já calculadas no servidor. */
export function EvictionsTablesTabs() {
  const tables: DataTable[] = [
    {
      key: 'balcao',
      label: 'Balcão: pedidos e resultados',
      caption: `Pedidos de despejo no balcão (BNA até 15 de fevereiro de 2024, BAS depois), pedidos recusados, oposições, títulos de desocupação, desocupações, desistências e envios para tribunal, 2014–${lastFullYear}. 2014–2017: relatório da DGAJ (dados não consolidados). 2019–${lastFullYear}: Ministério da Justiça, DGAJ e IGFEJ citados na imprensa. Faltam ${formatList(figures.missingRequestYears.map(String))}. Em 2019 e ${lastFullYear} há duas extrações (linhas «alternativo»).`,
      head: ['Ano', 'O que mede', 'Valor', 'Estado', 'Fonte'],
      rows: counterIndicators.map((row) => [
        String(row.year),
        row.definition,
        formatInteger(row.value),
        row.status,
        shortSource(row.source),
      ]),
    },
    {
      key: 'motivos',
      label: 'Motivos dos pedidos',
      caption: `Motivo invocado nos pedidos de despejo no balcão, em percentagem dos pedidos (2014–2017, DGAJ) e em número de pedidos (2023–${lastFullYear}, imprensa). Em 2023, a fonte usa «resolução por incumprimento do contrato», uma categoria mais larga do que a falta de pagamento de 2024–${lastFullYear}: não é comparável.`,
      head: ['Ano', 'Motivo', 'Pedidos', '% dos pedidos', 'Fonte'],
      rows: counterReasons.map((row) => [
        String(row.year),
        reasonNames[row.reason] ?? row.reason,
        row.n === null ? dash : formatInteger(row.n),
        formatPct(row.share),
        shortSource(row.source),
      ]),
    },
    {
      key: 'duracao-balcao',
      label: 'Duração no balcão',
      caption: `Médias, em meses: do pedido ao título de desocupação (2014–2017, com e sem oposição) e do pedido ao fim do procedimento (IGFEJ, ${figures.counterDays} dias; Expresso, citado pela ComparaJá, ${figures.counterDaysExpresso} dias, provavelmente o mesmo levantamento). Não encontrámos nenhuma fonte que publique a mediana.`,
      head: ['Período', 'Medida', 'Meses', 'Desde', 'Até', 'Fonte'],
      rows: counterDuration.map((row) => [
        row.period,
        row.measure,
        decimal(row.months, 2),
        row.from,
        row.to,
        shortSource(row.source),
      ]),
    },
    {
      key: 'tribunais-findas',
      label: 'Tribunais: ações findas',
      caption: `Ações de despejo findas nos tribunais de 1.ª instância, por motivo, ${courtEvictions[0]!.year}–${lastFullYear}. Quebra de série em ${courtSeriesBreak}. Antes de 2003 não há divisão por motivo. As células com 1 ou 2 processos não são publicadas: o total máximo conta-as como 2.`,
      head: [
        'Ano',
        'Habitação: rendas',
        'Habitação: outro motivo',
        'Não habitacional',
        'Prédio urbano, sem motivo',
        'Rústico',
        'Total publicado',
        'Total máximo',
      ],
      rows: [...courtEvictions]
        .reverse()
        .map((row) => [
          String(row.year),
          formatInteger(row.habitacao_rendas),
          formatInteger(row.habitacao_outro),
          formatInteger(row.nao_habitacional),
          formatInteger(row.urbano_ne),
          formatInteger(row.rustico),
          formatInteger(row.total),
          formatInteger(row.totalMax),
        ]),
    },
    {
      key: 'duracao-tribunal',
      label: 'Duração em tribunal',
      caption: `Duração média, em meses, das ações de despejo findas na 1.ª instância, da entrada à decisão final, ${courtEvictionDuration[0]!.year}–${lastFullYear} (PORDATA/DGPJ; ${lastFullYear}: Ministério da Justiça, em meses inteiros), e a extração da DGAJ de 2018 para ${formatList(courtEvictionDurationDgaj.map(([year]) => String(year)))}, que usa outra definição.`,
      head: ['Ano', 'Duração média (meses)', 'Valor revisto', 'Extração da DGAJ (meses)', 'Fonte'],
      rows: [...courtEvictionDuration].reverse().map((row) => {
        const dgaj = courtEvictionDurationDgaj.find(([year]) => year === row.year)
        return [
          String(row.year),
          formatInteger(row.months),
          row.revised ? 'Sim' : 'Não',
          dgaj ? decimal(dgaj[2], 2) : dash,
          row.source === 'mj' ? 'Ministério da Justiça (CNN Portugal)' : 'PORDATA (DGPJ)',
        ]
      }),
    },
    {
      key: 'tribunais-mj',
      label: 'Tribunais: entradas e pendentes',
      caption: `Ações de despejo nos tribunais de 1.ª instância: valores do Ministério da Justiça e da DGAJ publicados na imprensa, 2021–${lastFullYear}.`,
      head: ['Ano', 'Indicador', 'Valor', 'Fonte'],
      rows: courtMinistryFigures.map((row) => [
        String(row.year),
        ministryNames[row.indicator] ?? row.indicator,
        formatInteger(row.value),
        shortSource(row.source),
      ]),
    },
    {
      key: 'fase-judicial',
      label: 'Fase judicial do procedimento',
      caption: `Processos que o balcão manda a tribunal (oposições, autorizações de entrada, diferimentos): entrados, findos, pendentes e duração média, 2013–${lastFullYear}. Média anual = média dos trimestres pesada pelos findos.`,
      head: [
        'Espécie',
        'Ano',
        'Trimestres',
        'Entrados',
        'Findos',
        'Pendentes no fim do ano',
        'Duração média (meses)',
      ],
      rows: pedCourt.map((row) => [
        row.label,
        String(row.year),
        String(row.quarters),
        formatInteger(row.entered),
        formatInteger(row.ended),
        row.pendingEnd === null ? dash : formatInteger(row.pendingEnd),
        decimal(row.meanMonths),
      ]),
    },
    {
      key: 'escaloes',
      label: 'Escalões e percentis',
      caption: `Processos findos por escalão de duração, percentagem em cada escalão e escalão onde cai a mediana e o percentil 90, para a fase judicial do procedimento (BNA 2014–${lastFullYear}, BAS ${lastFullYear}) e, só para comparação, para todas as ações declarativas comuns. Os percentis calculados por nós (interpolação dentro dos escalões) aparecem com «≈»: são aproximados e tendem a ficar acima dos reais. Os escalões cobrem ${formatPct(coverageMin, 0)} (2014) a ${formatPct(coverageMax, 0)} dos processos findos do ano. BNA ${lastFullYear} é um ano residual e BAS ${lastFullYear} o primeiro ano com volume.`,
      head: [
        'Espécie',
        'Ano',
        'Processos com escalão',
        '% dos findos com escalão',
        'Até 3 meses',
        'Até 6 meses',
        'Mais de 1 ano',
        'Mais de 2 anos',
        'Escalão da mediana',
        'Escalão do p90',
        'p10',
        'p25',
        'p50',
        'p75',
        'p90',
        'Média oficial (meses)',
      ],
      rows: durationPercentiles.map((row) => [
        speciesNames[row.species] ?? row.species,
        String(row.year),
        formatInteger(row.n),
        row.shareOfEndedWithBand === null ? dash : formatPct(row.shareOfEndedWithBand),
        formatPct(row.shareUpTo3Months),
        formatPct(row.shareUpTo6Months),
        formatPct(row.shareOver1Year),
        formatPct(row.shareOver2Years),
        band(row.p50Band),
        band(row.p90Band),
        approx(row.p10),
        approx(row.p25),
        approx(row.p50),
        approx(row.p75),
        approx(row.p90),
        decimal(row.meanOfficial),
      ]),
    },
    {
      key: 'escala',
      label: 'Escala',
      caption: `Casas arrendadas (Censos 2021) e pedidos, desocupações e ações de despejo de habitação por 1000 casas arrendadas (${lastFullYear}). Os pedidos incluem arrendamentos não habitacionais.`,
      head: ['Indicador', 'Valor'],
      rows: [
        [
          'Alojamentos de residência habitual arrendados ou subarrendados (2021)',
          formatInteger(scale.rentedDwellings2021),
        ],
        [
          'Alojamentos de residência habitual, total (2021)',
          formatInteger(scale.mainResidences2021),
        ],
        [
          'Contratos de arrendamento comunicados à AT (fonte secundária; não usado)',
          formatInteger(scale.atContracts),
        ],
        [
          `Pedidos de despejo no balcão por 1000 casas arrendadas (${lastFullYear})`,
          formatDecimal(scale.counterRequestsPer1000Rented2025),
        ],
        [
          `Desocupações pelo balcão por 1000 casas arrendadas (${lastFullYear})`,
          formatDecimal(scale.counterVacatedPer1000Rented2025),
        ],
        [
          `Ações de despejo de habitação findas em tribunal por 1000 casas arrendadas (${lastFullYear})`,
          formatDecimal(scale.courtHousingEndedPer1000Rented2025),
        ],
      ],
    },
    {
      key: 'leis',
      label: 'Leis que mexem no tempo',
      caption:
        'Leis que mudaram o procedimento de despejo ou o suspenderam, 2012–2026, com a fonte de cada linha.',
      head: ['Data', 'Diploma', 'O que mudou', 'Fonte'],
      rows: lawChanges.map((row) => [
        ptDate(row.date),
        row.diploma,
        row.summary,
        shortSource(row.source),
      ]),
    },
  ]

  return <TablesTabs tables={tables} wrapClassName={local.captionFit} />
}
