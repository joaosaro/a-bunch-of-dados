# Dossier: Lei das rendas, parte 1 — o que sobrou da Lei Cristas
formato: dossier v1 · área: economia e direito · preparado em: 2026-11-21 · por: analista-dados-economia

Passado a limpo a partir das notas de trabalho de 2026-11-14 (`docs/lei-das-rendas-investigacao.md`), com nova
verificação a 2026-11-21. Dados e código ficam nos caminhos do repositório (ver secção 8).

## 1. Pergunta do leitor
Os governos PS desfizeram mesmo a Lei Cristas, e o que muda se a proposta do Governo passar?

Ângulos alternativos: quanto tempo demoram os despejos depois da Lei Cristas (parte 2); quantos contratos anteriores a
1990 ainda existem e quanto pagam (parte 3).

## 2. Equívocos
| ID | Crença comum | Prova de que é comum | Veredito | Números | Nota |
|---|---|---|---|---|---|
| E1 | Os governos PS revogaram a Lei Cristas | Observador, explicador de 19/02/2024: «tendo muito dos seus preceitos sido revogado ao longo dos Governos socialistas» (F16). António Costa acusou Cristas de ter causado uma «calamidade social», no debate quinzenal de 20/06/2018 (F17) | **Incompleto** | N5, N11, N12, N16, N27 | Contando artigos, quase metade do texto de 2012 continua (31 de 64). Contando as regras que pesam, 11 de 14 caíram no todo ou em parte, todas em leis de 2017 a 2023. A primeira lei a mexer na Lei Cristas foi do mesmo Governo PSD/CDS (Lei 79/2014) |
| E2 | As rendas foram congeladas por Salazar | **Prova fraca.** Crónica de F. Sarsfield Cabral (Renascença, 09/08/2016): rendas «congeladas em Lisboa e Porto por Salazar e em todo o país pelo governo de Vasco Gonçalves, em 1974» (F21; excerto citado nos resultados de pesquisa, não lido na íntegra). A crónica dá a versão nuançada (Lisboa e Porto no Estado Novo, o país todo em 1974); serve de exemplo de que a atribuição a Salazar circula, não de prova do equívoco. Não se encontrou uma sondagem nem uma declaração política recente | **Incompleto** | N72, N68 | O primeiro congelamento é de 1910 (1.ª República). A Lei 2030, de 1948 (Estado Novo), descongelou as rendas fora de Lisboa e do Porto. O congelamento chegou a todo o país em 1974 (DL 445/74). Pereira Coelho, p. 100: «congeladas em Lisboa e no Porto desde 1948 e no resto do país desde 1974» (F13). Com esta prova, a página não deve dizer «é comum ouvir» |

## 3. Achados
- **A1 (principal):** Dos 64 artigos que a Lei Cristas escreveu, 31 mantêm hoje 90% ou mais do texto de 2012. Das 14
  regras que mais pesam para quem arrenda, porém, 11 caíram no todo ou em parte: o fim do prazo mínimo, as renovações sem
  mínimo, a mora de dois meses e a passagem das rendas antigas para o regime novo. O procedimento especial de despejo
  ficou (N86). Números: N1, N5, N17,
  N23, N24, N27.
- **A2:** Dos 45 artigos que uma lei posterior voltou a mudar, a primeira a fazê-lo em 18 foi a Lei 79/2014, proposta
  pelo mesmo Governo PSD/CDS. Nos outros 27 (60%), foram leis dos anos dos governos de António Costa: Lei 56/2023 em 14,
  Lei 13/2019 em 9 e Lei 43/2017 em 4. Números: N11, N12, N13, N14, N15, N16, N64, N67.
- **A3:** A passagem dos contratos anteriores a 1990 para o regime novo, prometida para 5 anos, foi adiada três vezes,
  sempre meses antes do fim do prazo (8, 11 e 8 meses no caso-tipo), e abandonada em 2023. Em 2026, o Tribunal
  Constitucional julgou inconstitucional, num caso concreto, uma leitura destas normas que permitia aumentar a renda
  antes do prazo de 10 anos prometido em 2017. Números: N34, N35, N36, N37, N38, N39, N40, N66.
- **A4:** A proposta do Governo (PL 103/XVII, que não está em vigor) volta a mexer em 9 das 11 regras que caíram: repõe
  3 como estavam em 2012, 4 em parte e vai além de 2012 em duas. Acaba também com o limite de 2% e com os limites à caução,
  que são posteriores à Lei Cristas. Números: N28, N65, N70, N71.
- **Contexto (renda real):** a maior queda real das rendas das casas já arrendadas foi entre 1976 e 1985 (−62%), com o
  congelamento em todo o país e a inflação acima de 20% em seis desses anos. Com a Lei Cristas, de 2012 a 2019, subiram
  11%. Em 2025 estavam abaixo do nível de 1976. Números: N43–N51.
- **O que os dados não permitem dizer:**
  - Que a Lei Cristas, ou as leis que a reverteram, causaram a subida ou a descida das rendas. O IPC das rendas mede casas
    já arrendadas, mistura contratos antigos e novos e não isola o efeito da lei.
  - Que a semelhança de texto mede a importância de uma regra. Trocar «dois» por «três» meses quase não muda o texto e muda
    muito a regra. A escolha das 14 regras é nossa.
  - Quantos contratos anteriores a 1990 existem ou quantos chegaram a transitar (parte 3); quanto demoram os despejos
    (parte 2).
  - Como votou cada partido a Lei 79/2014 (não verificado); quantas vezes se aplicou o arrendamento forçado (não se
    encontrou nenhum número oficial).
  - O texto final da PL 103/XVII: está em especialidade e pode mudar.

## 4. Números
Fontes: ver a secção 9 (F1…F28). CSV em `apps/web/public/data/lei-das-rendas/`.

