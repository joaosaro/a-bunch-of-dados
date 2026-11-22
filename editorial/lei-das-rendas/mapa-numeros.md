# Mapa de números: lei-das-rendas (parte 1) — versão 4

Cada número, data, citação e atribuição do `rascunho.md` (versão 4), com o ID do `dossier.md`. Arredondamentos
assinalados. Na coluna «Na página», **dados** quer dizer que o valor vem de `article-data.ts`, `rent-law-data.ts` ou
`lib/rentlaw`, e **JSX** que está escrito à mão. Desde a etapa 4 (2026-11-21), só ficam no JSX os parâmetros legais
(decisão do editor, 2026-11-21), os limiares do método (90%, 50%, 97%), as personagens e as datas de consulta (decisão do editor, 2026-11-22); a coluna foi
refeita a 2026-11-21 procurando cada valor no código da página. **Novo** é um valor que a página ainda não mostra.

## Título, resumo, imagem e contador
| Onde | Como aparece | ID | Na página | Nota |
|---|---|---|---|---|
| Título | «Quase metade dos artigos… mantém o texto de 2012» | N17 (48,4%), N5 | texto | 31/64 |
| Título | «O núcleo caiu» | N27, A1 | texto | 11 de 14 regras |
| Resumo | Código Civil, RAU e NRAU, desde 1966 | N56 | texto | |
| Resumo | 64 artigos; 31 | N1, N5 | dados | |
| Resumo | «oito anos de governos PS» | N64 | texto | 8 anos e 4 meses |
| Resumo | fim do prazo mínimo; renovações sem mínimo; dois meses de rendas em atraso | N29, N30, N31 | texto | |
| Resumo | «volta a mexer em quase tudo o que caiu» | N28 | texto | 9 de 11 |
| Período dos dados | 1948–2026 | `diplomas-1948-2026.csv`, N65 | `dataPeriod` | |
| Imagem, texto alternativo | 64 / 31 / 29 / 4 | N1, N5, N8 + N9, N10 | dados | |
| Legenda da imagem | 64 artigos | N1 | dados | |
| Contador | 31 de 64 | N5, N1 | dados | |
| Contador | «90% ou mais» | N60 | JSX (limiar do método) | `cristasMethod.similar` |
| Contador | dois artigos (35.º e 36.º do NRAU), cinco e quatro vezes | N75 | novo | `cristasArticles` (máximo de `changes`) |

## Abertura
| Onde | Como aparece | ID | Na página | Nota |
|---|---|---|---|---|
| §1 | 2012; governo de Passos Coelho; troika | N76 | texto | |
| §1 | «em 2018», «calamidade social» | N63 | texto | debate de 20/06/2018 |
| §1 | «Entre 2015 e 2024 houve oito anos de governos PS» | N64 | texto | |
| §1 | Observador, 2024; «ao longo dos Governos socialistas» | E1, F16 | texto | citação só da parte final |
| §2 | Código Civil de 1966; «agosto de 2026» | N56, N65 | texto | |
| Personagens | 1978; 60 anos em 2012 | fio B (D. Amélia) | texto | fictícia |

