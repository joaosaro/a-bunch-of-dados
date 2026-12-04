# Mapa de números: temperatura-portugal — versão 13

Cada número, data, citação e atribuição do `rascunho.md` (versão 13, 2026-12-04, subtítulo e introdução reescritos; Essencial escrito com a Técnica
Veritasium; V7 em anomalias, com as correções da revisão 6), com o ID do `dossier.md` e o sítio dos dados. Os CSV são de `apps/web/public/data/temperatura-portugal/` e
os objetos (`normal1991to2020`, `annualNormal`, `periods`, `recentMonths`, `stationNormals`, `summary`) de
`temperatura-portugal-data.ts`. Na página, estes valores vêm dos módulos de dados e de funções em `lib/`, nunca de
literais no JSX (AGENTS.md).

**Arred.** = arredondado a partir do valor do dossier (mesma unidade, período e base). **Calc.** = conta simples com
números do dossier. **Prov.** = inclui valores provisórios (boletins mensais desde 11/2020).

Mudanças na v13: subtítulo e introdução reescritos (decisão do editor). Gancho sem números antes da espiral; a
explicação de leitura passa para a legenda de V7; depois da espiral, só +1,6 °C (N51, média); pergunta nova com a
definição de dia e noite. Saem do corpo os valores das décadas até aos anos 1970 e dos anos 2010 (ficam na coluna de
décadas de V7).

Mudanças na v12: barra «Até ao ano» na V7 (decisão do editor); médias por década só das décadas visíveis, a década em
curso sem número; dica atualizada. Nenhum número novo; corpo sem alterações.

Mudanças na v11: revisão 8. B1 (frase da espiral depois de V2 reescrita, mesmos números), R1 (frase de entrada),
R2 (décadas da média com os anos 2010, N51), R3 (ordem das opções do quiz), «a mesma escala nas três séries» só depois
de desbloquear. Linhas do mapa em atraso corrigidas (R5).

Mudanças na v10: título novo; V7 passa a abrir o Essencial só em média (sem máximas nem mínimas até ao palpite);
entra a frase das décadas em média (N51); a frase das máximas e mínimas até aos anos 1990 passa para depois de V2;
saem do corpo a amplitude das máximas por mês (N25, fica em V2) e a frase da média das máximas de um mês.

Mudanças na v9: revisão 6. Frase depois de V7 reescrita (décadas de 1990 e 2020–2026, N51); raio de base fixado;
amplitude por série na legenda (N51); rótulos das décadas «1931–39» e «2020–out. 2026»; saiu do corpo «(contas feitas
antes de arredondar)», que fica no Método.

Mudanças na v8: V7 passa a desenhar anomalias face a 1931–1960 (N51) e a desenhar-se ano a ano; nova frase depois
de V7 com as médias por década (N51); saíram «Cada resposta tem a sua lógica.» e as máximas de 13,4 a 29,9 °C (N4,
N11; ficam em V1 e na tabela 1); a tabela «Todos os meses desde 1931» mostra, por defeito, as anomalias.

Mudanças na v7: revisão 5. A tabela de todos os meses passa a ser nomeada pelo título do separador («Todos os
meses desde 1931»); entram a dica de interação, a legenda completa de V7 e os cabeçalhos e a legenda da tabela.
«Pouco se vê» confirmado (C9 da revisão 5). Nenhum número novo.

Mudanças na v6: correções da revisão 4. A espiral passa a chamar-se V7 (a V3 do dossier é outra proposta); B1
(«intervalos de 30 anos ou menos»); frase depois de V7 com «a subida de 1,9 °C nas máximas pouco se vê»; transição que
diz o que é o gráfico; «contas feitas antes de arredondar» em 2026; N17 passa a sustentar a escala de V7 (0,53 a
33,34 °C). Nenhum número novo no texto.

Mudanças na v5: entra V3 (espiral de anos, exceção ao 3D decidida pelo editor) e a frase que a introduz e comenta;
saem do corpo as mínimas de janeiro e agosto (4,7 e 15,9 °C) e a temperatura média do ano (15,6 °C), que ficam em V1
e na tabela 1. Nenhum número novo no texto.