### Lei Cristas, artigo a artigo
| ID | Valor | Unidade | O que mede | Período | Base | Fonte | Consulta | Estado |
|---|---|---|---|---|---|---|---|---|
| N1 | 64 | artigos | Artigos a que a Lei 31/2012 deu texto (arts. 2.º, 4.º e 5.º da lei): 21 do Código Civil e 43 do NRAU | 2012 | — | F6; `lei-cristas-artigos.csv` | 2026-11-14 | definitivo |
| N2 | 19 | artigos | Dos 64, os do procedimento especial de despejo (NRAU, 15.º e 15.º-A a 15.º-S: 1 + 18) | 2012 | — | F6; `lei-cristas-artigos.csv` | 2026-11-14 | definitivo |
| N3 | 15 | artigos | Artigos inteiros revogados pela Lei 31/2012 (art. 13.º): Código Civil 1104.º; NRAU 38.º–49.º, 55.º e 56.º | 2012 | — | F6; `lei-cristas-revogacoes.csv` | 2026-11-21 | definitivo |
| N4 | 14 | artigos | Dos 15, os do NRAU sobre a atualização das rendas antigas, que continuam revogados. O 15.º (CC 1104.º) foi reescrito pela Lei 13/2019 | 2012–2026 | — | F2, F1; `lei-cristas-revogacoes.csv` | 2026-11-21 | definitivo |
| N5 | 31 | artigos | Dos 64, os que mantêm hoje ≥ 90% do texto de 2012 («igual ou quase») | 2012 vs nov. 2026 | semelhança difflib, palavra a palavra | F6, F1, F2; `lei-cristas-artigos.csv` | 2026-11-14 | definitivo |
| N6 | 19 | artigos | Dos 31, os que nenhuma lei posterior mudou | 2013–2026 | — | idem | 2026-11-14 | definitivo |
| N7 | 12 | artigos | Dos 31, os que mudaram menos de 10% do texto. N7 = N5 − N6 | 2013–2026 | — | idem | 2026-11-14 | definitivo |
| N8 | 23 | artigos | «Alterados» (50% a 90% do texto de 2012) | 2012 vs 2026 | — | idem | 2026-11-14 | definitivo |
| N9 | 6 | artigos | «Muito alterados» (< 50%) | 2012 vs 2026 | — | idem | 2026-11-14 | definitivo |
| N10 | 4 | artigos | Revogados depois: NRAU 15.º-L, 15.º-N, 15.º-O e 15.º-P, pela Lei 56/2023 | 2023 | — | idem | 2026-11-14 | definitivo |
| N11 | 45 | artigos | Artigos que alguma lei posterior mudou. N11 = N1 − N6 | 2013–2026 | — | idem | 2026-11-14 | definitivo |
| N12 | 18 | artigos | Dos 45, primeira alteração pela Lei 79/2014 | 2014 | — | idem | 2026-11-14 | definitivo |
| N13 | 14 | artigos | Dos 45, primeira alteração pela Lei 56/2023 (quase todos do procedimento de despejo) | 2023 | — | idem | 2026-11-14 | definitivo |
| N14 | 9 | artigos | Dos 45, primeira alteração pela Lei 13/2019 | 2019 | — | idem | 2026-11-14 | definitivo |
| N15 | 4 | artigos | Dos 45, primeira alteração pela Lei 43/2017 | 2017 | — | idem | 2026-11-14 | definitivo |
| N16 | 27 (60%) | artigos | Primeiras alterações por leis de 2017–2023. N16 = N13 + N14 + N15; 27 / 45 | 2017–2023 | — | idem | 2026-11-14 | definitivo |
| N17 | 48,4% | % | Parte dos 64 que mantém ≥ 90% do texto («quase metade»). N17 = N5 / N1 | 2026 | — | idem | 2026-11-14 | definitivo |

### Quantas vezes mudou a lei
| ID | Valor | Unidade | O que mede | Período | Base | Fonte | Consulta | Estado |
|---|---|---|---|---|---|---|---|---|
| N18 | 79 | versões de artigos | Escritas pela Lei 31/2012 no Código Civil, RAU e NRAU (64 textos + 15 revogações). 3.ª maior desde 1990 | 2012 | — | F1–F3, F6; `versoes-de-artigos-por-diploma.csv` | 2026-11-14 | definitivo |
| N19 | 258 | versões de artigos | Escritas pela Lei 6/2006 (NRAU), a maior | 2006 | — | idem | 2026-11-14 | definitivo |
| N20 | 158 | versões de artigos | Escritas pelo DL 321-B/90 (RAU), a 2.ª maior | 1990 | — | idem | 2026-11-14 | definitivo |
| N21 | 25 / 657 | diplomas / versões | Diplomas que mudaram o núcleo do regime e versões que escreveram (dos 25, quatro são retificações ou declarações: 30/11/1990, Rect. 24/2006, Ret. 7/2019, Ret. 11/2019) | 1990–2023 | — | idem | 2026-11-14 | definitivo |
| N22 | 11 (9 leis + 2 retificações) | diplomas | Diplomas que mudaram o núcleo entre 2017 e 2023 (Ret. 7/2019 e Ret. 11/2019 são retificações); só 2021 não tem nenhum | 2017–2023 | — | idem | 2026-11-21 | definitivo |

### As 14 regras
| ID | Valor | Unidade | O que mede | Período | Base | Fonte | Consulta | Estado |
|---|---|---|---|---|---|---|---|---|
| N23 | 14 | regras | Regras da Lei Cristas escolhidas (escolha nossa: duração, fim do contrato, despejo, rendas antigas, transmissão) | 2006–2026 | — | F1, F2, F9, F10; `lei-cristas-mecanismos.csv` | 2026-11-14 | definitivo |
| N24 | 3 | regras | Estão como em 2012: purga da mora (CC 1084.º: o inquilino trava o despejo pagando o que deve no prazo de 1 mês, uma só vez por contrato; em 2006, 3 meses, sempre que quisesse), despejo no balcão sem ação em tribunal (N86), denúncia para habitação própria (CC 1102.º: o senhorio pede a casa para si ou para os filhos se for dono há mais de 2 anos; em 2006, 5 anos). Pormenores: `lei-cristas-mecanismos.csv`, com fonte em cada linha. Os atrasos repetidos saíram desta lista a 2026-11-21 (revisão 3; ver N26) | nov. 2026 | — | idem | 2026-11-14 / 2026-11-21 | definitivo |
| N25 | 7 | regras | Caíram: renovação, denúncia sem motivo, mora, obras, transmissão por morte, rendas antigas (35.º e 36.º) | 2017–2023 | — | idem | 2026-11-14 | definitivo |
| N26 | 4 | regras | Caíram em parte: prazo mínimo, contrato sem prazo escrito, oposição à renovação, atrasos repetidos. Nos atrasos repetidos, a Lei 13/2019 juntou ao art. 1083.º do CC o n.º 6: o senhorio só pode resolver o contrato se tiver avisado o inquilino, por carta registada, depois do 3.º atraso; a versão de 2012 não tinha aviso (PGDL, versões da Lei 31/2012 e da Lei 13/2019 do art. 1083.º). Reclassificada a 2026-11-21 (decisão do editor, revisão 3) | 2017–2019 | — | idem; F1 (`artigos.json`) | 2026-11-14 / 2026-11-21 | definitivo |
| N27 | 11 | regras | Caíram no todo ou em parte. N27 = N25 + N26 | 2017–2023 | — | idem | 2026-11-14 | definitivo |
| N28 | 9 de 11 | regras | Das que caíram, as que a PL 103/XVII volta a mexer: repõe 2012 em 3 (renovação, oposição, mora), repõe em parte 4 (denúncia, obras, 35.º, 36.º), vai além em 2 (morte, atrasos repetidos). Não mexe: prazo mínimo, contrato sem prazo | proposta 2026 | — | F9; `lei-cristas-mecanismos.csv` | 2026-11-14 | provisório (proposta em especialidade) |
| N29 | 5 anos → nenhum → 1 ano | prazo | Prazo mínimo de um contrato com prazo (CC 1095.º): 2006, 2012, Lei 13/2019 | 2006–2026 | — | F1 | 2026-11-14 | definitivo |
| N30 | 3 anos | prazo | Renovação mínima: em 2006 e de novo desde a Lei 13/2019; em 2012, pelo prazo do contrato (CC 1096.º) | 2006–2026 | — | F1 | 2026-11-14 | definitivo |
| N31 | > 3 meses → 2 meses → 3 meses | rendas em atraso | Mora para resolver o contrato (CC 1083.º, n.º 3): 2006 «superior a três meses»; 2012 «igual ou superior a dois meses»; Lei 43/2017 «igual ou superior a três meses»; a PL repõe 2 meses (PGDL, versões do art. 1083.º) | 2006–2026 | — | F1, F9 | 2026-11-14 | definitivo (PL: provisório) |
| N32 | 5 anos → 2 → 5 | aviso | Denúncia sem motivo de contrato sem prazo (CC 1101.º, al. c)): 2006, 2012, Lei 13/2019; a PL propõe 3 | 2006–2026 | — | F1, F9 | 2026-11-14 | definitivo (PL: provisório) |
| N33 | 240 / 120 / 60 dias ou 1/3; regra dos 3 anos | aviso | Oposição do senhorio à renovação (CC 1097.º): avisos de 2012, consoante o prazo; desde a Lei 13/2019, a 1.ª oposição só produz efeitos ao fim de 3 anos | 2012–2026 | — | F1 | 2026-11-14 | definitivo |