## 1. O que sobrou
| Onde | Como aparece | ID | Na página | Nota |
|---|---|---|---|---|
| Texto | 64 artigos | N1 | dados | |
| Texto | 19 do procedimento de despejo | N2 | dados | contar em `cristasArticles` (15.º-x do NRAU) |
| Texto | revogou 15 | N3 | dados | `cristasRevocations.length` |
| Texto | «terceira maior revisão desde 1990», medida pelo número de artigos | N18, N19, N20 | dados | ordem em `diplomaVersions` |
| Texto | «Catorze anos depois» | 2012 → 2026 | texto | |
| Quiz 1, pergunta | 64; 90% | N1, N60 | dados / JSX (90%, limiar do método) | |
| Quiz 1, opções | 10 / 20 / 30 / 40 | — | texto | opções, não factos |
| Quiz 1, resposta | 31; 19; 12; 10% | N5, N6, N7, N60 | dados | |
| V1, título | 31 dos 64; 90% | N5, N1, N60 | dados | |
| V1, descrição | 64; 19; 12; 10% | N1, N6, N7 | dados | |
| V1, legenda | 15 revogações | N3 | dados | |
| V1, legenda | art. 1083.º, 93%; de 2 para 3 meses | N73, N31 | dados (93%) / JSX (2 → 3 meses, parâmetro legal) | |
| V1, rótulos | 31 / 23 / 6 / 4 | N5, N8, N9, N10 | dados | |
| Texto | «Quase metade» | N17 | texto | |
| Texto | 45; 18 | N11, N12 | dados | |
| Texto | Lei 79/2014, proposta do mesmo Governo PSD/CDS, dezembro de 2014 | N67 | texto | |
| Texto | onze desses 18; 2017 a 2023; entre eles o 35.º e o 36.º do NRAU | N84, N75 | novo | `changedAgainAfter`, `mostChanged` |
| Texto | 27; 14; 9; 4 | N16, N13, N14, N15 | dados | |
| Texto | purga (uma vez, um mês); atrasos repetidos; habitação própria | N24 | texto | |
| Texto | procedimento especial de despejo, criado para despejar sem ação em tribunal | N86 | texto | |
| Texto | 2023; quatro artigos revogados | N10 | dados | `survival.byStatus.revogado` |
| Texto | 14 artigos do regime de 2006 | N4 | dados | `cristasRevocations` ainda revogados |

## 2. Regra a regra
| Onde | Como aparece | ID | Na página | Nota |
|---|---|---|---|---|
| Texto | 14 regras; três; sete; quatro | N23, N24, N25, N26 | dados | por extenso no início da frase |
| V2, frases | catorze; três, quatro, sete (hoje) | N23, N24–N26 | dados (`describeStage`) | |
| V2, frase da proposta | três, quatro, três, quatro (nas 14 regras) | N88 | dados (`describeStage`) | N88 = N28 mais as 3 regras de N24 |
| V2, linhas | antes / 2012 / depois / proposta; posição no trilho | N29–N33, N28, N88 | dados (`mechanisms`, `ruleAtStage`) | |
| Texto | 2019; 1 ano; 5 de 2006 | N29 | JSX (parâmetro legal) | ler de `mechanisms` |
| Texto | mínimo de 3 anos | N30 | JSX (parâmetro legal) | idem |
| Texto | 2019; 3 anos de contrato | N33 | JSX (parâmetro legal) | idem |
| Texto | 2 meses em 2012; 3 meses em 2017 | N31 | JSX (parâmetro legal) | idem |
| Texto | «ao fim de cinco anos» | N34 | texto | |

## 3. O prazo que nunca chegou
| Onde | Como aparece | ID | Na página | Nota |
|---|---|---|---|---|
| Texto | março de 2013; agregado abaixo de cinco salários mínimos anuais; cinco anos | fio B, N34 | texto | caso fictício |
| V3, título | três leis adiaram; a quarta acabou | N40 | dados | contar em `transitionDeadlines` |
| V3, barras | 01/03/2018, 01/03/2021, 01/03/2023 | N34–N36, fio B | dados | |
| V3, slider | ano, mês e de que lei é o prazo; «faltam n meses» em cada mês com prazo; «faltam 8 / 11 / 8 meses» nos meses das leis; sem contagem na suspensão nem depois de outubro de 2023 | N34–N40, N83 | dados | `transitionStateAt`, `describeTransitionAt`, testados |
| Texto | 8 anos, quando faltavam 8 meses | N35, N37 | dados (meses) / JSX (anos, parâmetro legal) | |
| Texto | 10 anos, quando faltavam 11 meses | N36, N38 | dados (meses) / JSX (anos, parâmetro legal) | |
| Texto | suspensão quando faltavam 8 meses | N39, N83 | dados | |
| Texto | outubro de 2023, não transitam | N40 | texto | |
| Texto | 65 anos ou mais; só com acordo; coeficiente anual desde 2023 | N90 | texto | revisão 4 (B3) |
| Texto e legenda do V3 | menos de 65 anos na resposta (março de 2013) | N91 | **novo** | revisão 4 (R15) |
| Texto | maio de 2026; 65 anos; rendimentos baixos; 10 anos de 2017; confiança | N66, N35 | texto | |