Mudanças na v4: nenhum número nem facto novo. V2 passa a usar `periodChanges` (N49), e a vista 2 deixa de estar
pendente; o fecho nomeia os dois pares de períodos; saiu o segundo palpite antes de V1; a exceção do Método cita
1961–1990 e 1971–2000 (ressalva 16).

Mudanças na v3: saiu o contador (15,6 °C passa para o texto junto de V1); saíram «agosto cerca de 0,3 °C acima de julho»
(N47, N16) e «os dez meses acima do normal» (N45), por extensão; o quiz deixou de ter números (pergunta e resposta sem
valores); entrou a exceção de 1971–2000 no corpo (N48), com «por exemplo». E1 continua só como pergunta, sem citação.

## Título, subtítulo e conclusão
| Onde | Como aparece | ID | Dados | Nota |
|---|---|---|---|---|
| Título | «Portugal continental aqueceu. Mais de dia ou de noite?» | N22, N23, N29, A2 | `periods`, `summary.ytd` | premissa verdadeira; pergunta de alternativa, não dá a resposta |
| Subtítulo | «Uma espiral mostra, volta a volta desde 1931, o continente a aquecer»; palpite «qual subiu mais?» | N22, N23, N51 | `monthlyAnomalies` | sem números; não revela dias contra noites |
| Conclusão (secção «Então, dias ou noites?» e campo «Conclusão») | nos períodos comparados (1931–1960 → 2016–2025; 1961–1990 → 1991–2020), a média das máximas subiu mais do que a das mínimas | N20, N21, N23, ressalva 16 | `periods` | não generaliza: «não é uma regra para qualquer período» (N48) |

