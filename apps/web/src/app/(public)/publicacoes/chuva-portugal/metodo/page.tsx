import { mm, periodText } from '@/lib/chuva/chuva'
import { requireValue } from '@/lib/article/data'
import { formatCountWord, formatDecimal, formatInteger, formatList } from '@/lib/format'
import { articleTabMetadata } from '@/lib/social/metadata'

import styles from '../../../page.module.css'
import { chuvaPost, consultedText, drawFrom, figures, method, normalPeriod } from '../article-data'

export const metadata = articleTabMetadata(chuvaPost, 'metodo')

const f = figures
const n = f.normals
const normalsText = periodText(n.from, n.to)
/** Roma em 1991–2020: a estação (Collegio Romano) e o nome com a estação (Roma/Collegio Romano). */
const rome = requireValue(
  n.europe.find((row) => row.key === 'roma'),
  'Roma em 1991–2020',
)
const romeStation = rome.station.split('/')[1]
const romeName = rome.station

/** O texto do agradecimento e da citação, tal como a política de dados do ECA&D os pede (não traduzir). */
const ecadCredits = [
  'We acknowledge the data providers in the ECA&D project.',
  'Klein Tank, A.M.G. and Coauthors, 2002. Daily dataset of 20th-century surface air temperature and precipitation series for the European Climate Assessment. Int. J. of Climatol., 22, 1441-1453.',
  'Data and metadata available at https://www.ecad.eu',
]