## 4. E antes de 2012?
| Onde | Como aparece | ID | Na página | Nota |
|---|---|---|---|---|
| Texto | 1978 | fio B | texto | |
| Texto | «Há quem atribua a Salazar» | E2, F21 | texto | |
| Texto | 1.ª República; de dez em dez anos | N72 | texto | |
| Texto | Lei 2030, 1948; Lisboa e Porto | E2, F14, F13 | texto | |
| Texto | DL 445/74, setembro de 1974 | E2, F13 | texto | |
| Texto | Lei 46/85: todos os anos, todas as rendas de habitação | N80 | texto | |
| Texto | 120 dias | N68 | texto | |
| Texto | 2023; julho de 2024; DL 43/2024; sem número oficial de casos | N69 | texto | |
| Quiz 2, opções | 1976–1985 / 2008–2014 / 2012–2019 | N45, N77, N49 | texto | só 1976–1985 caiu |
| Quiz 2, resposta | 1976; 1985 | N43, N44 | dados | |
| Quiz 2, resposta | inflação acima de 20% em seis desses anos | N51 | novo | contar a partir de `realRent.cpi` |
| Quiz 2, resposta | 62% | N45 | dados | arredondado de −62,2% |
| Quiz 2, resposta | 11% | N49 | dados | arredondado de +11,1% |
| V4, título | 1976; 1985; 62%; 2025 | N43–N45, N50 | dados | |
| V4, descrição | 1976: 164; 1985: 62; 2025: 116, abaixo de 1976 | N43, N44, N45, N50 | dados | arredondados; 2000 = 100 |
| V4, legenda | 2000 = 100; a série começa em 1976 (base de 1948 fica de fora) | ressalva do IPC | dados (`realRentBase`, `realRentFrom`) | |
| V4, legenda | de 1979 a 1983; 6,7% | N85 | dados | `rentFlatRun` |
| Texto | 164 em 1976; 62 em 1985 | N43, N44 | dados | arredondados de 163,8 e 61,9 |
| Texto | «até meados dos anos 90» | N78 | texto | 100 em 1995 (2000 = 100) |
| Texto | 97 em 2006; 99 em 2011 | N47, N48 | dados | arredondados de 97,2 e 99,3 |
| Texto | 11% entre 2012 e 2019 | N49 | dados | |
| Texto | 116 em 2025; abaixo de 1976 | N50, N43 | dados | |
| V5, descrição | 1990–2023; 25 diplomas, retificações incluídas; 657 versões; terceira | N21, N18 | dados | |
| Texto | 79 versões | N18 | dados | |
| Texto | onze diplomas (dois deles retificações) entre 2017 e 2023; só 2021 sem nenhum | N22 | novo | contar em `diplomaVersions` |

## 5. O que está no Parlamento
| Onde | Como aparece | ID | Na página | Nota |
|---|---|---|---|---|
| Texto | 12 de agosto de 2026; NRAU, Código Civil, Código de Processo Civil e regime das obras; 30 de setembro; votos por partido | N65 | texto | reconfirmado a 21/11: ainda em especialidade |
| Texto | acordo escrito PSD–Chega; cauções e rendas antecipadas; idosos com contratos anteriores a 1990; despejos | N89 | texto | revisto na `revisao-3.md`: quatro compromissos e «face ao que a proposta deixa pedir» |
| Texto | 11 regras; 9 | N27, N28 | dados | |
| Texto | mora de 2 meses; renovações sem mínimo; regra dos 3 anos | N31, N30, N33 | JSX (parâmetro legal) | ler de `mechanisms` |
| Texto | aviso de 5 para 3 anos | N32 | JSX (parâmetro legal) | idem |
| Texto | limite de 2%; caução; contratos de outubro de 2018 a outubro de 2023 | N70, N71 | texto | sem exceções: conferido no texto da PL a 21/11 (ressalva) |
| Texto | 74 anos; 65 anos ou mais; coeficiente | fio B, N90 | texto | revisão 4 (B3) |
| Texto | menos de 65 anos; sem incapacidade ≥ 60%; sem acordo; contrato de cinco anos; mesma renda + coeficiente | N82, N90 | texto | conferido no texto da PL a 21/11; «sem incapacidade ≥ 60%» em N90 |
| Texto | 65+ sem rendimentos baixos: renda anual até 1/15 do valor patrimonial da casa | N28, N87 | texto | |
| Texto | cônjuge com menos de 65 anos; sem acordo; contrato de cinco anos; incapacidade ≥ 60% | N81 | texto | conferido no texto da PL a 21/11 |