## Corpo do Essencial
| Onde | Como aparece | ID | Dados | Nota |
|---|---|---|---|---|
| Pergunta (depois da espiral) | «Só que esta espiral mistura o dia e a noite: a temperatura média fica a meio entre a máxima de cada dia e a mínima. Aqui, «dia» (ou «tarde») quer dizer a máxima e «noite», a mínima. Separando as duas, qual subiu mais?» | N43 | — | não repete o título; convenção dia = máxima, noite = mínima |
| Q1 | opções «Mais as noites / Por igual / Mais os dias» (a certa em último); pergunta «Entre 1931–1960 e 2016–2025, o que aqueceu mais?»; resposta «Mais os dias», sem números | N20, N21 | `periodChanges` | nenhum valor antes do palpite (R3 da revisão 8) |
| Intuição | uma razão para cada opção, sem frase de abertura: de tarde o calor aperta; uma noite quente fica na memória; porque não tudo ao mesmo ritmo | — | — | sem factos nem números |
| Revelação, depois de V2 | 1931–1960 → 2016–2025: máximas +1,9 °C, mínimas +0,7 °C | N20 (+1,94), N21 (+0,66) | `periods` (month 0) | Arred.; Prov. |
| Revelação | em todos os meses, as mínimas ficaram atrás das máximas; em março desceram 0,3 °C | N26 (mar −0,30), N25 | `periods` | comparação mês a mês confirmada na revisão 2 (C15) |
| Ressalva | dez anos são pouco; provisórios desde novembro de 2020 | ressalvas 4 e 9 | — | |
| Ressalva | entre dois períodos de 30 anos, 1961–1990 e 1991–2020: +0,9 °C nas máximas, +0,4 °C nas mínimas | N23 (+0,90; +0,40), A2 | `periods` | «dois períodos de 30 anos» (revisão 2, legibilidade 4) |
| Ressalva | «Não é uma regra»: em alguns intervalos de 30 anos ou menos, como 1971–2000, as mínimas subiram um pouco mais depressa (cálculo nosso) | N48 (1971–2000: 0,50 contra 0,54 °C por década), ressalva 16 | `summary.trendsPerDecade` | «alguns intervalos de 30 anos ou menos» (B1 das revisões 3 e 4): não vale em 1981–2010 nem 1991–2020 |
| Ressalva | «estes números mostram quanto aqueceu, não porquê» | «O que os dados não permitem dizer» (1) | — | |
| Método | o valor do continente é calculado pelo IPMA; a série histórica usa cerca de 50 estações; as páginas consultadas não dizem como são combinadas | N39, «O que os dados não permitem dizer» (3) | `seriesNote` | |
| Método | hoje, nas estações automáticas do IPMA: 1,5 metros do chão | N40 | — | rede atual |
| Método | abrigo que protege o sensor do sol e da chuva | N46 | — | estações automáticas atuais |
| Método | das 0 às 24 horas UTC, a hora universal; na hora de verão, da 1h à 1h; guardam-se a máxima e a mínima | N42 | — | Calc.: na hora de verão, UTC = hora legal − 1 h |
| Método | «Não verificámos como se media em 1931» | N46 (nota), revisão 2 (Rigor 3) | — | |
| Método | a média das duas (máxima e mínima) não é a leitura de um termómetro | N43, A1 | — | a definição de ponto a meio passou para a pergunta |
| Antes de V1 | um ano normal = média de 1991 a 2020 | N4–N15 | `normal1991to2020` | |
| Resposta a V1 | «Em agosto, cerca de 14 °C» | N11 (amplitude 13,96) | `normal1991to2020[7].range` | Arred. |
| Resposta a V1 | «em dezembro, 8 °C» | N15 (8,32) | `normal1991to2020[11].range` | Arred. |
| Fio B | num agosto normal, Bragança e Faro: máximas 29,6 e 29,2 °C; mínimas 14,0 e 19,9 °C | N38 | `stationNormals` | normais de estação (IPMA, uma casa; falhas preenchidas por modelo, ressalva 12) |
| Antes de V7 (gancho) | «Desde 1931, cada ano desenha uma volta. Repara no que acontece às de cima.» | N50 | `monthlyAnomalies` | sem números; a explicação de leitura está na legenda de V7 |
| Depois de V7 (antes do palpite) | as voltas recentes saem do círculo: entre 2020 e outubro de 2026, a temperatura média dos meses ficou 1,6 °C acima da de 1931–1960 | N51 (méd. 2020–10/2026 +1,5977) | `summary.anomaly1931to1960ByDecade` | Arred.; só a série média, não revela dias contra noites; 82 meses, provisório |
| Depois de V2 | «Na espiral, até aos anos 1990 as máximas e as mínimas sobem e descem quase juntas (nessa década, 0,8 e 0,7 °C acima da média de 1931–1960). Depois separam-se: entre 2020 e outubro de 2026, +2,2 °C nas máximas e +1,0 °C nas mínimas» | N51 (1990s +0,824 / +0,705; décadas 1931–39 a 1990s com no máximo 0,26 °C entre séries; 2000s +1,01 / +0,39; 2010s +1,45 / +0,27; 2020–10/2026 +2,158 / +1,038) | `summary.anomaly1931to1960ByDecade` | Arred.; 0,8 = máximas, 0,7 = mínimas; não presume que o leitor desbloqueou (B1 da revisão 8); «sobem e descem» evita subida contínua |
| Fecho | «Os dias.» Entre 1931–1960 e 2016–2025, e entre 1961–1990 e 1991–2020, a média das máximas subiu mais do que a das mínimas | N20, N21, N23, N49 | `periodChanges` | responde à pergunta inicial com os períodos nomeados (R1 da revisão 3) |
| E 2026? | jan–out 2026: 17,9 °C, a mais alta desde 1931 nesses meses; mais 1,3 °C do que o normal do mesmo período, 16,5 °C | N29 (17,87; normal 16,53; +1,34; 1.º) | `summary.ytd.tmed`, `summary.ytdNormal.tmed`, `summary.ytdRank.tmed` | Arred.; Prov.; diferença calculada antes de arredondar (dito no Método) |
| E 2026? | faltam novembro e dezembro | ressalva 8 | `lastMonth` | |