### O prazo que fugia (contratos anteriores a 1990, NRAU art. 35.º)
| ID | Valor | Unidade | O que mede | Período | Base | Fonte | Consulta | Estado |
|---|---|---|---|---|---|---|---|---|
| N34 | 5 | anos | Período de renda limitada antes da transição (Lei 31/2012) | 2012 | — | F10 (§14), F2 | 2026-11-14 | definitivo |
| N35 | 8 (10 para 65+) | anos | Lei 43/2017: art. 35.º → 8 anos; art. 36.º, n.º 7 → 10 anos | 2017 | — | F10 | 2026-11-14 | definitivo |
| N36 | 10 | anos | Lei 2/2020 (OE 2020): art. 35.º → 10 anos | 2020 | — | F10 | 2026-11-14 | definitivo |
| N37 | 8 | meses | Caso-tipo (resposta em março de 2013): a Lei 43/2017 (14/06/2017) alargou o prazo 8 meses antes do fim (01/03/2018) | 2017 | contas em `monthsBeforeDeadline` | `rent-law-data.ts` (`transitionDeadlines`) | 2026-11-21 | definitivo (caso fictício) |
| N38 | 11 | meses | Idem: Lei 2/2020 (31/03/2020), 11 meses antes do fim dos 8 anos (01/03/2021) | 2020 | idem | idem | 2026-11-21 | definitivo (caso fictício) |
| N39 | 8 | meses | Idem: Lei 12/2022 (27/06/2022) suspendeu a contagem 8 meses antes do fim dos 10 anos (01/03/2023) | 2022 | idem | idem | 2026-11-21 | definitivo (caso fictício) |
| N40 | 3 + 1 | alterações | Três adiamentos (2017, 2020, 2022) e o abandono: a Lei 56/2023 diz que estes contratos não transitam (art. 35.º, n.º 1; art. 36.º, que reescreve os arts. 35.º e 36.º do NRAU) e revoga os prazos de transição (art. 53.º, al. c)) | 2017–2023 | — | F10, F4 | 2026-11-21 | definitivo |

### Renda real e coeficientes
| ID | Valor | Unidade | O que mede | Período | Base | Fonte | Consulta | Estado |
|---|---|---|---|---|---|---|---|---|
| N41 | ~~88~~ | índice | ~~Renda real (IPC rendas ÷ IPC total)~~ — **sai** (decisão do editor, 2026-11-21): base de 1948, de cobertura não documentada | 1948 | 2000 = 100; anual; base anterior a 1976 | F11 | 2026-11-14 | retirado |
| N42 | ~~179~~ | índice | ~~Renda real, máximo da série~~ — **sai** (decisão do editor, 2026-11-21): 1973 é da base de 1948, de cobertura não documentada | 1973 | idem | idem | idem | retirado |
| N43 | 164 | índice | Renda real, 1.º ano da base de 1976 | 1976 | 2000 = 100 | F11; `renda-real-1976-2025.csv` | idem | definitivo |
| N44 | 62 | índice | Renda real, mínimo desde 1976 | 1985 | idem | idem | idem | definitivo |
| N45 | −62% | variação | Renda real 1976 → 1985. N45 = N44 / N43 − 1 | 1976–1985 | real | idem | idem | definitivo |
| N46 | 81 | índice | Renda real | 1990 | 2000 = 100 | idem | idem | definitivo |
| N47 | 97 | índice | Renda real | 2006 | idem | idem | idem | definitivo |
| N48 | 99 | índice | Renda real | 2011 | idem | idem | idem | definitivo |
| N49 | +11% | variação | Renda real 2012 (99) → 2019 (110) | 2012–2019 | real | idem | idem | definitivo |
| N50 | 116 | índice | Renda real, abaixo de 1976 (N43) | 2025 | 2000 = 100 | idem | idem | definitivo |
| N51 | 26,7 / 20,8 / 21,7 / 21,5 / 24,0 / 28,5 | % | Inflação (variação anual do IPC total) acima de 20%: 1977, 1978, 1979, 1982, 1983, 1984 | 1977–1984 | média anual, homóloga | idem | 2026-11-21 | definitivo |
| N52 | 1,02 | coeficiente | Atualização das rendas em 2023, limitada pela Lei 19/2022 (o apurado seria 1,0543) | 2023 | — | F12; `coeficientes-atualizacao-rendas-1982-2027.csv` | 2026-11-14 | definitivo |
| N53 | 1,0694 / 1,0224 / 1,0256 | coeficiente | Atualização anual em 2024, 2026 e 2027 | 2024–2027 | — | idem | 2026-11-14 | definitivo |

### Método
| ID | Valor | Unidade | O que mede | Período | Base | Fonte | Consulta | Estado |
|---|---|---|---|---|---|---|---|---|
| N56 | 437 | artigos | Descarregados com todas as versões: Código Civil 101, RAU 128, NRAU 93, DL 157/2006 60, Lei 56/2023 55 | 1966–2026 | — | F1–F5; `data/lei-das-rendas/artigos.json`; `cristasMethod.articlesDownloaded` | 2026-11-14 | definitivo |
| N57 | 43 | artigos | Dos 64, aqueles em que a PGDL guarda a versão de 2012 | — | — | `lei-cristas-artigos.csv` | 2026-11-14 | definitivo |
| N58 | 21 (16 do despejo) | artigos | Dos 64, aqueles em que a PGDL não guarda a versão de 2012 (todos do NRAU; 16 do procedimento especial de despejo) | — | — | idem | 2026-11-21 | definitivo |
| N59 | 93,5% a 100% (mediana 100%) | semelhança | PDF oficial vs texto de 2012 na PGDL, nos 43 artigos de N57 | 2012 | difflib | `cristasMethod.officialVsPgdl` | 2026-11-21 | definitivo |
| N60 | 90% / 50% / 97% / 99,9% | limiar | «Igual ou quase» / «muito alterado» abaixo de / alteração nos 21 artigos só com PDF / alteração nos 43 com versão na PGDL (qualquer diferença) | — | escolha nossa | `scripts/build-lei-das-rendas.py` | 2026-11-21 | definitivo |
| N61 | 31 de 64; 15 / 14 / 12 / 2; 28 de 43 (65%) | artigos | Sensibilidade com um limiar único de 97%: iguais; primeiras alterações por 79/2014, 56/2023, 13/2019, 43/2017; parte dos anos de Costa | — | — | `cristasMethod.singleThreshold` | 2026-11-21 | definitivo |
| N62 | 11 | versões | Versões do RAU na PGDL, de 1990 a 2001 | 1990–2001 | — | F3 | 2026-11-14 | definitivo |

