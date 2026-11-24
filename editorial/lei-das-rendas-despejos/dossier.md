# Dossier: Lei das rendas, parte 2 — os despejos
formato: dossier v1 · área: economia e justiça · preparado em: 2026-11-23 · revisto em: 2026-11-23 (correções das revisões 1, 2 e 3; ver ressalvas «Correções da revisão 1», «Correções da revisão 2» e «Correções da revisão 3») · por: analista-dados-economia

Etapa 1 do artigo `lei-das-rendas-despejos`. Dados e código nos caminhos do repositório (secção 8). Todas as contas
foram feitas em `scripts/build-lei-das-rendas-despejos.py`. Os valores derivados estão no objeto `derived` de
`evictions-data.ts`.

## 1. Pergunta do leitor
Quantos despejos há em Portugal e quanto tempo demoram, no balcão (BNA desde 2013, BAS desde fevereiro de 2024) e nos
tribunais?

Ângulos alternativos: o motivo dos despejos mudou (a falta de pagamento pesa cada vez menos no balcão e a oposição à
renovação cada vez mais; A3); a fase judicial do procedimento especial e o efeito da pandemia (A4); acórdãos (ângulo C
da pauta, fora por decisão do editor).

## 2. Equívocos
| ID | Crença comum | Prova de que é comum | Veredito | Números | Nota |
|---|---|---|---|---|---|
| E1 | O balcão torna o despejo rápido | É a razão de ser do procedimento: «de modo que a desocupação do imóvel fosse realizada de forma célere e eficaz» (DGAJ, a resumir a Lei 31/2012; F7, p. 2). O acordo PSD–Chega promete despejo «rápido e eficaz» (RTP, 30/09/2026; N56, F25; parte 1, N89) e a PL 103/XVII volta a simplificar o procedimento (parte 1, N88) | **Incompleto** | N31, N32, N9, N11, N34, N36, N52 | O balcão não é rápido, e os dados não provam que seja claramente mais rápido do que o tribunal. Em 2014–2017, a média do pedido ao título de desocupação foi de 5,2 a 7,0 meses (2,7–4,0 sem oposição; 6,9–10,6 com oposição), e o título ainda não é a entrega da casa. O IGFEJ dá uma média de 293 dias (9,6 meses) do pedido ao fim do procedimento. Em 2014–2017, 34% a 45% dos pedidos foram recusados definitivamente. **Rapidez relativa incerta:** a única comparação feita com a mesma extração (DGAJ, 2016–2017; N52) dá 7,0 e 6,25 meses no balcão (pedido → título) contra 7,23 e 8,36 em tribunal (entrada → decisão final): 0,2 e 2,1 meses de diferença, e a DGAJ avisa que não conseguiu separar os casos com contestação nem saber quando a casa foi entregue. Só contra a série da PORDATA (12 e 10 meses nesses anos; N34) o balcão parece claramente mais rápido. As duas séries oficiais de tribunal divergem (ressalva «Duas medidas de duração») |
| E2 | Em Portugal é praticamente impossível despejar | Associação Lisbonense de Proprietários: os processos em tribunal «demoram três, quatro e cinco anos» (DN, 26/02/2024; F10). Senhorios falam em esperas de «dois ou três anos» (CNN, 12/05/2026; F8). **Cuidado:** o «praticamente impossível» da Renascença (15/11/2024; F17) é de uma advogada sobre despejar inquilinos por terem cometido crimes (caso de Loures), não sobre despejar quem não paga. Não serve de prova | **Falso** | N13, N20, N22, N34, N37 | Em 2025 houve 1 393 desocupações pelo balcão e cerca de 2 350 ações de despejo findas em tribunal. A duração média das ações em tribunal foi de 11 meses de 2021 a 2024 e de 12 em 2025, da entrada à sentença da 1.ª instância. A cauda da distribuição em tribunal não é publicada: casos de 3–5 anos podem existir, mas não são a média |
| E3 | Os despejos dispararam | idealista: «Despejos de inquilinos em casas arrendadas disparam mais de 40%» (2026; F14). DN/Dinheiro Vivo: «Pedidos de despejo aumentam 17%» (26/02/2024; F10). ECO: «Senhorios despejam 130 inquilinos por mês» (18/08/2025; F18) | **Enganador** | N42, N43, N44, N22, N1, N6, N13 | Cada título compara um ano com o anterior. Em 2025 os pedidos no balcão (2 530) ficaram 45% abaixo de 2015 e 18–22% abaixo de 2019, e só 2,1% acima de 2024. As desocupações subiram 37,5% em 2025, mas a partir de um valor baixo em 2024, que coincide com a passagem para o BAS (sem causa demonstrada), e ficaram 28% abaixo dos títulos de 2016 (medidas que podem não ser iguais; N13). As ações findas em tribunal andam entre cerca de 2 200 e 2 650 por ano desde 2021 (1 805 em 2020). O que sobe são as ações pendentes em tribunal, desde 2022: 2 367 (2021), 2 306 (2022), 2 452, 2 561, 2 670 (2025), +16% de 2022 a 2025 |

## 3. Achados
- **A1 (principal):** Despejar demora, em média, cerca de 10 meses pelo balcão e cerca de um ano em tribunal, e nenhum
  dos números conta o mesmo percurso. No balcão, o IGFEJ dá 293 dias (9,6 meses) do pedido ao fim do procedimento,
  desocupação incluída (média citada pelo DN como do BAS, sem período; o mesmo artigo conta registos de 2013 a julho de
  2026, mas não diz que a média os cubra; se cobrir, pode misturar BNA e BAS, o que é inferência nossa; se for só do BAS,
  só conta procedimentos já extintos, o que a puxa para baixo; acaba na desocupação ou noutro motivo de extinção; N32).
  Em tribunal, a média foi de 11 meses em 2021–2024 e de 12 em 2025, só até à sentença da 1.ª
  instância: a entrega da casa vem depois. Nenhuma fonte oficial publica a mediana ou a distribuição destes dois tempos.
  Números: N32, N34, N35, N31.
- **A2:** Há cerca de 2 500 pedidos de despejo por ano no balcão (2 672 em 2023, 2 478 em 2024, 2 530 em 2025) e cerca
  de 2 500 ações de despejo por ano nos tribunais (2 548 entradas e 2 439 findas em 2025, segundo o Ministério da Justiça).
  É pouco face a 922 810 casas arrendadas (Censos 2021): 2,7 pedidos e 1,5 desocupações por cada 1000 casas arrendadas.
  É menos do que em 2014–2017 (4 051 a 4 589 pedidos por ano) e muito menos do que antes de 2007, quando os tribunais
  fechavam perto de 8 000 ações de despejo por ano (há uma quebra de série em 2007). Números: N1, N4–N6, N20, N22, N28,
  N30, N42, N44.
- **A3:** O motivo dos despejos mudou. No balcão, a falta de pagamento era o fundamento de 94% dos pedidos em 2014 e de
  64% em 2025; a oposição do senhorio à renovação do contrato passou de 1,7% para 26%. **A definição legal mudou pelo
  meio:** em 2014–2016 a falta de pagamento que permitia resolver o contrato era a mora igual ou superior a **dois** meses
  (Lei 31/2012); a Lei 43/2017 (em vigor desde junho de 2017) voltou aos **três** meses (`leis-tempo-despejo-2012-2026.csv`;
  `artigos.json`). Os 94%–93% de 2014–2016 estão sob a regra dos dois meses e os 64%–65% de 2024–2025 sob a dos três; e não
  há dados comparáveis de 2018 a 2023, pelo que não se pode falar de uma tendência contínua. Nos tribunais, os despejos de
  habitação por «outro motivo» (não pagamento de rendas) passaram de 17% em 2007 para 33% em 2025. Números: N17, N18, N21.
- **A4:** Onde há distribuição, a fase judicial do procedimento especial (processos de ação especial: oposições e
  incidentes que o balcão manda a tribunal; 9% a 14% dos pedidos em 2014–2017, uma minoria; N10, N53) é quase sempre curta. Nos processos do BNA findos em 2014–2019 e 2022–2024,
  todos os anos mais de metade acabou em 3 meses ou menos (52,6% a 71,7%) e no máximo 6,5% passou de um ano; a mediana
  cai no escalão «até 3 meses». Em 2020 e 2021, a média e a cauda dos processos findos foram maiores: 40,6% e 49,5% em 3
  meses ou menos; 11,3% e 20,6% acima de um ano (2019: 71,7% e 3,8%). **Coincide** com a pandemia e com as suspensões de
  despejos, mas os dados não isolam o efeito: é uma estatística de processos *findos*, e com poucas entradas (130 em 2020,
  contra 289 em 2019) e entregas suspensas, os processos que terminam são sobretudo os mais antigos, o que alonga a duração
  dos findos sem que o tempo de um caso típico tenha de ter mudado. O mesmo efeito de composição explica, provavelmente,
  2025 (11,5% acima de um ano): a espécie BNA só tem processos residuais desde o 2.º trimestre de 2025 (N54). Com o BAS, a
  autorização judicial de entrada no domicílio (que, desde a Lei 56/2023, o juiz decide sempre que não há oposição;
  no BNA, só se o inquilino não saísse de livre vontade, art. 15.º-L; N10) fechou em
  3 meses ou menos em 96% dos casos findos em 2025, o primeiro ano da espécie. Números: N37, N38, N39, N50, N53, N54.
- **A5:** Muitos pedidos nunca chegam a título. Em 2014–2017, o BNA recusou definitivamente entre 34% e 45% dos pedidos
  por falhas formais (ver N9 sobre a contagem) e emitiu títulos de desocupação em número igual a 41%–45% dos pedidos entrados. Houve oposição do
  inquilino em 7% a 8% dos pedidos. O BNA não sabe quantas casas foram de facto entregues. Números: N9, N10, N11, N15.
