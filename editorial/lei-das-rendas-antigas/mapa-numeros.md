# Mapa de números: lei-das-rendas-antigas (parte 3) — rascunho v4 (gráficos V2 e V3 e «Em resumo» redesenhados a 2026-12-04)

Cada número e facto datado do `rascunho.md` v4 (texto, gráficos, palpites, separadores), com o ID do dossier
corrigido depois da revisão 2 (`dossier.md`, ressalvas «Correções da revisão 1» e «Correções da revisão 2») e o sítio de
onde a página o deve ler.
Arredondamentos assinalados; nenhuma mudança de unidade, período ou base. Na implementação, todos os números vêm de
`old-rents-data.ts` (`censuses`, `planapp`, `planappAge`, `planappIncome`, `derived`) ou dos CSV, nunca escritos à mão
no JSX. Os números de regras legais, de estimativas do Governo e do limiar (N26–N30) não estão nos CSV: entram como constantes
num módulo de dados do artigo (por exemplo, um objeto `context` ao lado de `old-rents-data.ts`), com a fonte.

Não usado em lado nenhum: `derived.upTo1990ShareBelow200_2011` (87,2%), excluído no dossier (secção 5).
Saiu na v2: o palpite Q1 (5%, 16%, 35%) e a comparação 166,54 euros contra «300 a 399,99 euros» no fio B do §3.
Saiu na v3: «12 dias depois» (§1), «no máximo cerca de 17%» (Q2, §2), «só» no título do V2, «cinco salários mínimos
anuais» e «Desde 2023, os contratos destes inquilinos já não transitam» (§2).
Saiu do texto na v4 (introdução e §2 condensadas a pedido do editor; nenhum valor mudou): os 74 anos da D. Amélia e a
época «Antes de 1987» (abertura, sem destino: fio B). Passaram só para o Método: o ECO e os 150 mil (abertura); os
223 185, a citação «não se traduz num novo contrato», «cinco vezes o salário mínimo anual», os prazos de transição,
o que acontecia no fim da transição, «depois de uma primeira atualização», e os 18 462 / 70,5% / 15 992 euros (§2).

## Números do INE (Censos)