### Datas e factos políticos
| ID | Valor | Unidade | O que mede | Período | Base | Fonte | Consulta | Estado |
|---|---|---|---|---|---|---|---|---|
| N63 | 20/06/2018 | data | Debate quinzenal: Costa acusa Cristas de ter causado uma «calamidade social» | 2018 | — | F17 (título e excerto; a página recusa leitura automática) | 2026-11-21 | definitivo |
| N64 | 26/11/2015 – 02/04/2024 | datas | Governos PS de António Costa (XXI a XXIII), da posse do XXI à posse do XXIV: 8 anos e 4 meses | 2015–2024 | — | F20 | 2026-11-21 | definitivo |
| N65 | 12/08 · 01/09 · 30/09/2026 | datas | PL 103/XVII («Autoriza o Governo a alterar o NRAU, o Código Civil, o Código de Processo Civil, o Decreto-Lei n.º 157/2006…», autorização por 180 dias): entrada, admissão, aprovação na generalidade (a favor PSD, IL, CDS-PP; abstenção CH; contra PS, L, PCP, BE, PAN, JPP). Em especialidade a 14/11/2026. Reconfirmado a 21/11/2026 (e de novo a 22/11/2026, antes de publicar: sem notícia de votação final global): a página da AR não regista nenhuma fase depois da baixa à comissão para especialidade (30/09) e não há notícia de votação final global (a mais recente encontrada é de 06/11). A abstenção do Chega veio com um acordo escrito com o PSD (N89) | 2026 | — | F9, F18, F27, F28 | 2026-11-14 / 2026-11-21 | provisório (em especialidade; pode mudar) |
| N66 | 27/05/2026 | data | Acórdão do TC n.º 499/2026 (3.ª Secção, proc. 464/2025), fiscalização concreta: julga inconstitucionais, por violação do art. 2.º da Constituição (proteção da confiança), os arts. 228.º, n.ºs 1 e 4, da Lei 12/2022 e 36.º e 53.º, al. c), da Lei 56/2023, quando interpretados no sentido de permitirem atualizar a renda de arrendatários com 65 anos ou mais e RABC inferior a 5 RMNA antes do prazo de 10 anos da Lei 43/2017 (art. 36.º, n.º 7, al. b), e n.º 9) | 2026 | — | F10 | 2026-11-14 | definitivo |
| N67 | 02/10/2014 · 19/12/2014 | datas | Revisão de 2014: proposta aprovada em Conselho de Ministros (ministro Jorge Moreira da Silva, Governo PSD/CDS); Lei 79/2014 publicada | 2014 | — | F19, F1 | 2026-11-21 | definitivo |
| N68 | 120 | dias | DL 445/74, de 12 de setembro de 1974, art. 5.º, n.º 1: prazo para arrendar fogos devolutos | 1974 | — | F15 (§171); F13 (p. 48, nota 68, e p. 62); `diplomas-1948-2026.csv` | 2026-11-14 | definitivo |
| N69 | 2023; 02/07/2024 | datas | O arrendamento forçado de habitações devolutas foi criado pela Lei 56/2023 (Mais Habitação), cujo art. 24.º aditou o art. 108.º-C ao RJUE; o DL 43/2024, de 2 de julho, revoga-o. Não se encontrou número oficial de aplicações | 2023–2024 | — | F4 (PGDL, Lei 56/2023); F8; `diplomas-1948-2026.csv` | 2026-11-14 | definitivo |
| N70 | +2% (× 1,02) | limite | Lei 56/2023, art. 34.º: renda inicial ≤ última renda × 1,02, se houve contrato celebrado nos 5 anos anteriores à entrada em vigor da lei (de outubro de 2018 a outubro de 2023; janela fixa, não móvel) e a renda passa os limites da Portaria 176/2019 | 2023–2026 | — | F4 | 2026-11-21 | definitivo |
| N71 | 3 meses → 2 meses e 2 rendas | limite | Rendas antecipadas e caução (CC 1076.º): até à Lei 24-D/2022, até 3 meses e caução livre; desde então, 2 meses e caução até 2 rendas; a PL repõe 3 meses e caução sem limite | 2006–2026 | — | F1, F9 | 2026-11-14 | definitivo (PL: provisório) |
| N72 | 10 anos, até 10% | regra | 1.ª República (1910): rendas congeladas, só atualizáveis de 10 em 10 anos e até 10% | 1910 | — | F14 (p. 657) | 2026-11-14 | definitivo |