- **O que os dados não permitem dizer:**
  - **A mediana e os percentis do tempo de despejo em tribunal e no balcão.** A DGPJ publica escalões de duração por
    espécie de processo, mas não por objeto da ação: as ações de despejo estão dentro das «ações declarativas comuns».
    Para estas (todas, não só despejos) a mediana é de 8,4 meses e a média de 13,1 (2025; N40): a mediana fica em cerca
    de dois terços da média. Isto sugere, mas não demonstra, que a mediana dos despejos em tribunal fica abaixo dos
    11–12 meses de média. No balcão só há médias (N31, N32). Mesmo onde calculámos percentis, os escalões largos (3, 6,
    12 e 36 meses) só permitem dizer em que escalão caem; as percentagens por escalão (≤ 3 meses, > 1 ano) são o dado
    robusto (ressalva «Método dos percentis»).
  - **Se o balcão é mais rápido do que o tribunal.** A comparação da DGAJ com a mesma extração (N52) dá diferenças de 0,2
    e 2,1 meses; contra a PORDATA, a diferença é maior. Os percursos não acabam no mesmo ponto (título vs decisão final;
    nenhum inclui a entrega da casa). Dizer «o balcão foi desenhado para ser mais rápido; os dados não o provam».
  - **Que menos ações em tribunal signifiquem menos despejos.** Desde 2013 os casos sem oposição podem ir ao balcão em
    vez de ao tribunal (Lei 31/2012; N48), e segundo as associações de proprietários muitos senhorios vão diretamente a
    tribunal (N55). As duas séries não se somam nem se comparam sem cuidado.
  - **O tempo de um caso novo.** As médias e distribuições publicadas são de processos *findos* no ano, não de processos
    entrados: num ano com poucas entradas ou com suspensões, os que acabam são os mais antigos. Não servem de previsão
    para um caso que começa.
  - **O tempo até à entrega da casa.** A média em tribunal acaba na sentença; a do BNA em 2014–2017 acaba no título. Só os
    293 dias do IGFEJ incluem a desocupação, e misturam-na com «outro motivo de extinção do procedimento» (o DN não dá
    exemplos; a desistência é um exemplo nosso, que o mesmo levantamento regista à parte). Não se sabe se incluem os
    pedidos recusados, nem que período cobrem.
  - **Quantos despejos se concretizam.** O BNA/BAS não recebe sempre a comunicação da entrega (F7, p. 11; DGAJ via F9).
  - **A série anual completa do balcão.** Faltam 2013, 2018, 2020 e 2021, e de 2019 a 2025 os valores vêm da imprensa,
    com duas extrações diferentes em 2019 e 2025.
  - **Que as leis causaram as subidas ou descidas.** A queda dos pedidos depois de 2017, a subida da oposição à renovação
    e o encurtamento das ações em tribunal coincidem com mudanças da lei (2017, 2019), com a reorganização judiciária de
    2014 e com a pandemia, mas os dados não isolam nenhum efeito.
  - **O arrendamento informal.** As associações de inquilinos falam de um mercado ilegal ou «clandestino» e de contratos
    em falta, e dizem que esses casos não entram nestas contas (F10; F11: A. Machado, Associação dos Inquilinos
    Lisbonenses, «mercado clandestino»); não há números. Não dizer «despejos sem contrato escrito»: as fontes não o dizem.

## 4. Números
Fontes: secção 9 (F1…F26). CSV em `apps/web/public/data/lei-das-rendas-despejos/`. «Balcão» = BNA até 15/02/2024 e BAS
desde 16/02/2024. «Pedidos» = requerimentos de procedimento especial de despejo.

### Balcão: quantos pedidos e o que lhes acontece
| ID | Valor | Unidade | O que mede | Período | Base | Fonte | Consulta | Estado |
|---|---|---|---|---|---|---|---|---|
| N1 | 4 166 · 4 589 · 4 361 · 4 051 | pedidos | Requerimentos de despejo entrados no BNA | 2014 · 2015 · 2016 · 2017 | anual | F7, pp. 4 e 6; `balcao-despejo-indicadores-2014-2025.csv` | 2026-11-23 | definitivo (a DGAJ avisa: dados extraídos da aplicação, «não consolidados») |
| N2 | 3 229 (ou 3 090) | pedidos | Pedidos no BNA | 2019 | anual | 3 229: MJ via Público (F12); 3 090: MJ (F13). Duas extrações | 2026-11-23 | provisório (imprensa) |
| N3 | 2 329 | pedidos | Pedidos no BNA (+24% face a 2021, segundo a fonte) | 2022 | anual | F12 (MJ via Público) | 2026-11-23 | provisório |
| N4 | 2 672 | pedidos | Pedidos no BNA («+17% face a 2022», segundo a fonte) | 2023 | anual | F10 (MJ) | 2026-11-23 | provisório |
| N5 | 2 478 | pedidos | Pedidos de despejo (BNA até 15/02, BAS depois) | 2024 | anual | F9 (IGFEJ) | 2026-11-23 | provisório |
| N6 | 2 530 (ou 2 562) | pedidos | Pedidos de despejo no BAS | 2025 | anual | 2 530: F9 (IGFEJ, +2,1%); 2 562: F14 (IGFEJ via Público; página não lida, 403) | 2026-11-23 | provisório |
| N7 | 1 550 · 2 181 | pedidos | Pedidos no BAS em 2026 | 1/1–17/7/2026 · jan.–out. 2026 | parcial | F9 · F16 (BAS via Expresso) | 2026-11-23 | provisório |
| N8 | — | — | Não se encontrou o número de pedidos de 2013, 2018, 2020 e 2021 (de 2021 só há o implícito nos +24% de N3, que não deve ser publicado) | — | — | — | 2026-11-23 | em falta |
| N9 | 1 407 · 2 082 · 1 697 · 1 482 (33,8% · 45,4% · 38,9% · 36,6% dos pedidos) | pedidos | Requerimentos «Recusados Definitivamente» (título da coluna do quadro). O texto da mesma página diz «primeira e segunda recusa»; a leitura mais provável é que conta cada pedido uma vez, quando a recusa se torna definitiva, mas o relatório não o diz, nem diz se um pedido corrigido e reapresentado volta a contar nos entrados (a DGAJ assinala, p. 14, que a aplicação não espelha as alterações feitas após recusa). No texto: «recusados definitivamente» | 2014–2017 | % = recusados ÷ N1 do mesmo ano | F7, p. 6; `derived.counterSharesOfRequests2014to2017` | 2026-11-23 | definitivo (não consolidado); contagem por confirmar com a DGAJ |
| N10 | 306 · 323 · 323 · 317 (7,3% · 7,0% · 7,4% · 7,8% dos pedidos); processos de ação especial (oposições e incidentes) entrados em tribunal: 601 · 542 · 380 · 386 (14,4% · 11,8% · 8,7% · 9,5% dos pedidos); processos «BNA – outros procedimentos» entrados em tribunal (autorização de entrada, diferimento…): 657 · 762 · 943 · 711 (15,8% · 16,6% · 21,6% · 17,6% dos pedidos); as duas espécies juntas: 30,2% · 28,4% · 30,3% · 27,1% | oposições; processos | Oposições deduzidas pelo inquilino (os autos vão a tribunal). A DGAJ dá 11,1%–12,9% sobre os pedidos não recusados. **A escala da fase judicial (N37) não são só as oposições:** os processos «BNA – ação especial de despejo» da DGPJ incluem oposições e incidentes, e foram 9% a 14% dos pedidos em 2014–2017 (mesma ressalva de coorte de N53). **Não eram os únicos processos do balcão em tribunal (revisão 3, B1):** a espécie «BNA – outros procedimentos» junta, entre outros, a autorização judicial de entrada no domicílio do art. 15.º-L do NRAU (versão da Lei 79/2014: se o inquilino não desocupasse «de livre vontade» e o procedimento não tivesse sido distribuído a juiz, o agente de execução pedia ao tribunal a autorização de entrada imediata) e os diferimentos; foram 16% a 22% dos pedidos. Com a ação especial, 27% a 30% dos pedidos: ainda uma minoria, mas o dobro ou o triplo de «9% a 14%». No texto: «processos de ação especial que o balcão envia a tribunal», nunca «os processos que chegavam a tribunal». A DGPJ não separa as autorizações dos diferimentos no BNA: não escrever «sobretudo autorizações». **Com o BAS** (Lei 56/2023: art. 15.º-EA, que revoga o 15.º-L), sem oposição o processo é «imediatamente concluso ao juiz»: o que mudou foi que o juiz passou a decidir sempre a entrada, não que passou a intervir. Em 2025 a ação especial foi 27,2% dos pedidos (N53) e entraram 769 autorizações de entrada (N27). Os 2 179 encaminhamentos para tribunal de 2025 são 86,1% dos pedidos, mas **não são comparáveis com os rácios de 2014–2017**: incluem 972 autorizações (IGFEJ; a DGPJ conta 769 entradas), 507 remessas para distribuição e cerca de 700 encaminhamentos por identificar; em 2024 a mesma conta dá 34,5% (854 ÷ 2 478), pelo que o salto de 2025 também reflete o primeiro ano completo do BAS (N14). Todos os processos do procedimento entrados em tribunal em 2025 (todas as espécies, BNA e BAS) foram 71,2% dos pedidos, contra 27%–30% em 2014–2017: outra lei, outra coorte, só para o dossier (a conta do revisor, 58%–63%, deixava de fora os «outros procedimentos» do BAS, 211) | 2014–2017; 2024; 2025 | % = oposições ou entradas ÷ N1 do mesmo ano; encaminhamentos ÷ N5 ou N6; entradas de 2025 ÷ N6 | F7, p. 8; F2; F9; F21 (`artigos.json`: 15.º-L, 15.º-EA); `derived.counterSharesOfRequests2014to2017`, `derived.pedCourtActionEntriesShareOfRequests2014to2017`, `derived.bnaOtherProceduresShareOfRequests2014to2017`, `derived.pedCourtAllEntriesShareOfRequests2014to2017`, `derived.pedCourtAllEntries2025ShareOfRequests`, `derived.counterSentToCourt2025ShareOfRequests`, `derived.counterSentToCourt2024ShareOfRequests` | 2026-11-23 | definitivo (não consolidado); rácios acrescentados na revisão 2 (R1) e na revisão 3 (B1) |
| N11 | 1 868 · 1 860 · 1 931 · 1 677 (44,8% · 40,5% · 44,3% · 41,4% dos pedidos) | títulos | Títulos de desocupação do locado emitidos no ano | 2014–2017 | fluxo do ano, não coorte | F7, p. 9 | 2026-11-23 | definitivo (não consolidado) |
| N12 | 1 244 (ou 1 228) · 1 170 · 1 072 | títulos | Títulos de desocupação emitidos | 2019 · 2022 · 2023 | anual | F12/F13 · F12 · F10 | 2026-11-23 | provisório |
| N13 | 1 013 · 1 393 (+37,5%) | desocupações | «Desocupações resultantes de processos de despejo» | 2024 · 2025 | anual | F9 (IGFEJ); variação em `derived.vacated2025vs2024Pct`. O idealista dá 1 447 títulos em 2025, +44% (F14) | 2026-11-23 | provisório. Com o BAS, sem oposição o caso vai sempre ao juiz (no BNA, só se o inquilino não saísse de livre vontade; N48, N10): «desocupações» de 2024–2025 e «títulos» de 2014–2023 podem não medir o mesmo |
| N14 | 152 · 114 desistências; 854 · 2 179 encaminhamentos para tribunal | pedidos | Desistências sem despejo; processos enviados a tribunais de 1.ª instância. Os 2 179 de 2025 incluem 972 autorizações judiciais de entrada no domicílio e 507 remessas para distribuição. Sobre os pedidos: 34,5% (2024) e 86,1% (2025), não comparáveis com os rácios de 2014–2017 (N10) | 2024 · 2025 | anual | F9 | 2026-11-23 | provisório |
| N15 | — | facto | O BNA não sabe quantos despejos se concretizam: os agentes de execução não são obrigados a comunicar a entrega (F7, p. 11). A DGAJ repete-o em 2026 (F9) | 2013–2026 | — | F7, F9 | 2026-11-23 | definitivo |
| N16 | 38 834 = 21 459 + 17 375 | registos | O DN soma «comunicações de desocupação» e «termos de desocupação» desde 2013 e chama-lhe «despejos» («3 mil por ano»). Não é um número de despejos | jan. 2013–17/07/2026 | soma do DN | F9 | 2026-11-23 | não usar como contagem de despejos |
| N17 | 94,1 · 93,0 · 92,9 · 90,5 | % dos pedidos | Pedidos por falta de pagamento (CC 1083.º, n.º 3 e n.º 4: mora longa e atrasos curtos repetidos; DGAJ, p. 13, dá as duas categorias em 2014: 90,67% + 3,39%). **Regime de 2014–2016: mora igual ou superior a dois meses (Lei 31/2012); a Lei 43/2017 voltou aos três meses em junho de 2017.** Oposição à renovação pelo senhorio: 1,7 · 1,9 · 3,1 · 5,4 | 2014–2017 | % dos pedidos entrados | F7, p. 13; `balcao-despejo-motivos-2014-2025.csv`; `leis-tempo-despejo-2012-2026.csv` | 2026-11-23 | definitivo (não consolidado) |
| N18 | 67,7 · 65,4 · 64,2 | % dos pedidos | Pedidos por falta de pagamento (2024–2025: atraso ≥ 3 meses + atrasos > 8 dias mais de 4 vezes num ano; as duas categorias, n.º 3 e n.º 4 do art. 1083.º, já existiam em 2014–2017, só a mora do n.º 3 mudou, de dois para três meses; não escrever «desde 2024»). Oposição à renovação: 25,8 · 25,2 · 26,3. Jan.–out. 2026: 59% e 26% | 2023 · 2024 · 2025 | % = contagem ÷ N4–N6 | 2023: F11 (fonte não nomeada); 2024–2025: F9; 2026: F16 | 2026-11-23 | provisório. **2023 não comparável:** o DN de 13/11/2024 chama à categoria «resolução por incumprimento do contrato» (1 809), mais larga do que a falta de pagamento (atraso ≥ 3 meses + atrasos repetidos) de 2024–2025. Não pôr 2023 na mesma série de 2024–2025 sem esta nota, ou retirá-lo |
| N19 | 72,5 – 77,5 | % dos pedidos | Pedidos sobre casas de habitação (o resto é sobretudo não habitacional) | 2014–2017 | — | F7, p. 14 | 2026-11-23 | definitivo (não consolidado) |