## 6. E tu?
| Onde | Como aparece | ID | Na página | Nota |
|---|---|---|---|---|
| V6 | 7 regras; 7 / 7 / 3 / 6 diferentes | N74 | dados | |
| V6, valores | prazos, avisos, mora, caução, +2% | N29–N33, N70, N71 | dados (`newContractRules`) | |

## Em resumo
| Onde | Como aparece | ID | Na página | Nota |
|---|---|---|---|---|
| 1.º ponto | 64; 31; 90%; 45; 18; 2014; 27 | N1, N5, N60, N11, N12, N67, N16 | dados | |
| 2.º ponto | 11 das 14; fim do prazo mínimo; renovações sem mínimo; mora de dois meses; adiada três vezes; 2023 | N27, N23, N29–N31, N40 | dados / JSX (parâmetros legais) | |
| 3.º ponto | 9 dessas 11 | N28, N27 | dados | |

## Dados e Método
| Onde | Como aparece | ID | Na página | Nota |
|---|---|---|---|---|
| Dados, tabela 1 | 64 | N1 | dados | |
| Dados, tabela 2 | 14 regras | N23 | dados | passar a dados |
| Dados, tabela 5 | desde 1976; base de 1948 fica de fora | ressalva do IPC | dados (`realRent`) | |
| Dados, tabela 6 | até 1991; renda livre a partir de 1986 | `coeficientes-…csv` | dados | |
| Dados, tabela 7 | 15 artigos revogados | N3, N4 | nova | `lei-cristas-revogacoes.csv` |
| Dados, texto | 14 de novembro de 2026 | `CONSULTED` | JSX | |
| Método | 1022.º a 1120.º; 11 versões; 437 artigos | N56, N62 | dados | `cristasMethod.articlesDownloaded` |
| Método | 21 sem versão de 2012; 16 do despejo; art. 21.º | N58 | dados | |
| Método | arts. 2.º, 4.º e 5.º; 64 | N1 | dados | |
| Método | 90%; 50% a 90%; menos de 50% | N60 | JSX (limiares do método) | `cristasMethod` |
| Método | 43; 93,5% a 100%; mediana 100% | N57, N59 | dados | `cristasMethod.officialVsPgdl` |
| Método | retificação de outubro de 2012, 59-A/2012 | N79 | texto | «que atribuímos» |
| Método | 21; 97% | N58, N60 | dados / JSX (97%, limiar do método) | `cristasMethod.changedBelow` |
| Método | sensibilidade: 31 de 64; 45 → 43; 18 → 15; 27 → 28 | N61 | novo | `cristasMethod.singleThreshold` |
| Método | 14 regras; 4; 7; 3 | N23–N26 | dados | |
| Método | 12 de agosto de 2026 | N65 | texto | |
| Método | desde 1990; 1974, 1985; 2006 | N21 | dados (`churnFrom`) | |
| Método | bases 1948, 1976, 1983, 1991, 1997, 2002, 2008, 2012, 2025 | ressalva do IPC, F11 | texto | |
| Método | antes de 1976, base de 1948 sem cobertura documentada; a série começa em 1976 | ressalva do IPC | dados (`realRentFrom`) | |
| Método | de 1979 a 1983; 6,7% | N85 | dados | `rentFlatRun` |
| Método | março de 2013; 65 anos; 5 / 8 / 10 anos | fio B, N34–N36 | texto | |
| Método | suspensão «no ano de 2022 ou, se posterior, após publicação» | N83 | texto | citação |
| Método | 1910–1985 | N72, F13–F15 | texto | |
| Fontes | 14 e 21 de novembro de 2026 | `CONSULTED`; secção 9 | JSX | |
