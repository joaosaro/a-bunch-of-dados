# Mapa de números: natalidade — versão 5

Cada número, data, citação e atribuição do `rascunho.md` (versão 5, 2026-11-30, correções da revisão 3), com
o ID do `dossier.md` e o sítio dos dados. Na coluna «Dados», o CSV é de `apps/web/public/data/natalidade/` e os objetos
(`annualSeries`, `tfrRevision`, `decomposition`…) são de `natalidade-data.ts`. Na página, todos estes valores devem vir
dos módulos de dados e de funções em `lib/`, nunca de literais no JSX (AGENTS.md). **Calc.** = conta simples a partir de
números do dossier. Série do ISF: INE (`tfrIne`), salvo indicação. **Base**: definitiva (até 2020), transição (2021),
nova (desde 2022), contagem (não depende da população).

Entraram na v5: N60 e N61 (V5, vista «Comparação»), R15 (caixa «Outras fontes, outros números» e fonte OWID), a
distinção 19,1% (a 1 de janeiro, N51) vs 18,1% (média do ano, N60), V1 com «quase 60%» (até 2025). N59 está no dossier e
nos CSV, mas não é usado na página.

Saíram na v4 face à v3 (e deste mapa): T1, a curva por idade (N43), as mães-tipo (N30 de 1990 e 2024), a sala de cem mulheres
(N39), a frase da UE (N37), o 0,17/0,05 da secção da revisão (N15), os partos de 2025 (N35), a decomposição 1960→1990 no
seletor de V3 (N25, só nos Dados) e o +10,3%/−7 170 de 2021 nas mães (N33). N58 substitui o «N? (5 807)».

## Pendentes e dependências (R4)
| Valor | ID | Onde aparece | Estado | Se não se confirmar |
|---|---|---|---|---|
| ISF de 2025: 1,30 | N12 | subtítulo, contador, §2, Q1, V2, V4, Resumo — sempre «segundo o INE, via PORDATA» | só PORDATA; estado não indicado; **pendente no INE** | sai dessas frases; a tese assenta em 2022→2024 |
| ISF de 2022 antes da revisão: 1,42–1,43 | N14 | só V4 («a confirmar») e separadores | **pendente** | V4 mostra o intervalo com a nota |
| ISF de 2021 revisto: 1,30 | N13 | V4 (com nota) e §4 («a subida é de 0,02») | só PORDATA, não reprodutível (R2); **pendente** | a frase da §4 fica só com «quase apagou» e a série antiga |
| ISF 2022–2024: 1,34 / 1,32 / 1,27 | N12 (série), N11, A2 | §2, §4, V2, V4 | PORDATA; coincidem com o Eurostat | — |
| Nascimentos 2025: 87 764 | N5 | contador, §1, V1, Resumo | Eurostat; estado não indicado | — |
| Relação ajustada à idade (V5, «Comparação») | N61 | nota de V5, §5, Método | **estimativa própria**, assinalada «estimativa nossa»; sensível a naturalizações e à população estrangeira estimada | — |
| Valores do Our World in Data / ONU | R15 | caixa da §2 | **só contexto**; nenhum valor do OWID aparece na página | — |

## Título, subtítulo e contador
| Onde | Como aparece | ID | Base | Dados | Nota |
|---|---|---|---|---|---|
| Título | «Nascem mais bebés» | N49 | contagem | `annualSeries` | |
| Título | «não mais filhos por mulher» | N12 (série), N11, A1 | nova | `annualSeries.tfrIne` | verdadeiro só com 2022 e 2024 |
| Subtítulo | «nasceram 4,9% mais bebés» (2022→2025) | N49 | contagem | | |
| Subtítulo | ISF 1,34 → 1,27 (2024); «1,30 em 2025, segundo o INE, via PORDATA» | N12, N11 | nova | `annualSeries.tfrIne` | 2025 **pendente** |
| Subtítulo | «Até 2024, os bebés a mais vêm de haver mais mulheres em idade fértil» | A1, N46 | nova | `decomposition` 2022→2024 | |
| Subtítulo | revisão do Instituto Nacional de Estatística «quase apagou» a «recuperação» de 2022 e 2023 | A2, N13, N14 | antiga → nova | `tfrRevision` | |
| Contador | 87 764 bebés em 2025; mais 4 093 do que em 2022 (+4,9%) | N5, N49 | contagem | `annualSeries` | |
| Contador | 1,34 (2022), 1,27 (2024, em destaque), 1,30 (2025, «segundo o INE, via PORDATA») | N12, N11 | nova | `annualSeries.tfrIne` | 2025 **pendente** |

