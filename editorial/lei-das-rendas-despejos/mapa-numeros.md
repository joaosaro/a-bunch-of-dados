# Mapa de números: lei-das-rendas-despejos (parte 2) — versão 4

Cada número, data, citação e atribuição do `rascunho.md` (versão 4, 2026-11-23, correções da revisão 3), com o ID do
`dossier.md` revisto e o sítio dos dados. Arredondamentos assinalados. Na coluna «Dados», o CSV é de
`apps/web/public/data/lei-das-rendas-despejos/` e os objetos (`courtEvictions`, `derived`, `scale`…) são de
`evictions-data.ts`. Na página, todos estes valores devem vir dos módulos de dados e de
funções em `lib/`, nunca de literais no JSX (AGENTS.md). **Texto** = facto sem número (datas de leis, citações,
definições). **Regra da v2 (B4):** medianas e percentis interpolados não aparecem no texto nem nos títulos; só
percentagens por escalão e o escalão onde cai a mediana. Os valores interpolados ficam na tabela do separador Dados, com «≈».

## Título, subtítulo e contador
| Onde | Como aparece | ID | Dados | Nota |
|---|---|---|---|---|
| Título | «não é rápido» | E1, A1, N31, N52 | — | veredito Incompleto; posição do autor apoiada no §1 (R8) |
| Título | «nem impossível» | E2, N13 | — | veredito Falso |
| Título | «Quanto tempo demora, afinal?» | decisão do editor | texto | sem número |
| Subtítulo | «cerca de 2 500 pedidos de despejo por ano no balcão» | A2, N4–N6 | `balcao-despejo-indicadores-2014-2025.csv` (`pedidos` 2023–2025: 2 672, 2 478, 2 530) | arredondamento |
| Subtítulo | «menos 45% do que em 2015, o ano mais alto com dados» | N1, N42 | `derived.requests2025vs2015Pct` (−44,9); 2015 = máximo dos anos com dados (4 589) | arredondado; R7 (sem «pico») |
| Subtítulo | 293 dias, «do pedido ao fim» | N32 | `balcao-despejo-duracao.csv` (linha IGFEJ) | média |
| Subtítulo | 11 a 12 meses, «só até à sentença» | N34, N35 | `acoes-despejo-duracao-media-1993-2025.csv` (2021–2025) | média |
| Subtítulo | «não encontrámos nenhuma fonte oficial que publique a mediana» | A1 | — | R4 |
| Subtítulo | «nas oposições e incidentes que o balcão envia a tribunal… na maioria dos anos, mais de metade acaba em 3 meses» | N37, A4, N10 | `duracao-percentis-escaloes-2007-2025.csv` (`bna_acao`, `pct_ate_3_meses` > 50 em 2014–2019 e 2022–2025; 40,6 em 2020, 49,5 em 2021) | 10 de 12 anos |
| Subtítulo | «uma minoria arrasta-se por mais de um ano» | N37 | idem (`pct_mais_de_1_ano` 1,1–20,6) | |
| Período dos dados | 1993–2025 | N34, N20 | `courtEvictionDuration` (1993), `lastFullYear` | |
| Contador | 293 dias; «pode ser a entrega da casa ou outro motivo de extinção do procedimento» | N32 | `balcao-despejo-duracao.csv` | R2: sem «desistência» |
| Contador | «não encontrámos nenhuma fonte oficial que publique a mediana» | A1 | — | R4 |
| Contador | 12 meses em 2025, só até à sentença | N34, N35 | `courtEvictionDuration` 2025 (`source: 'mj'`) | |
| Contador, fonte | IGFEJ via DN (29/09/2026); MJ via CNN Portugal (12/05/2026) | F9, F8 | — | |

## Abertura
| Onde | Como aparece | ID | Dados | Nota |
|---|---|---|---|---|
| Nota de abertura | «segundo de três artigos» | decisão do editor | texto | |
| §1 | «Três, quatro e cinco anos», ALP ao DN, 2024 | N47, E2, F10 | texto | citação |
| §1 | «dois ou três anos», senhorios à CNN Portugal, maio de 2026 | N47, E2, F8 | texto | citação |
| §2 | 2012; Lei Cristas cria o procedimento especial de despejo e o balcão | N48 | `leis-tempo-despejo-2012-2026.csv` (2012-08-14) | |
| §2 | «célere e eficaz» (DGAJ) | E1, F7 p. 2 | texto | citação da DGAJ a resumir a Lei 31/2012 |
| §2 | «Catorze anos depois» | N48 | — | 2012 → 2026 |
| §2 | acordo PSD–Chega, «rápido e eficaz» (RTP, 30 de setembro de 2026) | E1, N56, F25 (parte 1: N89, F27) | texto | R2 da revisão 3: fonte própria; o Observador (F26) não tem «eficaz» |
| §2 | a proposta do Governo volta a simplificar o procedimento | N49 (parte 1, N88) | texto | em especialidade; não está em vigor |
| Personagens | Joaquim, Sintra, 2025; «três meses de rendas em atraso» | fio B; N18; F21 (CC 1083.º, n.º 3: mora «igual ou superior a três meses», Lei 43/2017) | texto | fictício |
| Personagens | Fernanda, Lisboa, ação em tribunal | fio B | texto | fictícia |
| §acórdãos | «Na parte 1 prometemos também ler acórdãos. Ficaram de fora» | decisão do editor (estado.md) | texto | sem promessa |