## Gráficos
| Gráfico | Valor | ID | Dados | Nota |
|---|---|---|---|---|
| V2, vista 1, título | «Entre 1931–1960 e 2016–2025, as máximas subiram mais do que as mínimas em todos os meses» | N25, N26 | `periods` | |
| V2, vista 1 | rótulos maio +2,8, março −0,3; «Ano» +1,9 / +0,7 | N25, N26, N20, N21, N49 | `diferencas-periodos.csv` (`periodChanges`) | eixo em zero; escala comum às duas vistas (cerca de −0,6 a +3 °C); Prov. |
| V2, vista 1, legenda | 2016–2025: 10 anos, provisório desde 11/2020 | ressalvas 4 e 9 | — | |
| V2, vista 2, título | «Entre 1961–1990 e 1991–2020, as máximas também subiram mais em todos os meses» | N49 | `periodChanges` | máximas acima das mínimas nos 12 meses (R5 da revisão 3) |
| V2, vista 2 | «Ano» +0,9 / +0,4; fevereiro nas mínimas −0,5 | N23, N49 (fev −0,485; ano +0,896 / +0,398) | `diferencas-periodos.csv` (`periodChanges`) | Arred.; único mês negativo |
| V2, vista 2, legenda | «Dois períodos de 30 anos; novembro e dezembro de 2020 são provisórios» | ressalva 4, N14, N15 | — | |
| V7, título | «As voltas recentes saem do círculo de 1931–1960» (igual nas três séries) | N51 | `summary` | não compara máximas com mínimas; primeiro gráfico, antes do quiz |
| V7, espiral | 1 150 meses, janeiro de 1931 a outubro de 2026; anomalia de cada mês face à média desse mês em 1931–1960, nas três séries | N51, N50 | `monthlyAnomalies`; `monthlySeries` (valor absoluto no ponteiro) | projeção ortogonal; proporção altura/raio fixa; 2026 incompleto e provisório (ressalva 8); provisório desde 11/2020 (ressalva 4) |
| V7, escala | centro não é 0 °C; escala linear −4,5 a +7,5 °C igual nas três séries; raio ∝ (anomalia + 4,5 + 3), `ANOMALY_AXIS_OFFSET = 3`: −4,5 °C a 20 % do raio máximo, círculo 0 a 50 % do raio máximo (37,5 % do intervalo); círculos a −4, −2, +2, +4, +6 °C | N51 (extremos −4,268 e +7,258) | `monthlyAnomalies` | convenção de desenho, não dado (B1 da revisão 6) |
| V7, médias por década anotadas | «1931–39» … «2020–out. 2026», por série, uma casa; antes do palpite, só a média | N51 | `summary.anomaly1931to1960ByDecade` (4 casas) | Arred. a uma casa a partir do valor sem arredondar (B1 da revisão 7: máx. 2010–19 +1,4, mín. 1950–59 0,0); rótulos R5 da revisão 6; só as décadas cujo último ano está visível na barra; a década em curso como «1970–… (em curso)», sem número; «2020–out. 2026» com valor só com a barra em 2026 |
| V7, legenda | começa por «Cada volta é um ano, de 1931 (em baixo) a 2026 (em cima); cada ponto, a temperatura de um mês comparada com a média desse mês em 1931–1960»; centro não é 0 °C; círculo 0 = média 1931–1960; círculos de 2 em 2 °C; «a mesma escala nas três séries» só depois de desbloquear; amplitude da série ativa: máximas −3,9 a +7,3 °C, médias −4,1 a +4,4, mínimas −4,3 a +4,9; vista inicial de lado só janeiro e julho; metade de trás mais fina só para profundidade; cor pelo ano (1931, 1960, 1990 e 2026 na legenda de cor, sem números); provisórios; valores exatos no separador Dados ou CSV | N51 (máx. −3,875 / +7,258; méd. −4,067 / +4,415; mín. −4,268 / +4,919), ressalvas 4, 8 e 20 | — | Arred. (R3 da revisão 6) |
| V7, ponteiro | ano, mês, temperatura e diferença face a 1931–1960 (exemplo setembro de 2000, média: 20,7 °C, +0,9 °C); antes do palpite, só a média | N50, N51 | `monthlySeries`, `monthlyAnomalies` | Arred.; conferido nos CSV: 20,68 °C e +0,919 °C (definitivo) |
| V7, descrição acessível e dica | sem números além das datas; «Repetir» só quando o botão aparece (revisão 7, B2) | N50, N51 | — | |
| V7, animação | desenho ano a ano ao chegar, nunca vazio (círculo 0, 1931 e o rótulo «2026: janeiro a outubro, provisório» desde o início), «Repetir», completo com `prefers-reduced-motion` | — | — | decisão do editor |
| V7, bloqueio das séries | abre só em «Média»; «Máxima» e «Mínima» desativadas até ao palpite (ou até V2 entrar no ecrã) | — | — | decisão do editor (paragem 3); sem números |
| V7, barra «Até ao ano» | 1931–2026, passo de um ano; `aria-valuetext` «até 1975» / «até outubro de 2026, provisório»; 1931 e os círculos ficam sempre; a animação move a barra e para quando o leitor lhe mexe | — | `monthlyAnomalies` | decisão do editor; sem números além das datas; com `prefers-reduced-motion`, começa em 2026 |
| V1, título | «a mínima fica 14 °C abaixo da máxima» (agosto); «8 °C» (dezembro) | N11 (13,96), N15 (8,32) | `normal1991to2020` | Arred.; anotações 14,0 e 8,3 |
| V1, linhas | 36 valores (12 meses × máx./méd./mín.) | N4–N15 | `normal-1991-2020-continente.csv` | tabela no separador Dados |
| V1, legenda | «Valor do continente, calculado pelo IPMA; não é a temperatura de um lugar» | N39, restrição de V1 | — | |