### Tribunais: ações de despejo
| ID | Valor | Unidade | O que mede | Período | Base | Fonte | Consulta | Estado |
|---|---|---|---|---|---|---|---|---|
| N20 | 7 846 (1994) · 8 197 (2006) · 5 134 (2007) · 1 494 (2014) · 2 357 (2019) · 2 502 (2024) · 2 342–2 354 (2025) | ações | Ações de despejo findas na 1.ª instância (objetos «Despejo …» e «despejo de prédio urbano N.E.»; espécies comum e DL 108/2006) | 1994–2025 | soma dos trimestres; intervalo por causa das células escondidas | F1; `acoes-despejo-findas-1994-2025.csv` | 2026-11-23 | definitivo (DGPJ, atualização de 2026-10-30). **Quebra de série em 2007** (recolha pelo Citius) |
| N21 | 1 538 = 1 024 + 514; «outro motivo» = 17,0% (2007) → 33,4% (2025) | ações | Despejos de habitação findos: por falta de pagamento + por outro motivo | 2025; 2007–2025 | % = outro motivo ÷ habitação | F1; `derived.housingOtherReasonShare` | 2026-11-23 | definitivo |
| N22 | 2 548 entradas · 2 439 findas · 2 670 pendentes; pendentes 2021–2025: 2 367 · 2 306 · 2 452 · 2 561 · 2 670 (+15,8% de 2022 a 2025) | ações | Ações de despejo na 1.ª instância, «nas várias vertentes, incluindo habitação, comércio, indústria e serviços» | 2025; 2021–2025 | fim de ano | F8 (MJ); `acoes-despejo-ministerio-justica-2021-2025.csv` | 2026-11-23 | provisório (imprensa). **Atenção:** 2 452 e 2 561 são pendentes (2023, 2024), não entradas, ao contrário das notas de partida |
| N23 | 2 776 · 2 724 | ações | Ações de despejo entradas na 1.ª instância | 2023 · 2024 | anual | 2023: DGAJ via DN (F11); 2024: Público via OA (F15) | 2026-11-23 | provisório |
| N24 | 284 · 227 | títulos | Títulos executivos de desocupação emitidos pelos tribunais | 2024 · 2025 | anual | F8 | 2026-11-23 | provisório |
| N25 | +4,1% | % | O MJ dá 2 439 findas em 2025; os dados abertos dão 2 342–2 354 pelos mesmos objetos | 2025 | 2 439 ÷ 2 342 − 1 | F8, F1; `derived.courtEndedMj2025vsOpenDataPct` | 2026-11-23 | divergência por explicar (definição ou data da extração) |
| N26 | 1 500 · 1 222 · 1 623 · 1 959 | ações | Ações de despejo de prédio urbano (habitação e profissão liberal) findas, extração do Citius pelo IGFEJ | 2011 · 2012 · 2016 · 2017 | anual | F7, p. 12 | 2026-11-23 | não consolidado; não bate com N20 (outra extração e outra lista de objetos) |
| N27 | 601 (2014) · 289 (2019) · 130 (2020) · 178 (2021) · 353 (2022) · 432 (2024); BAS 2025: 482; autorizações de entrada 2025: 769 entradas, 722 findas | processos | Fase judicial do procedimento especial: processos «BNA/BAS – ação especial de despejo» entrados em tribunal (oposições, autorizações, diferimentos, impugnações) | 2013–2025 | soma dos trimestres | F2; `procedimento-despejo-fase-judicial-2013-2025.csv` | 2026-11-23 | definitivo |

### Escala
| ID | Valor | Unidade | O que mede | Período | Base | Fonte | Consulta | Estado |
|---|---|---|---|---|---|---|---|---|
| N28 | 922 810 (22,3% de 4 142 581) | alojamentos | Alojamentos familiares clássicos de residência habitual arrendados ou subarrendados | Censos 2021 | — | F6; `escala-casas-arrendadas.csv` | 2026-11-23 | definitivo |
| N29 | 1,4 milhões | contratos | Contratos de arrendamento e subarrendamento comunicados à AT (período não indicado). O DN diz «mais de 900 mil» sem fonte; a ANP fala em «cerca de um milhão» | — | — | F16 (Expresso via ComparaJá; secundária) | 2026-11-23 | provisório |
| N30 | 2,7 · 1,5 · 1,7 | por 1000 casas arrendadas | Pedidos no balcão · desocupações pelo balcão · ações de despejo de habitação findas em tribunal | 2025 sobre 2021 | N6 ÷ N28; N13 ÷ N28; N21 ÷ N28 | `scale` em `evictions-data.ts` | 2026-11-23 | derivado. Os pedidos incluem não habitacionais (~¼ em 2014–2017, N19) |