| Onde | Valor como aparece | O que é | ID | Origem na página |
|---|---|---|---|---|
| Subtítulo; contador; §1; V1; V2; caixa final; Em resumo (frase e número do cartão); Método | 151 620 | casas arrendadas de residência habitual com contrato até 1990, Censos 2021 | N1 | `censuses[1].upTo1990`; `planapp` `alojamentos_ate_1990` |
| V1 | 922 810 | total de casas arrendadas de residência habitual, 2021 | N2 | `censuses[1].rented` |
| §1; V1; Em resumo | 16,4% | N1 / N2 | N3 | `derived.upTo1990Share2021` |
| §1 | «cerca de uma em cada seis» | 16,4% arredondado (1/6 = 16,7%) | N3 | texto |
| V1 (título) | «16 em cada 100» | 16,4% arredondado | N3 | `derived.upTo1990Share2021` |
| V1 (desenho) | 16,4 casas em 100 (16 cheias e uma a 40%) | N3 | N3 | `derived.upTo1990Share2021` |
| V1 | 268 912 | contratos até 1990, Censos 2011 | N8 | `censuses[0].upTo1990` |
| V1 | 778 883 | total de casas arrendadas, 2011 | N9 | `censuses[0].rented` |
| §1; V1; Em resumo | 34,5% | N8 / N9 | N9 | `derived.upTo1990Share2011` |
| §1 | «mais de uma em cada três» | 34,5% (> 33,3%) | N9 | texto |
| V1 (título) | «35 em cada 100» | 34,5% arredondado | N9 | `derived.upTo1990Share2011` |
| V1 (desenho) | 34,5 casas em 100 (34 cheias e uma a meio) | N9 | N9 | `derived.upTo1990Share2011` |
| Subtítulo; §1 (A1) | «menos de metade do peso de 2011» | 16,4% / 34,5% = 0,48 | N3, N9 (A1) | texto |
| §1 | 117 292 | N1 − N8 | N10 | `derived.upTo1990Change2011to2021` (valor absoluto) |
| §1; §3; Método | 43,6% («43,6% a menos»; «saíram 43,6%») | N1 / N8 − 1 | N10 | `derived.upTo1990Change2011to2021Pct` (valor absoluto) |
| §1; V1 (legenda) | 18,5% | variação do total de casas arrendadas, 2011–2021 | N21 | `derived.rentedChange2011to2021Pct` |
| Q3; §3; V3; Em resumo (frase e número do cartão) | 78,9% | contratos até 1990 com renda < 200 euros, 2021 | N16 | `derived.upTo1990ShareBelow200_2021` |
| Q3; §3 | «quase quatro em cada cinco» | 78,9% arredondado (4/5 = 80%) | N16 | texto |
| Q3; §3; V3; Em resumo | 11,0% | contratos de 2017–2021 com renda < 200 euros, 2021 | N16 | `derived.latestShareBelow200_2021` |
| V3 (título) | «1 em cada 9» | 11,0% arredondado (1/9 = 11,1%) | N16 | texto |
| §3; V3 | 47,9% («quase metade») | contratos até 1990 com renda < 100 euros | N22 | CSV `peso_acumulado_pct`, escalão «De 75 a 99,99 euros», `ate_1990` |
| §3; V3 | 3,8% («menos de 4 em cada 100») | contratos de 2017–2021 com renda < 100 euros | N22 | idem, grupo «Entre 2017 e 2021» |
| §3; V3; Em resumo | «entre 100 e 149,99 euros» | escalão da mediana, contratos até 1990 | N14 | `derived.upTo1990MedianBand2021` |
| §3; V3; Em resumo | «entre 300 e 399,99 euros» | escalão da mediana, contratos de 2017–2021 | N15 | `derived.latestMedianBand2021` |
| Dados (tabela «Renda em 2021») | 12 percentagens por grupo | distribuição completa por escalão, 2021 (desde 2026-12-04 só na tabela; o V3 mostra quatro grupos) | N17 | `censuses[1].upTo1990ByBand`, `latestByBand` (÷ total do grupo) ou CSV `peso_pct` |
| V3 (colchete) | «78,9% abaixo de 200 €», «11,0% abaixo de 200 €» | limite de escalão do INE; o colchete vai do zero ao fim do grupo «100 a 199,99 €» | N16 | `derived.upTo1990ShareBelow200_2021`, `derived.latestShareBelow200_2021` |
| V3 (triângulo a 50%) | «mediana: 100 a 149,99 €», «mediana: 300 a 399,99 €» | escalão da mediana de cada grupo | N14, N15 | `derived.upTo1990MedianBand2021`, `derived.latestMedianBand2021` (rótulo curto `shortBandLabel`) |
| Q3 (opções) | 25, 50, 79 | opções; 79 = N16 arredondado | N16 | texto |

### Números derivados para o V3 (desde 2026-12-04)

O V3 junta os 12 escalões do INE em quatro grupos de renda (`rentGroupLimits` = 100, 200 e 400 euros, em
`context-data.ts`). As partes são calculadas por `groupBands` (`lib/oldrents/oldrents.ts`) sobre as contagens exatas de
N17 e arredondadas a uma casa decimal; o teste `the four rent groups of V3 …` (`lib/oldrents/oldrents.test.ts`) soma os
escalões do CSV `renda-contratos-ate-1990-vs-recentes-2021.csv` e confere cada parte, a soma 100,0 e a coerência com N16
e N22. Nenhum valor novo da fonte; nenhum número novo no texto.