## Abertura
| Onde | Como aparece | ID | Dados | Nota |
|---|---|---|---|---|
| §1 | Renascença, janeiro (15/01/2026), «noticiava que tinham nascido muitos mais bebés em 2025» | E1 | texto | paráfrase; página não lida |
| §1 | «Nascimentos aumentaram em Portugal. Um terço dos bebés são de mães estrangeiras», DN com a Lusa, abril (30/04/2026) | E1 | texto | título completo, confirmado |
| §1 | «Os números do INE confirmam a subida» | N5 | texto | Estatísticas Vitais 2025 |

## 1. Quantos bebés nascem?
| Onde | Como aparece | ID | Base | Dados | Nota |
|---|---|---|---|---|---|
| V1 título | «Nascem quase 60% menos bebés do que em 1960, mas mais do que em 2021» | N40, N3, N5 | contagem | | 1960→2025: −59,0% (o gráfico acaba em 2025); o texto usa 2024 (−60,4%) |
| V1 | 213 895 (1960), 79 582 (2021, mínimo), 83 671 (2022), 87 764 (2025) | N1, N3, N49, N5 | contagem | `annualSeries.births` | |
| Texto | 213 895 (1960); 84 642 (2024); −60% | N1, N4, N40 | contagem | | |
| Texto | mínimo 79 582 em 2021 | N3 | contagem | | |
| Texto | 87 764 em 2025; +4,9% face a 2022 | N5, N49 | contagem | | |
| Texto | +10,3% face a 2021; +1,4% face a 2019 | N6, N44, N45 | contagem | | |

## 2. Quantos filhos teria cada mulher?
| Onde | Como aparece | ID | Base | Dados | Nota |
|---|---|---|---|---|---|
| Texto | 35 taxas, uma por idade dos 15 aos 49 | N55 | método | | |
| Q1 | mais 4 093 bebés de 2022 para 2025; ISF «Desceu» | N49, N12, N11 | contagem / nova | | |
| Texto | 1,34 (2022) → 1,27 (2024), «valores que o Eurostat também publica» | N12 (série), N11 | nova | `annualSeries.tfrIne`, `tfrEurostat` | |
| Texto | 1,30 em 2025, «segundo o INE, via PORDATA», ainda abaixo de 2022 | N12 | nova | `annualSeries.tfrIne` | **pendente** |
| Texto | subida de 0,03 num só ano não chega para falar de viragem | N11, N12, «não permitem dizer» | nova | Calc. | |
| V2 / Texto | 3,14 (1960); abaixo de 2,1 desde 1982; 1,21 em 2013 (mínimo) | N7, N42, N9 | definitiva | `annualSeries.tfrIne` | INE; Eurostat 3,16 / 2,07 |
| V2 / Texto | desde 2022 entre 1,27 e 1,34 | A2 | nova | | |
| V2 | linha interrompida entre 2020 e 2022; 2021 oco; linha de 2,1 | R1, R2, A3 | | `annualSeries.basis` | |
| Caixa (fim da §2) | «Outras fontes, outros números»: OWID com valores diferentes «sobretudo nos anos mais recentes»; estimativas da ONU que «acabam em 2023 e são anteriores à revisão do INE»; «A ONU refaz as contas com um modelo próprio, igual para todos os países» | R15 | outra fonte | `natalidadeSources.owid` | OWID 2022 = 1,453 e 2023 = 1,508 contra 1,34 e 1,32 (só no dossier, não na página); WPP 2024 |
| Fontes | Our World in Data, «Fertility rate: births per woman» | R15 | | `natalidadeSources.owid` | consulta a 2026-11-30 (os restantes dados a 2026-11-28) |