### Tempo
| ID | Valor | Unidade | O que mede | Período | Base | Fonte | Consulta | Estado |
|---|---|---|---|---|---|---|---|---|
| N31 | global 5,21 · 5,92 · 7,00 · 6,25; sem oposição 3,57 · 3,95 · 3,41 · 2,70; com oposição 6,85 · 7,88 · 10,59 · 9,8 | meses | **Média** da entrada do requerimento à emissão do título de desocupação (não à entrega da casa) | 2014–2017 | média | F7, p. 11; `balcao-despejo-duracao.csv` | 2026-11-23 | definitivo (não consolidado) |
| N32 | 293 dias = 9,6 meses | dias | **Média** da entrada do pedido **no BAS** ao «Termo de Desocupação do Locado» ou a «outro motivo de extinção do procedimento» (palavras do DN; o DN não dá exemplos do outro motivo nem fala de desistências nesta frase) | não explicitado. O mesmo artigo do DN conta registos de 2013 a 17/07/2026 (título e soma de 38 834, N16), mas não diz que a média de 293 dias venha desse conjunto (revisão 3, R1). Que a média cubra BNA e BAS é **inferência nossa** (o DN só diz «BAS»). Se for só do BAS (desde 16/02/2024), os 293 dias são mais relevantes para quem pede hoje, mas só podem contar procedimentos já extintos (o BAS só existe desde fevereiro de 2024), o que puxa a média para baixo | média | F9 (IGFEJ) | 2026-11-23 | provisório (imprensa; período e universo por confirmar). Corrigido nas revisões 2 (R2) e 3 (R1) |
| N33 | 292 dias | dias | **Média** do pedido de despejo à desocupação da casa | não explicitado | média | F16: a fonte lida é a ComparaJá (04/11/2026), que cita o Expresso de 30/10/2026 (não lido); as notas de partida dão «DGAJ: entrada no PED → comunicação do despejo ao BAS = 292 dias» | 2026-11-23 | provisório. **Não é confirmação independente de N32:** 292 contra 293 sugere o mesmo levantamento do IGFEJ/BAS, com outra descrição do fim. Se for citado: «O Expresso, citado pela ComparaJá, noticiou 292 dias» |
| N34 | 18 (1993) · 20 (2000) · 20 (2007) · 21 (2008) · 19 (2013) · 18 (2014) · 12 (2016) · 8 (2019) · 10 (2020) · 11 (2021–2024) · 12 (2025) | meses | **Média** da duração das ações de despejo findas na 1.ª instância | 1993–2025 | média anual | 1993–2024: F5 (PORDATA ← DGPJ/MJ; 2007, 2015 e 2021 revistos); 2025: F8 (MJ); `acoes-despejo-duracao-media-1993-2025.csv` | 2026-11-23 | definitivo até 2024; 2025 provisório. A CNN dá o valor de 2025 como «tempo médio entre o início e o termo do processo», sem repetir a definição da DGPJ (N35); supomos que é a mesma. Os valores vêm em meses inteiros: a passagem de 11 para 12 pode ser arredondamento mais mudança de fonte; não escrever «voltou a subir» sem este aviso. 2014 e 2015 devem ser lidos com cuidado (ressalva «Quebras de série») |
| N35 | — | definição | A DGPJ mede da entrada do processo à decisão final na instância, «independentemente do trânsito em julgado», contando o tempo em tribunais para onde o processo foi redistribuído. Não inclui a execução (entrega da casa) | — | — | F24 (nota metodológica da DGPJ no INE) | 2026-11-23 | definitivo |
| N36 | 9,98 · 8,37 · 7,23 · 8,36 | meses | **Média** das ações de despejo de prédio urbano (habitação e profissão liberal), extração do Citius pelo IGFEJ, da entrada à decisão final | 2011 · 2012 · 2016 · 2017 | média | F7, p. 12 («desde a data da entrada do processo em tribunal até à prolação da respetiva decisão final (constituição do título executivo)»; objetos: despejo de prédio urbano, de habitação e de profissão liberal; sem comércio/indústria nem prédio rústico) | 2026-11-23 | não consolidado; muito abaixo de N34 nos mesmos anos (17, 17, 12, 10). A DGAJ excluiu 2014 e 2015 «tendo em conta os constrangimentos verificados no Citius» |

### Distribuição da duração (percentis por interpolação dentro dos escalões da DGPJ)
| ID | Valor | Unidade | O que mede | Período | Base | Fonte | Consulta | Estado |
|---|---|---|---|---|---|---|---|---|
| N37 | **Percentagens por escalão (robustas, não dependem da interpolação):** ≤ 3 meses: 70,2 (2014) · 67,5 · 65,0 · 67,9 · 68,5 · 71,7 (2019) · **40,6 (2020)** · **49,5 (2021)** · 64,1 · 52,6 · 55,2 (2024) · 57,7 (2025); > 1 ano: 1,1 · 2,2 · 5,5 · 5,0 · 5,4 · 3,8 · **11,3** · **20,6** · 6,5 · 5,2 · 4,0 · 11,5. **Escalão da mediana:** «até 3 meses» todos os anos, exceto 2020 e 2021 («3 a 6 meses»). **Escalão do p90:** 3–6 meses (2014), 6–12 (2015–2019, 2022–2024), 12–24 (2020, 2021, 2025). Valores interpolados (aproximados; só para a tabela, com «≈»): p50 2,1 (2019), 3,1 (2021), 2,7 (2024), 2,6 (2025); p90 7,1, 20,3, 9,1, 13,9. Médias oficiais: 3,2 · 7,1 · 3,9 · 4,9 | % e meses | Fase judicial do procedimento especial: processos «BNA – ação especial de despejo» findos em tribunal (oposições e incidentes), contados da entrada em tribunal | 2014–2025 | % dos processos findos com escalão; n = 106 a 477 por ano, que são 72% (2014) a 96% dos findos do movimento (N54) | F4, F3, F2; `duracao-percentis-escaloes-2007-2025.csv` (`pct_ate_3_meses`, `pct_mais_de_1_ano`, `p50_escalao_*`, `p90_escalao_*`); `derived.bnaOutside2020to2021And2025` (mín. ≤ 3 meses 52,6; máx. > 1 ano 6,5) | 2026-11-23 | percentagens: definitivo; percentis: aproximado. 2025 é ano residual da espécie BNA (N54) |
| N38 | 76,6% ≤ 3 meses · 96,8% ≤ 6 meses · 0% > 1 ano (média oficial 1,7). Mediana no escalão «até 3 meses», p90 no «3 a 6 meses» (interpolados: p50 ≈ 2,0, p90 ≈ 5,0) | % e meses | Idem, «BAS – Ação Especial de Despejo» | 2025 | n = 329 (97% dos 340 findos) | idem | 2026-11-23 | percentagens: definitivo. **Primeiro ano da espécie** (55 entradas no 1.º trimestre de 2025, volume só a partir daí): os processos mais longos ainda não tiveram tempo de acabar, e o «0% > 1 ano» é quase mecânico. A distribuição está enviesada para os curtos |
| N39 | 96% ≤ 3 meses (95,7%; média oficial 0,9) | % | «BAS – Autorização judicial para entrada no domicílio» findas | 2025 | n = 679 (94% dos 722 findos) | idem | 2026-11-23 | definitivo (a % não depende da interpolação); primeiro ano da espécie (mesma ressalva de N38) |
| N40 | 2025: 24,6% ≤ 3 meses · 37% > 1 ano · 16% > 2 anos (média oficial 13,1). Mediana no escalão «6 a 12 meses», p90 no «2 a 5 anos» (interpolados: p50 ≈ 8,4, p90 ≈ 38,6). 2019: mediana no escalão «6 a 12 meses» (≈ 6,4), média 11,4 | % e meses | **Só referência, não são despejos:** todas as ações declarativas comuns findas (a espécie onde estão as ações de despejo) | 2019, 2025 | n ≈ 53 000–62 000 (86%–89% dos findos do movimento) | idem | 2026-11-23 | percentagens: definitivo; percentis: aproximado |
| N41 | −2,2 a +1,7 (todas as espécies e anos); +0,2 a +1,6 só na fase judicial do BNA (2014–2025); +0,6 (BAS ação 2025); +0,7 (BAS autorizações 2025); −2,2 (2014) a +1,7 (2022) nas ações declarativas comuns | meses | Conferência do método: média calculada pelos pontos médios dos escalões (96 meses para o último, aberto) menos a média oficial. Exemplos: BNA 2020: 8,2 vs 6,6 (+1,6, 24% acima); comuns 2014: 20,4 vs 22,6 (−2,2); comuns 2022: 14,9 vs 13,2 (+1,7) | 2007–2025 | — | F3, F4; `derived.bandMeanMinusOfficialRange` | 2026-11-23 | — |