| Onde | Valor como aparece | O que é | ID | Origem na página |
|---|---|---|---|---|
| V3 (barra e tabela) | 47,9% / 3,8% | contratos até 1990 / de 2017–2021 com renda < 100 euros | N22 (igual) | `figures.oldGroups[0]`, `figures.recentGroups[0]` |
| V3 (barra e tabela) | 31,0% / 7,2% | renda de 100 a 199,99 euros (escalões «100 a 149,99» + «150 a 199,99»); 47,9 + 31,0 = 78,9 e 3,8 + 7,2 = 11,0 (N16) | derivado de N17 | `figures.oldGroups[1]`, `figures.recentGroups[1]` |
| V3 (barra e tabela) | 17,6% / 42,7% | renda de 200 a 399,99 euros («200 a 299,99» + «300 a 399,99») | derivado de N17 | `figures.oldGroups[2]`, `figures.recentGroups[2]` |
| V3 (barra e tabela) | 3,5% / 46,3% | renda de 400 euros ou mais («400 a 499,99» até «1000 ou mais») | derivado de N17 | `figures.oldGroups[3]`, `figures.recentGroups[3]` |
| V3 (legenda) | «12 escalões», «quatro grupos» | número de escalões do INE e de grupos do gráfico | N17 | `figures.oldBands.length`, `figures.oldGroups.length` |

## Números da PlanAPP

| Onde | Valor como aparece | O que é | ID | Origem na página |
|---|---|---|---|---|
| Abertura (citação da Lusa) | «124.083 contratos de arrendamento habitacional anteriores a 1990» | o número da PlanAPP, citado pela Lusa (grafia do original) | N5; E1, F7 | texto (citação) |
| §4 | «124 mil» (sem aspas) | o mesmo número, arredondado, como circula nas notícias | N5; E1, F7 | texto |
| §2; V2; §4; Em resumo; Método | 27 537 | casas até 1990 com senhorio público ou sem fins lucrativos | N4 | `planapp` `alojamentos_ate_1990_senhorio_publico_ou_sem_fins_lucrativos` |
| §2 | 18,2% | N4 / N1 | N6 | 100 − `derived.privateLandlordUpTo1990Share2021` (81,8) [ver nota 1] |
| V2 (rua 1, desde 2026-12-04) | «81,8 casas» (etiqueta) e 81,8 casas acesas em 100; «18,2 em 100» (legenda) | N5 / N1 e N4 / N1, em cada 100 casas com contrato até 1990 | N6 | `derived.privateLandlordUpTo1990Share2021` (`figures.privateShare`); `figures.publicShare` |
| V2 (rua 2, desde 2026-12-04) | «até 17,0 casas» (etiqueta) e 17,0 casas riscadas em 100 | N7 / N5: limite superior das casas com pedido, em cada 100 com senhorio privado | N13 | `derived.rabcPrivateShareOfPrivateUpTo1990` |
| §2; Q2; V2; Método | 124 083 | casas até 1990 com senhorio privado | N5 | `planapp` `alojamentos_ate_1990_restantes` |
| Método | 223 185 | pessoas residentes nesses 124 083 | N11 | `planapp` `residentes_nos_restantes` |
| Q2; V2 (título, legenda da rua 2 «até 21 084 (pessoas; as casas são no máximo isto)»); §2; §4; caixa final; Em resumo (frase e número do cartão); Método | 21 084 | inquilinos com senhorio privado que pediram o comprovativo de RABC pelo menos uma vez, 2013–2022 (cumulativo; não é o total de protegidos) | N7 | `planapp` `arrendatarios_rabc_senhorio_privado` |
| Q2; V2 (legenda); §2; Método | «no máximo 17%» («menos de um em cada cinco») | N7 / N5; limite superior da parte das casas | N13 | `derived.rabcPrivateShareOfPrivateUpTo1990` (17,0) |
| Q2 (opções) | 95, 50, 17 | opções; 17 = N13; 95 e 50 são distratores | N13 | texto |
| §2 (fio B); Método | 21 614 | pediram o comprovativo e estão nos Censos com contrato anterior a 1990 (qualquer senhorio) | N19 (base); N24 − N25 | `planapp` `arrendatarios_rabc_nos_censos` |
| §2 (fio B) | 530 | dos 21 614, com senhorio público | N19 (base: 21 084 + 530 = 21 614) | `planapp` `arrendatarios_rabc_senhorio_publico` |
| §2 (fio B) | 80,9% («têm mais de 70 anos, segundo o estudo»; sem data) | dos 21 614, com mais de 70 anos; data de referência não indicada pela PlanAPP | N19 | `derived.rabcOver70Pct` |
| Método (desde a v4) | 18 462 | agregados com IRS de 2020 | N20 (base) | `derived.rabcIncomeKnown` |
| Método (desde a v4) | 70,5% | desses, rendimento declarado até 15 992 euros por ano | N20 | `derived.rabcIncomeUpTo15992Pct` |
| Método (desde a v4) | 15 992 euros | limite superior do escalão de rendimento | N20 | `planappIncome` (escalão «11 285 a 15 992 €») |
| §3 (fio B); Método | 166,54 euros | renda média dos 21 084 (estimativa pelos pontos médios) | N18 | `planapp` `renda_media_rabc_senhorio_privado` |
| Dados (tabela 3, se o editor a quiser completa) | 166 837 | pedidos do comprovativo, 2013–2022, todos os anos somados | N23 | `planapp` `pedidos_rabc_2013_2022` |
| Dados (idem) | 43 295 | pessoas distintas que fizeram esses pedidos | N24 | `planapp` `arrendatarios_rabc_distintos` |
| Dados (idem) | 21 681 | pessoas que o cruzamento não encontrou nos Censos 2021 com contrato anterior a 1990; causa não medida | N25 | `planapp` `arrendatarios_rabc_fora_dos_censos` (descrição corrigida) |