### Acrescentados a 2026-11-21 (etapa 2, a pedido do jornalista)
| ID | Valor | Unidade | O que mede | Período | Base | Fonte | Consulta | Estado |
|---|---|---|---|---|---|---|---|---|
| N73 | 93% | semelhança | O art. 1083.º do Código Civil mantém 93% do texto de 2012 («igual ou quase»), embora a mora para resolver o contrato tenha passado de 2 para 3 meses (Lei 43/2017) | 2012 vs 2026 | difflib | `lei-cristas-artigos.csv`; F1 | 2026-11-21 | definitivo |
| N74 | 7; 7 / 7 / 3 / 6 | regras | Regras de um contrato novo comparadas; quantas eram diferentes das de hoje num contrato de 2006 / 2013 / 2019 / com a proposta | 2006–2026 | — | `newContractRules` em `rent-law-data.ts`; F1, F4, F9 | 2026-11-21 | definitivo (proposta: provisório) |
| N75 | 5 e 4 | alterações | Os artigos mais mudados desde 2012: NRAU 35.º (5 vezes) e 36.º (4 vezes), os das rendas antigas; nenhum outro passa de 3 | 2013–2026 | — | `lei-cristas-artigos.csv` | 2026-11-21 | definitivo |
| N76 | — | facto | A Lei 31/2012 foi feita por Assunção Cristas «enquanto ministra do Ambiente e Ordenamento do Território no governo de Pedro Passos Coelho», depois do «programa de ajustamento negociado com a troika» (F16); referendada pelo primeiro-ministro Pedro Passos Coelho (F6) | 2012 | — | F16, F6 | 2026-11-21 | definitivo |
| N77 | +6,5% | variação | Renda real 2008 → 2014 (subiu; serve para o quiz: a única queda entre as opções é 1976–1985) | 2008–2014 | real | F11; `renda-real-1976-2025.csv` | 2026-11-21 | definitivo |
| N78 | 100; 97–102 | índice | Renda real em 1995 (fim da recuperação depois de 1985) e intervalo de 2000 a 2013 | 1995; 2000–2013 | 2000 = 100 | idem | 2026-11-21 | definitivo |
| N80 | 1985; 1982 | regra | Lei 46/85: atualização anual de **todas** as rendas de habitação por coeficiente e correção extraordinária das rendas fixadas até 31/12/1979 (F13, pp. 48, 54, 100). A renda condicionada já tinha coeficientes anuais desde 1982 (1,15 em 1982; F12) | 1982–1985 | — | F13; F12; `coeficientes-atualizacao-rendas-1982-2027.csv` | 2026-11-21 | definitivo |
| N81 | < 65 anos; 5 anos | regra | PL 103/XVII: num contrato anterior a 1990, se o contrato passar por morte para cônjuge ou unido de facto com menos de 65 anos, transita para o NRAU e, sem acordo, vale como contrato com prazo certo de 5 anos (salvo incapacidade ≥ 60%) | proposta 2026 | — | F9 (texto da proposta, p. 13, art. 2.º, subalínea xii: «na falta de acordo, se considera celebrado por prazo certo, pelo período de cinco anos, excetuando […] os casos em que o transmissário seja portador de deficiência com grau comprovado de incapacidade igual ou superior a 60 %»); F23 (Imojuris) | 2026-11-14 / 2026-11-21 | provisório (proposta; conferido no texto da PL a 21/11) |
| N82 | 5 anos; mesma renda + coeficiente | regra | PL 103/XVII: contratos anteriores a 1990 com RABC < 5 RMNA (art. 35.º) transitam para o NRAU e, na falta de acordo, valem como contrato com prazo certo de 5 anos, com a mesma renda, atualizada pelo coeficiente anual | proposta 2026 | — | F9 (texto da proposta, p. 4: «falhando o acordo entre as partes, o contrato fique submetido ao NRAU e se considere celebrado com prazo certo de cinco anos»; p. 12: «com a mesma renda, a qual apenas poderá ser atualizada nos termos do artigo 24.º do NRAU, mediante a aplicação do coeficiente de atualização anual»); F23 (Imojuris) | 2026-11-14 / 2026-11-21 | provisório (proposta; conferido no texto da PL a 21/11) |
| N83 | 2022 | regra | Lei 12/2022 (Orçamento do Estado para 2022), art. 228.º, n.º 1: os prazos dos arts. 35.º, n.º 1, e 36.º, n.º 7, do NRAU «são suspensos no ano de 2022 ou, se posterior, após publicação, no Diário da República, do relatório referido no número seguinte»; n.º 4: durante a suspensão a renda pode ser atualizada (1/15 do VPT) | 2022 | — | F10 (transcrição no acórdão) | 2026-11-14; reconferido 2026-11-21 | definitivo |
| N84 | 11 de 18; 7 | artigos | Dos 18 artigos mudados primeiro pela Lei 79/2014, 11 voltaram a ser mudados por leis de 2017–2023 (56/2023: 6; 13/2019: 3; 42/2017: 1; 43/2017: 1), entre eles os arts. 35.º e 36.º do NRAU; 7 ficaram com a versão de 2014 | 2014–2023 | — | `lei-cristas-artigos.csv` (`primeira_alteracao`, `ultima_alteracao`) | 2026-11-21 | definitivo |
| N85 | 1979–1983; 6,7% | % por ano | O IPC das rendas sobe exatamente 6,7% por ano de 1979 a 1983 (quatro subidas iguais); 1978→1979: 6,3%. Única corrida de três ou mais subidas iguais na série | 1979–1983 | nominal, índice | F11; `rentFlatRun` em `rent-law-data.ts` | 2026-11-21 | definitivo |
| N86 | — | regra | O procedimento especial de despejo (NRAU, 15.º a 15.º-S) foi criado em 2012 para despejar sem uma ação em tribunal, no Balcão Nacional do Arrendamento (hoje BAS). Na versão atual (última alteração do art. 15.º: Lei 56/2023; a PGDL não diz número a número quem escreveu o n.º 9), «os autos são distribuídos ao tribunal da situação do locado no primeiro momento processual em que se suscite uma questão sujeita a decisão judicial» (NRAU, art. 15.º, n.º 9). Com oposição do inquilino, os autos já iam a tribunal antes de 2023 (art. 15.º-H, n.º 1, pelo menos desde 2014) | 2012–2026 | — | F2, F4 (`artigos.json`) | 2026-11-21 | definitivo |
| N87 | 1/15 por ano | limite | A renda atualizada dos contratos anteriores a 1990 tem como limite «o valor anual correspondente a 1/15 do valor do locado» (NRAU, art. 35.º, versões de 2012 a 2020); a PL 103/XVII usa o mesmo limite para os inquilinos com 65 anos ou mais sem rendimentos baixos (mecanismo «idosos», N28) | 2012–2026 | anual | F2 (`artigos.json`); F9 (texto da proposta, p. 12: «fixando como limite máximo da renda anual 1/15 do valor do locado») | 2026-11-21 | definitivo (proposta: provisório, conferido no texto da PL a 21/11) |
| N88 | 3 / 4 / 3 / 4 | regras | O que a PL 103/XVII faria nas 14 regras (N23): repõe 2012 em 3 (renovação, oposição, mora); repõe em parte 4 (denúncia, obras, 35.º, 36.º); vai além de 2012 em 3 (morte; atrasos repetidos, que caíram em parte (N26), CC 1083.º, n.º 4: mais de 3 vezes em 12 meses ou de 4 em 18, com aviso depois do 2.º, quando hoje são mais de 4 em 12, com aviso depois do 3.º; despejo no balcão, NRAU 15.º a 15.º-S: mantido e simplificado — sem oposição, deixa de remeter para a revelia do Código de Processo Civil; o juiz só se pronuncia sobre as rendas em atraso quando tiver de autorizar a entrada no domicílio; o prazo de entrega da casa passa a ser um máximo; a tomada da casa deixa de depender de decisão judicial quando não é o domicílio do inquilino e há outro título; o cônjuge só tem de ser requerido se a sua identidade tiver sido comunicada por escrito); não mexe em 4 (prazo mínimo, contrato sem prazo, purga da mora, habitação própria: os arts. 1084.º, 1094.º e 1102.º do CC não estão na lista dos artigos alterados, art. 3.º do anteprojeto, p. 50; do art. 1095.º só muda o n.º 4, contratos turísticos, p. 54; do art. 1101.º a al. a) fica igual). N88 = N28 mais as 3 regras de N24 | proposta 2026 | — | F9 (texto da proposta: atrasos repetidos pp. 3, 15 e 51–52, CC 1083.º, n.ºs 4 e 6; despejo pp. 9–10, art. 2.º, subalíneas ii a ix); `lei-cristas-mecanismos.csv` (`proposta_lei_103_xvii`, `o_que_faz_a_proposta`) | 2026-11-14 / 2026-11-21 | provisório (proposta em especialidade; conferido no texto da PL a 21/11) |
| N89 | 30/09/2026; 4 compromissos | facto | Acordo escrito PSD–Chega, assinado por Hugo Soares (líder parlamentar do PSD) e André Ventura (presidente do Chega) antes da votação na generalidade. O PSD «compromete-se formalmente» a: (1) limitar «a exigência de pagamentos antecipados e cauções, face à extensão proposta pelo Governo»; (2) proteger os idosos com contratos anteriores a 1990, sobretudo os mais carenciados; (3) reforçar a resposta social ao inquilino e o fundo de emergência habitacional; (4) distinguir o «incumprimento reiterado e propositado», com despejo «rápido e eficaz», da «incapacidade real» de pagar. Sem números nem artigos. Fontes do Chega ao Observador: «Só com alterações profundas poderá chegar à aprovação» | 2026 | — | F27, F28 | 2026-11-21 / 2026-11-22 (conferido pelo editor) | definitivo (o acordo); o efeito no texto final não se sabe |
| N90 | 65+ e 60% | regras | Contratos anteriores a 1990 com inquilino de 65 anos ou mais (NRAU, art. 36.º): em 2006, atualização faseada em 10 anos; com a Lei 31/2012, só passa ao regime novo com acordo e a renda pode subir até 1/15 do valor patrimonial; Lei 43/2017, renda limitada por 10 anos; com a Lei 56/2023, deixa de transitar e a renda só sobe com o coeficiente anual. Na PL 103/XVII: quem tiver 65 anos ou mais, ou incapacidade ≥ 60%, continua sem passar ao regime novo sem acordo (p. 4); se o senhorio não aceitar a renda proposta, o limite é 1/15 do valor do locado (p. 12), e com RABC < 5 RMNA a renda só sobe com o coeficiente (pp. 12–13). Por isso a transição do art. 35.º (N82) só apanha quem tem menos de 65 anos e não tem incapacidade ≥ 60%. O despejo no balcão (N24, N86) fica «como em 2012» por decisão do editor (2026-11-22): a regra — despejar sem uma ação em tribunal — mantém-se, embora o Mais Habitação tenha mudado o procedimento | 2006–2026 | — | `lei-cristas-mecanismos.csv` (linha «inquilino com 65 anos ou mais»: versões do art. 36.º no PGDL); F9 (texto da proposta, pp. 4, 12–13) | 2026-11-14 / 2026-11-22 | definitivo (proposta: provisório) |
| N91 | 65 anos | regra | A idade de 65 anos (ou a incapacidade superior a 60%) e o RABC abaixo de 5 RMNA invocam-se na resposta do inquilino à comunicação do senhorio (NRAU, art. 31.º, n.º 4, na versão da Lei 31/2012); o art. 36.º, n.º 1, aplica-se «caso o arrendatário invoque e comprove» essa idade. Conta, por isso, a idade na data da resposta. A D. Amélia (60 anos em 2012) respondeu em março de 2013 com menos de 65 | 2012–2013 | — | F2 (`artigos.json`, NRAU arts. 31.º e 36.º, versão da Lei 31/2012); fio B | 2026-11-22 | definitivo |
| N79 | 12/10/2012 | data | Declaração de Retificação n.º 59-A/2012 retifica a Lei 31/2012. Explicação provável (não verificada artigo a artigo) de parte das diferenças entre o PDF e a PGDL em N59 | 2012 | — | F22 | 2026-11-21 | definitivo |