### Variações e contexto
| ID | Valor | Unidade | O que mede | Período | Base | Fonte | Consulta | Estado |
|---|---|---|---|---|---|---|---|---|
| N42 | −44,9% · −21,6% (−18,1%) · +2,1% · +14,7% | % | Pedidos no balcão: 2025 vs 2015 · 2025 vs 2019 (3 229; com 3 090) · 2025 vs 2024 · 2023 vs 2022 (a fonte de N4 diz +17%: a extração de 2022 não é a mesma) | — | N6 ÷ N1/N2/N5 − 1; N4 ÷ N3 − 1 | `derived` | 2026-11-23 | derivado de valores provisórios |
| N43 | −27,9% | % | Desocupações de 2025 face aos títulos de 2016 | — | N13 ÷ N11 − 1 | `derived.vacated2025vsTitles2016Pct` | 2026-11-23 | derivado; as medidas podem não ser iguais (N13) |
| N44 | −54,4%; 3,5 vezes | % | Ações de despejo findas em tribunal: 2025 vs 2007; 2006 ÷ 2025 (atravessa a quebra de 2007) | — | N20 | `derived` | 2026-11-23 | derivado |
| N45 | 130 · 83 | despejos por mês | «Despejos» por mês no 1.º semestre de 2025 e em 2024 (medida não definida; dados do MJ via JN) | 2024–2025 | média mensal | F18 | 2026-11-23 | provisório; não usar sem saber a medida |
| N46 | 1 107 (−6%) · 659 (+14%) | pedidos · títulos | Pedidos e títulos de desocupação | jan.–mai. 2025 vs igual período de 2024 | homóloga | F15 (DGAJ via Público) | 2026-11-23 | provisório |
| N47 | «três, quatro e cinco anos»; «dois ou três anos» | citação | O que dizem proprietários sobre a duração dos despejos em tribunal | 2024; 2026 | — | F10 (ALP); F8 | 2026-11-23 | citação |
| N48 | ver `leis-tempo-despejo-2012-2026.csv` | datas | Leis que mudam o tempo: Lei 31/2012 (PED e BNA; BNA a funcionar a 08/01/2013); Lei 79/2014; Lei 43/2017; Lei 13/2019; suspensões da pandemia (Lei 1-A/2020, art. 7.º, n.º 10, de 19/03/2020; Lei 16/2020, art. 6.º-A, n.º 6, c); Lei 4-B/2021, art. 6.º-B, n.º 11; Lei 13-B/2021, art. 6.º-E, n.º 7, c), em vigor a 06/04/2021; revogação pela Lei 31/2023, de 04/07/2023, com efeitos 30 dias depois); Lei 75-A/2020 (efeitos de denúncias e oposições à renovação suspensos até 30/06/2021); Lei 56/2023 (BAS; sem oposição, o processo vai ao juiz para decidir a entrada no domicílio, NRAU 15.º-EA); BAS a funcionar a 16/02/2024 | 2012–2026 | — | F19, F20, F21, F7, F10 | 2026-11-23 | definitivo |
| N49 | — | regras | O que a PL 103/XVII mudaria no procedimento: parte 1, N88 (sem oposição, deixa de remeter para a revelia do CPC; o juiz só se pronuncia sobre rendas em atraso quando autoriza a entrada; prazo de entrega passa a máximo; …) | proposta 2026 | — | F23 | 2026-11-23 | provisório (em especialidade) |
| N50 | 3,2 (2019) → 6,6 (2020) · 7,1 (2021) → 4,0 (2022) | meses | **Média** oficial da fase judicial do procedimento especial (BNA – ação especial de despejo); entradas caíram de 289 para 130 em 2020 | 2019–2022 | média dos trimestres pesada pelos findos | F2, F3 | 2026-11-23 | definitivo |
| N51 | 0,85 · 0,63 · 1,21 · 1,18 | rácio | Taxa de resolução do BNA (findos ÷ entrados; abaixo de 1, a pendência cresce) | 2014–2017 | — | F7, p. 5 | 2026-11-23 | definitivo (não consolidado) |
| N52 | balcão 7,0 · 6,25 vs tribunal 7,23 · 8,36; diferença −0,23 · −2,11 | meses | Comparação da própria DGAJ, com a mesma extração do IGFEJ: balcão = média global do pedido à emissão do título de desocupação (N31); tribunal = média da entrada à decisão final, «constituição do título executivo», ações de despejo de prédio urbano (N36). A DGAJ conclui que a duração do PED «continua a ser inferior», mas avisa que não identificou os casos com contestação nem a data da entrega da casa | 2016 · 2017 | médias; diferença = balcão − tribunal | F7, pp. 11–12; `derived.dgajCounterVsCourt` | 2026-11-23 | não consolidado. Acrescentado em 2026-11-23 (revisão 1, B5) |
| N53 | 688 = 482 + 206; 27,2% de 2 530 | processos; % | Processos de ação especial de despejo entrados em tribunal em 2025 (BAS 482, BNA 206; oposições e incidentes) face aos pedidos no balcão de 2025 (N6) | 2025 | não é a mesma coorte (um processo entrado em 2025 pode vir de um pedido de 2024) e inclui incidentes que não são oposições; ordem de grandeza, não taxa de oposição | F2; `derived.pedCourtActionEntries2025ShareOfRequests` | 2026-11-23 | derivado. Acrescentado em 2026-11-23 (revisão 1, correção 10). Com N10 (7%–8% em 2014–2017): a fase judicial é uma minoria dos pedidos |
| N54 | 72,0 (2014) · 89,8 · 92,2 · 89,4 · 91,3 · 91,5 · 86,9 · 92,0 · 90,8 · 95,1 · 95,6 · 93,6 (2025); 3.º trim. 2014: 62 com escalão de 180 findos. Espécie BNA em 2025: findos por trimestre 176 · 86 · 21 · 14; entradas 196 · 5 · 5 · 1–2 | % · processos | Cobertura dos escalões: processos com escalão de duração ÷ findos do movimento processual (fase judicial do BNA); e o esvaziamento da espécie BNA em 2025 | 2014–2025 | % | F2, F4; `duracao-percentis-escaloes-2007-2025.csv` (`findos_movimento`, `pct_findos_com_escalao`); `derived.bnaShareOfEndedWithBandRange` | 2026-11-23 | definitivo. Acrescentado em 2026-11-23 (revisão 1, correção 7). Explicação não publicada pela DGPJ: ver ressalva «Cobertura dos escalões» |
| N55 | citações | citação | Associações de proprietários: «muitos senhorios optam por ir diretamente para 1ª instância» (atribuído pelo DN aos «representantes das associações de proprietários», sem nome; o verbo é «optam», sem dizer porquê — não escrever «preferem… para evitar o balcão»); L. Menezes Leitão (ALP), citado à parte, com outro verbo: os números do balcão «não traduzem a realidade», «muitas vezes o senhorio é obrigado a ir para tribunal»; A. Frias Marques (ANP): os valores «não são nada ilustrativos» da realidade | 2024 | — | F11 (DN, 13/11/2024) | 2026-11-23 | citação. Acrescentado em 2026-11-23 (revisão 1, contexto pedido pelo revisor). Mostra que balcão e tribunal são caminhos que os mesmos senhorios escolhem; não é medida |
| N56 | citação | citação | Acordo escrito PSD–Chega sobre a PL 103/XVII (30/09/2026): o quarto compromisso é a «efetiva distinção» entre o «incumprimento reiterado e propositado», em que o despejo tem de ser «rápido e eficaz», e a incapacidade real de pagar. A expressão «rápido e eficaz» está na RTP (F25); o Observador (F26) escreve só «cujo despejo tem de ser rápido». Citar «(RTP, 30 de setembro de 2026)», não o Observador | 2026 | — | F25, F26 (parte 1: N89, F27, F28) | 2026-11-23 (F25 e F26 relidas; RTP sem data visível na página, data do dossier da parte 1 e da votação na generalidade) | citação. Acrescentado na revisão 3 (R2) |

## 5. Ressalvas
- **Média e mediana.** Todos os tempos publicados por fontes oficiais (N31–N36, N50) são médias. As únicas medianas e
  percentis deste dossier (N37–N40) foram calculados por nós a partir dos escalões da DGPJ e só existem para espécies de
  processo, não para o objeto «despejo». As ações de despejo em tribunal estão misturadas nas «ações declarativas
  comuns»; por isso N40 é só referência.
- **Método dos percentis.** Somam-se os quatro trimestres de processos findos por escalão (até 3 meses, 3–6, 6–12, 1–2
  anos, 2–5, 5–8, mais de 8). Dentro de cada escalão, supõe-se que os processos se espalham por igual (interpolação
  linear). Se um percentil cair no último escalão, fica em branco. As células «..» (segredo estatístico: nenhuma célula
  publicada vale 0, 1 ou 2, a menor é 3) contam 1,5; com 1 ou com 2, a mediana muda no máximo 0,4 meses (2020) e quase
  sempre nada (`p50_min`, `p50_max`). Anos com menos de 30 processos ficam de fora.
  **Conferência (N41, corrigida na revisão 1):** a média calculada pelos pontos médios dos escalões fica entre 2,2 meses
  abaixo e 1,7 meses acima da oficial, conforme a espécie e o ano; na fase judicial do BNA, sempre acima, de +0,2 a +1,6
  (2020: 8,2 contra 6,6, 24% acima); no BAS, +0,6 e +0,7. Os desvios negativos (ações comuns, sobretudo antes de 2015)
  vêm do último escalão, aberto, onde contamos 96 meses quando há processos muito mais longos. A versão 1 do dossier
  dizia «+0,3 a +1,0»: escolhia exemplos dentro da gama e não resumia o CSV.
  **O que a conferência diz e não diz.** A média é sensível sobretudo à cauda; não valida a mediana. O teste que conta
  para a mediana é o das espécies com quase tudo em «até 3 meses»: nas autorizações do BAS (96% em ≤ 3 meses), a média
  oficial é 0,9 e a mediana interpolada 1,6, quase o dobro; na ação especial do BAS, mediana interpolada 2,0 contra média
  oficial 1,7. Dentro do escalão «até 3 meses» os processos concentram-se no início, e as medianas interpoladas que caem
  aí (todas as da fase judicial do BNA fora de 2020–2021, «2 a 3 meses») estão provavelmente sobrestimadas de forma
  semelhante.
  **Precisão.** Os escalões têm 3, 6, 12 e 36 meses de largura. Um percentil interpolado só diz, com segurança, em que
  escalão cai: o p90 de 2021 (≈ 20,3) e o de 2025 (≈ 13,9) estão algures entre 12 e 24 meses; com 22 e 26 processos
  nesse escalão, o valor verdadeiro pode estar em qualquer ponto. **Regra para o texto e para os títulos dos gráficos:**
  usar as percentagens por escalão (≤ 3 meses, ≤ 6 meses, > 1 ano, > 2 anos), que vêm diretamente dos dados; quando for
  preciso falar da mediana ou do p90, dizer o escalão («a mediana fica abaixo de 3 meses»; «o p90 fica entre 1 e 2
  anos»). Os valores interpolados ficam só na tabela do separador Dados, com «≈». No CSV: `p50_escalao_de/ate`,
  `p90_escalao_de/ate`.