## 1. Quanto tempo demora um despejo?
| Onde | Como aparece | ID | Dados | Nota |
|---|---|---|---|---|
| Q1, opções | 3 meses / cerca de um ano / 3 a 5 anos | N34, N47 | — | a opção «3 a 5 anos» é a citação da ALP |
| Q1, resposta | 12 meses em 2025; 11 em cada ano de 2021 a 2024 | N34 | `acoes-despejo-duracao-media-1993-2025.csv` | média |
| Texto | 12 meses (2025); 11 (2021–2024) | N34 | idem | |
| Texto | «casos de três a cinco anos podem existir… a distribuição não é publicada» | E2, A1 | — | |
| Texto | DGPJ: da entrada à decisão final, mesmo com recurso; sem execução | N35, F24 | texto | «independentemente do trânsito em julgado» |
| Texto | 293 dias, cerca de 9,6 meses | N32 | `balcao-despejo-duracao.csv`; `derived.counterMeanDays293InMonths` | |
| Texto | o fim pode ser a desocupação ou outro motivo de extinção (por exemplo, uma desistência, que o levantamento regista à parte); o DN fala do novo balcão; anos da média e recusados desconhecidos; o mesmo artigo conta registos desde 2013, mas não diz que a média os cubra; «não é previsão para o caso do Joaquim» | N32, N14, N16, fio B | texto | R2 da revisão 2; R1 da revisão 3 (o «2013» é do artigo, não da média) |
| Texto | «a nosso ver… nenhum destes dois números é rápido; adiante vemos os troços em que o tempo é bem mais curto» | E1 | texto | opinião do autor; R3 da revisão 3 |
| Texto | 2,7 a 4,0 meses sem oposição; 6,9 a 10,6 com oposição (2014–2017) | N31 | `balcao-despejo-duracao.csv` (2,70–3,95; 6,85–10,59) | arredondado a 1 casa decimal |
| Texto | DGAJ 2016 e 2017: balcão 7,0 e 6,3 meses até ao título; tribunal 7,2 e 8,4 até à decisão | N52 | `derived.dgajCounterVsCourt` (7,0 · 6,25 vs 7,23 · 8,36) | 6,25 → 6,3; 7,23 → 7,2; 8,36 → 8,4 |
| Texto | o balcão abaixo por 0,2 e 2,1 meses; a DGAJ não separou os casos com contestação | N52 | `derived.dgajCounterVsCourt.*.difference` (−0,23; −2,11) | R5 (ii) |
| Texto | a PORDATA dá valores mais altos para esses anos | N34 | — | R5 (iii): os 12 e 10 passam a §3, em intervalo |
| Texto | recusados definitivamente 34% a 45% | N9 | `derived.counterSharesOfRequests2014to2017.*.recusados` (33,8–45,4) | arredondado; contagem por confirmar (N9) |
| V1, linha 1 | 2,7 a 4,0 meses | N31 | `balcao-despejo-duracao.csv` (sem oposição) | |
| V1, linha 2 | 6,9 a 10,6 meses | N31 | idem (com oposição) | |
| V1, linha 3 | 9,6 meses, «293 dias» | N32 | idem (linha IGFEJ) | |
| V1, linha 4 | 12 meses (2025); marca em 11 (2021–2024) | N34, N35 | `acoes-despejo-duracao-media-1993-2025.csv` | |
| V1, botão | faixa de 36 a 60 meses, «o que dizem alguns proprietários (DN, 2024)» | N47, F10 | — | conversão de «três, quatro e cinco anos» em meses (3 × 12, 5 × 12) |
| V1, título | «perto de 10 meses… 12 meses só até à sentença» | N32, N34 | idem | 9,6 arredondado |