## Regras legais e limiar (N26, N27, N30)

| Onde | Valor como aparece | O que é | ID / fonte |
|---|---|---|---|
| Abertura | NRAU, «de 2006» | Novo Regime do Arrendamento Urbano, Lei n.º 6/2006 | F16 (NRAU, Lei 6/2006); N27 |
| §2 («Terceira pista») | «Desde 2012» | o senhorio pode iniciar a transição; regime do comprovativo (Lei 31/2012) | N26, N27 (versões de 2012 do art. 35.º); F16 |
| Método | «cinco vezes o salário mínimo anual (cinco RMNA)» | RABC < 5 RMNA | N26, N27; F16 |
| §2; Método | «Baixo rendimento» é o nome da lei, não um retrato de pobreza: «segundo a PlanAPP, o limiar inclui a larga maioria dos rendimentos dos agregados portugueses» | escala do limiar (paráfrase; a p. 22 diz «inclui», a p. 12 «abranja») | N30; F3, pp. 12 e 22 |
| §2; Método | §2: «Com ele, a passagem ficava adiada»; Método: período de transição de 5 anos (Lei n.º 31/2012), 8 (Lei n.º 43/2017), 10 (Lei n.º 2/2020) | art. 35.º, n.º 1, versões de 2012 a 2020 | N26; F16; F3, pp. 7–9 |
| Método | «no fim do qual o senhorio podia promover a passagem ao NRAU» | art. 35.º, n.º 6, versões de 2012 a 2020 | N26; F16 |
| Método | «renda proposta pelo senhorio; sem acordo, prazo de cinco anos ou fim do contrato com indemnização» | transição pelo regime de 2012 (arts. 30.º a 33.º), descrito pela PlanAPP | N26; F3, p. 7 |
| §2; Método | «desde a Lei n.º 56/2023, o contrato já não transita» | art. 35.º, n.º 1, na redação da Lei 56/2023 | N26; F16, F17 |
| §2 | «a transição dependia de o senhorio a iniciar, avisa a PlanAPP»; Método: «o pedido dependia de o senhorio iniciar a transição» | PlanAPP sobre o processo de transição | F3, p. 12; A3 («o que os dados não permitem dizer») |
| §2; Método | comprovativo «pedido todos os anos»; «devia ser pedido todos os anos» | pedido anual do comprovativo | N7 (F3, pp. 10–12) |
| Método (desde a v4) | «depois de uma primeira atualização, a renda ficava nesse valor» | art. 35.º, n.º 4, nas versões de 2012: «valor da primeira renda devida» durante o período transitório | N27; F16 |
| §2; V2 (legenda); §4; Em resumo; Método | 65 ou mais anos; deficiência com incapacidade de 60% ou mais | proteção do art. 36.º do NRAU, que não passa pelo comprovativo e que os dados da AT não contam | N26; F3, p. 8; F16 |
| §2; Método | §2: os inquilinos com 65 ou mais anos ou com deficiência «também não transitam e invocam essa condição sem comprovativo»; Método: «só passavam por acordo» | art. 36.º, n.º 1: «só fica submetido ao NRAU mediante acordo entre as partes» (desde 2012); «não transitam» (Lei 56/2023) | N26; F16, F17 |
| §2; Método | «desde 2023, a lei diz expressamente que o senhorio pode atualizar estas rendas todos os anos pelo coeficiente de atualização, calculado a partir da inflação» | arts. 35.º, n.º 2, e 36.º, n.º 6, com remissão para o art. 24.º (coeficiente = variação do IPC sem habitação); faculdade do senhorio | N27; F16, F17 |