- **Fase judicial ≠ despejo completo.** N37–N39 contam a partir da entrada em tribunal e só para os processos de ação
  especial que o balcão manda a tribunal (oposições e incidentes). O tempo no balcão antes e a execução depois não estão
  incluídos. **E é uma minoria dos pedidos:** em 2014–2017 houve oposição em 7% a 8% dos pedidos (N10); com os
  incidentes, os processos de ação especial entrados em tribunal foram 14,4%, 11,8%, 8,7% e 9,5% dos pedidos (N10): é
  esta, e não só os 7%–8% de oposições, a população dos escalões. Em 2025 entraram em tribunal 688 processos de ação
  especial (BAS e BNA), o equivalente a 27% dos pedidos do ano, mas sem ser a mesma coorte e com incidentes que não são
  oposições (N53). **Não eram os únicos processos do balcão em tribunal (revisão 3, B1):** o BNA tinha ainda «outros
  procedimentos» (autorização judicial de entrada no domicílio do art. 15.º-L, quando o inquilino não saía de livre
  vontade; diferimentos), 15,8%, 16,6%, 21,6% e 17,6% dos pedidos em 2014–2017; com a ação especial, 27% a 30%. Os
  escalões usados (N37) não os incluem. **Com o BAS**, o juiz decide sempre a entrada na casa quando não há oposição
  (art. 15.º-EA; 769 autorizações entradas em 2025); antes, só se o inquilino não saísse de livre vontade. Os 2 179
  encaminhamentos para tribunal de 2025 (86,1% dos pedidos; 34,5% em 2024) não se comparam com os rácios de 2014–2017
  (N10, N14). A mediana de «2 a 3 meses» só tem sentido nesta escala.
- **Cobertura dos escalões (N54).** Os escalões contam menos processos do que os findos do movimento processual: de 72%
  (2014) a 96% na fase judicial do BNA, e 86%–89% nas ações comuns. A diferença é de 4% a 11% quase todos os anos e
  dispara no 3.º trimestre de 2014 (62 processos com escalão de 180 findos; nas ações comuns, 59% de diferença em 2014),
  o trimestre da reorganização judiciária. A DGPJ não publica a explicação; a hipótese mais provável é que o movimento
  conte como «findos» os processos que saem de um tribunal por remessa a outro (o que em setembro de 2014 aconteceu em
  massa), enquanto a duração conta o processo até à decisão final, mesmo redistribuído (N35). É inferência nossa, por
  confirmar com a DGPJ. Consequência: os percentis e percentagens valem para os processos com escalão; 2014 deve ser lido
  com cuidado.
- **Quebras de série.** Ações findas (N20): em 2007 a DGPJ passou a recolher os dados pelo Citius (INE, nota da DGPJ);
  antes de 2003 não há divisão por motivo (tudo em «despejo de prédio urbano N.E.»); em 2003–2006 aparece uma divisão
  por habitação/comércio. A comparação 2006 vs 2025 (N44) atravessa a quebra: a ordem de grandeza (cerca de 8 000 contra
  2 350) é robusta, o número exato não. A DGAJ excluiu **2014 e 2015** das suas médias «tendo em conta os
  constrangimentos verificados no Citius por altura da implementação da reorganização judiciária de 2014» (F7, p. 12):
  os 18 meses de 2014 e os 15 de 2015 (valor revisto pela PORDATA) em N34 devem ser lidos com cuidado, tal como os
  escalões de 2014 (ressalva «Cobertura dos escalões»).
- **Duas medidas de duração em tribunal.** A PORDATA/DGPJ (N34) dá 17, 17, 12 e 10 meses em 2011, 2012, 2016 e 2017; a
  extração da DGAJ/IGFEJ (N36) dá 10,0, 8,4, 7,2 e 8,4. As duas medem da entrada à decisão final; a DGPJ conta o tempo
  total mesmo com redistribuição; a DGAJ usou uma lista de objetos mais curta (prédio urbano de habitação e de profissão
  liberal: sem comércio/indústria e sem prédio rústico) e dados não consolidados. Não se sabe qual reflete melhor a
  realidade. Usar N34 (oficial e com série longa) para a série, mas **dizer no texto que há uma segunda medida mais
  baixa**: a descida de 21 meses (2008) para 8 (2019) depende da série escolhida, e a comparação balcão–tribunal também
  (N52 vs N34; E1). Esta limitação deve estar no artigo, não só no Método (decisão do editor de 2026-11-23).
- **Fontes divergentes no balcão.** 2019: 3 229 ou 3 090 pedidos e 1 244 ou 1 228 títulos. 2023: o «+17%» da fonte não
  bate com os 2 329 de 2022 (dá +14,7%). 2025: 2 530 (DN) ou 2 562 (idealista/Público), e 1 393 desocupações (DN) ou 1 447
  títulos (idealista). As extrações do IGFEJ mudam com a data. Usar o DN (2 530; 1 393) por ter a série 2024–2025
  completa e ler as outras como intervalo.
- **«3 mil despejos por ano» (DN).** O DN soma 21 459 «comunicações de desocupação» e 17 375 «termos de desocupação» e
  chama-lhes despejos (N16). Não são despejos concretizados (N15) e a soma pode contar o mesmo caso duas vezes. Não usar.
- **Notas de partida corrigidas.** A CNN (F8) dá 2 452 e 2 561 como **pendentes** de 2023 e 2024, não entradas. As
  entradas de 2023 e 2024 vêm de outras fontes (N23).
- **Ministério da Justiça vs dados abertos.** As ações findas de 2025 diferem 4,1% (N25). Não há explicação publicada.
  Os dados abertos não têm entradas, pendentes nem duração por objeto da ação; esses números só existem pela imprensa
  (N22–N24).
- **BAS em 2024 e 2025.** Nos dados da DGPJ, em 2024 os processos judiciais do balcão continuam quase todos na espécie
  «BNA»; as espécies «BAS» só têm volume a partir de 2025 (55 entradas de ação especial no 1.º trimestre). Daí duas
  consequências: (i) **BAS 2025 é o primeiro ano** das espécies: os processos findos são necessariamente recentes e os
  mais longos ainda não tiveram tempo de acabar, o que enviesa N38 e N39 para os curtos («0% > 1 ano» é quase mecânico);
  (ii) **BNA 2025 é um ano residual**: a espécie quase deixou de receber processos depois do 1.º trimestre (N54), e os que
  acabam no resto do ano são os mais antigos, o que alonga a cauda (11,5% > 1 ano). As «desocupações» do IGFEJ em
  2024–2025 (N13) podem não ser a mesma medida que os «títulos» de 2014–2023, porque desde a Lei 56/2023 o caso sem
  oposição vai sempre ao juiz, e antes só ia se o inquilino não saísse de livre vontade (N48, N10).
- **Pandemia (corrigida na revisão 1).** A suspensão não era automática: dependia de o tribunal reconhecer a fragilidade
  do inquilino (F20). Em 2020 e 2021, a média e a cauda dos processos findos da fase judicial foram maiores (N37, N50).
  **Coincide** com a pandemia e com as suspensões; os dados não isolam o efeito. Há um efeito de composição: a estatística
  é de processos *findos*; em 2020 entraram 130 (contra 289 em 2019) e findaram 122, e com entregas suspensas e poucas
  entradas os processos que terminam são sobretudo os mais antigos, o que alonga a duração dos findos sem que o tempo de
  um caso típico tenha de ter mudado. A versão 1 dizia «a pandemia esticou a cauda» e «os efeitos veem-se nos dados»:
  era uma atribuição causal sem prova.
- **Correções da revisão 1 (2026-11-23).** Sem valores publicados alterados. Mudou a leitura: A4 e «Pandemia» (sem causa;
  efeito de composição); N41 e «Método dos percentis» (gama real da conferência; precisão por escalão; percentagens em
  vez de percentis); E1 (rapidez relativa incerta; N52); «Quebras de série» (2014 e 2015); N9 (contagem das recusas);
  N18 (2023 não comparável); N33 (fonte e não independência); N34 (definição do valor de 2025); N37–N40 (percentagens e
  escalões; cobertura; primeiro ano do BAS; BNA residual em 2025); N10 e «Fase judicial» (minoria dos pedidos; N53);
  fio B (Joaquim e Fernanda). Novos: N52–N55, ressalva «Cobertura dos escalões». No script: colunas `findos_movimento`,
  `pct_findos_com_escalao`, `p50_escalao_*`, `p90_escalao_*` e derivados `bandMeanMinusOfficialRange`,
  `bnaOutside2020to2021`, `bnaOutside2020to2021And2025`, `bnaShareOfEndedWithBandRange`, `dgajCounterVsCourt`,
  `pedCourtActionEntries2025ShareOfRequests`.
- **Correções da revisão 2 (2026-11-23).** Nenhum valor que já estava no dossier mudou. Acrescentados: em N10 e na
  ressalva «Fase judicial», os processos de ação especial entrados sobre os pedidos (14,4 · 11,8 · 8,7 · 9,5% em 2014–2017)
  e os encaminhamentos para tribunal sobre os pedidos em 2025 (86,1%), ambos no script (`derived`); em N27, as entradas de
  2021 (178) e 2022 (353), que já estavam no CSV. Mudou a leitura: N32, A1, fio B e «o que os dados não permitem dizer»
  (período e «desistências» como inferências); A3, N17 e N18 (mora de dois para três meses em 2017; as categorias n.º 3 e
  n.º 4 já existiam em 2014–2017); N55 («optam» vs «obrigado»).
