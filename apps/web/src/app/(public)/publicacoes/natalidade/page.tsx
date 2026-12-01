import { GuessQuiz } from '@/components/article/GuessQuiz'
import { HeroCounter } from '@/components/article/HeroCounter'
import { SourceList } from '@/components/article/SourceList'
import { TabNote } from '@/components/article/TabNote'
import { formatSigned, type EffectBar } from '@/lib/charts/create-births-decomposition-chart'
import type { YearLabel } from '@/lib/charts/create-births-tfr-chart'
import type { MotherLabels } from '@/lib/charts/create-foreign-mothers-chart'
import type { RevisionPoint } from '@/lib/charts/create-tfr-revision-chart'
import { formatCountWord, formatDate, formatDecimal, formatInteger } from '@/lib/format'
import { birthsTfrRows, decompositionBetween, round } from '@/lib/natalidade/natalidade'
import { articleMetadata } from '@/lib/social/metadata'

import {
  consultedText,
  dates,
  figures,
  natalidadePost,
  natalidadeSourceList,
  natalidadeSources,
  oldReadingYear,
  owidLastYear,
  replacementTfr,
  revisionAxis,
  revisionDay,
} from './article-data'
import { BirthsChart, type BirthsView } from './BirthsChart'
import { BirthsDecompositionChart, type DecompositionPeriod } from './BirthsDecompositionChart'
import { ForeignMothersChart } from './ForeignMothersChart'
import {
  annualSeries,
  decomposition,
  foreignMothers,
  foreignMothersRelation,
  tfrRevision,
  womenByCitizenship,
} from './natalidade-data'
import { TfrChart } from './TfrChart'
import { TfrRevisionChart } from './TfrRevisionChart'
import styles from '../../page.module.css'
import articleStyles from './Natalidade.module.css'

export const metadata = articleMetadata(natalidadePost)

const f = figures
const y = f.years
const int = (value: number) => formatInteger(value)
/** Uma casa decimal, metades para cima: «4,9». */
const dec1 = (value: number) => formatDecimal(round(value, 1))
/** Duas casas decimais: «1,34». */
const dec2 = (value: number) => formatDecimal(value, 2)
/** Percentagem com uma casa decimal: «4,9%». */
const pct1 = (value: number) => `${dec1(Math.abs(value))}%`
/** Percentagem arredondada às unidades: «60%». */
const pct0 = (value: number) => `${int(round(Math.abs(value), 0))}%`
const signed = formatSigned
const shortDate = formatDate(dates.revision, { day: '2-digit', month: '2-digit', year: 'numeric' })
const revisionMonth = formatDate(dates.revision, { month: 'long', year: 'numeric' })
const mark = formatDecimal(replacementTfr, 1)

/** As secções do artigo, pela ordem: o número de cada uma e as remissões («secção 4») saem daqui. */
const sections = [
  { id: 'quantos-bebes', title: 'Quantos bebés nascem?' },
  { id: 'quantos-filhos', title: 'Quantos filhos teria cada mulher?' },
  { id: 'nao-batem-certo', title: 'Porque é que os dois números não batem certo?' },
  { id: 'numero-de-2023', title: 'Porque mudou o número de 2023?' },
  { id: 'maes', title: 'Quem são as mães?' },
] as const
type SectionId = (typeof sections)[number]['id']
const sectionNumber = (id: SectionId) => sections.findIndex((section) => section.id === id) + 1
const heading = (id: SectionId) =>
  `${sectionNumber(id)}. ${sections.find((section) => section.id === id)!.title}`