## 2. Porque é que a média engana?
| Onde | Como aparece | ID | Dados | Nota |
|---|---|---|---|---|
| Texto | «não encontrámos nenhuma fonte oficial que publique mais do que médias» | A1, ressalva «Média e mediana» | — | R4 |
| Texto | escalões «até 3 meses, de 3 a 6, de 6 a 12» | N37, ressalva «Método dos percentis» | `durationBands` | |
| Texto | oposição em 7% a 8% dos pedidos (2014–2017) | N10 | `derived.counterSharesOfRequests2014to2017.*.oposicoes` (7,0–7,8) | arredondado |
| Texto | com os incidentes, os processos de ação especial enviados a tribunal: 9% a 14% dos pedidos; «na altura uma minoria» | N10 | `derived.pedCourtActionEntriesShareOfRequests2014to2017` (14,4 · 11,8 · 8,7 · 9,5) | R1; 8,7 → 9; B1 da revisão 3 («de ação especial») |
| Texto | com o novo balcão, o juiz decide sempre a entrada quando não há oposição; no antigo, só se o inquilino não saísse de livre vontade | N10, N48, F21 (NRAU 15.º-L e 15.º-EA) | texto | B1 da revisão 3 |
| Texto (pergunta) | 2021: média de 7,1 meses | N50, N37 | `procedimento-despejo-fase-judicial-2013-2025.csv` (`duracao_media_meses` 2021) | |
| V2, título | «cerca de dois em cada três… antes da pandemia»; «em 2021, menos de metade» | N37 | `pct_ate_3_meses` `bna_acao` 2014–2019: 65,0–71,7; 2021: 49,5 | «dois em cada três» = 65–72% |
| V2, 2019 | 72% ≤ 3 meses; 4% > 1 ano; média 3,2 | N37 | `bna_acao` 2019: `pct_ate_3_meses` 71,7; `pct_mais_de_1_ano` 3,8; `media_oficial_meses` 3,2 | arredondado |
| V2, 2021 | 49,5% ≤ 3 meses; 21% > 1 ano; média 7,1 | N37 | `bna_acao` 2021: 49,5; 20,6; 7,1 | arredondado |
| V2, 2024 | 55% ≤ 3 meses; 4% > 1 ano; média 3,9 | N37 | `bna_acao` 2024: 55,2; 4,0; 3,9 | arredondado |
| V2, comparação | 25% ≤ 3 meses; 37% > 1 ano; média 13,1 | N40 | `acoes_declarativas_comuns` 2025: 24,6; 37,0; 13,1 | não são despejos |
| V2, colunas | % por escalão (5 colunas; a última soma 2–5, 5–8 e > 8 anos) | N37, N40 | `pct_ate_3_meses`; `pct_ate_6_meses − pct_ate_3_meses`; `100 − pct_ate_6_meses − pct_mais_de_1_ano`; `pct_mais_de_1_ano − pct_mais_de_2_anos`; `pct_mais_de_2_anos` | calculado no componente a partir das colunas do CSV |
| V2, faixa da mediana | 0–3 meses (2019, 2024); 3–6 (2021); 6–12 (comparação) | N37, N40 | `p50_escalao_de`, `p50_escalao_ate` | sem interpolação |
| V2, ponto | média oficial | N37, N40 | `media_oficial_meses` | |
| V2, legenda | «processos de ação especial (oposições e incidentes)»; 9% a 14% dos pedidos em 2014–2017, «na altura uma minoria» | N10 | `derived.pedCourtActionEntriesShareOfRequests2014to2017` | R1; B1 da revisão 3 |
| V2, legenda | BAS autorizações: mediana calculada 1,6 «muito acima» da média oficial 0,9 | N41, N39 | `bas_autorizacao` 2025 (`p50_mediana_meses` 1,6; `media_oficial_meses` 0,9) | R10; a frase da conferência (−2 a +2) saiu da legenda e fica no Método |
| Texto | 2021: 49,5% ≤ 3 meses; «um em cada cinco» > 1 ano; média 7,1 | N37, N50 | `bna_acao` 2021 (49,5; 20,6; 7,1) | |
| Texto | 2019: 72% ≤ 3 meses; 4% > 1 ano; média 3,2 | N37 | `bna_acao` 2019 | arredondado |
| Texto | 2014–2019 e 2022–2024: mais de metade ≤ 3 meses; nunca mais de 7% > 1 ano | N37 | `derived.bnaOutside2020to2021And2025` (mín. 52,6; máx. 6,5) | 6,5 → «7%» como teto |
| Texto | 2020 e 2021: média 6,6 e 7,1 | N50 | `procedimento-despejo-fase-judicial-2013-2025.csv` | |
| Texto | suspensão da pandemia não automática | N48, ressalva «Pandemia», F20 | `leis-tempo-despejo-2012-2026.csv` | texto |
| Texto | 2020: 130 entradas contra 289 em 2019; 2021: 178 | N27 | `procedimento-despejo-fase-judicial-2013-2025.csv` (`entrados`) | R9 |
| Texto | efeito de composição dos findos | ressalva «Pandemia», A4 | texto | sem causa |
| Texto | 2025: «12%» > 1 ano; categoria antiga residual | N37, N54 | `bna_acao` 2025 (`pct_mais_de_1_ano` 11,5); N54 (findos por trimestre 176 · 86 · 21 · 14) | arredondado |
| Texto | BAS abre em fevereiro de 2024 | N48, F22 | `leis-tempo-despejo-2012-2026.csv` (2024-02-16) | |
| Texto | Lei n.º 56/2023: sem oposição, o processo vai sempre a um juiz, que decide a entrada na casa | N48, N10 | idem (2023-10-06) | «sempre»: B1 da revisão 3 |
| Texto | 96% das autorizações em 3 meses ou menos (2025), contados da entrada em tribunal | N39 | `bas_autorizacao` 2025, `pct_ate_3_meses` 95,7 | arredondado |
| Texto | BAS com oposição 2025: 77% ≤ 3 meses; 97% ≤ 6 meses | N38 | `bas_acao` 2025 (`pct_ate_3_meses` 76,6; `pct_ate_6_meses` 96,8) | arredondado |
| Texto | 2025 primeiro ano com volume nestas categorias | N38, ressalva «BAS em 2024 e 2025» | `procedimento-despejo-fase-judicial-2013-2025.csv` (BAS só em 2025) | |
| Texto | ações comuns 2025: média 13,1; 37% > 1 ano; 16% > 2 anos; mediana entre 6 e 12 meses | N40 | `acoes_declarativas_comuns` 2025 (13,1; 37,0; 15,6; `p50_escalao_de/ate` 6–12) | arredondado |
| Texto | «se as ações de despejo forem parecidas… não o podemos confirmar» | A1 («o que os dados não permitem dizer») | — | R8 |
| Texto | 11 a 12 meses de média | N34 | `acoes-despejo-duracao-media-1993-2025.csv` | |