- **Correções da revisão 3 (2026-11-23).** Nenhum valor que já estava no dossier mudou. Acrescentados: em N10 e na
  ressalva «Fase judicial», os «outros procedimentos» do BNA em tribunal (15,8 · 16,6 · 21,6 · 17,6% dos pedidos em
  2014–2017), a soma com a ação especial (30,2 · 28,4 · 30,3 · 27,1%), os encaminhamentos de 2024 sobre os pedidos
  (34,5%) e todas as entradas de 2025 sobre os pedidos (71,2%, só dossier), no script (`derived`); N56 e F25–F26 (acordo
  PSD–Chega, «rápido e eficaz», RTP). Mudou a leitura: N10, A4, N13 e ressalvas «Fase judicial» e «BAS em 2024 e 2025»
  (no BNA, a autorização de entrada do art. 15.º-L já era judicial; com o BAS, o juiz decide sempre, não passa a
  intervir; os 86,1% de 2025 não se comparam com 2014–2017); N32, A1 e fio B (o «2013 a julho de 2026» é do artigo do DN,
  não da média; se a média for só do BAS, só conta procedimentos extintos). No CSV `balcao-despejo-duracao.csv`, o
  período dos 293 dias passa a «não explicitado (o mesmo artigo do DN conta registos de 2013 a 17/07/2026)».
- **Denominador.** O Censos é de 2021 e conta casas, não contratos; os pedidos incluem arrendamentos não habitacionais
  (cerca de um quarto em 2014–2017). O 1,4 milhões da AT vem de uma fonte secundária.
- **Fontes de imprensa.** Os números do balcão de 2019 a 2026 e os do MJ sobre tribunais vêm de jornais que citam o MJ,
  a DGAJ ou o IGFEJ. Estão assinalados como provisórios. O idealista (F14) e o Expresso não foram lidos na íntegra.

## 6. Material para o fio B
- **Sr. Joaquim, senhorio em Sintra** (fictício: sim). O inquilino deixa de pagar em 2025. Com mora igual ou superior a
  três meses (CC, art. 1083.º, n.º 3, na redação da Lei 43/2017; F21, `data/lei-das-rendas/artigos.json`), Joaquim pode
  resolver o contrato e pedir o despejo no BAS. **Os 293 dias (N32) não são a duração esperada do caso dele:** são uma
  média que o DN atribui ao BAS, sem período; o mesmo artigo conta registos de 2013 a julho de 2026, mas não diz que a
  média os cubra (se cobrir, pode misturar BNA e BAS, inferência nossa; se for só do BAS, só conta procedimentos já
  extintos, o que a puxa para baixo), e acaba na desocupação «ou outro motivo de extinção do procedimento»
  (o DN não dá exemplos; a desistência é um exemplo nosso). Servem como referência do percurso inteiro, não como
  previsão. Se o inquilino se opuser, os autos vão a tribunal: dos processos BAS findos em 2025, 77% fecharam em 3 meses ou
  menos e 97% em 6 meses ou menos, contados da entrada em tribunal (N38), mas 2025 é o primeiro ano da espécie e os
  processos longos ainda não tiveram tempo de acabar. Sem oposição, o juiz decide a entrada no domicílio: 96% em 3 meses
  ou menos (N39; mesma ressalva). Em 2014–2017, sem oposição, o título saía em 2,7 a 4,0 meses em média (N31). Números:
  N31, N32, N38, N39.
- **D. Fernanda, senhoria em Lisboa, vai a tribunal** (fictícia: sim). As ações de despejo que terminaram em 2025
  duraram em média 12 meses até à sentença de 1.ª instância (N34); depois, a execução para entrega da casa. Nas que
  terminaram em 2019, a média foi de 8 meses. São médias de processos *findos* nesse ano, não previsões para um caso que
  começa nesse ano. Números: N34, N35.
- **Ana, inquilina com contrato de um ano** (fictícia: sim). O senhorio opõe-se à renovação. Em 2025, 26% dos pedidos
  de despejo no balcão foram por oposição à renovação; em 2014 eram 1,7% (N17, N18). Números: N17, N18.
- **Uma rua com 1000 casas arrendadas** (fictícia: sim). Num ano (2025), há cerca de 3 pedidos de despejo no balcão,
  1 a 2 desocupações pelo balcão e 1 a 2 ações de despejo de habitação acabadas em tribunal (N30).

## 7. Propostas de visualização
| ID | Conclusão que o gráfico mostra | Dados | Restrições de honestidade | Bom para "adivinha primeiro"? |
|---|---|---|---|---|
| V1 | Quanto tempo demora: balcão (293 dias, pedido → fim) e tribunal (11–12 meses, entrada → sentença) | `balcao-despejo-duracao.csv`, `acoes-despejo-duracao-media-1993-2025.csv` | Barras em zero; dizer que são **médias**; marcar onde acaba cada medida (o tribunal não inclui a entrega); não chamar «mediana» | sim — contraria E2 («anos») e E1 («rápido») |
| V2 | Quantos: pedidos no balcão 2014–2025 e ações findas em tribunal 1994–2025 | `balcao-despejo-indicadores-2014-2025.csv`, `acoes-despejo-findas-1994-2025.csv` | Anos sem dados como falhas, não interpolados; quebra de série em 2007 marcada; dados de imprensa com outro traço; barras em zero | sim — contraria E3 |
| V3 | O motivo mudou: falta de pagamento vs oposição à renovação, 2014–2017 vs 2023–2025 | `balcao-despejo-motivos-2014-2025.csv` | Barras 100% com rótulos (não só cor); 2014–2017 em % da DGAJ e 2023–2025 em contagens do IGFEJ: assinalar | sim |
| V4 | A distribuição da fase judicial do procedimento: na maioria dos anos, mais de metade dos processos acaba em 3 meses ou menos; em 2020 e 2021 menos de metade, e a fatia acima de um ano foi maior | `duracao-percentis-escaloes-2007-2025.csv` (escalões e `pct_*` de `bna_acao` 2019, 2021, 2024; `acoes_declarativas_comuns` 2025 como comparação) | Colunas com as percentagens por escalão (larguras diferentes: categorias, não densidade inventada); títulos e descrições com percentagens (≤ 3 meses, > 1 ano), não com medianas interpoladas; se marcar a mediana ou o p90, marcar o **escalão** onde caem (faixa), não um ponto; média oficial como ponto; dizer que é só a fase judicial e uma minoria dos pedidos (N10, N53); não usar BNA 2025 (ano residual) nem BAS 2025 (primeiro ano) como retrato típico; não atribuir a cauda de 2020–2021 à pandemia | não |
| V5 | A duração média das ações de despejo em tribunal caiu de ~20 meses (2007–2009) para 8 (2019) e voltou a 11–12 | `acoes-despejo-duracao-media-1993-2025.csv`, `leis-tempo-despejo-2012-2026.csv` | Linha com eixo em zero; anotar 2007 (Citius) e 2014–2015 (Citius, ler com cuidado); anotações de leis só onde não sugiram causa; mostrar os 4 pontos da extração da DGAJ (N36: 10,0 · 8,4 · 7,2 · 8,4) ou dizer na legenda que há uma segunda medida mais baixa; 2025 de outra fonte e em meses inteiros (11 → 12 pode ser arredondamento); não sugerir causa | sim |
| V6 | Escala: em 1000 casas arrendadas, ~3 pedidos de despejo por ano | `escala-casas-arrendadas.csv` | Gráfico de unidades (1000 quadrados); dizer que o denominador é de 2021 e que os pedidos incluem não habitacionais | sim |

## 8. Metodologia
- **Tribunais (contagens):** dados abertos da DGPJ, «Processos cíveis findos nos tribunais judiciais de 1.ª instância»,
  trimestrais, somados por ano. Ações de despejo = objetos «Despejo habitação/comércio/profissão liberal (…)», «Despejo
  de prédio rústico» e «Outro ou N.E. – despejo prédio urbano», nas espécies comum e DL 108/2006. Fica de fora «Outro ou
  N.E. – contrato de arrendamento». Células «..» (1 ou 2 processos) dão um intervalo.
- **Tribunais (tempo):** a DGPJ publica a média por objeto (via PORDATA, 1993–2024; 2025 pelo MJ à imprensa) e escalões
  de duração só por espécie. Média = da entrada à decisão final na 1.ª instância.
- **Fase judicial do procedimento especial:** espécies «BNA/BAS – ação especial de despejo», «outros procedimentos» e
  «autorização judicial para entrada no domicílio» (movimento, duração média e escalões). Média anual = média dos
  trimestres pesada pelos findos. Percentagens por escalão (dado direto) e percentis por interpolação linear dentro dos
  escalões, só aproximados (secção 5, «Método dos percentis» e «Cobertura dos escalões»).
- **Balcão:** relatório da DGAJ de 2018 (dados do IGFEJ, 2014–2017) e valores do MJ, da DGAJ e do IGFEJ publicados na
  imprensa (2019–2026), transcritos no script com a fonte. Não há dados abertos do BNA/BAS.
- **Escala:** INE, Censos 2021 (alojamentos de residência habitual arrendados ou subarrendados).
- **Código e dados:** `scripts/build-lei-das-rendas-despejos.py` (só biblioteca padrão; `--cache DIR`) escreve os CSV em
  `apps/web/public/data/lei-das-rendas-despejos/` (com a fonte em cada linha) e o módulo
  `apps/web/src/app/(public)/publicacoes/lei-das-rendas-despejos/evictions-data.ts`. Correr com
  `python3 -I scripts/build-lei-das-rendas-despejos.py --cache <pasta>`.
- **Texto para a caixa «Como fizemos isto» (rascunho):** Contámos as ações de despejo que terminaram nos tribunais de
  1.ª instância com os dados abertos da Direção-Geral da Política de Justiça e juntámos os números do balcão de
  despejos publicados pela DGAJ (2014–2017) e, depois, pelo Ministério da Justiça e pelo IGFEJ na imprensa. Os tempos
  oficiais são médias. Para a fase judicial do procedimento especial usámos as percentagens de processos em cada escalão
  de duração (até 3 meses, mais de um ano), que a DGPJ publica; as medianas e percentis que calculámos a partir dos
  escalões, supondo que os processos se espalham por igual dentro de cada um, são aproximados e tendem a ficar acima do
  real, por isso só os mostramos na tabela. Para as ações de despejo comuns nada disto é possível, porque a DGPJ não
  publica escalões por tipo de ação.