## 3. Porque é que os dois números não batem certo?
| Onde | Como aparece | ID | Base | Dados | Nota |
|---|---|---|---|---|---|
| Texto | mulheres 15–49, de 1 de janeiro de 2022 a 1 de janeiro de 2025: 2 273 692 → 2 419 100 (+6,4%); nascimentos +4,9% | N50, N49 | nova / contagem | `womenByCitizenship.total` | |
| V3 2022→2024 / Texto | +3 565 / +2 003 / −4 596 / +971 | N46 | nova | `decomposition` | |
| V3 2013→2019 | −6 167 / −6 558 / +16 518 / +3 792 | N21 | definitiva | `decomposition` | |
| V3 2000→2013 | −7 012 / −8 201 / −22 008 / −37 221 | N20 | definitiva | `decomposition` | |
| Texto | com as taxas de 2022, 89 394 bebés em 2024; +4 752 | N47 | nova | `counterfactuals` (2024, 2022) | |
| Texto | «É uma conta, não uma explicação» | R14 | | texto | |
| Texto | idade média ao 1.º filho entre 30,2 e 30,4 desde 2020; o adiamento já não explica a descida | A5, N30 | não depende da população | `annualSeries` | |
| Texto | 2025 sem dados por idade | R10 | | texto | |

## 4. Porque mudou o número de 2023?
| Onde | Como aparece | ID | Base | Dados | Nota |
|---|---|---|---|---|---|
| Q2 | 1,44 (lido em 2024) → hoje 1,32 | N14, A2 | antiga → nova | `tfrRevision` 2023 | 1,44 confirmado na fonte primária arquivada |
| Texto | 22 de junho de 2026; «dados administrativos cruzados»; revisão de 2021 a 2024 | R1 | | texto | |
| Texto | +638 mil residentes no fim de 2024 (+5,9%) | N16 | antiga → nova | `populationRevision` | 637 587 arredondado |
| Texto | «A conta aponta para que a revisão tenha acrescentado… em maior proporção»; nacionalidade desconhecida | N57, A2 | | texto | aproximação, dita como tal (revisão 3, ponto 7) |
| V4 | 2021 1,35 → 1,30; 2022 1,42–1,43 → 1,34; 2023 1,44 → 1,32; 2024 1,40 → 1,27; 2025 1,30 | N13, N14, N11, N12 | | `tfrRevision` | 2021, 2022 «antes» e 2025 **pendentes** |
| V4 | +565 mil (fim de 2023), +638 mil (fim de 2024) | N52, N16 | | `populationRevision` | |
| Texto | «quase apagou»: 1,35 (2021) → 1,44 (2023) na série antiga; subida de 0,02 depois da revisão | N13, N14, A2 | antiga / nova | `tfrRevision` | 1,30 → 1,32 |
| Texto | a descida do ISF desde 2022 assenta nas estimativas novas, que podem voltar a ser revistas | R1, R4 | nova | texto | reposta (revisão 3, ponto 8) |
| Texto | 1,43 de 2019 «vem das estimativas definitivas», «não se compara diretamente» | N10, R3 | definitiva | `annualSeries.tfrIne` | única menção de 2019 num indicador por mulher |