## 3. Sempre demorou isto?
| Onde | Como aparece | ID | Dados | Nota |
|---|---|---|---|---|
| V3, título | 21 meses em 2008; 8 em 2019; 12 em 2025 | N34 | `acoes-despejo-duracao-media-1993-2025.csv` (`figures.courtPeak`, `courtAt(2019)`, `courtLast`) | pedido do editor de 2026-11-23: sem a segunda medida no título; «série da PORDATA, com dados da DGPJ» na descrição |
| V3, legenda | valores revistos pela PORDATA em 2007, 2015 e 2021; 2025 do MJ em meses inteiros | N34 | idem (`revisto`) | sem marcas no gráfico; só legenda e Dados |
| V3, série | 1993–2025, valores anuais | N34 | idem (`duracao_media_meses`; `revisto` em 2007, 2015, 2021) | 2025 de outra fonte (MJ), em meses inteiros |
| V3, caixa, mini-gráfico | PORDATA 17 · 17 · 12 · 10; DGAJ 10,0 · 8,4 · 7,2 · 8,4 (2011, 2012, 2016, 2017) | N34, N36 | idem (`duracao_media_meses` e `duracao_media_meses_extracao_dgaj_2018`: 9,98 · 8,37 · 7,23 · 8,36); `courtMeasurePairs` | DGAJ arredondada a uma casa no gráfico |
| V3, caixa, tabela | 2011: 17 · 9,98; 2012: 17 · 8,37; 2016: 12 · 7,23; 2017: 10 · 8,36 | N34, N36 | idem | valores da fonte, sem arredondar |
| V3, caixa, texto | 2012–2017: PORDATA de 17 para 10 meses, menos 7; DGAJ de 8,37 para 8,36, «praticamente igual» | N34, N36 | `courtMeasureChange(…, 2012, 2017)`: −7 e −0,01 | diferenças calculadas; 2012 = ano da Lei Cristas (`promiseYear`), 2017 = último ano da DGAJ |
| V3, caixa, texto | DGAJ deixou de fora 2014 e 2015; dados não consolidados; só prédio urbano (habitação e profissão liberal) | N36, F7 p. 12, ressalva «Quebras de série» | texto | |
| V3, caixa, texto | foi com esta medida que a DGAJ comparou balcão e tribunal em 2016 e 2017 | N52 | texto | |
| V3, anotações | 2007 (Citius), 2014–2015, 2020–2021 | ressalva «Quebras de série», N48 | `leis-tempo-despejo-2012-2026.csv` | sem causa |
| Texto | anos 1990: 16 a 19 meses | N34 | idem (1993–1999: 18, 17, 16, 17, 16, 17, 19) | |
| Texto | 21 em 2008 | N34 | idem | |
| Texto | 12 em 2016; 8 em 2019 | N34 | idem | |
| Texto | 10 em 2020; 11 em 2021–2024; 12 em 2025, meses inteiros | N34 | idem | 11 → 12 pode ser arredondamento (N34) |
| Texto | 2014 e 2015 com cuidado; a DGAJ excluiu-os | ressalva «Quebras de série», F7 p. 12 | texto | |
| Texto | há uma segunda medida oficial, mais baixa e com descida muito menor; remete para a caixa | N36, N34 | texto | os intervalos «7 a 10 vs 10 a 17» saíram do texto (pedido do editor de 2026-11-23): os pares estão na caixa |
| Texto | Fernanda: médias de findos 8 (2019) e 12 (2025); não é previsão | N34, fio B, «o que os dados não permitem dizer» | idem | R5 |