## 9. Fontes
| ID | Fonte | Ligação | Consulta |
|---|---|---|---|
| F1 | DGPJ, dados abertos: Processos cíveis findos nos tribunais judiciais de 1.ª instância (CSV; atualizado em 2026-10-30) | https://apiestatisticas.justica.gov.pt/OpenData/api/PT/Tribunais/Judiciais1Instancia/CSV/DownloadProcessosCiveisFindos · https://dados.gov.pt/datasets/processos-civeis-findos-nos-tribunais-judiciais-de-1-a-instancia | 2026-11-23 |
| F2 | DGPJ, dados abertos: Movimento de processos nos tribunais judiciais de 1.ª instância | https://apiestatisticas.justica.gov.pt/OpenData/api/PT/Tribunais/Judiciais1Instancia/CSV/DownloadMovimentoProcessos | 2026-11-23 |
| F3 | DGPJ, dados abertos: Durações médias dos processos findos (1.ª instância) | https://apiestatisticas.justica.gov.pt/OpenData/api/PT/Tribunais/Judiciais1Instancia/CSV/DownloadDuracoesMediasProcessosFindos | 2026-11-23 |
| F4 | DGPJ, dados abertos: Escalões de duração dos processos findos (1.ª instância, desde 2007) | https://apiestatisticas.justica.gov.pt/OpenData/api/PT/Tribunais/Judiciais1Instancia/CSV/DownloadEscaloesDuracaoProcessosFindos | 2026-11-23 |
| F5 | PORDATA, Duração média de alguns processos cíveis findos nos Tribunais Judiciais de 1.ª instância (fonte: DGPJ/MJ; atualizado em 2026-02-18) | https://www.pordata.pt/Portugal/Dura%C3%A7%C3%A3o+m%C3%A9dia+de+alguns+processos+c%C3%ADveis+findos+nos+Tribunais+Judiciais+de+1.%C2%AA+inst%C3%A2ncia-992 | 2026-11-23 |
| F6 | INE, Censos 2021, indicador 0014622 (regime de ocupação) | https://www.ine.pt/xurl/indx/0014622 | 2026-11-23 |
| F7 | DGAJ/DSAJ/DPO, «Relatório 2018 — Balcão Nacional do Arrendamento» (junho de 2018; dados IGFEJ, 08/01/2013–31/12/2017), pp. 2, 4–6, 8–9, 11–14 | https://www.helenaroseta.pt/documentos/1537723392X8wLY7as9Gj99ZU4.pdf | 2026-11-23 |
| F8 | CNN Portugal, «Ficaram pendentes 2.670 processos de despejo nos tribunais em 2025» (W. Ledo, 12/05/2026; dados do MJ) | https://cnnportugal.iol.pt/despejos/tribunais/ficaram-pendentes-2-670-processos-de-despejo-nos-tribunais-em-2025-numero-esta-a-aumentar-nos-ultimos-anos/20260512/6a020844d34e28842c83e5ec | 2026-11-23 |
| F9 | DN, «Balcão do arrendamento regista 3 mil despejos por ano, em média, desde 2013» (S. Santos Pereira, 29/09/2026; levantamento do IGFEJ) | https://dn.pt/economia/balco-do-arrendamento-regista-3-mil-despejos-por-ano-em-mdia-desde-2013 | 2026-11-23 |
| F10 | DN/Dinheiro Vivo, «Pedidos de despejo aumentam 17%, a maioria por incumprimento» (S. Santos Pereira, 26/02/2024; MJ) | https://www.dn.pt/1011466542/pedidos-de-despejo-aumentam-17-a-maioria-por-incumprimento | 2026-11-23 |
| F11 | DN, «Há 1950 pedidos de despejo num universo de 900 mil contratos» (S. Santos Pereira, 13/11/2024; DGAJ) | https://www.dn.pt/5690571949/ha-1950-pedidos-de-despejo-num-universo-de-900-mil-contratos | 2026-11-23 |
| F12 | Jornal de Negócios, «Depois do travão da pandemia, despejos aumentam em 2022» (03/03/2023; MJ via Público) | https://www.jornaldenegocios.pt/economia/habitacao/rendas/detalhe/depois-do-travao-da-pandemia-despejos-aumentam-em-2022 | 2026-11-23 |
| F13 | Jornal de Negócios, «Despejos ainda estão em linha com números do pré-pandemia» (F. Lança, 02/12/2022; MJ) | https://www.jornaldenegocios.pt/economia/detalhe/despejos-estao-em-linha-com-numeros-do-pre-pandemia | 2026-11-23 |
| F14 | idealista, «Despejos de inquilinos em casas arrendadas disparam mais de 40%» (2026; IGFEJ via Público). Página recusa leitura automática (403): valores do excerto do motor de pesquisa | https://www.idealista.pt/news/node/74532 | 2026-11-23 (não lido na íntegra) |
| F15 | Ordem dos Advogados (reprodução do Público), «Despejos sobem 14% e há milhares de processos em tribunal» (05/08/2025; DGAJ) | https://portal.oa.pt/comunicacao/imprensa/2025/8/5/despejos-sobem-14-e-ha-milhares-de-processos-em-tribunal/ | 2026-11-23 |
| F16 | ComparaJá, «Pedidos de despejo em Portugal demoram em média dez meses» (04/11/2026; dados do BAS via Expresso, 30/10/2026; Expresso não lido) | https://www.comparaja.pt/credito-habitacao/noticias/pedidos-despejo-portugal-media-dez-meses-2026 | 2026-11-23 |
| F17 | Renascença, «Despejos "sem dó nem piedade". Salvo algumas exceções, é "praticamente impossível"» (F. Monteiro, 15/11/2024) | https://rr.pt/especial/pais/2024/11/15/despejos-sem-do-nem-piedade-salvo-algumas-excecoes-e-praticamente-impossivel/401699/ | 2026-11-23 |
| F18 | ECO, «Senhorios despejam 130 inquilinos por mês desde janeiro» (18/08/2025; MJ via JN) | https://eco.sapo.pt/2025/08/18/senhorios-despejam-130-inquilinos-por-mes-desde-janeiro/ | 2026-11-23 |
| F19 | Leis da pandemia, textos no Portal das Finanças (AT): Lei 1-A/2020 (consolidada), Lei 16/2020, Lei 4-B/2021, Lei 13-B/2021, Lei 31/2023 | https://info.portaldasfinancas.gov.pt/pt/informacao_fiscal/legislacao/diplomas_legislativos/Documents/Lei_1_A_2020.pdf (idem `Lei_16_2020.pdf`, `Lei_4_B_2021.pdf`, `Lei_13_B_2021.pdf`, `Lei_31_2023.pdf`) | 2026-11-23 |
| F20 | H. Castelo, «O arrendamento urbano nas leis temporárias de 2020», Revista do Ministério Público, n.º especial COVID-19 (2020), pp. 335–338 | https://cedis.novalaw.unl.pt/wp-content/uploads/2022/04/HC_2020_O_arrendamento_urbano_nas_leis_temporarias_de_2020_RMP_EspecialCovid-19.pdf | 2026-11-23 |
| F21 | PGDL, NRAU, versões dos arts. 15.º a 15.º-U (no repositório: `data/lei-das-rendas/artigos.json`, parte 1) | https://www.pgdlisboa.pt/leis/lei_mostra_articulado.php?nid=691&tabela=leis | 2026-11-14 (parte 1); relido no ficheiro a 2026-11-23 |
| F22 | Portarias n.º 49/2024 e 50/2024 (DR, 15/02/2024); BAS a funcionar a 16/02/2024 (F10) | https://vlex.pt/vid/portaria-n-49-2024-1029702563 | 2026-11-23 |
| F23 | Dossier da parte 1, `editorial/lei-das-rendas/dossier.md` (N88, N89) | — | 2026-11-21/22 |
| F24 | INE, metainformação do indicador 0007348 (DGPJ): definição da duração média dos processos findos e mudança de recolha em 2007 | https://www.ine.pt/ine/json_indicador/pindicaMeta.jsp?varcd=0007348&lang=PT | 2026-11-23 |
| F25 | RTP, «PSD e Chega chegaram a acordo para alterar na especialidade proposta do Governo sobre arrendamento» (30/09/2026). Copiada do dossier da parte 1 (F27) | https://www.rtp.pt/noticias/pais/psd-e-chega-chegaram-a-acordo-para-alterar-na-especialidade-proposta-do-governo-sobre-arrendamento_n1768795 | 2026-11-23 (relida: tem «rápido e eficaz»; parte 1: 2026-11-21/22) |
| F26 | Observador, «PSD e Chega com acordo escrito para as rendas, mas nada está garantido» (01/10/2026). Copiada do dossier da parte 1 (F28) | https://observador.pt/especiais/psd-e-chega-com-acordo-escrito-para-as-rendas-mas-nada-esta-garantido/ | 2026-11-23 (relida: diz «cujo despejo tem de ser rápido», sem «eficaz»; parte 1: 2026-11-21/22) |

## Checklist
- [x] Pergunta do leitor concreta (secção 1)
- [x] Equívocos com prova e veredito (E2: a prova da Renascença não serve; usadas ALP e CNN)
- [x] Achados ligados a IDs
- [x] Números com fonte, período, unidade, base, consulta e estado
- [x] Contas em código (`build-lei-das-rendas-despejos.py`; derivados em `derived`)
- [x] Não há euros ao longo do tempo
- [x] Revisões (PORDATA: 2007, 2015, 2021), quebras de série (2003, 2007, 2014) e dados provisórios nas ressalvas
- [x] «O que os dados não permitem dizer» preenchido
- [x] Fio B a partir dos mesmos dados; personagens fictícias assinaladas
- [x] Visualizações com dados e restrições
- [x] CSV e código nos caminhos do repositório