// V1: nascimentos, desde 1960 e nos últimos 15 anos
const shortFrom = y.last - 14
const birthsLabelsLong: YearLabel[] = [
  { year: y.first, text: int(f.births.first), anchor: 'start' },
  { year: y.min, text: `${int(f.births.min)}\nem ${y.min}, o mínimo`, anchor: 'end' },
  { year: y.last, text: int(f.births.last), anchor: 'start' },
]
const birthsLabelsShort: YearLabel[] = [
  { year: y.min, text: `${int(f.births.min)}\nem ${y.min}, o mínimo`, anchor: 'end', level: 1 },
  { year: y.base, text: int(f.births.base), anchor: 'start', level: 1 },
  { year: y.last, text: int(f.births.last), anchor: 'end', level: 0 },
]
const birthsViews: BirthsView[] = [
  {
    key: 'long',
    label: `Desde ${y.first}`,
    rows: birthsTfrRows(annualSeries, y.first, y.last),
    labels: birthsLabelsLong,
    description: `Nascimentos por ano, de ${y.first} a ${y.last}: ${int(f.births.first)} em ${y.first}, ${int(f.births.min)} em ${y.min}, o mínimo, ${int(f.births.base)} em ${y.base} e ${int(f.births.last)} em ${y.last}.`,
  },
  {
    key: 'short',
    label: `Últimos ${y.last - shortFrom + 1} anos`,
    rows: birthsTfrRows(annualSeries, shortFrom, y.last),
    labels: birthsLabelsShort,
    description: `Nascimentos por ano, de ${shortFrom} a ${y.last}: ${int(f.births.min)} em ${y.min}, o mínimo; ${int(f.births.base)} em ${y.base}; ${int(f.births.prev)} em ${y.age}; ${int(f.births.last)} em ${y.last}.`,
  },
]

// «quase 60%»: a queda de 1960 a 2025 (-59%), arredondada para a dezena acima (a conta guarda que está entre 58% e 60%).
const almostFall = Math.ceil(Math.abs(f.births.pctFirstToLast) / 10) * 10

// V2: ISF desde 1960
const tfrRows = birthsTfrRows(annualSeries, y.first, y.last)
const tfrLabels: YearLabel[] = [
  { year: y.first, text: dec2(f.tfr.first), side: 'above', anchor: 'start' },
  {
    year: f.tfr.belowReplacementSince,
    text: `${f.tfr.belowReplacementSince}: abaixo de ${mark}`,
    side: 'below',
    anchor: 'end',
  },
  {
    year: f.tfr.min.year,
    text: `${dec2(f.tfr.min.tfrIne)}\nem ${f.tfr.min.year}, o mínimo`,
    side: 'below',
    anchor: 'end',
  },
  { year: y.base, text: dec2(f.tfr.base), side: 'above', anchor: 'start' },
  { year: y.age, text: dec2(f.tfr.age), side: 'below', anchor: 'end' },
  { year: y.last, text: dec2(f.tfr.last), side: 'below', anchor: 'start' },
]
const replacementLabel = `${mark}: substituição das gerações`
const breakLabel = 'quebra de série (população revista)'
const tfrFocusFrom = 1990

// V3
const effectBars = (row: ReturnType<typeof decompositionBetween>): EffectBar[] => [
  {
    key: 'women',
    label: `Mais ou menos mulheres dos ${figures.ages.min} aos ${figures.ages.max}`,
    value: row.womenEffect,
    kind: 'effect',
  },
  { key: 'ages', label: 'Idades das mulheres', value: row.ageStructureEffect, kind: 'effect' },
  {
    key: 'rates',
    label: 'Filhos por mulher em cada idade',
    value: row.ratesEffect,
    kind: 'effect',
  },
  { key: 'total', label: 'Total', value: row.change, kind: 'total' },
]
const periodTitles = [
  () => 'Os bebés a mais vêm de haver mais mulheres; as taxas puxaram para baixo',
  (row: { from: number; to: number }) =>
    `Entre ${row.from} e ${row.to}, foram as taxas que subiram`,
  (row: { from: number; to: number }) =>
    `Entre ${row.from} e ${row.to}, a queda veio sobretudo das taxas`,
]
const periods: DecompositionPeriod[] = f.decompositionPeriods.map(([from, to], index) => {
  const row = decompositionBetween(decomposition, from, to)
  if (!row.sameSeries) {
    throw new Error(`Período ${from}→${to} atravessa a quebra de série`)
  }
  return {
    key: `${from}-${to}`,
    label: `${from}→${to}`,
    title: periodTitles[index]!(row),
    bars: effectBars(row),
    description: `Variação dos nascimentos de ${from} a ${to}: mais ou menos mulheres dos ${figures.ages.min} aos ${figures.ages.max} anos, ${signed(row.womenEffect)}; idades das mulheres, ${signed(row.ageStructureEffect)}; filhos por mulher em cada idade, ${signed(row.ratesEffect)}; total, ${signed(row.change)}.`,
  }
})
const main = f.decomposition.main
const cf = f.decomposition.counterfactual

