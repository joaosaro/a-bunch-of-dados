import { HeroCounter } from '@/components/article/HeroCounter'
import { SourceList } from '@/components/article/SourceList'
import { mm, oneIn, periodText, signedWhole, wholePct } from '@/lib/chuva/chuva'
import {
  formatCountWord,
  formatDecimal,
  formatInteger,
  formatList,
  formatOrdinalWord,
} from '@/lib/format'
import { articleMetadata } from '@/lib/social/metadata'
import { pct } from '@/lib/charts/create-annual-rain-chart'

import styles from '../../page.module.css'
import {
  chuvaPost,
  chuvaSources,
  consultedText,
  drawFrom,
  figures,
  normalPeriod,
  press,
  recentDryExamples,
  topCount,
  method,
  decadeFacts,
} from './article-data'
import {
  capitalsRain,
  capitalsRainGuide,
  capitalsRainText,
  longRainDecades,
  longRainYears,
  normalLabel,
  pctFigures,
  longRainText,
  rainCalendar,
  rainCalendarText,
  rainYearBars,
  rainYearBarsText,
  trendGroups,
  trendWindowsText,
} from './chart-text'
import {
  CapitalsRainChart,
  LongRainChart,
  RainCalendarChart,
  RainYearBarsChart,
  TrendWindowsChart,
} from './ChuvaCharts'
import { beforeYears, decadeText, first30Text, longWord, oldText, whole, word } from './text'

export const metadata = articleMetadata(chuvaPost)

const f = figures
const n = f.normals
const droughtSource = chuvaSources[7]
const quoteSource = chuvaSources[8]
/** «um quarto» a partir de 4 (quantas vezes uma coisa cabe na outra). */
function fractionName(times: number) {
  const names: Record<number, string> = {
    2: 'metade',
    3: 'um terço',
    4: 'um quarto',
    5: 'um quinto',
  }
  return names[times] ?? `1/${times}`
}
/** «duas janelas», «cinco descem». */
const feminine = (value: number) => formatCountWord(value, { feminine: true })
const sections = [
  { id: 'chove-cada-vez-menos', title: 'Chove cada vez menos?' },
  { id: 'antes-de-2000', title: `E antes de ${drawFrom}?` },
  { id: 'lisboa-ou-londres', title: 'Lisboa ou Londres?' },
  { id: 'onde-e-quando-chove', title: 'Onde e quando chove?' },
  { id: 'tendencia-periodo-a-periodo', title: 'A tendência, período a período' },
  { id: 'entao-chove-cada-vez-menos', title: 'Então, chove cada vez menos?' },
] as const
const heading = (index: number) => {
  const section = sections[index]!
  return (
    <h2 className={styles.sectionHeading} id={section.id}>
      {index + 1}. {section.title}
    </h2>
  )
}

