import { articleTabMetadata } from '@/lib/social/metadata'

import { percentilesPost } from '../article-data'
import styles from '../../../page.module.css'

export const metadata = articleTabMetadata(percentilesPost, 'metodo')

export default function PercentisSalariosRendimentoMetodoPage() {
  return (
    <div className={styles.articleBody}>
      <h2 id="inflacao-por-grupo">A inflação por grupo de rendimento</h2>
      <p>
        O INE não publica a inflação por grupo de rendimento. A estimativa da secção 4 do artigo é nossa, feita com
        dados oficiais.
      </p>

      <h3>As fontes</h3>
      <ul>
        <li>
          <strong>O que cada grupo compra:</strong> o Inquérito às Despesas das Famílias
          do INE, publicado pelo Eurostat por quinto de rendimento por adulto
          equivalente (<code>hbs_str_t223</code>). Usámos as cinco edições disponíveis,
          com anos de referência de 1999 a 2020.
        </li>
        <li>
          <strong>Quanto subiu cada preço:</strong> o IHPC de Portugal por categoria de
          despesa, média anual (Eurostat, <code>prc_hicp_aind</code>).
        </li>
      </ul>

      <h3>Como calculámos</h3>
      <ol>
        <li>
          Para cada grupo, calculámos o peso de 15 categorias de despesa no seu
          orçamento, sem a renda imputada a quem vive em casa própria, que o IHPC também
          exclui.
        </li>
        <li>
          Em cada ano, a inflação do grupo é a média da subida de preço de cada
          categoria, ponderada pelo peso que essa categoria tem no seu cabaz. Usámos o
          inquérito mais recente anterior a esse ano.
        </li>
        <li>
          Encadeámos os anos para obter um índice de preços por grupo e usámo-lo, em vez
          do IHPC médio, para converter o rendimento em euros de 2024.
        </li>
        <li>
          Como referência, calculámos a média dos cinco grupos: em cada ano, a média
          simples da subida de preços dos cinco cabazes.
        </li>
      </ol>

      <h3>Limites</h3>
      <ul>
        <li>
          <strong>O cabaz fica fixo entre inquéritos</strong>, cerca de cinco anos. Se as
          famílias trocam um produto que encareceu por outro mais barato, a estimativa
          não o capta.
        </li>
        <li>
          <strong>Só há 15 categorias.</strong> Dentro de cada uma, assumimos que todos os
          grupos pagam a mesma subida de preço. Não captamos, por exemplo, a escolha de
          marcas mais baratas. Este efeito pode ir num sentido ou no outro.
        </li>
        <li>
          <strong>O inquérito de 2020 decorreu durante a pandemia</strong>, com
          restaurantes e viagens fora do normal, e é usado para 2021–2024. Esse inquérito
          também não separa a renda da energia dentro da habitação: usámos a divisão de
          2015 de cada grupo.
        </li>
        <li>
          <strong>Os juros do crédito à habitação não entram</strong>, nem no IHPC nem
          aqui. Em 2023, quando subiram muito, pesaram em quem tinha crédito à habitação,
          mais frequente nos grupos do meio e de cima. Incluí-los aumentaria a inflação
          desses grupos: este limite joga a favor da conclusão desta secção.
        </li>
        <li>
          <strong>Grupos de 20%, não percentis.</strong> O P10 usa a inflação do P0–P20,
          o P50 a do P40–P60 e o P90 a do P80–P100.
        </li>
        <li>
          <strong>As diferenças de um só ano são pequenas</strong>: entre os dois grupos
          extremos, nunca passam de 0,8 p.p., num sentido ou no outro, e são demasiado
          pequenas para tirar conclusões ano a ano. Só o efeito acumulado, de cerca de 5
          p.p., é informativo.
        </li>
      </ul>

      <h3>Como se compara com outros estudos</h3>
      <p>
        O método é semelhante ao do Bruegel, na sua base de dados sobre desigualdade na
        inflação, e ao do CaixaBank Research, que o aplicou a Portugal com o IPC do INE e
        o cabaz de 2015. Para 2020, o CaixaBank estimou uma inflação
        de 0,3% para as famílias com menos rendimento e de −0,1% para as com mais; a
        nossa estimativa dá 0,2% e −0,5%. A direção e a ordem de grandeza coincidem.
        A comparação limita-se a um ano, mas é consistente: estes números servem para a
        direção e a dimensão aproximada do efeito, não para as décimas.
      </p>

      <h2 id="metodologia">Metodologia</h2>
      <p>
        <strong>Salários.</strong> P10 a P90 do ganho mensal, quadro 33 da série
        retrospetiva 2014–2024 dos <em>Quadros de Pessoal</em> (DGCP/MTSSS). Os valores
        reais usam o IPC total de outubro, no continente (INE), o mês de referência dos
        ganhos: valor nominal × IPC de outubro de 2024 / IPC de outubro do ano. O número de
        trabalhadores abrangidos vem do mesmo quadro 33. A percentagem com remuneração base igual
        ao salário mínimo (20,4% em 2024) vem do quadro 21, que também indica o SMN em vigor em
        outubro. A média do ganho por decil antes de 2014 vem da série retrospetiva 2002–2014.
      </p>
      <p>
        <strong>Famílias.</strong> P10 a P90 do rendimento monetário
        disponível equivalente (Eurostat, <code>ilc_di01</code>). Os valores reais usam
        a média anual do Índice Harmonizado de Preços no Consumidor de Portugal
        (Eurostat, <code>prc_hicp_aind</code>), o índice que o Eurostat usa para estes
        rendimentos, aplicado ao ano do rendimento: valor nominal × IHPC de 2024 / IHPC
        do ano anterior ao inquérito. Os preços subiram 49,3% entre 2003 e 2024. Os
        valores de 2000 e 2001 vêm do Painel Europeu de Agregados Domésticos Privados
        (ECHP) e não são diretamente comparáveis com o EU-SILC; o índice começa em 2004.
        No inquérito de 2025, o INE passou a integrar mais dados administrativos (IRS e
        Segurança Social); o Eurostat não assinala quebra de série, mas tratamos esse ano
        com cautela.
      </p>
      <p>
        <strong>Limitações.</strong> Mudanças na composição do emprego e da população
        também movem os percentis: o P10 de um ano não é a mesma pessoa que o P10 do
        ano seguinte. Os <em>Quadros de Pessoal</em> de 2025 ainda não foram publicados.
      </p>
    </div>
  )
}