// V4
const rev = f.revision
const revisionPoints: RevisionPoint[] = tfrRevision.map((row) => ({
  year: row.year,
  before: row.before,
  beforeAlt: row.beforeAlt,
  after: row.revisedIne,
  beforeLabel:
    row.beforeAlt === null || row.before === null
      ? undefined
      : `${dec2(row.beforeAlt)}–${dec2(row.before)} (a confirmar)`,
}))
const revisionDescription = `Valores do ISF antes e depois da revisão: ${tfrRevision
  .map((row) =>
    row.before === null
      ? `${row.year}, só depois, ${dec2(row.revisedIne)}`
      : `${row.year}, de ${dec2(row.before)} para ${dec2(row.revisedIne)}`,
  )
  .join('; ')}.`
const popThousands = (value: number) => int(round(value / 1000, 0))

// V5
const motherYears = foreignMothers.filter((row) => row.year <= y.age)
const motherLabels: MotherLabels = {
  portuguese: 'Mãe portuguesa',
  foreign: 'Mãe estrangeira',
  endSuffix: `em ${y.age}`,
}
const motherCountNote = `Mães portuguesas: ${int(f.mothers.last.motherPortuguese)} em ${y.age}. Mães estrangeiras: ${int(f.mothers.last.motherForeign)} em ${y.age} (${int(f.mothers.base.motherForeign)} em ${y.base}).`
// Vista «Comparação»: duas linhas (bebés e mulheres), com a relação escrita em três anos.
const times = (value: number) => `${dec1(value)}×`
const relationPoints = foreignMothersRelation.map((row) => ({
  year: row.year,
  birthsShare: row.birthsShare,
  womenShare: row.womenShare,
  basis: row.populationBasis,
}))
// Lado do texto de cada rótulo (2011, 2019, 2022, 2024), para não tocar nas linhas nem na quebra de série.
const relationAnchors = ['start', 'end', 'end', 'start'] as const
const relationLabels = f.relation.years.map((year, index) => ({
  year,
  text: times(f.relation.of(year).ratio),
  anchor: relationAnchors[index]!,
}))
const relationNames = {
  births: 'Bebés com mãe estrangeira (% dos bebés)',
  women: `Estrangeiras nas mulheres de ${f.ages.min} a ${f.ages.max} anos (média do ano)`,
}
/** O que as estrangeiras teriam a mais do que com as taxas das portuguesas, em % (relação ajustada à idade menos 1). */
const extraBabies = (year: number) => pct0((f.relation.adjusted(year) - 1) * 100)
const [relFirst, relPreCovid, relBase, relLast] = f.relation.years
const relationNote = [
  `Relação = parte dos bebés com mãe estrangeira ÷ parte das estrangeiras nas mulheres de ${f.ages.min} a ${f.ages.max} anos (média de 1 de janeiro desse ano e do seguinte). Dentro de cada série mexe pouco; entre séries não se compara: a revisão da população mudou a parte das estrangeiras.`,
  `Se as estrangeiras tivessem as taxas de fecundidade por idade das portuguesas, teriam tido menos bebés: em ${relLast} tiveram cerca de ${extraBabies(relLast)} mais do que isso (em ${relBase}, ${extraBabies(relBase)}; em ${relFirst} e ${relPreCovid}, ${extraBabies(relFirst)} e ${extraBabies(relPreCovid)}). É uma estimativa nossa; o resto da diferença pode vir também de naturalizações e da estimativa da população estrangeira.`,
  'Ter mais bebés do que o seu peso não é o mesmo que ter mais filhos por mulher.',
].join(' ')
const mothersRelationDescription = `Duas linhas, de ${relFirst} a ${y.age}: a parte dos bebés com mãe estrangeira e a parte das estrangeiras nas mulheres de ${f.ages.min} a ${f.ages.max} anos (média do ano). Na série até ${y.transition - 1}, a primeira é ${dec1(f.relation.of(relFirst).ratio)} vezes a segunda em ${relFirst} e ${dec1(f.relation.of(relPreCovid).ratio)} vezes em ${relPreCovid}; na série desde ${y.base}, ${dec1(f.relation.of(relBase).ratio)} vezes em ${relBase} e em ${relLast}. Entre as duas séries, os valores não se comparam.`
const mothersCountDescription = `Bebés nascidos em Portugal por nacionalidade da mãe, de ${f.mothers.first.year} a ${y.age}: de mães portuguesas, ${int(f.mothers.last.motherPortuguese)} em ${y.age}; de mães estrangeiras, ${int(f.mothers.base.motherForeign)} em ${y.base} e ${int(f.mothers.last.motherForeign)} em ${y.age}.`