/** O artigo: seis secções, cada uma com a pergunta, o gráfico logo a seguir e o texto que o explica. */
export default function ChuvaPortugalPage() {
  const [dryA, dryB] = recentDryExamples
  const faroJuly = f.cities.faroJuly

  return (
    <>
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
        {heading(0)}
        <p>
          «Chove cada vez menos.» Ouve-se em cada seca: em {press.drought},{' '}
          <a href={droughtSource.url} rel="noreferrer" target="_blank">
            o Diário de Notícias (DN) escrevia
          </a>{' '}
          que o Instituto Português do Mar e da Atmosfera (IPMA) alertava para secas mais longas e
          mais abrangentes. Aqui, olhamos só para a chuva: desde {drawFrom}, a quantidade que cai em
          Portugal continental tem mesmo descido?
        </p>
      </div>
      <RainYearBarsChart {...rainYearBars} text={rainYearBarsText} />
      <div className={styles.articleBody}>
        <p>
          A ideia de uma descida percebe-se: {dryA} e {dryB}, ainda recentes, estão entre os anos
          mais secos desde {f.firstYear}.
        </p>
        <p>
          Mas não se vê uma descida: a chuva sobe e desce. Repara em {f.min.year} e {f.max.year}, o
          ano mais seco e o mais chuvoso do gráfico: entre os dois, a chuva mais do que duplica. Em
          média, desde {drawFrom}, choveu {pct(pctFigures.meanRecent)} de um ano normal, a média de{' '}
          {normalPeriod.from} a {normalPeriod.to} ({mm(f.normal.mean)}; cada milímetro é um litro
          por metro quadrado). Mas esses dois períodos partilham {f.normalOverlap} anos. Sem anos em
          comum: {pct(pctFigures.noOverlap[0]!.pct)} de um ano normal em{' '}
          {periodText(pctFigures.noOverlap[0]!.from, pctFigures.noOverlap[0]!.to)},{' '}
          {pct(pctFigures.noOverlap[1]!.pct)} em{' '}
          {periodText(pctFigures.noOverlap[1]!.from, pctFigures.noOverlap[1]!.to)} e{' '}
          {pct(pctFigures.noOverlap[2]!.pct)} em{' '}
          {periodText(pctFigures.noOverlap[2]!.from, pctFigures.noOverlap[2]!.to)}, este ainda
          provisório.
        </p>
      </div>

      <HeroCounter
        fractionDigits={0}
        label="quanto muda a chuva, num ano típico, de um ano para o seguinte, em % de um ano normal"
        suffix="%"
        value={Math.round(pctFigures.medianChange)}
      />

      <div className={styles.articleBody}>
        <p>
          Num ano típico, a chuva muda de um ano para o seguinte o equivalente a{' '}
          {pct(pctFigures.medianChange)} de um ano normal. A reta de tendência do gráfico (a que
          melhor acompanha os {f.recentCount} anos) desce, entre {drawFrom} e {f.lastYear}, cerca de{' '}
          {pct(Math.abs(pctFigures.recent.fitted))} de um ano normal:{' '}
          {fractionName(Math.round(pctFigures.medianChange / Math.abs(pctFigures.recent.fitted)))}{' '}
          do que muda de um ano para o outro. E a faixa à volta da reta mostra a incerteza: inclui
          tanto descidas como subidas, por isso a tendência não se distingue de zero. Não quer dizer
          que tenha ficado igual: {f.recentCount} anos tão irregulares não excluem uma descida, mas
          também não a mostram.
        </p>
        <p>
          Comparado com os {beforeYears} anos anteriores, de {f.before.from} a {f.before.to}, choveu{' '}
          {wholePct(f.belowBefore)} menos desde {drawFrom}.
        </p>
        <p>Se desde {drawFrom} não se vê descida, de onde vem a ideia?</p>
      </div>
      <div className={styles.articleBody}>
        {heading(1)}
        <p>Recua até {f.firstYear}. Desde quando chove menos?</p>
      </div>
      <LongRainChart
        decades={longRainDecades}
        normalLabel={normalLabel}
        text={longRainText}
        years={longRainYears}
      />
      <div className={styles.articleBody}>
        <p>
          Os anos {decadeFacts.wettest} foram a década mais chuvosa da série, e os anos{' '}
          {decadeFacts.wettest + 10} ainda estavam ao nível das décadas anteriores. A partir dos
          anos {decadeFacts.firstBelow}, nenhuma voltou lá, e desde os anos {drawFrom} as décadas
          quase não mexem ({periodText(decadeFacts.last.from, decadeFacts.last.to)} ainda está
          incompleto e é provisório). Em média, desde {drawFrom} chove {wholePct(f.belowOld)} menos
          do que em {oldText}.
        </p>
        <p>
          No separador «Anos», os {word(topCount)} anos mais secos desde {f.firstYear} têm o ano
          escrito. {word(f.driestInRecent, true)} são deste século:{' '}
          {formatList(f.recentDriest.map((row) => String(row.year)))}. Se os anos secos caíssem ao
          acaso, seriam cerca de {word(Math.round(f.expectedByChance))}. E a reta de {f.firstYear} a{' '}
          {f.lastYear} desce cerca de {pct(Math.abs(pctFigures.long.slope))} de um ano normal por
          década, quase o mesmo ritmo da reta desde {drawFrom}. A diferença está na margem de
          incerteza: com {f.years} anos, fica toda do lado da descida; com {f.recentCount}, inclui
          também subidas. Em {f.recentCount} anos, uma descida a este ritmo não se conseguiria ver
          com segurança.
        </p>
      </div>

      <div className={styles.articleBody}>
        {heading(2)}
        <p>
          Agora, a Europa e o resto do país. A imagem é conhecida: Lisboa seca e soalheira, Londres
          sempre de guarda-chuva na mão. Num ano normal, onde cai mais chuva, e em quantos dias?
        </p>
      </div>
      <CapitalsRainChart guide={capitalsRainGuide} options={capitalsRain} text={capitalsRainText} />
      <div className={styles.articleBody}>
        <p>
          Num ano normal, {n.lisbon.name} recebe {mm(n.lisbon.mm)} de chuva, contra{' '}
          {formatInteger(n.london.mm)} em {n.london.name}. Paris e Berlim também ficam atrás; das
          capitais europeias, só {n.aboveLisbon[0]!.name} recebe mais. Mas o guarda-chuva tem razão:
          contando como dia de chuva um dia com pelo menos {formatInteger(f.thresholdMm)} mm,{' '}
          {n.lisbon.name} tem {formatInteger(n.lisbon.rainDays)} dias de chuva por ano,{' '}
          {oneIn(f.cities.lisbonYear.pctRainDays)}; {n.london.name},{' '}
          {formatInteger(n.london.rainDays)}, cerca de {oneIn(n.londonPctDays)}.
        </p>
        <p>
          Marca a caixa por baixo do gráfico para ver as outras cidades portuguesas. Entre as{' '}
          {n.portugal.length}, {n.lisbon.name} fica a meio:{' '}
          {formatOrdinalWord(n.lisbonMmRank, { feminine: true })} de {n.portugal.length} em chuva e{' '}
          {formatOrdinalWord(n.lisbonDaysRank, { feminine: true })} em dias.{' '}
          {word(n.moreMmThanLondon, true)} das {n.portugal.length} recebem mais chuva do que{' '}
          {n.london.name}, mas só Braga e as {formatCountWord(n.azores.length, { feminine: true })}{' '}
          cidades dos Açores têm mais dias de chuva. E todas recebem mais chuva por dia de chuva do
          que as capitais europeias, com uma exceção: {n.perRainDayExceptions[0]!.name}, que fica a
          meio das cidades portuguesas.
        </p>
      </div>

      <div className={styles.articleBody}>
        {heading(3)}
        <p>
          Dentro do país, o calendário da chuva muda muito de cidade para cidade. Num julho normal,
          em quantos dias chove em Faro?
        </p>
      </div>
      <RainCalendarChart {...rainCalendar} text={rainCalendarText} />
      <div className={styles.articleBody}>
        <p>
          Num julho normal, chove em Faro em {formatDecimal(faroJuly.rainDays)} dias: um dia de
          chuva a cada {word(Math.round(1 / faroJuly.rainDays))} julhos. No Porto, em{' '}
          {formatInteger(f.cities.portoJuly.rainDays)}. No ano todo, chove em{' '}
          {formatInteger(f.cities.portoYear.rainDays)} dias no Porto (
          {wholePct(f.cities.portoYear.pctRainDays / 100)} dos dias) e em{' '}
          {formatInteger(f.cities.faroYear.rainDays)} em Faro (
          {wholePct(f.cities.faroYear.pctRainDays / 100)}). São normais do IPMA: médias de{' '}
          {normalPeriod.from} a {normalPeriod.to}, em séries que juntam observações e um modelo
          meteorológico.
        </p>
      </div>

      <div className={styles.articleBody}>
        <p>
          Terá chovido em menos dias nos últimos anos? Com o que encontrámos, não se consegue dizer.
          Para o continente, não encontrámos uma série observada de dias de chuva: os boletins do
          IPMA dão a quantidade, não os dias. E as séries diárias observadas que encontrámos para as
          cidades portuguesas acabam em {f.cities.dailyEnd} (a de Lisboa,{' '}
          {method.lisbonDailyEndShort}).
        </p>
      </div>
      <div className={styles.articleBody}>
        {heading(4)}
        <p>
          Em {press.quote}, o físico e especialista em alterações climáticas Filipe Duarte Santos{' '}
          <a href={quoteSource.url} rel="noreferrer" target="_blank">
            disse ao DN
          </a>{' '}
          que, no último meio século, «Portugal perdeu cerca de {press.quoteMm} mm da sua
          precipitação anual». A resposta muda com os anos que se contam. Uma reta desde{' '}
          {f.since1961.from} desce {whole(f.since1961.slopePerDecade)} mm por década, cerca de{' '}
          {mm(Math.round(Math.abs(f.since1961.fittedChange) / 10) * 10)} entre {f.since1961.from} e{' '}
          {f.since1961.to}, mas {f.since1961.from} cai na década mais chuvosa da série. Nos{' '}
          {f.fiftyYears.n} anos até {f.fiftyYears.to}, desce {whole(f.fiftyYears.slopePerDecade)} mm
          por década, cerca de {mm(Math.abs(f.fiftyYears.fittedChange))} no total. A margem de
          incerteza (de menos {whole(f.fiftyYears.ci95Low)} a mais {whole(f.fiftyYears.ci95High)} mm
          por década) inclui tanto zero como os {mm(press.quoteMm)} de Santos (
          {formatInteger(f.quotePerDecade)} mm por década). Os dados não o desmentem, mas também não
          o confirmam com segurança.
        </p>
      </div>

      <TrendWindowsChart groups={trendGroups} text={trendWindowsText} />

      <div className={styles.articleBody}>
        <p>
          Desde {drawFrom}, a reta desce {whole(f.trend.slopePerDecade)} mm por década (os{' '}
          {pct(Math.abs(pctFigures.recent.slope))} por década do primeiro gráfico), mas a margem de
          incerteza (o intervalo de confiança a 95%) vai de menos {whole(f.trend.ci95Low)} a mais{' '}
          {whole(f.trend.ci95High)} mm por década: tanto pode descer muito como subir. Basta começar
          em {drawFrom + 1} em vez de {drawFrom} para a reta passar a subir{' '}
          {whole(f.from2001.slopePerDecade)} mm por década. E só com a série homogeneizada, que
          acaba em {f.homogeneous.to}, desce {whole(f.homogeneous.slopePerDecade)} mm por década: o
          que a aproxima dos {signedWhole(f.trend.slopePerDecade)} é sobretudo {f.lastYear}, um ano
          muito chuvoso e ainda provisório. Das {feminine(f.windows.sinceDraw.length)} janelas desde{' '}
          {drawFrom} que calculámos, {feminine(f.sinceDrawDown)} descem e {feminine(f.sinceDrawUp)}{' '}
          sobem, e nenhuma se distingue de zero.
        </p>
      </div>

      <div className={styles.articleBody}>
        {heading(5)}
        <p>
          Desde {drawFrom}, não se vê descida: a chuva oscila à volta da normal, e nenhuma das
          tendências medidas desde {drawFrom} se distingue de zero. Comparado com antes de{' '}
          {f.old.to}, sim: chove menos, e {word(f.driestInRecent)} dos {word(topCount)} anos mais
          secos desde {f.firstYear} são deste século.
        </p>
        <p>
          E desde quando? Depois do pico dos {decadeText.peak}, a década mais chuvosa da série, cada
          década teve menos chuva do que a anterior, até aos {decadeText.lowest}. Mas os{' '}
          {decadeText.afterPeak} ainda estavam ao nível de {first30Text}: a chuva só ficou abaixo do
          que era antes a partir dos {decadeText.firstBelow}. Desde os {decadeText.lowest}, as
          décadas quase não mexem.
        </p>
        <p>
          Estes números dizem quanto choveu, não porquê. {longWord(f.recentCount, true)} anos são
          pouco para separar uma tendência das oscilações naturais, e não usámos estudos que
          atribuam causas.
        </p>
        <p>
          Da próxima vez que um ano seco parecer a prova de que chove cada vez menos, ou um ano
          chuvoso a prova do contrário, lembra-te: um ano, sozinho, diz pouco.
        </p>
      </div>

      <section aria-labelledby="summary-title" className={styles.summaryBox}>
        <h2 id="summary-title">Em resumo</h2>
        <ul>
          <li>
            Desde {drawFrom}, a chuva em Portugal continental oscila sem rumo visível: a tendência
            não se distingue de zero, e em média choveu {pct(pctFigures.meanRecent)} de um ano
            normal (a média de {periodText(normalPeriod.from, normalPeriod.to)}, que partilha{' '}
            {f.normalOverlap} anos com este período).
          </li>
          <li>
            Comparado com {oldText}, chove {wholePct(f.belowOld)} menos, e {word(f.driestInRecent)}{' '}
            dos {word(topCount)} anos mais secos desde {f.firstYear} são deste século. A descida
            veio depois do pico dos {decadeText.peak}, década a década, até aos {decadeText.lowest}.
          </li>
          <li>
            Num ano normal ({periodText(n.from, n.to)}), {n.lisbon.name} recebe mais chuva do que{' '}
            {n.london.name}, Paris ou Berlim, mas em muito menos dias; e as cidades portuguesas
            recebem mais chuva por dia de chuva do que as capitais europeias, exceto{' '}
            {n.perRainDayExceptions[0]!.name}.
          </li>
        </ul>
      </section>

      <SourceList byline={chuvaPost.byline} sources={chuvaSources}>
        <p>Consultadas a {consultedText}.</p>
      </SourceList>
    </>
  )
}