## Estimativas do Governo e proposta de lei (N28, N29)

| Onde | Valor como aparece | O que é | ID / fonte |
|---|---|---|---|
| §1; Em resumo; Método | cerca de 130 mil («A 15 de julho, o ministro … disse no Parlamento que seriam cerca de 130 mil») | estimativa do Governo, dada pelo ministro das Infraestruturas e Habitação, Miguel Pinto Luz, no Parlamento, 15/07/2026, segundo o Jornal de Negócios; sem método | N28 (a); F13 |
| §1; Método | «em julho de 2026»; «A 15 de julho»; «a 27 de julho» («numa notícia de 27 de julho» no Método) | 15/07/2026, data da audição e da notícia; 27/07/2026, data de publicação da peça da Lusa | N28; F13, F14 |
| §1 | «o Governo, em respostas à Lusa, deu outra: o universo deve rondar «os 30-50 mil contratos»» (fragmento literal); «30 a 50 mil» (Em resumo, Método) | estimativa do Governo, em peça da Lusa com respostas do Ministério das Infraestruturas e Habitação, publicada a 27/07/2026; sem método | N28 (b); F14 |
| §4; caixa final; Método | as estimativas são «de quantos contratos anteriores a 1990 existem hoje»; Método: «contam contratos anteriores a 1990, não contratos fora do regime novo» | o que as estimativas medem; um contrato que transitou mantém a data | N28; F3, p. 23 |
| Método | nenhuma das estimativas está no texto da PL 103/XVII | exposição de motivos e anteprojeto lidos por OCR | N28; F12 |
| Contador; §1; §2; §4; caixa final; Em resumo; Método | «nenhuma estatística oficial diz», «não há contagem oficial» | não há contagem oficial depois de 2021 | A1; «o que os dados não permitem dizer»; N28 |
| §4 | «a proposta de lei em que o Governo pede ao Parlamento autorização para alterar o NRAU»; «aprovada na generalidade a 30 de setembro»; «a 30 de novembro de 2026, está na comissão, na fase de especialidade» | PL 103/XVII/1, autorização legislativa; generalidade e baixa à comissão a 30/09/2026; sem fase posterior registada a 30/11/2026 | N29; F11 (provisório: confirmar à publicação) |

## Citações, datas e outros factos