// Vista «Percentagem»: linhas desde 2007; a parte de estrangeiras nas mulheres só existe na série nova (2022–2025).
const womenShares = womenByCitizenship
  .filter((row) => row.year >= y.base)
  .map((row) => ({ year: row.year, foreignShare: row.foreignShare }))
const sharePointYears = [y.transition, y.age]
const mothersShareDescription = `Parte dos bebés com mãe de nacionalidade estrangeira: ${sharePointYears.map((year) => `${pct1(foreignMothers.find((row) => row.year === year)!.motherForeignShare)} em ${year}`).join(' e ')}. Parte com mãe nascida no estrangeiro: ${pct1(f.mothers.last.motherBornAbroadShare!)} em ${y.age}. Estrangeiras nas mulheres de ${f.ages.min} a ${f.ages.max} anos, série nova de população: ${pct1(f.mothers.womenBase.foreignShare)} em ${y.base} e ${pct1(f.mothers.womenLast.foreignShare)} em ${y.last}.`

export default function NatalidadePage() {
  return (
    <>
      <HeroCounter
        fractionDigits={0}
        label={`nasceram em Portugal em ${y.last}, mais ${int(f.births.changeBaseToLast)} do que em ${y.base} (+${pct1(f.births.pctBaseToLast)}). E filhos por mulher? ${dec2(f.tfr.base)} em ${y.base}. ${dec2(f.tfr.age)} em ${y.age}. ${dec2(f.tfr.last)} em ${y.last}, segundo o INE, via PORDATA.`}
        source={`Fonte: Eurostat e INE (via PORDATA), consultados a ${consultedText}.`}
        suffix=" bebés"
        value={f.births.last}
      />

      <nav aria-label="Índice do artigo" className={styles.tableOfContents}>
        <p className={styles.kicker}>Neste artigo</p>
        <ol>
          {sections.map((section) => (
            <li key={section.id}>
              <a href={`#${section.id}`}>{section.title}</a>
            </li>
          ))}
        </ol>
      </nav>

      <div className={styles.articleBody}>
        <p>
          Em janeiro,{' '}
          <a href={natalidadeSources.renascenca.url} rel="noreferrer" target="_blank">
            a Renascença noticiava
          </a>{' '}
          que tinham nascido muitos mais bebés em {y.last}. Em abril, o DN, com a Lusa, titulava:{' '}
          <a href={natalidadeSources.dnVitais.url} rel="noreferrer" target="_blank">
            «Nascimentos aumentaram em Portugal. Um terço dos bebés são de mães estrangeiras»
          </a>
          . Os números do Instituto Nacional de Estatística (INE) confirmam a subida.
        </p>
        <p>
          Mas mais bebés não quer dizer mais filhos por mulher. São dois números diferentes, e
          contam histórias diferentes. Vamos vê-los um de cada vez.
        </p>

        <h2 className={styles.sectionHeading} id="quantos-bebes">
          {heading('quantos-bebes')}
        </h2>
        <p>Comecemos pelo número mais simples: quantos bebés nascem por ano em Portugal?</p>
      </div>

      <BirthsChart
        caption={`Contagem de nados-vivos; não depende das estimativas de população. ${y.last}: sem estado indicado. Fonte: Eurostat (demo_gind). Os valores estão na tabela «Nascimentos e ISF» do separador Dados.`}
        description={`Nascimentos por ano em Portugal, ${y.first}–${y.last}.`}
        title={`Nascem quase ${almostFall}% menos bebés do que em ${y.first}, mas mais do que em ${y.min}`}
        toggleLabel="Escolher o período"
        views={birthsViews}
      />

      <div className={styles.articleBody}>
        <p>
          Em {y.first} nasceram {int(f.births.first)} bebés. Em {y.age}, {int(f.births.prev)}: menos{' '}
          {pct0(f.births.pctFirstToAge)}. O ponto mais baixo foi {y.min}, com {int(f.births.min)}.
        </p>
        <p>
          Desde então, a contagem subiu. Em {y.last} nasceram {int(f.births.last)} bebés, mais{' '}
          {pct1(f.births.pctBaseToLast)} do que em {y.base}. Face a {y.min}, a subida é de{' '}
          {pct1(f.births.pctSinceMin)}, mas parte do mínimo da pandemia: face a {y.preCovid}, é de
          só {pct1(f.births.pctVsPreCovid)}.
        </p>

        <h2 className={styles.sectionHeading} id="quantos-filhos">
          {heading('quantos-filhos')}
        </h2>
        <p>
          O número de bebés depende de quantas mulheres há em idade de ter filhos. Para saber se
          cada uma tem mais ou menos filhos, é preciso outro número.
        </p>
        <p>
          É o índice sintético de fecundidade (ISF). Soma as {f.ages.count} taxas de fecundidade de
          um ano, uma por cada idade dos {f.ages.min} aos {f.ages.max}, e diz quantos filhos uma
          mulher teria se vivesse toda a vida fértil a esse ritmo. Não depende de quantas mulheres
          há.
        </p>
      </div>

      <GuessQuiz
        actual={Math.sign(f.tfr.age - f.tfr.base)}
        answer={`Desceu: ${dec2(f.tfr.base)} em ${y.base}, ${dec2(f.tfr.age)} em ${y.age}. Em ${y.last}, segundo o INE, ${dec2(f.tfr.last)}, ainda abaixo de ${y.base}.`}
        options={[
          { label: 'Subiu', value: 1 },
          { label: 'Ficou igual', value: 0 },
          { label: 'Desceu', value: -1 },
        ]}
        question={`De ${y.base} para ${y.last} nasceram mais ${int(f.births.changeBaseToLast)} bebés. E o ISF?`}
      />

      <div className={styles.articleBody}>
        <p>
          Desceu: de {dec2(f.tfr.base)} em {y.base} para {dec2(f.tfr.age)} em {y.age}, valores que o
          Eurostat também publica. Em {y.last}, segundo o INE, via PORDATA, ficou em{' '}
          {dec2(f.tfr.last)}, ainda abaixo de {y.base}. Uma subida de {dec2(f.tfr.lastVsAge)} num só
          ano não chega para falar de viragem.
        </p>
      </div>

      <TfrChart
        ariaDescription={`ISF do INE: ${dec2(f.tfr.first)} em ${y.first}, abaixo de ${mark} desde ${f.tfr.belowReplacementSince}, ${dec2(f.tfr.min.tfrIne)} em ${f.tfr.min.year}, o mínimo, ${dec2(f.tfr.base)} em ${y.base}, ${dec2(f.tfr.age)} em ${y.age} e ${dec2(f.tfr.last)} em ${y.last}, segundo o INE, via PORDATA. A linha está interrompida entre ${y.transition - 1} e ${y.base}, e ${y.transition} é um ano de transição, com outra população. Referência: ${mark}, a substituição das gerações.`}
        breakLabel={breakLabel}
        caption={`Filhos que uma mulher teria ao ritmo de cada ano. ${y.last}: sem estado indicado (INE, via PORDATA). Até ${y.transition - 1} e desde ${y.base}, duas séries de população diferentes (secção ${sectionNumber('numero-de-2023')}); ${y.transition}, ano de transição, a oco. Fontes: INE via PORDATA; Eurostat (demo_find). Os valores estão na tabela «Nascimentos e ISF» do separador Dados.`}
        focusFrom={tfrFocusFrom}
        labels={tfrLabels}
        measure="Índice sintético de fecundidade"
        replacement={replacementTfr}
        replacementLabel={replacementLabel}
        rows={tfrRows}
        title={`Cada mulher teria menos de ${mark} filhos desde ${f.tfr.belowReplacementSince}`}
      />

      <div className={styles.articleBody}>
        <p>
          A longo prazo, a queda é maior. Em {y.first}, cada mulher teria mais de{' '}
          {formatCountWord(Math.floor(f.tfr.first))} filhos ({dec2(f.tfr.first)}). O ISF caiu abaixo
          de {mark}, o nível com que cada geração substitui a anterior, em{' '}
          {f.tfr.belowReplacementSince}, e chegou ao mínimo em {f.tfr.min.year}:{' '}
          {dec2(f.tfr.min.tfrIne)}. Desde {y.base}, anda entre {dec2(f.tfr.range[0])} e{' '}
          {dec2(f.tfr.range[1])}.
        </p>

        <aside aria-labelledby="outras-fontes" className={articleStyles.sideNote}>
          <h3 id="outras-fontes">Outras fontes, outros números</h3>
          <p>
            O{' '}
            <a href={natalidadeSources.owid.url} rel="noreferrer" target="_blank">
              Our World in Data
            </a>{' '}
            mostra para Portugal valores diferentes, sobretudo nos anos mais recentes. Usa as
            estimativas da ONU, que acabam em {owidLastYear} e são anteriores à revisão do INE. A
            ONU refaz as contas com um modelo próprio, igual para todos os países. Para comparar
            Portugal com outros países, é uma boa fonte. Para seguir Portugal ano a ano, usamos o
            INE e o Eurostat.
          </p>
        </aside>

        <h2 className={styles.sectionHeading} id="nao-batem-certo">
          {heading('nao-batem-certo')}
        </h2>
        <p>Se o ISF desce, como é que nascem mais bebés? Porque há mais mulheres.</p>
        <p>
          De 1 de janeiro de {y.base} a 1 de janeiro de {y.last}, as mulheres dos {f.ages.min} aos{' '}
          {f.ages.max} anos passaram de {int(f.women.janBase)} para {int(f.women.janLast)}: mais{' '}
          {pct1(f.women.pctJan)}, mais do que os nascimentos ({pct1(f.births.pctBaseToLast)}).
        </p>
      </div>

      <BirthsDecompositionChart
        caption="É uma conta, não uma explicação. Método de Das Gupta (ver Método). Fonte: cálculo próprio com dados do Eurostat. Os períodos que atravessam a quebra de série só estão na tabela «De onde vem a variação dos nascimentos» do separador Dados."
        description="Variação dos nascimentos entre dois anos, repartida em três efeitos."
        periods={periods}
        toggleLabel="Escolher o período"
      />

      <div className={styles.articleBody}>
        <p>
          Partimos os nascimentos em três peças: quantas mulheres há, as suas idades e as taxas de
          fecundidade em cada idade. De {y.base} para {y.age}, haver mais mulheres deu mais{' '}
          {int(main.womenEffect)} bebés e as idades mais {int(main.ageStructureEffect)}; as taxas
          tiraram {int(Math.abs(main.ratesEffect))}. Saldo: mais {int(main.change)}. Dito de outra
          forma: com as taxas de {y.base}, as mulheres de {y.age} teriam tido {int(cf.births)}{' '}
          bebés, mais {int(cf.gap)} do que os que nasceram.
        </p>
        <p>
          É uma conta, não uma explicação: diz de onde vem a diferença, não porque é que as taxas
          desceram. O adiamento já não explica a descida: a idade média ao primeiro filho está
          parada entre {dec1(f.firstChildAge.range[0])} e {dec1(f.firstChildAge.range[1])} anos
          desde {y.stableAge}. Para {y.last} ainda não há dados por idade.
        </p>

        <h2 className={styles.sectionHeading} id="numero-de-2023">
          {heading('numero-de-2023')}
        </h2>
      </div>

      <GuessQuiz
        actual={rev.before2023.revisedIne}
        answer={`${dec2(rev.before2023.revisedIne)}. Os bebés de ${rev.before2023.year} são os mesmos; mudou a contagem das mulheres.`}
        options={[
          { label: dec2(rev.before2023.before!), value: rev.before2023.before! },
          { label: dec2(rev.before2024.before!), value: rev.before2024.before! },
          { label: dec2(rev.before2023.revisedIne), value: rev.before2023.revisedIne },
        ]}
        question={`Em ${oldReadingYear} lia-se que, ao ritmo de ${rev.before2023.year}, cada mulher teria ${dec2(rev.before2023.before!)} filhos. Quanto vale hoje o ISF desse mesmo ano?`}
      />

      <div className={styles.articleBody}>
        <p>
          {dec2(rev.before2023.revisedIne)}. Não nasceu menos nenhum bebé: mudou a contagem das
          mulheres.
        </p>
        <p>
          A {revisionDay}, o INE publicou{' '}
          <a href={natalidadeSources.rtpRevisao.url} rel="noreferrer" target="_blank">
            novas estimativas de população
          </a>
          , feitas a partir de dados administrativos cruzados, e reviu os anos de {y.transition} a{' '}
          {y.age}. No fim de {rev.before2024.year}, o país tinha mais{' '}
          {popThousands(rev.pop2024Diff)} mil residentes do que se pensava (+
          {pct1(rev.pop2024Pct)}). A conta aponta para que a revisão tenha acrescentado pessoas em
          idade de ter filhos em maior proporção do que no resto da população; os dados não dizem de
          que nacionalidade. Com mais mulheres para os mesmos bebés, o ISF baixou.
        </p>
      </div>

      <TfrRevisionChart
        afterName={`depois (${shortDate})`}
        ariaDescription={revisionDescription}
        beforeName="antes da revisão"
        caption={`Antes: valores publicados pelo INE até ${revisionMonth} (${y.transition}: Eurostat, que ainda usa a população antiga). Depois: INE, série revista. ${y.last}: sem estado indicado (INE, via PORDATA). ${y.transition}, ano de transição: o ${dec2(rev.before2021.revisedIne)} do INE não é reprodutível com os dados do Eurostat. O valor de ${y.base} antes da revisão está por confirmar no INE. Fontes: INE (indicador 0008274 e Estimativas de População Residente 2024, cópias arquivadas; via PORDATA); Eurostat. Os valores estão nas tabelas «ISF antes e depois da revisão» e «População antes e depois da revisão» do separador Dados.`}
        description={`ISF de ${tfrRevision[0]!.year} a ${y.last}, antes e depois da revisão das estimativas de população de ${revisionDay}.`}
        domain={revisionAxis}
        footnote={`Nascimentos: iguais nas duas versões. População no fim de ${rev.before2023.year}: +${popThousands(rev.pop2023Diff)} mil; no fim de ${rev.before2024.year}: +${popThousands(rev.pop2024Diff)} mil.`}
        points={revisionPoints}
        scaleNote={`Escala de ${dec2(revisionAxis[0])} a ${dec2(revisionAxis[1])}: não começa em zero.`}
        title={`A revisão baixou o ISF de ${y.transition} a ${y.age}; os nascimentos não mudaram`}
      />

      <div className={styles.articleBody}>
        <p>
          A revisão quase apagou a recuperação. Na série antiga, o ISF subia de{' '}
          {dec2(rev.before2021.before!)} em {y.transition} para {dec2(rev.before2023.before!)} em{' '}
          {rev.before2023.year}; depois da revisão, a subida é de {dec2(rev.newRise)}. A descida do
          ISF desde {y.base} também assenta nestas estimativas novas: se o INE as voltar a rever, o
          valor muda.
        </p>
        <p>
          A lição: só se comparam valores do ISF da mesma série. O {dec2(f.tfr.preCovid)} de{' '}
          {y.preCovid}, por exemplo, vem das estimativas definitivas, que a revisão não tocou, e não
          se compara diretamente com os anos recentes. É por isso que este artigo compara a partir
          de {y.base}.
        </p>

        <h2 className={styles.sectionHeading} id="maes">
          {heading('maes')}
        </h2>
        <p>Quem são as mães dos bebés a mais?</p>
      </div>

      <ForeignMothersChart
        caption={`Nacionalidade da mãe no registo. Uma mãe naturalizada conta como portuguesa. «Nascida no estrangeiro» é outra classificação. Fonte: Eurostat (demo_faczc, demo_facbc, migr_pop1ctz). Os valores estão nas tabelas «Nascimentos por nacionalidade da mãe», «Mulheres de ${f.ages.min} a ${f.ages.max} anos por nacionalidade» e «Bebés e mulheres por nacionalidade» do separador Dados.`}
        countNote={motherCountNote}
        relationBreak="quebra de série (população revista)"
        relationLabels={relationLabels}
        relationNames={relationNames}
        relationNote={relationNote}
        relationPoints={relationPoints}
        labels={motherLabels}
        nameYear={Math.round((f.mothers.first.year + y.age) / 2)}
        rows={motherYears}
        lastShareYear={y.last}
        pointYears={sharePointYears}
        shareLegend={[
          'Mãe nascida no estrangeiro',
          'Mãe de nacionalidade estrangeira',
          `Estrangeiras nas mulheres de ${f.ages.min} a ${f.ages.max} anos (a 1 de janeiro)`,
        ]}
        shareNote={`Estrangeiras nas mulheres: série nova de população (${y.base}–${y.last}).`}
        women={womenShares}
        toggleLabel="Escolher a vista"
        viewLabels={{
          count: 'Bebés',
          share: 'Percentagem',
          relation: 'Comparação',
        }}
        ariaDescriptions={{
          count: mothersCountDescription,
          share: mothersShareDescription,
          relation: mothersRelationDescription,
        }}
        descriptions={{
          count: `Bebés nascidos em Portugal por nacionalidade da mãe, ${f.mothers.first.year}–${y.age}.`,
          share: `Bebés nascidos em Portugal por nacionalidade da mãe, ${f.mothers.first.year}–${y.age}.`,
          relation: `Parte dos bebés com mãe estrangeira e parte de estrangeiras nas mulheres de ${f.ages.min} a ${f.ages.max} anos, ${relationPoints[0]!.year}–${y.age}.`,
        }}
        titles={{
          count: `De ${y.transition} a ${y.age}, a parte dos bebés com mãe estrangeira quase duplicou`,
          share: `De ${y.transition} a ${y.age}, a parte dos bebés com mãe estrangeira quase duplicou`,
          relation: 'As mães estrangeiras têm mais bebés do que o seu peso entre as mulheres',
        }}
      />

      <div className={styles.articleBody}>
        <p>
          Em {y.age}, {pct1(f.mothers.last.motherForeignShare)} dos bebés tiveram mãe de
          nacionalidade estrangeira, quase o dobro de {y.transition} (
          {pct1(f.mothers.transition.motherForeignShare)}). O «um terço» dos títulos é,
          provavelmente, outra conta: mães nascidas no estrangeiro (
          {pct1(f.mothers.last.motherBornAbroadShare!)}). Entre elas há portuguesas: pelo menos{' '}
          {int(f.mothers.portugueseBornAbroad)} bebés tiveram mãe portuguesa nascida fora do país.
        </p>
        <p>
          De {y.base} para {y.age}, os bebés de mães portuguesas caíram{' '}
          {int(Math.abs(f.mothers.change.portuguese))} e os de mães estrangeiras subiram{' '}
          {int(f.mothers.change.foreign)}. As mulheres a mais também são estrangeiras: de 1 de
          janeiro de {y.base} a 1 de janeiro de {y.last}, passaram de{' '}
          {pct1(f.mothers.womenBase.foreignShare)} para {pct1(f.mothers.womenLast.foreignShare)} das
          mulheres dos {f.ages.min} aos {f.ages.max} anos, e as portuguesas diminuíram{' '}
          {int(f.mothers.portugueseWomenDrop)}.
        </p>
        <p>
          Têm as estrangeiras mais filhos? A vista «Comparação» mostra que as mães estrangeiras têm
          mais bebés do que o seu peso entre as mulheres, em parte porque são mais jovens. Isso não
          é o mesmo que ter mais filhos por mulher: não há ISF oficial por nacionalidade. Mais
          mulheres trazem mais bebés, não mais filhos por mulher.
        </p>

        <section aria-labelledby="summary-title" className={styles.summaryBox}>
          <h2 id="summary-title">Em resumo</h2>
          <ul>
            <li>
              Nascem mais bebés: {int(f.births.last)} em {y.last}, {pct1(f.births.pctBaseToLast)}{' '}
              mais do que em {y.base}, mas só {pct1(f.births.pctVsPreCovid)} mais do que em{' '}
              {y.preCovid}.
            </li>
            <li>
              Cada mulher teria menos filhos: o ISF desceu de {dec2(f.tfr.base)} em {y.base} para{' '}
              {dec2(f.tfr.age)} em {y.age} ({dec2(f.tfr.last)} em {y.last}, segundo o INE, via
              PORDATA). Até {y.age}, os bebés a mais vêm de haver mais mulheres em idade fértil,
              sobretudo estrangeiras.
            </li>
            <li>
              Para saber se se tem mais ou menos filhos, o número certo é o ISF, comparado dentro da
              mesma série: a revisão de {revisionMonth} baixou o de {rev.before2023.year} de{' '}
              {dec2(rev.before2023.before!)} para {dec2(rev.before2023.revisedIne)} sem mudar um
              nascimento. O porquê da descida fica fora destes dados.
            </li>
          </ul>
        </section>

        <TabNote slug={natalidadePost.slug} tab="metodo">
          Que números usámos, porque comparamos a partir de {y.base}, como repartimos a variação dos
          nascimentos e o que os dados não permitem dizer.
        </TabNote>
      </div>

      <SourceList byline={natalidadePost.byline} sources={natalidadeSourceList}>
        <p>Dados consultados a {consultedText}.</p>
      </SourceList>
    </>
  )
}