N54 e N55 não são usados (os coeficientes de 2024–2027 estão juntos em N53).

## 5. Ressalvas
- **PGDL não é o Diário da República.** É um compilador de legislação. As normas centrais foram conferidas com o texto
  da PL 103/XVII (AR) e com as normas transcritas no Acórdão do TC 499/2026. O site do DR só mostra o texto com
  JavaScript. Para a Lei 31/2012 usámos o PDF oficial (F6), porque a PGDL não guarda a versão de 2012 de 21 artigos e
  atribui-lhe o art. 21.º do NRAU, que ela não alterou.
- **A extração do PDF tem ruído.** Por isso, nos 21 artigos só com PDF, uma versão posterior só conta como alteração
  abaixo de 97% de semelhança. Nos 43 com versão na PGDL, o PDF e a PGDL coincidem entre 93,5% e 100% (N59).
- **A sensibilidade foi refeita.** As notas de 14/11 diziam «30 de 64» e «14/15/12/2». Refeita em código a 21/11 (N61),
  dá 31 de 64 e 15/14/12/2, e os anos de Costa ficam com 65% (não «cerca de 60%»). A versão anterior não se reproduz e é
  substituída por N61. O resultado principal (N5, N12–N16) não muda.
- **Coincidência de números:** 21/43 aparece com dois sentidos. São os artigos do Código Civil e do NRAU entre os 64 (N1)
  e também os artigos sem e com versão de 2012 na PGDL (N57, N58). Não confundir.
- **Base da renda real: 2000 = 100** (decisão do editor, 2026-11-21; antes era 2025 = 100). Os índices do INE continuam em base 2025; só a razão rendas ÷ total foi rebaseada. As variações (N45, N49, N77), o mínimo e a comparação 2025 vs 1976 não mudam.
- **A série da renda real começa em 1976** (decisão do editor, 2026-11-21): antes, o INE usa a base de 1948, de cobertura que o ficheiro não documenta, e esses anos saem do gráfico, do texto, dos Dados e do CSV (agora `renda-real-1976-2025.csv`, sem a coluna `base_desde_1976`). Os valores de 1976 a 2025 não mudam.
- **O IPC antes de 1976 tem outra base** (1948 = 100), de cobertura que o ficheiro do INE não documenta. O INE encadeia
  as bases 1948, 1976, 1983, 1991, 1997, 2002, 2008 e 2012 (ficheiro da série longa; F11) e a de 2025. Usa-se a série
  «Portugal» (o INE tem também uma série «Continente», quase igual: menos de 0,5% de diferença em 1976 e em 1985). A atribuição ao Banco
  de Portugal («primeiro índice representativo do continente em 1976») **sai**: não se encontrou a ligação (revisão 1).
  As quedas contam-se desde 1976. **Corrigido na revisão 1:** a subida
  igual de 6,7% por ano vai de 1979 a 1983, não de 1978 (N85). O IPC das rendas mede casas já arrendadas, não a renda de
  quem procura casa hoje.
- **Limite de 2% na PL 103/XVII (N70):** a leitura do texto da proposta a 14/11, a KPMG (F26), a Imojuris (F23) e as
  duas notas da DECO (F24, F25) dão a eliminação do limite, sem exceções. Só a Lusa (F18) diz que ficam excluídos do fim
  do limite os inquilinos com 65 anos ou mais e com deficiência ≥ 60% com rendimento abaixo de 64 400 €. Esse valor é
  exatamente 5 RMNA em 2026 (RMMG de 920 € × 14 × 5), o critério de rendimento das rendas antigas (arts. 35.º e 36.º do
  NRAU), e a DECO usa-o para os inquilinos antigos com 65 anos ou mais: a explicação mais provável é que a Lusa juntou a
  proteção das rendas antigas ao fim do limite de 2%. O artigo não fala de exceções. **Conferido no texto da PL a
  21/11:** a proposta revoga o art. 34.º da Lei 56/2023 sem exceções (pp. 2, 27 e 75); as salvaguardas dos 65 anos, da
  incapacidade ≥ 60% e das 5 RMNA são das rendas antigas (pp. 4 e 12–13). Confirma-se que a Lusa juntou as duas. O limite de hoje só se aplica a casas com contratos celebrados entre outubro de 2018 e outubro
  de 2023 e com renda acima dos limites da Portaria 176/2019 (N70).
- **A PL 103/XVII não está em vigor** e pode mudar na especialidade. A KPMG dizia que a regra dos 3 anos ficava; o texto
  da proposta (art. 2.º, sobre o art. 1097.º) e o anteprojeto (revoga os n.ºs 4 e 5 do art. 1097.º) dizem que cai. Segue-se
  o texto.
- **O Acórdão do TC 499/2026 é de fiscalização concreta:** vale para aquele processo e não tem força obrigatória geral.
- **Datas das fontes:** a data do explicador do Observador (19/02/2024) vem do arquivo de imprensa da SRS Legal (o corpo
  da página não a mostra). A página da Renascença (2018) recusa leitura automática; a frase está confirmada pelo título e
  pelo excerto da própria notícia.
- **Retirado das notas:** as moratórias covid («confirmar datas») ficam fora, porque não estão verificadas e não são
  usadas na parte 1. «Atualização faseada… quase sem uso» (NRAU 2006, linha do tempo) foi retirado do script: nenhuma fonte
  o diz (o mais próximo é João Fitas no Observador: a atualização de 2006 «não teve um impacto muito grande no mercado»).
- **Data de consulta:** os dados e as leis estão como a 14/11/2026 (`CONSULTED`). As verificações de 21/11 (Observador
  2014, Pereira Coelho, Lusa, governos) estão marcadas na coluna «Consulta».
- **Afirmações da página que o dossier não sustenta como estão** (para o rascunho):
  1. «adiada quatro vezes até ser abandonada» → foram três adiamentos e o abandono (N40).
  2. «quase uma por ano entre 2017 e 2023» → foram 11 diplomas em 7 anos, e só 2021 não tem nenhum (N22).
  3. Método, «quase todos do procedimento de despejo» (os 21 sem versão de 2012) → 16 de 21 (N58).
  4. Método, «entre 94% e 100%» → 93,5% a 100% (N59).
  5. «sem que tenhamos encontrado registo de um único caso aplicado» → o que se verificou foi que não há número oficial
     de aplicações (N69).
  6. Secção 5, inquilinos antigos com menos de 65 anos e «rendimentos mais altos, a renda pode subir» → não está
     sustentado. Os contratos anteriores a 1990 fora dos arts. 35.º e 36.º já podiam transitar desde 2012; a proposta
     muda sobretudo os do art. 35.º (N28, mecanismo «antigos»).
  7. «É comum ouvir que as rendas foram congeladas por Salazar» → prova fraca (E2).
  8. «aprovada … pela mesma maioria PSD/CDS» → confirmado que foi proposta do Governo PSD/CDS (N67); a votação por
     partido não foi verificada.
  9. Texto alternativo da imagem: «30 continuam a teal» → são 31 (N5), e os 4 revogados estão a cinzento, não a coral.
  10. Título do gráfico do prazo, «quatro leis adiaram» → três adiaram e a quarta acabou com a transição (N40).
  11. Contador, «alguns quatro vezes» → dois artigos, quatro e cinco vezes (N75).
  12. Legenda da renda real, «outra base, de cobertura mais restrita» → a cobertura não está documentada (ressalva do
      IPC; a atribuição ao Banco de Portugal saiu na revisão 1).