## 4. Quantos despejos há, afinal?
| Onde | Como aparece | ID | Dados | Nota |
|---|---|---|---|---|
| Texto | o idealista noticiou um aumento de mais de 40% nos títulos de desocupação de 2025 face a 2024 | E3, F14, N13 | `balcao-despejo-indicadores-2014-2025.csv` (`titulos_alternativo` 2025: 1 447, +44%) | R12 da revisão 2; R4 da revisão 3 (sem ano, com a medida); página não lida na íntegra |
| Texto | DN/Dinheiro Vivo, 2024: «aumentam 17%» | E3, F10 | texto | título |
| Q2 | 4 589 (2015, o máximo); 2 530 (2025); −45%; +2,1% face a 2024 | N1, N6, N42 | `balcao-despejo-indicadores-2014-2025.csv`; `derived.requests2025vs2015Pct` (−44,9), `requests2025vs2024Pct` (2,1) | arredondado |
| V4, descrição | 2 530 (2025) vs 4 589 (2015); ~2 350 (2025) vs 8 197 (2006) | N6, N1, N20 | idem; `acoes-despejo-findas-1994-2025.csv` (`total_publicado`, `total_maximo`) | 2 342–2 354 arredondado a ~2 350 |
| V4, painel 1 | pedidos 2014–2017, 2019, 2022–2025; alternativas 3 090 e 2 562; sem dados 2013, 2018, 2020, 2021 | N1–N6, N8 | `balcao-despejo-indicadores-2014-2025.csv` (`pedidos`, `pedidos_alternativo`) | |
| V4, painel 2 | ações findas 1994–2025; 2025 = 2 342–2 354 | N20 | `acoes-despejo-findas-1994-2025.csv` | |
| V4, legenda | 2 439 (MJ), mais 4,1% | N22, N25 | `derived.courtEndedMj2025vsOpenDataPct` | |
| V4, legenda | 15 de fevereiro de 2024 (BNA → BAS) | dossier §4 (definição de «balcão»), N48 | — | |
| Texto | 2 530; −45% vs 2015 (o ano mais alto); −18% a −22% vs 2019; +2,1% vs 2024 | N1, N6, N42 | `derived.requests2025vs2019Pct` (−21,6; −18,1) | arredondado |
| Texto | faltam 2013, 2018, 2020, 2021; 2019+ pela imprensa; 2 562 | N8, N6 | | |
| Texto | 1 393 desocupações (2025), +37,5% | N13 | `balcao-despejo-indicadores-2014-2025.csv` (`desocupacoes`); `derived.vacated2025vs2024Pct` | |
| Texto | com o BAS, o caso sem oposição vai sempre a um juiz (antes, só se o inquilino não saísse de livre vontade) | N13, N10 | texto | B1 da revisão 3 |
| Texto | 2024 baixo, «ano em que o novo balcão começou a funcionar»; 28% abaixo dos títulos de 2016, «o ano com mais títulos dos que têm dados» | N13, N43, N11, N12, E3 | `derived.vacated2025vsTitles2016Pct` (−27,9); 2016 = 1 931, máximo de `titulos` | medidas podem não ser iguais; sem causa; R7, R11 |
| Texto | perto de 8 000 por ano antes de 2007; ~2 350 em 2025 | N20, N44, A2 | `courtEvictions` (1994–2006: 7 384–8 912) | ordem de grandeza |
| Texto | desde 2013, sem oposição pode ir ao balcão | N48 | `leis-tempo-despejo-2012-2026.csv` (2013-01-08) | |
| Texto | associações de proprietários: muitos senhorios «optam» por ir direto a tribunal | N55, F11 | texto | atribuição coletiva do DN, sem nome; R11 |
| Texto | menos ações em tribunal ≠ menos despejos | «o que os dados não permitem dizer» | texto | |
| Texto | entre ~2 200 e 2 650 desde 2021 | N20, E3 | `courtEvictions` (2021–2025: 2 187, 2 649, 2 519, 2 502, 2 342) | arredondado |
| Texto | pendentes 2 367 (2021), 2 306 (2022), 2 670 (2025), +16% vs 2022 | N22 | `acoes-despejo-ministerio-justica-2021-2025.csv`; `derived.courtPending2025vs2022Pct` (15,8) | arredondado |
| Texto | títulos = 41% a 45% dos pedidos (2014–2017) | N11 | `derived.counterSharesOfRequests2014to2017.*.titulos` (40,5–44,8) | arredondado |
| Texto | recusados definitivamente 34% a 45% | N9 | idem (`recusados`) | |
| Texto | oposição em 7% a 8% | N10 | idem (`oposicoes` 7,0–7,8) | |
| Texto | o balcão não sabe quantas casas foram entregues | N15 | texto | |
| V5, título | «menos de 3» pedidos por 1000 casas | N30 | `scale.counterRequestsPer1000Rented2025` (2,7) | R7 aplicada em parte |
| V5, descrição | 2,7 · 1,5 · 1,7 por 1000 (2025) | N30 | `escala-casas-arrendadas.csv`; `scale.counter*Per1000Rented2025`, `scale.courtHousingEndedPer1000Rented2025` | |
| V5, legenda | 922 810 casas (Censos 2021) | N28 | `scale.rentedDwellings2021` | |
| V5, legenda | não habitacionais ~¼ (2014–2017) | N19, N30 | — | 72,5–77,5% sobre habitação |
| Texto | menos de 3 pedidos, 1 a 2 desocupações, 1 a 2 ações | N30, fio B (rua) | idem | arredondado |
| Texto | pedidos incluem não habitacionais, ~¼ em 2014–2017; «só com casas, seriam menos» | N19, N30 | — | sem valor para 2025 |
| Texto | 922 810 casas, Censos 2021 | N28 | idem | |