## 5. Quem são as mães?
| Onde | Como aparece | ID | Base | Dados | Nota |
|---|---|---|---|---|---|
| Texto / V5 | 26,2% (2024), 13,6% (2021); «quase o dobro» | N31 | contagem | `foreignMothers` | ×1,93 |
| Texto / V5 | «um terço» = provavelmente naturalidade; 33,0% (2024) | N32, R12 | contagem | `foreignMothers` | |
| Texto | pelo menos 5 807 bebés com mãe portuguesa nascida fora do país | N58 | contagem | Calc. 27 951 − 22 144 | |
| V5 | 62 498 de mães portuguesas (2024); 22 144 de mães estrangeiras (2024), 14 003 (2022) | N36, fio B, N53 | contagem | `foreignMothers` | |
| Texto | 2022→2024: −7 170 (mãe portuguesa), +8 141 (mãe estrangeira) | N53 | contagem | `foreignMothersChange2022` | |
| Texto / V5 «Percentagem» | estrangeiras 10,1% → 19,1% das mulheres 15–49, «(a 1 de janeiro)» (1/1/2022 → 1/1/2025); portuguesas −87 824 | N51 | nova | `womenByCitizenship.foreignShare` | não confundir com os 18,1% de 2024 da «Comparação» (média do ano, N60) |
| V5 «Comparação», linhas | «Bebés com mãe estrangeira (% dos bebés)» e «Estrangeiras nas mulheres de 15 a 49 anos (média do ano)», 2011–2024; 2011 10,3% / 6,2%; 2019 12,3% / 6,9%; 2022 16,7% / 12,0%; 2024 26,2% / 18,1% | N60 | até 2020 definitiva; 2021 transição (oco); desde 2022 nova; linhas interrompidas | `foreignMothersRelation` (`birthsShare`, `womenShare`); `relacao-maes-estrangeiras-2011-2024.csv` | média de 1/1 de t e t+1 |
| V5 «Comparação», rótulos | «1,7×» (2011) e «1,8×» (2019); «1,4×» (2022) e «1,4×» (2024), só em pares dentro de cada série | N60 | definitiva / nova | `foreignMothersRelation[].ratio` | 1,67; 1,80; 1,39; 1,44 arredondados; sem rótulo entre séries |
| V5 «Comparação», título | «As mães estrangeiras têm mais bebés do que o seu peso entre as mulheres» | N60, N61 | | | |
| V5 «Comparação», nota 1 | definição da relação; «dentro de cada série mexe pouco; entre séries não se compara» | N60, R1 | | | |
| V5 «Comparação», nota 2 | «em 2024 tiveram cerca de 21% mais do que isso (em 2022, 12%; em 2011 e 2019, 47% e 48%)»; «estimativa nossa»; naturalizações e população estrangeira | N61 | definitiva / nova | `foreignMothersRelation[].ageAdjustedRatio` | 1,21; 1,12; 1,47; 1,48 |
| V5 «Comparação», nota 3 | «mais bebés do que o seu peso» ≠ «mais filhos por mulher» | E3, R9 | | texto | |
| V5 «Comparação», texto alternativo | 1,7 vezes (2011), 1,8 (2019); 1,4 (2022 e 2024); «entre as duas séries, os valores não se comparam» | N60 | | `mothersRelationDescription` | |
| Texto | frase ponte: mais bebés do que o seu peso, «em parte porque são mais jovens»; não é o mesmo que mais filhos por mulher; sem ISF oficial por nacionalidade | N60, N61, «não permitem dizer», E3 | | texto | N56 não usado (revisão 3, ponto 2) |

## Em resumo
| Onde | Como aparece | ID | Nota |
|---|---|---|---|
| 1 | 87 764 em 2025; 4,9% mais do que em 2022; só 1,4% mais do que em 2019 | N5, N49, N45 | |
| 2 | ISF 1,34 → 1,27 (2024); 1,30 em 2025 «segundo o INE, via PORDATA»; até 2024, mais mulheres, sobretudo estrangeiras | N12, N11, N46, N51 | 2025 **pendente** |
| 3 | 2023: 1,44 → 1,32 sem mudar um nascimento; causas fora dos dados | N14, A2 | |

## Separadores Dados e Método
Método, v5: bullet novo «Bebés e mulheres, por nacionalidade (vista «Comparação»)» (N60, N61: média de 1/1 de t e t+1;
padronização indireta por grupos de 5 anos; demo_faczc e migr_pop1ctz; naturalizações e população estrangeira; só
dentro de cada série); «não calcula nem usa um ISF por nacionalidade»; «quantos filhos têm, ao certo…». Restantes números
sem mudanças face à v3 (ver os IDs no texto dos separadores: N7, N10, N11, N13, N14, N16, N25, N31, N32, N55,
R1–R14). A tabela «Fecundidade por idade» (N43) fica nos Dados, agora sem gráfico no texto.