## 6. Material para o fio B
- **D. Amélia** (fictícia: sim): arrenda a mesma casa em Lisboa desde 1978. Tinha 60 anos em 2012 e tem 74 em 2026;
  rendimento abaixo de 5 retribuições mínimas anuais. Responde à carta da senhoria em março de 2013 e invoca o art.
  35.º. Prazo de transição: 01/03/2018 (5 anos), depois 01/03/2021 (8), depois 01/03/2023 (10), depois suspenso, depois
  nunca. Cada alteração chegou 8, 11 e 8 meses antes do fim. Com a PL 103/XVII: tem 65 anos ou mais, por isso não
  transita sem acordo e, com rendimentos baixos, a renda só sobe com o coeficiente. Números: N34–N40, N28.
- **Sónia** (fictícia: sim): herdou o prédio onde vive a D. Amélia. Com a Lei Cristas, podia propor uma renda nova
  (limitada a 1/15 do valor patrimonial durante a transição) e, ao fim de 5 anos, levar o contrato para o NRAU. Números:
  N34, N25.
- **Tiago** (fictício: sim): primeiro contrato de arrendamento. As regras mudam com o ano em que assina (2006, 2013,
  2019, hoje, com a proposta): prazo mínimo, renovação, recusa da renovação, mora, despejo, renda inicial, caução.
  Dados: `newContractRules` em `rent-law-data.ts`. Números: N29–N33, N70, N71.

## 7. Propostas de visualização
| ID | Conclusão que o gráfico mostra | Dados | Restrições de honestidade | Bom para "adivinha primeiro"? |
|---|---|---|---|---|
| V1 | Quase metade dos 64 artigos mantém o texto; a outra metade mudou, quase toda depois de 2017 | `lei-cristas-artigos.csv` | Gráfico de unidades, um quadrado por artigo; não usar só a cor para o estado; dizer que a semelhança é mecânica | sim — contraria E1 |
| V2 | Regra a regra: 11 das 14 caíram no todo ou em parte; o que faz a proposta | `lei-cristas-mecanismos.csv` | Mostrar 2006 / 2012 / hoje / proposta lado a lado; marcar a proposta como não estando em vigor | sim (pergunta antes da lista) |
| V3 | O prazo de transição foi empurrado três vezes, sempre meses antes do fim, e abandonado | `transitionDeadlines` | Caso fictício, a assinalar; a suspensão de 2022 não tem data de fim: na barra de tempo, sem contagem de meses durante a suspensão nem depois de outubro de 2023 | não |
| V4 | Rendas reais: queda de 1976 a 1985, subida lenta depois, 2025 abaixo de 1976 | `renda-real-1976-2025.csv` | Começar em 1976 (sem a base de 1948); não somar com rendas de novos contratos; eixo com o índice e 2000 = 100 | sim — período da maior queda |
| V5 | O regime mudou muitas vezes: duas leis de raiz, a Lei Cristas, e uma chuva de leis pequenas em 2017–2023 | `versoes-de-artigos-por-diploma.csv` | Barras em zero; dizer que antes de 1990 as leis eram avulsas e não entram | não |
| V6 | As regras de um contrato novo dependem do ano em que se assina | `newContractRules` | Texto, não números; proposta assinalada como não estando em vigor | não |

## 8. Metodologia
- **Todas as versões de cada artigo:** descarregámos da PGDL os artigos 1022.º–1120.º do Código Civil, o RAU (11
  versões), o NRAU, a Lei 56/2023 e o DL 157/2006, ao todo 437 artigos com todas as versões
  (`scripts/fetch-legislacao-arrendamento.py` → `data/lei-das-rendas/artigos.json`).
- **Texto oficial de 2012:** extraído do PDF do Diário da República coluna a coluna (`scripts/pdf-columns.swift` →
  `data/lei-das-rendas/lei-31-2012-dr.txt`).
- **Comparação:** texto de 2012 contra o de hoje, palavra a palavra, sem pontuação nem hifenização, com `difflib`. Os
  estados são «igual ou quase» (≥ 90%), «alterado» (50–90%), «muito alterado» (< 50%) e «revogado». A primeira lei que
  mudou cada artigo também é registada. Sensibilidade com um limiar único de 97% (N61).
- **Regra a regra:** 14 regras escolhidas por nós, cada uma com o artigo e o texto de 2006, 2012, depois, hoje e na PL
  103/XVII (proposta e anteprojeto).
- **Versões por diploma:** contadas no Código Civil, RAU e NRAU desde 1990 (textos novos, reescritos e revogados), com as
  falhas da PGDL na Lei 31/2012 corrigidas pelo texto oficial. A revogação do RAU inteiro em 2006 conta como uma versão
  por artigo revogado; o RAU de 1990 e o NRAU de 2006 têm 158 e 258 versões (N19, N20), daí «reescreveram o regime de raiz».
- **Coeficientes (tabela 6 dos Dados):** até 1991 o Portal da Habitação dá valores separados para a renda condicionada e
  o arrendamento não habitacional e, a partir de 1986, também para a renda livre; desde então há um só coeficiente
  (`coeficientes-atualizacao-rendas-1982-2027.csv`, F12).
- **Regras que a lei impõe e regras supletivas (nota do V6):** segue o texto de cada artigo na versão de cada data (F1).
  A renovação é supletiva: o art. 1096.º, n.º 1, começa por «salvo estipulação em contrário». A mora (1083.º, n.º 3), o
  despejo (NRAU, 15.º e seguintes), o limite à caução (1076.º, desde a Lei 24-D/2022; N71) e o limite à renda inicial (Lei 56/2023, art. 34.º)
  aplicam-se sem depender do contrato.
- **Renda real:** IPC das rendas efetivamente pagas ÷ IPC total (INE 0014641), 2000 = 100. Quedas contadas desde 1976.
- **Antes de 1990:** fontes académicas e institucionais que citam os artigos (Pereira Coelho, Nunes Silva, Provedor de
  Justiça); estes diplomas não foram lidos no Diário da República.
- **Código e dados:** `scripts/build-lei-das-rendas.py` (com `--cache DIR`) escreve os CSV em
  `apps/web/public/data/lei-das-rendas/` (com a fonte em cada linha) e o módulo
  `apps/web/src/app/(public)/publicacoes/lei-das-rendas/rent-law-data.ts`.