## 5. Porque se despeja?
| Onde | Como aparece | ID | Dados | Nota |
|---|---|---|---|---|
| Personagem | Ana, contrato de um ano, oposição à renovação | fio B | texto | fictícia |
| V6, título | 2014–2017 vs 2024–2025: falta de pagamento de 9 em 10 para menos de 2 em 3; oposição à renovação de 2% a 5% para 1 em 4 | N17, N18 | `balcao-despejo-motivos-2014-2025.csv` (falta de pagamento 90,5–94,1 e 64,2–65,4; oposição à renovação 1,7–5,4 e 25,2–26,3) | R3; arredondado |
| V6, descrição | 94% e 1,7% (2014); 64% e 26% (2025) | N17, N18 | idem; `derived.counterNonPaymentShare`, `counterNonRenewalShare` | arredondado |
| V6, barras | 2014–2017 e 2024–2025, três segmentos; 2023 fora (não comparável) | N17, N18 | idem; «outros» = 100 − falta de pagamento − oposição à renovação | calculado no componente |
| V6, legenda | atrasos longos e curtos repetidos (art. 1083.º, n.º 3 e n.º 4); até meados de 2017 dois meses, desde a Lei 43/2017 três | N17, N18, N48 | `leis-tempo-despejo-2012-2026.csv` | R3: sem «desde 2024» |
| Texto | «Mais de um em cada quatro pedidos, em 2025» | N18 | 26,3% (2025) | |
| Texto | 94% e 1,7% (2014); 64% e 26% (2025) | N17, N18, A3 | idem | |
| Texto | tribunais: «outro motivo» 17% (2007) → 33% (2025) | N21, A3 | `derived.housingOtherReasonShare` (17,0; 33,4) | arredondado |
| Texto | 2017: a lei volta a exigir três meses de atraso (antes dois); 2019: prazos dos contratos e da renovação | N48, A3 | `leis-tempo-despejo-2012-2026.csv` | sem causa; R3 |
| Texto | a passagem de dois para três meses de mora deixa de fora alguns atrasos que antes davam direito a pedir o despejo | N17, A3 | texto | R5 da revisão 3; efeito de definição, sem número |