export default function ChuvaMetodoPage() {
  const periods = f.noOverlap.map((period) => periodText(period.from, period.to))
  return (
    <div className={styles.articleBody}>
      <section aria-labelledby="method-title" className={styles.methodBox} id="metodo">
        <h2 id="method-title">Como fizemos isto</h2>
        <ul>
          <li>
            <strong>O continente.</strong> Usámos a precipitação média de Portugal continental
            calculada pelo IPMA: a série homogeneizada de {f.firstYear} a {normalPeriod.to}, feita
            com cerca de {method.seriesStations} estações, e, de {f.provisional.from} a {f.lastYear}
            , os valores dos boletins climatológicos mensais e anuais, que são provisórios e usam a
            rede atual (a série homogeneizada acaba em {f.homogeneous.to}). Em {normalPeriod.to}, o
            ano que as duas fontes têm em comum, o total do boletim anual ({mm(f.bulletin2020, 1)})
            é igual ao da série. A normal é a média de {normalPeriod.from} a {normalPeriod.to}. Como
            inclui {f.normalOverlap} dos {f.recentCount} anos de {periodText(drawFrom, f.lastYear)},
            comparamos também períodos sem anos em comum:{' '}
            {formatList([
              ...periods,
              `os ${f.before.to - f.before.from + 1} anos de ${periodText(f.before.from, f.before.to)}`,
            ])}
            .
          </li>
          <li>
            <strong>Tendências.</strong> Medimos a tendência com uma reta pelos totais anuais
            (mínimos quadrados), com intervalo de confiança a 95%, e confirmámo-la com o teste de
            Mann-Kendall e o declive de Sen, que dão a mesma conclusão. Repetimos o cálculo mudando
            o primeiro e o último ano. O intervalo assume que os anos são independentes; a reta é
            uma medida descritiva.
          </li>
          <li>
            <strong>Dias de chuva.</strong> Um dia de chuva é um dia com pelo menos{' '}
            {formatInteger(f.thresholdMm)} mm, a convenção da Organização Meteorológica Mundial que
            o IPMA usa nas normais. Não encontrámos uma série observada de dias de chuva para o
            continente nem, depois de {f.cities.dailyEnd}, para as{' '}
            {formatCountWord(f.cities.count, { feminine: true })} cidades. Os boletins do IPMA dão a
            quantidade, não os dias. O DataClima do IPMA tem um indicador de dias de chuva, mas é
            modelado (modelo WRF alimentado pela reanálise ERA5,{' '}
            {periodText(method.dataClima.from, method.dataClima.to)}) e agregado por concelho,
            distrito ou região; a vista das estações do DataClima não a conseguimos verificar. O
            E-OBS (Copernicus) é uma grelha interpolada, não uma série de estação. Para as cidades,
            usámos as normais {periodText(normalPeriod.from, normalPeriod.to)} do IPMA e as séries
            diárias que o IPMA cedeu à base europeia ECA&amp;D, que acabam em {f.cities.dailyEnd}{' '}
            (Lisboa, em {method.lisbonDailyEnd}). Um ano só conta se tiver pelo menos{' '}
            {method.minValidDays} dias válidos. Por isso não mostramos dias de chuva por cidade nos
            últimos anos: para os ter, o caminho é pedir os dados ao IPMA.
          </li>
          <li>
            <strong>As normais das cidades.</strong> As normais{' '}
            {periodText(normalPeriod.from, normalPeriod.to)} das{' '}
            {formatCountWord(f.cities.count, { feminine: true })} cidades são, segundo as fichas do
            IPMA, «séries híbridas»: dados observados (estações clássicas e automáticas) completados
            com dados modelados com o modelo WRF. Não encontrámos que parte de cada série é
            modelada. O calendário da chuva (secção 4) vem destas normais, e não de observações
            puras.
          </li>
          <li>
            <strong>ERA5.</strong> Testámos a reanálise ERA5, um modelo, para preencher a falta de
            dias de chuva e rejeitámo-la: conta dias de chuva a mais nas capitais, e cada vez mais.
            Nenhum número do artigo vem diretamente do ERA5. Mas as normais das cidades incluem
            dados do modelo WRF, que o IPMA diz, no DataClima, alimentar com o ERA5; a ficha das
            normais não diz com que dados.
          </li>
          <li>
            <strong>As cidades.</strong> A mesma cidade pode ter estações diferentes conforme a
            fonte: no Porto, Pedras Rubras (normais e série diária) e Serra do Pilar (série mensal,
            até {f.cities.portoMonthlyEnd}); em Coimbra, Bencanta (normais) e Geofísico (séries).
            Não as comparamos como se fossem a mesma estação. Em Lisboa, as tendências começam em{' '}
            {method.lisbonGaugeMoved}, quando o pluviómetro desceu de uma torre para o nível do
            solo; em {method.lisbonGaugeMovedAgain} mudou outra vez de posição.
          </li>
          <li>
            <strong>As capitais.</strong> Uma estação por cidade, do ECA&amp;D, com dados dos
            serviços meteorológicos de cada país e o mesmo controlo de qualidade. Lisboa é o
            Instituto Geofísico, Londres é Heathrow, Paris é Orly e Amesterdão é Schiphol. Em{' '}
            {f.capitals.period.replace('-', '–')} e {f.capitals.recentPeriod.replace('-', '–')},
            Roma e Atenas ficam de fora por falta de série completa recente (Roma entra em{' '}
            {normalsText}, com o {romeStation}), e Bruxelas por não ter série de precipitação no
            ECA&amp;D; Dublin só entra em {f.capitals.recentPeriod.replace('-', '–')}. Em{' '}
            {f.capitals.recentPeriod.replace('-', '–')}, Lisboa não está no ECA&amp;D: usámos a soma
            dos valores mensais dos boletins do IPMA, de três estações (
            {method.lisbonBulletinStations}), e não há dias de chuva.
          </li>
          <li>
            <strong>As cidades portuguesas ao lado das capitais ({normalsText}).</strong> No
            terceiro gráfico, tudo é de {n.from} a {n.to}: as normais do IPMA para{' '}
            {n.portugal.length} capitais de distrito e das regiões autónomas (
            {formatList(n.missing)} não têm normal publicada, e não as estimámos) e as médias de{' '}
            {n.europe.length} capitais europeias calculadas das séries diárias do ECA&amp;D (com{' '}
            {romeName}), com a mesma regra de anos completos (
            {formatList(
              n.shortCapitals.map((row) => `${row.name} com ${formatInteger(row.years)} anos`),
            )}
            ; {formatList(n.excludedCapitals)} fica de fora). São tipos de dados diferentes: as
            normais de {n.hybridCount} das {n.portugal.length} cidades são séries híbridas, com o
            modelo WRF; as capitais são observações. Em Lisboa, as duas fontes ficam perto:{' '}
            {mm(n.lisbon.mm, 1)} e {formatDecimal(n.lisbon.rainDays)} dias na normal do IPMA,{' '}
            {mm(n.lisbonEcad.mm, 1)} e {formatDecimal(n.lisbonEcad.rainDays)} dias no ECA&amp;D (
            {periodText(n.lisbonEcad.from, n.lisbonEcad.to)}). A chuva por dia de chuva é o total do
            ano a dividir pelos dias com pelo menos {formatInteger(f.thresholdMm)} mm, igual para
            todos.
          </li>
          <li>
            <strong>O que não dizemos.</strong> Estes números mostram quanto choveu, não porquê:
            nada aqui atribui a descida de longo prazo, ou os anos secos recentes, às alterações
            climáticas. Também não dizemos que a chuva ficou mais intensa ou mais concentrada, nem
            que choveu em menos dias no país todo.
          </li>
          <li>
            <strong>Créditos dos dados.</strong> Séries diárias do ECA&amp;D, citadas como a
            política de dados do ECA&amp;D pede:
            <blockquote lang="en">
              {ecadCredits.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </blockquote>
            Uso não comercial, de investigação e educação, nos termos da política de dados do
            ECA&amp;D.
          </li>
          <li>
            <strong>Código:</strong> <code>scripts/build-chuva-portugal.py</code>. Fontes
            consultadas a {consultedText}.
          </li>
        </ul>
      </section>
    </div>
  )
}