| Onde | Valor como aparece | O que é | ID / fonte |
|---|---|---|---|
| Abertura | «124.083 contratos …» entre as rendas «que se encontram congeladas»; «fora do Novo Regime do Arrendamento Urbano (NRAU)» (paráfrase desde a v4); novembro de 2023 | notícia da Lusa no Observador, 21/11/2023, prova de E1 | E1; F7 |
| Abertura | «Existirão cerca de 120 mil arrendamentos habitacionais com rendas congeladas», DN, fevereiro de 2026 | legenda citada inteira (conjetura) | E1; F6 (27/02/2026) |
| Método (desde a v4) | «universo potencial» de 150 mil imóveis, ECO, 2023 | exemplo de quem pôs a ressalva no título (não prova de E1) | E1, nota; F9 (23/02/2023) |
| §4 | 150 mil, 124 mil, 120 mil (sem aspas) | os números que circulam, das três peças acima | E1; F9, F7 (N5), F6 |
| Abertura; Método | «o contrato em vigor, independentemente das posteriores atualizações do valor da renda» | pergunta dos Censos 2021 | F10; ressalva «Data do contrato» |
| Método | «a data inicial independentemente das posteriores actualizações do valor da renda» | pergunta dos Censos 2011 | F4, F5; ressalva «Data do contrato» |
| Método | «não se traduz num novo contrato» | PlanAPP sobre a transição (citação literal) | F3, p. 23; ressalva «Data do contrato» |
| §2; Método | novembro de 2023; com o INE e a AT; art. 228.º da Lei n.º 12/2022 | o estudo da PlanAPP | F3 |
| Q2; V2; §2; Em resumo; Método | 2013–2022 («pelo menos uma vez») | período dos pedidos do comprovativo | N7 |
| Método | IRS de 2020 | ano do rendimento | N20 |
| §4 | Governo aprovou em 2023 uma compensação aos senhorios de rendas anteriores a 1990 | título da Lusa | F8 (30/11/2023) |
| Método | Decreto-Lei n.º 321-B/90, de 15 de outubro; 18 de novembro de 1990 | RAU; data da compensação | ressalva «Até 1990 não é antes do RAU»; F8 |
| Método; V1 | épocas «Antes de 1975», «1975 - 1986», «1987 - 1990»; «Antes de 1987», «Entre 1987 e 1990» | épocas somadas | N1, N8; metodologia |
| Método; Dados | 12 escalões | escalões de renda do INE | N17 |
| Método | 151 620 − 27 537 = 124 083 | verificação do script | N5; secção 8 |
| Dados; Fontes | 30 de novembro de 2026; 28 de novembro de 2026 | datas de consulta | secções 4 e 9 |
| Metadados | 2011–2022 | período dos dados (Censos 2011 e 2021; pedidos 2013–2022) | N1, N7, N8 |

## Fio B (D. Amélia, fictícia)

| Onde | Valor como aparece | ID / fonte |
|---|---|---|
| Abertura | contrato de 1978, casa em Lisboa | dossier, secção 6; parte 1 |
| Abertura | respondeu à senhoria em março de 2013, a invocar baixo rendimento | dossier, secção 6; parte 1 |
| §1 | «seria uma das 151 620» | dossier, secção 6 (N1) |
| §2; caixa final | tem o perfil dos 21 084 | dossier, secção 6 (N7) |
| Abertura | o contrato nunca passou ao regime novo | **parte 1** (dossier da parte 1, N40; rascunho v4, §3), não deste dossier |
| §3 | sem renda atribuída; só a média do grupo (166,54 euros) | dossier, secção 6 (N18) |

## Notas
1. **18,2%.** O `derived` tem 81,8% (N6, senhorio privado); 18,2% é o complemento, também em N6. Se a página o
   calcular, usar `100 − derived.privateLandlordUpTo1990Share2021` ou `N4 / N1` com uma casa decimal (27 537 / 151 620 =
   18,16%), que dá o mesmo arredondado.
2. **47,9% e 3,8%** não estão em `derived`: lê-los da coluna `peso_acumulado_pct` do CSV ou calculá-los a partir de
   `censuses[1]` (soma dos quatro primeiros escalões ÷ total do grupo).
3. **Arredondamentos em frações** («uma em cada seis», «35 em cada 100», «1 em cada 9», «quase quatro em cada cinco»):
   todos a menos de 1 ponto percentual do valor do dossier.
4. **«No máximo 17%».** N13 mistura pessoas e casas; como cada um dos 21 084 vive num dos 124 083 alojamentos, as casas
   com pedido são no máximo 21 084, logo no máximo 17,0% (dossier, N13).
5. **Euros.** «euros» no texto corrido, títulos, descrições e legendas; «€» só nos rótulos dentro dos gráficos e nas
   tabelas (norma das páginas publicadas). Os valores não mudam.