## 6. O que estes números não dizem (caixa)
| Onde | Como aparece | ID | Dados | Nota |
|---|---|---|---|---|
| Caixa | «não encontrámos nenhuma fonte oficial que publique a mediana» | A1, ressalva «Média e mediana» | — | R4 |
| Caixa | sem medianas exatas; escalões só para os processos de ação especial levados a tribunal (em 2014–2017, uma minoria); percentagens | N37, N10, ressalva «Método dos percentis» | — | R1; B1 da revisão 3 |
| Caixa | tempos de processos findos, não previsão | «o que os dados não permitem dizer» | — | |
| Caixa | 293 dias vs 11–12 meses, percursos diferentes | N32, N35 | — | |
| Caixa | duas medidas oficiais: 12 ou 7 meses em 2016 | N34, N36 | `acoes-despejo-duracao-media-1993-2025.csv` (2016: 12; DGAJ 7,23) | 7,23 → 7 |
| Caixa | entrega nem sempre comunicada | N15 | — | |
| Caixa | «3 mil despejos por ano» não são despejos | N16, ressalva «3 mil despejos» | — | |
| Caixa | faltam 2013, 2018, 2020, 2021; imprensa desde 2019 | N8 | — | |
| Caixa | 2 530 ou 2 562; 2 439 ou 2 342–2 354 | N6, N25 | `balcao-despejo-indicadores-2014-2025.csv`; `courtEvictions` | |
| Caixa | leis e pandemia sem efeito isolado | «o que os dados não permitem dizer» | — | |
| Caixa | arrendamento informal: mercado ilegal e contratos em falta, segundo as associações de inquilinos | «o que os dados não permitem dizer», F10, F11 | — | versão curta da revisão (C28) |

## 7. E isto mexe contigo porquê?
| Onde | Como aparece | ID | Dados | Nota |
|---|---|---|---|---|
| Texto | a lei pode mudar; a promessa de 2012 | E1, N49 | texto | |
| Texto | «a nosso ver» é preciso medir até à entrega | opinião do autor (R12) | texto | |
| Texto | «nas fontes oficiais que encontrámos, só há médias, e só uma delas chega à desocupação» | A1, N32 | — | R4 |
| Texto | «nenhuma fonte o isola»; 293 dias até à desocupação ou a outro fim do procedimento | N32 | `balcao-despejo-duracao.csv` | R11, R2 |
| Texto | 12 meses, só até à sentença | N34, N35 | `acoes-despejo-duracao-media-1993-2025.csv` | |
| Texto | «um em cada quatro pedidos» por oposição à renovação | N18 | `balcao-despejo-motivos-2014-2025.csv` (26,3%) | |
| Texto | 1 393 desocupações em 2025 | N13 | `balcao-despejo-indicadores-2014-2025.csv` | |
| Continua na parte 3 | contratos anteriores a 1990; D. Amélia | decisão do editor; parte 1 | texto | |

## Em resumo
| Onde | Como aparece | ID | Dados | Nota |
|---|---|---|---|---|
| 1.º ponto | ~10 meses (293 dias) no balcão; 11 a 12 meses em tribunal até à sentença; «não encontrámos» a mediana | A1, N32, N34 | idem | 9,6 → «cerca de 10»; R4 |
| 2.º ponto | processos de ação especial enviados a tribunal (em 2014–2017, uma minoria): mais de metade ≤ 3 meses na maioria dos anos; 2020 e 2021 com fatia > 1 ano maior; sem causa | A4, N37, N10 | `duracao-percentis-escaloes-2007-2025.csv` | R1 |
| 3.º ponto | ~2 500 pedidos e ~2 500 ações; menos do que 2015 / antes de 2007; menos de 3 por 1000 casas | A2, N6, N22, N30, N42, N44 | idem | |

## Separador Dados (textos com números)
| Onde | Como aparece | ID | Dados | Nota |
|---|---|---|---|---|
| Duração no balcão | 293 dias (IGFEJ); 292 dias (Expresso, citado pela ComparaJá; provavelmente o mesmo levantamento) | N32, N33 | `balcao-despejo-duracao.csv` | 292 só aqui (R4) |
| Escalões e percentis | cobertura 72% (2014) a 96% | N54 | `pct_findos_com_escalao`; `derived.bnaShareOfEndedWithBandRange` (72,0; 95,6) | |