## 9. Fontes
| ID | Fonte | Ligação | Consulta |
|---|---|---|---|
| F1 | PGDL, Código Civil (arts. 1022.º–1120.º), com as versões anteriores | https://www.pgdlisboa.pt/leis/lei_mostra_articulado.php?nid=775&tabela=leis | 2026-11-14 |
| F2 | PGDL, NRAU (Lei 6/2006) | https://www.pgdlisboa.pt/leis/lei_mostra_articulado.php?nid=691&tabela=leis | 2026-11-14 |
| F3 | PGDL, RAU (DL 321-B/90), 11 versões | https://www.pgdlisboa.pt/leis/lei_mostra_articulado.php?nid=796&tabela=lei_velhas&nversao=11 | 2026-11-14 |
| F4 | PGDL, Lei 56/2023 (Mais Habitação) | https://www.pgdlisboa.pt/leis/lei_mostra_articulado.php?nid=3709&tabela=leis | 2026-11-14 |
| F5 | PGDL, DL 157/2006 (obras) | https://www.pgdlisboa.pt/leis/lei_mostra_articulado.php?nid=912&tabela=leis | 2026-11-14 |
| F6 | Diário da República, Lei 31/2012, de 14 de agosto (PDF, 1.ª série, n.º 157) | https://files.dre.pt/1s/2012/08/15700/0441104452.pdf | 2026-11-14 |
| F7 | Diário da República, Lei 56/2023, de 6 de outubro | https://diariodarepublica.pt/dr/detalhe/lei/56-2023-222477692 | 2026-11-14 |
| F8 | Decreto-Lei 43/2024, de 2 de julho | https://info.portaldasfinancas.gov.pt/pt/informacao_fiscal/legislacao/diplomas_legislativos/Documents/Decreto_Lei_43_2024.pdf | 2026-11-14 |
| F9 | Assembleia da República, Proposta de Lei 103/XVII (texto, anteprojeto, votação) | https://www.parlamento.pt/ActividadeParlamentar/Paginas/DetalheIniciativa.aspx?BID=377135 | 2026-11-14; página e texto da proposta (PDF da AR, 75 pp., exposição de motivos, autorização e anteprojeto de decreto-lei) relidos a 2026-11-21 |
| F10 | Tribunal Constitucional, Acórdão 499/2026 | https://www.tribunalconstitucional.pt/tc/acordaos/20260499.html | 2026-11-14 |
| F11 | INE, IPC base 2025, anual, indicador 0014641 (T e 04.1) | https://www.ine.pt/xurl/indx/0014641/PT | 2026-11-14; 2026-11-21 |
| F12 | Portal da Habitação (IHRU), Coeficientes de atualização de rendas | https://www.portaldahabitacao.pt/coeficientes-de-atualizacao-de-rendas | 2026-11-14 |
| F13 | F. Pereira Coelho, *Arrendamento. Direito substantivo e processual* (reed. RED, 2016), pp. 47–48 (nota 68), 54, 62, 100 | https://cij.up.pt/client/files/0000000001/pereira-coelho-arrendamento_545.pdf | 2026-11-14; páginas reconferidas 2026-11-21 |
| F14 | C. Nunes Silva, «Mercado e políticas públicas em Portugal: a questão da habitação na primeira metade do século XX», *Análise Social* 127 (1994), pp. 657, 671 | https://revistas.rcaap.pt/analisesocial/article/view/40404 | 2026-11-14 |
| F15 | Provedor de Justiça, *O arrendamento urbano e as situações de degradação do património habitacional edificado*, §171 | https://www.provedor-jus.pt/documentos/ArrendamentoUrbanoDegradacaoPatrimonioEdificado.pdf | 2026-11-14 |
| F16 | Observador, «Como Cavaco, Costa e Cristas foram moldando a lei das rendas até se chegar ao Mais Habitação» (19/02/2024) | https://observador.pt/especiais/como-cavaco-costa-e-cristas-foram-moldando-a-lei-das-rendas-ate-se-chegar-ao-mais-habitacao/ | 2026-11-21 |
| F17 | Renascença, «Cristas critica renda acessível e é acusada por Costa de ter causado "calamidade social"» (20/06/2018) | https://rr.pt/noticia/politica/2018/06/20/cristas-critica-renda-acessivel-e-e-acusada-por-costa-de-ter-causado-calamidade-social/116446/ | 2026-11-21 |
| F18 | Lisboa para Pessoas (com Lusa), «Nova lei do arrendamento: o que pode mudar?» (07/10/2026) | https://lisboaparapessoas.pt/2026/10/07/nova-lei-arrendamento-habitacao/ | 2026-11-21 |
| F19 | Observador, «O que muda na lei das rendas» (02/10/2014) | https://observador.pt/2014/10/02/o-que-muda-na-lei-das-rendas/ | 2026-11-21 |
| F20 | Governo de Portugal: posse do XXI Governo (26/11/2015) e do XXIV Governo (02/04/2024) | https://portugal.gov.pt/gc21/comunicacao/intervencoes/20151126-pm-posse · https://portugal.gov.pt/en/gc24/communication/news/luis-montenegros-government-took-office | 2026-11-21 |
| F21 | Renascença, F. Sarsfield Cabral, «O colapso do arrendamento» (09/08/2016) | https://rr.pt/artigo/francisco-sarsfield-cabral/2016/08/09/o-colapso-do-arrendamento/60940/ | 2026-11-21 |
| F22 | Diário da República, Declaração de Retificação n.º 59-A/2012, de 12 de outubro | https://diariodarepublica.pt/dr/detalhe/declaracao-retificacao/59-a-2012-406279 | 2026-11-21 |
| F23 | Imojuris (Vida Imobiliária), «Revisão do regime do arrendamento urbano já deu entrada no parlamento» (21/08/2026), resumo da PL 103/XVII | https://imojuris.vidaimobiliaria.com/actualidade/noticias/Revisao-do-regime-do-arrendamento-urbano-ja-deu-en/ | 2026-11-21 (leitura automática na revisão 2) |
| F24 | DECO Proteste, «Arrendamento: revisão da lei prevê fim do limite às rendas e agiliza despejos» (01/10/2026) | https://www.deco.proteste.pt/dinheiro/arrendamento/noticias/arrendamento-revisao-lei-preve-fim-limite-rendas-agiliza-despejos | 2026-11-21 (idem) |
| F25 | DECO Proteste, «Arrendamento: o que pode mudar nas rendas e nos despejos» (01/10/2026) | https://www.deco.proteste.pt/dinheiro/arrendamento/noticias/que-pode-mudar-com-revisao-lei-arrendamento | 2026-11-21 (idem) |
| F26 | KPMG, «Alterações propostas ao regime do arrendamento urbano» | https://kpmg.com/pt/pt/insights/law-updates/alteracoes-propostas-ao-regime-do-arrendamento-urbano.html | 2026-11-21 |
| F27 | RTP, «PSD e Chega chegaram a acordo para alterar na especialidade proposta do Governo sobre arrendamento» (30/09/2026) | https://www.rtp.pt/noticias/pais/psd-e-chega-chegaram-a-acordo-para-alterar-na-especialidade-proposta-do-governo-sobre-arrendamento_n1768795 | 2026-11-21 (leitura automática); lida pelo editor a 2026-11-22 |
| F28 | Observador, «PSD e Chega com acordo escrito para as rendas, mas nada está garantido» (01/10/2026) | https://observador.pt/especiais/psd-e-chega-com-acordo-escrito-para-as-rendas-mas-nada-esta-garantido/ | 2026-11-21 (leitura automática); lida pelo editor a 2026-11-22 |

## Checklist
- [x] Pergunta do leitor concreta (secção 1)
- [x] Equívocos com prova e veredito (E2 com prova fraca, assinalada)
- [x] Achados ligados a IDs
- [x] Números com fonte, período, unidade, base, consulta e estado (a atribuição ao Banco de Portugal sobre o IPC de 1976 saiu; N81, N82, N87, N88 e o limite de 2% conferidos no texto da PL a 21/11)
- [x] Contas em código (`build-lei-das-rendas.py`, `lib/rentlaw`)
- [x] Termos reais na renda (IPC); não há euros ao longo do tempo
- [x] Revisões, quebras de série e dados provisórios nas ressalvas
- [x] «O que os dados não permitem dizer» preenchido
- [x] Fio B a partir dos mesmos dados; personagens fictícias assinaladas
- [x] Visualizações com dados e restrições
- [x] CSV e código guardados nos caminhos do repositório