## Separadores
| Onde | Como aparece | ID | Dados | Nota |
|---|---|---|---|---|
| Dados, tabela 1 | normal por mês e «Ano» 21,08 / 15,62 / 10,15 | N1–N15 | `normal1991to2020`, `annualNormal` | |
| Dados, tabela 2 | médias por período e diferenças, calculadas pelo gerador antes de arredondar | N20–N27, N49 | `periods`, `periodChanges` | B2 da revisão 3 |
| Dados, «Todos os meses desde 1931» | 96 linhas × 12 meses; série máx./méd./mín.; valor «Diferença face a 1931–1960» (por defeito) ou «Temperatura»; duas casas, diferenças com sinal; cabeçalhos «Ano», «janeiro» … «dezembro»; legenda com a série e o valor escolhidos | N51, N50, ressalvas 4 e 8 | `monthlyAnomalies`, `monthlySeries` | alternativa a V7 e única leitura de valores por teclado |
| Dados, tabela 3 | 2026 mês a mês e diferença para a normal | N29–N31, N45 | `recentMonths` | Prov. |
| Método | cerca de 50 estações, «cujas séries» o IPMA diz ter tratado, validado e homogeneizado | N39 | `seriesNote` | |
| Método | boletins até outubro de 2026, provisórios; batem certo com a série nos testes; o IPMA não diz se estão homogeneizados nem como combina as estações | ressalva 4, «O que os dados não permitem dizer» (3) | `verificacao-boletins.csv` | |
| Método | altura, abrigo e horário descritos são os de hoje; não verificámos 1931 | N40, N42, N46 | — | revisão 2 (Rigor 3) |
| Método | normal 1991–2020, usada pelo IPMA desde 2025; mês a mês difere menos de 0,01 °C | N18 (≤ 0,008), ressalva 3 | `verificacao-boletins.csv` | |
| Método | no ano, o boletim de 2025 implica uma normal 0,03 a 0,06 °C mais alta; cerca de 15,65 contra 15,62 | N19, N1–N3, ressalva 2 | `boletins-anuais-comparacao.csv` | Calc. |
| Método | temperatura média = meia soma | N43 | — | |
| Método | máximas sobem mais nesses períodos e nas tendências longas; em alguns intervalos de 30 anos ou menos, por exemplo 1961–1990 e 1971–2000, as mínimas subiram um pouco mais depressa | N48, ressalva 16 (1961–1990: 0,235 contra 0,224 °C por década) | `summary.trendsPerDecade` | cálculo próprio, sem testes de significância |
| Método | diferenças calculadas antes de arredondar | N29, N47 | — | revisão 2 (Rigor 4) |
| Método | a espiral usa a média de cada mês em 1931–1960, não a normal 1991–2020; médias por década simples; 2020–2026 com 82 meses | N51, ressalva 20 | — | R2 da revisão 6 |
| Método | Bragança e Faro: normais publicadas pelo IPMA, com falhas preenchidas por modelo | ressalva 12 | `normais-estacoes-1991-2020.csv` | |
| Método | sem causa; sem extremos nem ondas de calor | «O que os dados não permitem dizer» (1), (7) | — | |

## Números do dossier que não entram
N2, N4 e N11 (só em V1 e na tabela 1), N25 (só em V2), N3, N5–N9, N12–N14 (só no gráfico e na tabela), N16, N24, N27, N28, N30–N37, N41, N44, N45 e N47 (só nos Dados
ou fora), E1 (só como pergunta, sem citação) e E2.