## Separador Método (números)
| Onde | Como aparece | ID | Dados | Nota |
|---|---|---|---|---|
| Quebras | ~8 000 contra 2 350 | N44, ressalva «Quebras de série» | `courtEvictions` | |
| Tempo em tribunal | DGAJ 10,0 · 8,4 · 7,2 · 8,4 vs PORDATA 17 · 17 · 12 · 10 | N36, N34 | `courtEvictionDurationDgaj`; `courtEvictionDuration` | |
| Tempo em tribunal | DGAJ: balcão 7,0 e 6,25 vs tribunal 7,23 e 8,36 | N52 | `derived.dgajCounterVsCourt` | |
| Percentis | escalões; «..» = 1,5; mediana muda ≤ 0,4 meses (2020); < 30 processos fora; larguras 3, 6, 12 e 36 meses; p90 «20,3» = entre 12 e 24 | ressalva «Método dos percentis», N37 | `duracao-percentis-escaloes-2007-2025.csv` (`p50_min`, `p50_max`, `p90_escalao_*`) | |
| Conferência | BNA +0,2 a +1,6; BAS +0,6 e +0,7; comuns −2,2 (2014) a +1,7 (2022); último escalão a 96 meses; «provavelmente», e a cobertura de 2014 | N41, N54 | `derived.bandMeanMinusOfficialRange` | R10 |
| Conferência | BAS autorizações: média 0,9, mediana 1,6; 96% ≤ 3 meses; BAS ação: 2,0 vs 1,7 | N39, N38, N41 | `bas_autorizacao` e `bas_acao` 2025 | |
| Cobertura | 72% (2014) a 96%; 3.º trimestre de 2014 | N54 | `pct_findos_com_escalao` | |
| Fase judicial | 7% a 8% dos pedidos com oposição e 9% a 14% com os incidentes (ação especial, 2014–2017); 27% em 2025, outra coorte | N10, N53 | `derived.pedCourtActionEntriesShareOfRequests2014to2017`; `derived.pedCourtActionEntries2025ShareOfRequests` (27,2) | R1 |
| Fase judicial | outros processos do BNA em tribunal (autorizações de entrada, diferimentos): 16% a 22% dos pedidos (2014–2017); com a ação especial, 27% a 30% | N10 | `derived.bnaOtherProceduresShareOfRequests2014to2017` (15,8 · 16,6 · 21,6 · 17,6); `derived.pedCourtAllEntriesShareOfRequests2014to2017` (30,2 · 28,4 · 30,3 · 27,1) | B1 da revisão 3; arredondado (15,8 → 16; 21,6 → 22; 27,1 → 27) |
| Fase judicial | com o BAS, todos os casos sem oposição vão a um juiz; no BNA, só se o inquilino não saísse de livre vontade | N10, N48, F21 | texto | B1 da revisão 3 |
| Escala | 922 810; ~¼ não habitacionais; 1,4 milhões (não usado) | N28, N19, N29 | `escala-casas-arrendadas.csv` | |
| Divergências | 3 229 ou 3 090; 1 244 ou 1 228; +17% vs +14,7%; 2 530 ou 2 562; 1 393 ou 1 447; 2 439 vs 2 342–2 354 (4,1%) | N2, N12, N42, N6, N13, N25 | `balcao-despejo-indicadores-2014-2025.csv`; `derived` | |
| Divergências | recusados: «definitivamente» vs «primeira e segunda recusa»; motivos de 2023 não comparáveis | N9, N18 | — | |
| Divergências | «3 mil despejos por ano» | N16 | — | não usar como contagem |

## Números novos ou mudados na versão 4

Nenhum valor que já estava no dossier mudou. Novos no texto (só no Método): 16% a 22% e 27% a 30% dos pedidos em
2014–2017 (N10; derivados `bnaOtherProceduresShareOfRequests2014to2017` e `pedCourtAllEntriesShareOfRequests2014to2017`,
acrescentados ao script). Nova citação com fonte própria: «rápido e eficaz» (N56, F25, RTP). Mudou a leitura, sem mudar
números: «9% a 14%» passa a dizer «de ação especial» (subtítulo, §2, legenda de V2, caixa, «Em resumo», Método); o «2013»
dos 293 dias passa a ser do artigo do DN, não da média (§1; CSV `balcao-despejo-duracao.csv`). No dossier, não no texto:
34,5% (encaminhamentos de 2024 sobre os pedidos) e 71,2% (todas as entradas de 2025 sobre os pedidos).

## Números novos ou mudados na versão 3

Nenhum valor que já estava no dossier mudou. Novos no texto: 9% a 14% (N10, revisão 2, R1; derivado acrescentado ao
script), 178 entradas em 2021 (N27, já no CSV), 0,2 e 2,1 meses (N52, já no dossier), 7 a 10 e 10 a 17 meses (intervalos de
N36 e N34). Saíram do texto: «outras tantas ações» e «antes de 2007» do subtítulo (continuam em V4 e §4); os 12 e 10 meses
da PORDATA em §1; a frase da conferência na legenda de V2.

## Números do dossier que o rascunho não usa
N7 (pedidos de 2026, parciais), N14 (desistências e envios para tribunal), N23 (entradas de 2023–2024), N24 (títulos
executivos dos tribunais), N26 (findas da extração da DGAJ), N33 no texto (só no separador Dados), N45 (130 «despejos»
por mês, medida não definida), N46 (jan.–mai. 2025), N51 (taxa de resolução do BNA). Os percentis interpolados de N37–N40
(p10–p90) só entram na tabela do separador Dados, com «≈». Ficam nos CSV do separador Dados.
