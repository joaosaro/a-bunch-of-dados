# Revisão 2: chuva-portugal

Revisor independente (skill `editor-dados`; sem skill de tema, o dossier diz «temas: nenhum»). Rascunho v2 de 2026-12-08, dossier corrigido (N1–N70), mapa de números v2. Data de publicação assumida: 8 de dezembro de 2026 (hoje). Revisão completa, não parcial: li o rascunho inteiro e refiz a verificação em duas passagens (artigo contra dossier, dossier contra fonte primária), sem aceitar nada da revisão 1. A página ainda não existe: avaliei os gráficos pela especificação.

`python3 -I scripts/count-words.py editorial/chuva-portugal/rascunho.md`: Essencial 413 / 500, Artigo completo 1115 / 1800 (passa). Com as minhas correções (copia em ficheiro temporário, o rascunho não foi tocado): Essencial 453, completo 1164, também dentro dos limites.

## 1. Veredito

**Publicar com correções.** 2 correções bloqueantes, 9 recomendações.

Os números estão certos: recalculei da fonte primária a série do continente (90 anos, 0 diferenças acima de 0,15 mm), as tendências e os intervalos, as médias de 11 cidades no ECA&D e as normais das cidades, e bateram todos com o dossier e com o artigo. Os problemas são de ordem e de enquadramento: duas frases que respondem ao palpite de V1 fora dos blocos ocultos (bloqueantes), uma resposta a «desde quando?» que começa num pico, e um «não desce» mais forte do que o intervalo de confiança permite.

Nenhuma correção muda o título ou o argumento principal. A recomendação R1 afina a resposta à pergunta do título («desde quando?») e por isso vem primeiro.

### Correções bloqueantes

- **B1. A secção 2 do Artigo completo abre com a resposta de V1, fora do bloco oculto.** A frase «Se desde 2000 não desce, de onde vem a ideia? Recua até 1931.» vem logo a seguir ao `[OCULTO ATÉ AO PALPITE (V1) — fim]`. Quem ainda não desenhou (ou não carregou em «Ver sem desenhar») lê «desde 2000 não desce» antes de se comprometer. Regra da skill: um parágrafo que responda antes de o leitor adivinhar é bloqueante. Correção: passar «Se desde 2000 não se vê descida, de onde vem a ideia?» para o fim do bloco oculto de V1 e deixar na secção 2 só «Recua até 1931.» (feito no texto revisto).
- **B2. Duas frases sempre visíveis dão pistas da resposta de V1.** (a) O fecho do Essencial, fora do bloco oculto, diz que o Artigo completo explica «porque é que a tendência muda com o ano em que se começa a contar»: é uma parte da revelação («a começar em 2001, a reta já sobe»). (b) O índice (`SectionLinks`) e o título da secção 5, «Porque é que a tendência muda tanto?», estão visíveis desde o topo, antes de qualquer palpite, e fazem o mesmo. Correção: fecho do Essencial «…e a tendência medida em sete períodos»; secção 5 passa a «A tendência em sete períodos» (feito no texto revisto).

### Recomendações

- **R1 (alta). A resposta a «desde quando?» começa num pico.** Essencial, Conclusão, secção 2, secção 6 e resumo dizem que a descida foi «dos anos 1960 aos anos 2000». As médias por década (N17) são 1079 (anos 1960), 939, 859, 824, 798, 832. Os anos 1970 (939 mm) ainda estão ao nível de 1931–1960 (943 mm, N13): a chuva só fica abaixo do que era antes a partir dos anos 1980. Os próprios patamares de V2 mostram o mesmo (943 contra 933 mm em 1931–1960 e 1961–1990). O texto critica Filipe Duarte Santos por começar a reta em 1961, «na década mais chuvosa», e responde ao título com o mesmo ponto de partida. Não é falso, e o artigo diz que os anos 1960 são «a década mais chuvosa», mas «desde os anos 1960» sugere uma descida de longo prazo onde há um pico seguido de regresso. Feito no texto revisto: «depois do pico dos anos 1960» e, no Essencial, a frase dos anos 1970 (N17, N13; nenhum facto novo).
- **R2 (alta). «A chuva não desce» é mais forte do que a prova.** O intervalo de confiança de 2000–2025, de −123 a +86 mm por década (N3), inclui uma descida de 123 mm por década, cerca de 300 mm em 26 anos. O artigo diz bem «não se distingue de zero» e, no fim, «vinte e seis anos são pouco», mas a resposta tem «a chuva não desce» (Essencial, secção 1), «Desde 2000, não» e, na Conclusão, «não tem diminuído». A distinção é a do próprio dossier («Tendência por cidade»: «não prova que não haja tendência: só que, com 19 anos, não se vê»). Correção: «não se vê uma descida» e «não se vê descida da chuva» (feito; o argumento e o sentido do artigo não mudam). «Ao longo da vida dela, a chuva não desceu: oscilou» é descrição de uma vida e fica.
- **R3. V3 mostra 4 das 7 janelas que começam em 2000 ou depois, e a seleção inclina a leitura.** O gráfico tem 2000–2025 (−), 2000–2024 (−), 2001–2025 (+) e 2005–2025 (+): duas e duas. Das sete janelas calculadas (N3, N44 a N49), cinco descem e duas sobem; nenhuma tem p inferior a 0,2. Cumpre a restrição do dossier (que pedia 5 janelas, incluindo 1961–2025) e o separador Dados tem todas, mas a mensagem «muda o sinal» tem de dizer também que a maioria desce sem se distinguir de zero. Feito: uma frase no fim da secção 5 (alternativa: pôr as sete janelas no gráfico).
- **R4. O exemplo de abertura mistura seca e chuva.** O DN de 9 de agosto de 2022 escreve que o IPMA «alerta para secas mais longas e mais abrangentes»: é sobre seca (que também depende de temperatura e de humidade do solo), não sobre a quantidade de chuva. Como a frase vem logo a seguir a «Chove cada vez menos», o leitor pode concluir que o IPMA disse que a chuva desce e que os dados o desmentem. A afirmação em si está certa (verificada na peça). Decisão do editor: manter, ou acrescentar «secas» como tema («…alertava para secas mais longas e mais abrangentes, que não dependem só da chuva») ou usar o título da peça («Seca: 14 dos últimos 20 anos foram de pouca chuva»; o dossier não reproduz o «14», ressalva 9, por isso só como título). Não alterei o texto.
- **R5. A citação de Santos perde o período que importa.** O DN escreve «no último meio século, Portugal perdeu cerca de 200 mm da sua precipitação anual». O artigo corta «no último meio século» e depois compara com um valor por década (24 mm) que o leitor não consegue pôr ao lado dos 200 mm. Feito: «no último meio século» fora das aspas e o total da reta de 1967–2016, cerca de 117 mm (N16, variação ajustada).
- **R6. A frase do Método sobre 2011–2020 é mais forte do que o script.** O Método diz que boletins e série «coincidem em todos os meses menos cinco». O comentário do `build-chuva-portugal.py` diz «5 of the months that could be compared». Não consegui reproduzir a comparação (exige os boletins mensais de 2011–2019). Confirmei só que o total anual de 2020 do boletim (746,8 mm) é igual ao da série. Feito: «nos meses de 2011–2020 que foi possível comparar». Ver Correções ao dossier.
- **R7. O título de V2 diz mais do que os dados.** «Os anos mais secos da série concentram-se neste século»: são 6 em 10 (4 são de 1938 a 1998), e o Essencial já diz «a maioria». Feito: «Seis dos dez anos mais secos são deste século» (V2 está depois da resposta a Q1).
- **R8. V1 mostra, antes do palpite, duas pistas pequenas.** A linha da normal (819 mm) e a legenda «a normal inclui 21 destes 26 anos» deixam adivinhar que a média de 2000–2025 é perto de 819. A régua é precisa para desenhar e fica; a frase da legenda sobre os 21 anos deve aparecer só depois da revelação. Mantém-se a regra do autor para o campo «Conclusão»: só em metadados e depois da revelação.
- **R9. Notas de língua e de método.** «À volta da normal» (feminino, é a normal climatológica) em vez de «do normal»; Mann-Kendall e Sen «dão a mesma conclusão», não «dão o mesmo» (os declives de Sen diferem dos mínimos quadrados). Dublin: a legenda de V4 diz «falhas em 2010–2012», mas seis anos de 2000–2019 não chegam aos 360 dias válidos (2006, 2007, 2009, 2010, 2011 e 2012). Feito.

### Técnica Veritasium
- Título e subtítulo: não respondem ao palpite. «Chove menos do que antigamente. Desde quando?» dá como certa a premissa (verdadeira, N14) e pergunta o que o artigo vai pagar; o subtítulo só pede para desenhar. Passa.
- Pergunta, compromisso, intuição levada a sério, revelação, método depois, volta à pergunta: cumpridos em V1, Q1, Q2 e Q3, e o Essencial mantém a ordem. O Método só aparece depois da primeira revelação.
- Fugas: B1 e B2 acima. Fora isso, os blocos `[OCULTO ATÉ AO PALPITE …]` cobrem o texto que dá cada resposta.
- Conclusão (campo): dá a resposta de V1; só pode aparecer depois da revelação (nota do autor correta).

## 2. Verificação de factos

Estados: ✅ verificado (recalculado da fonte primária, ou lido nela); ⚠️ impreciso; ❓ não verificável por mim (diz-se o que tentei). Em todas as linhas a passagem (a), artigo contra dossier, coincide salvo indicação. Não há afirmações 🚩 fora do dossier: «1 mm = 1 litro por metro quadrado» está agora em N70 (o mapa de números ainda diz «fora do dossier»), e «aos 5 / 14 / 25 anos» é cálculo sobre a data de nascimento fictícia.

| Nº | ID | Afirmação | Estado | Valor correto ou nota | Fonte |
|---|---|---|---|---|---|
| C1 | E1 | Em 2022, o DN escrevia que o IPMA alertava para secas mais longas e mais abrangentes | ✅ (enquadramento: R4) | Lead da peça: «indica o IPMA, que alerta para secas mais longas e mais abrangentes». É paráfrase da redação; a citação literal do IPMA («Em 14 dos últimos 20 anos registámos défice de precipitação…») não é usada | DN, 9/8/2022, texto lido |
| C2 | E3 | Em 2017, o «físico e especialista em alterações climáticas» Filipe Duarte Santos disse ao DN «Portugal perdeu cerca de 200 mm da sua precipitação anual» | ⚠️ | Literal e profissão certas; falta «no último meio século» (R5) | DN, 21/11/2017, texto lido |
| C3 | N1 | Normal 1991–2020: 819 mm | ✅ | 819,3 (média dos 30 totais da série do IPMA); o boletim anual de 2025 implica 819,7 (1064,8 − 245,1) | IPMA, Séries longas PT100 |
| C4 | N2 | Média 2000–2025: 812 mm | ✅ | 812,3 | idem, mais boletins anuais |
| C5 | N5, N52 | 2005: ano mais seco desde 1931, 503 mm | ✅ | 503,1; 1.º em 95 anos | IPMA, Séries longas |
| C6 | N6, N7 | 2014: o mais chuvoso deste século, 1098 mm, mais do dobro de 2005 | ✅ | 1098,2 (2000 teve 1091,8; 2025, 1064,8); razão 2,18 | idem; boletim anual 2025 |
| C7 | N54 | 2017 entre os anos mais secos desde 1931 | ✅ | 3.º mais seco, 541,3 | idem |
| C8 | N8 | Num ano típico, a chuva muda 184 mm em relação ao anterior | ✅ | Mediana das 25 variações absolutas: 184,2 | recalculado |
| C9 | N3 | Reta pelos 26 anos: −18 mm por década, IC95 de −123 a +86; desce 46 mm no total | ✅ | −18,4 (IC95 −123,2 a +86,4; p = 0,72); variação ajustada −46,0 | recalculado (mínimos quadrados) |
| C10 | N45, N46, N44 | A começar em 2001, +7; em 2005, +62; parando em 2024, −46 mm por década | ✅ | +7,2 (−101,6 a +116,1); +61,5 (−77,0 a +200,0); −46,0 (−154,0 a +62,1) | recalculado |
| C11 | N15, N16 | 1931–2025: −20; 1961–2025: −34 (≈ −220 mm em 65 anos); 1967–2016: −24 (≈ −117 mm), n.s. | ✅ | −19,6 (−35,0 a −4,2); −34,3 (−59,6 a −9,0), ajustada −219,5; −23,9 (−60,8 a +13,1), ajustada −116,9 | recalculado |
| C12 | N11 | 2025: 1065 mm, «mais do dobro de 2005» | ✅ | 1064,8 mm, 130% da normal 1991–2020, 3.º ano mais chuvoso desde 2000, anomalia +245,1; provisório; razão 2,12 | IPMA, Boletim climatológico anual 2025 |
| C13 | N1, N2 | Totais de 2020 a 2024: 746,8; 684,6; 797,6; 735,8; 799,2 | ✅ | Os cinco boletins anuais dão estes valores | IPMA, boletins anuais 2020–2024 |
| C14 | série | Totais de 1931 a 2020 | ✅ | 90 anos, 0 diferenças acima de 0,15 mm face à coluna «Annual» da série; soma dos meses = anual | IPMA, Séries longas (última atualização 16/9/2021) |
| C15 | N14 | Média 2000–2025 é 126 mm (13%) abaixo da de 1931–1990 | ✅ | −125,7 mm; −13,4% (938,0 → 812,3) | recalculado |
| C16 | N68 | 838 (1991–1999), 811 (2000–2020), 816 (2021–2025); 876 (1974–1999); 7% menos | ✅ | 837,8; 811,4; 816,4; 876,2; −7,3% | recalculado |
| C17 | N18 | 6 dos 10 anos mais secos são de 2000–2025 (2005, 2007, 2017, 2004, 2015, 2012); ao acaso, cerca de 3; dos 10 mais chuvosos, nenhum | ✅ | Mais secos: 2005, 2007, 2017, 2004, 1944, 1938, 2015, 1998, 1980, 2012. Esperado 2,74; p hipergeométrica 0,0235. Mais chuvosos: 1963, 1960, 1937, 1936, 1959, 1977, 1966, 1969, 1978, 1947 | recalculado |
| C18 | N17 | Décadas: 1079 / 939 / 859 / 824 / 798 / 832 | ✅ | 1079,0; 938,8; 859,4; 823,6; 797,7; 831,5. Antes: anos 1940, 907; 1950, 925 (1931–1939: 944) | recalculado |
| C19 | N13, N1, N2 | V2: 943, 933, 819, 812 mm | ✅ | 942,9; 933,2; 819,3; 812,3 | recalculado |
| C20 | N35 | Lisboa 2000–2019: 797 mm em 73 dias (1 em cada 5); 10,7 mm por dia de chuva | ✅ | 797,3; 73,3 (20,1%); média nos dias ≥ 1 mm 10,74 (a divisão do ano pelos dias dá 10,9: ver N69) | ECA&D, STAID 214, ficheiro de 12/11/2026 |
| C21 | N36 | Londres 2000–2019: 632 mm em 115 dias (1 em cada 3); 5,3 mm | ✅ | 631,7; 115,3 (31,6%); 5,27 | ECA&D, STAID 1860 (Heathrow) |
| C22 | N37, N38 | Paris 632 mm; Berlim 593 mm | ✅ | Orly 631,9 (109,7 dias); Dahlem 592,8 (105,1) | ECA&D, STAID 11249 e 41 |
| C23 | N40 | Amesterdão 854 mm, quase o dobro dos dias | ✅ | Schiphol 854,0 mm, 134,9 dias (1,84 vezes os de Lisboa); Madrid 419,6; Viena 669,0; Copenhaga 641,8; Estocolmo 545,8; Varsóvia 552,7; Budapeste 519,0, todos conferidos | ECA&D, STAID 593, 230, 16, 25254, 10, 209, 64 |
| C24 | A3 | Lisboa recebeu 26% mais do que Londres; o dobro por dia de chuva | ✅ | 797,3 / 631,7 = 1,262; 10,74 / 5,27 = 2,04 | recalculado |
| C25 | N40 | Dublin fica de fora por falhas em 2010–2012 | ⚠️ | Seis anos de 2000–2019 têm menos de 360 dias válidos (2006: 345; 2007: 358; 2009: 350; 2010: 86; 2011 e 2012: 0). A exclusão está certa, a explicação é curta | ECA&D, STAID 121 |
| C26 | N41 | 2020–2025: Londres 645, Paris 651 | ✅ | 645,3 (109,3 dias); 651,3 (109,7) | ECA&D |
| C27 | N41 | 2020–2025: Lisboa 659 mm, de três estações; Gago Coutinho até maio de 2025, Instituto Geofísico depois, Relógio em abril de 2021 | ✅ (amostra) / ❓ | Conferi 4 dos 72 meses (dez/2025: 161,2 no Geofísico; jun/2025: 0,3 no Geofísico; abr/2021: 69,3 com a nota «valor … corresponde à estação de Lisboa/Relógio»; dez/2022: 368,4) e as mudanças de estação. No boletim de dezembro de 2022, a tabela de recordes dá 379,5 mm para Lisboa/G.C. contra 368,4 na tabela mensal: com 379,5 a média passaria a 661. Não muda o texto. Os outros 68 meses não os reabri | IPMA, boletins mensais |
| C28 | N24 | Lisboa: 81 dias (1941–1970) para 74 (1990–2019) | ✅ | 80,7 → 74,1 | ECA&D, STAID 214 (recalculado) |
| C29 | N23 | Tendência dos dias de chuva em Lisboa: −1 por década, n.s. | ✅ | −0,96 por década (79 anos, IC95 de cerca de −2,4 a +0,4) | recalculado |
| C30 | N26–N32 | Normais: Porto 105 dias (29%), Faro 49 (13%); julho Faro 0,2, Porto 3; Lisboa 76 | ✅ | Fichas do IPMA: Porto/Pedras Rubras 105,4 dias, julho 3,1; Faro 48,9, julho 0,2 (jan–set: 6,0 5,4 5,6 5,3 3,8 0,8 0,2 0,2 1,9); Lisboa/Geofísico 75,5; Bragança 86,3 | IPMA, Normais 1991–2020, fichas |
| C31 | N62–N67 | V5: % de dias com chuva por mês e cidade | ✅ (amostra) | Conferidas as contas de Porto janeiro (12,8 / 31 = 41,3%) e Faro julho (0,2 / 31 = 0,6%) e as anuais; Coimbra e Beja só nos valores anuais do CSV, sem abrir as fichas | IPMA, fichas |
| C32 | ress. 13 | Normais das seis cidades são «séries híbridas» (observações + modelo WRF) | ✅ | Fichas de Faro, Porto, Lisboa e Bragança: «Série híbrida.» e «dados modelados … com o modelo WRF»; dia de chuva ≥ 1 mm (WMO-No. 1203). Coimbra e Beja: não abri | idem |
| C33 | ress. 3, 4 | DataClima: dias de chuva modelados (WRF forçado pelo ERA5, 1979–2022); falhas das observações completadas com ERA5 e WRF | ✅ | Texto da página «About project». A vista «No. days» em «Observed historical»: não consegui ver o que contém (a página só mostra «Averages», «Anomalies», «No. days») | IPMA, DataClima |
| C34 | N42, N43 | ERA5 conta dias a mais, e cada vez mais | ✅ (CSV) / ❓ | A diferença média sobe de 2000–2019 para 2020–2025 em todas as 11 capitais do CSV (Londres 10,4 → 21,0; Paris 17,7 → 23,3). Não refiz a chamada ao Open-Meteo | `validacao-era5.csv` |
| C35 | N70 | Cada milímetro é um litro por metro quadrado | ✅ | O IPMA escreve nas notas dos boletins «Precipitação: 1mm = 1 kg/m2» (confirmado no boletim anual de 2021) | IPMA, boletins |
| C36 | ress. 3 | Séries diárias de Lisboa até março de 2020; das restantes cidades até 2010 | ✅ (Lisboa) / ❓ | Lisboa: fonte 135060, até 11/03/2020. Não verifiquei as das outras cinco cidades | ECA&D, `sources.txt` |
| C37 | método | Boletins e série coincidem em 2011–2020, salvo cinco meses (0,1 a 1,8 mm) | ❓ | Ver R6. Só confirmei 2020 (anual 746,8 nos dois) | IPMA, boletim anual 2020 |
| C38 | secção 9 | Texto de agradecimento do ECA&D | ✅ | Idêntico ao da secção 2 da «Data Policy»; a mesma política diz «strictly for use in non-commercial research and education projects only» (decisão do editor na paragem 2) | ECA&D, Data Policy |
| C39 | método | Série do continente: cerca de 50 estações, homogeneizada | ✅ | «aproximadamente 50 estações … homogeneização» | IPMA, Séries longas |
| C40 | ress. 2 | 2021–2025: boletins provisórios, rede atual | ✅ (valores) / ❓ (rede) | Valores anuais conferidos; as 92–95 estações dos boletins de 2021 não as reabri | IPMA, boletins |

Não verifiquei: Coimbra/Bencanta e Beja nas fichas; os valores mensais do continente de 2021–2025 (só os anuais); 68 dos 72 meses de Lisboa; os dois blogues e o Renascença do equívoco E2 (não entram no texto); E-OBS e SNIRH (ressalva 3, sem efeito no texto). O que fiz foi descarregar do ECA&D (ficheiro de 12/11/2026, pedidos por intervalos de bytes) os 12 ficheiros diários de que o texto depende.

## 3. Rigor

- **R1: «desde quando?» começa num pico.** Ver acima: as médias por década (N17) e os patamares de V2 mostram 1970s ≈ 1931–1960. Correção sugerida no texto revisto, só com N17 e N13.
- **R2: ausência de prova apresentada como prova de ausência.** «A chuva não desce» e «não tem diminuído» contra um IC95 de −123 a +86 mm por década. Dizer «não se vê descida».
- **R3: seleção de janelas em V3.** Cinco das sete janelas desde 2000 descem; o gráfico mostra duas e duas. Frase de equilíbrio no texto, ou as sete no gráfico.
- **R4: seca e chuva.** O exemplo de abertura é sobre seca; o artigo é sobre quantidade de chuva.
- **Efeito de base.** O artigo já o diz bem em dois sítios (2005 como início da janela «puxa» a subida; 1961 «puxa» a descida). O mesmo vale para 1931–1990 (inclui o pico dos anos 1960): contra 1931–1960 a diferença é de −13,9%, contra 1961–1990 de −13,0%, por isso «13%» não depende disso.
- **«Cerca de três ao acaso».** Pressupõe anos independentes e sem tendência (N18); é ilustração e o artigo não calcula nenhuma probabilidade. Aceitável.
- **«Quatro vezes a descida».** Compara uma mediana de variações anuais (184 mm) com o total da reta em 26 anos (46 mm): são medidas diferentes, mas servem de escala e o texto di-lo («por ano», «no total»). Aceitável.
- **Normais híbridas (V5, Q3).** Os 0,2 dias de Faro em julho vêm de uma série que mistura observações e modelo; o artigo di-lo no Método e na legenda de V5. A legenda de V5 também avisa que Lisboa tem 76 dias na normal contra 73 observados em 2000–2019. Correto.
- **Lisboa contra Londres.** Uma estação por cidade, com as estações nomeadas; a série mensal do IPMA para o mesmo Geofísico dá 816 mm em 2000–2019 (ressalva 6), por isso a diferença para Londres (632) não depende da série. «Das capitais comparadas, só Amesterdão recebeu mais»: certo para as 11, e Roma, Bruxelas, Atenas e Dublin estão fora (dito no Método e na legenda).
- **2021–2025.** Provisório e com rede diferente, dito no Essencial e no Método; nenhum dos cinco anos entra nos dez mais secos nem nos dez mais chuvosos, por isso não condiciona o «seis dos dez».
- **Causa.** O artigo não atribui causa e di-lo (secção 6 e Método). Correto.
- **Opinião como facto.** «A imagem é conhecida: Lisboa seca e soalheira, Londres sempre de guarda-chuva na mão» é a visão comum, apresentada como tal (dossier E2, prova fraca a moderada). «Ouve-se em cada seca, e não só na rua» é observação sem fonte; aceitável como abertura, sem sondagem (dito no dossier).

## Correções ao dossier

Para o analista corrigir na origem. Nenhuma altera um número do artigo.

1. **N40 e ressalva 10 (Dublin).** Diz «falhas em 2010–2012». Seis anos de 2000–2019 têm menos de 360 dias válidos no ECA&D (2006: 345; 2007: 358; 2009: 350; 2010: 86; 2011 e 2012: 0). Corrigir a explicação.
2. **Ressalva 2 e comentário do script (sobreposição 2011–2020).** O script diz «5 of the months that could be compared»; o dossier e o Método diziam «coincidem … com diferenças de 0,1 a 1,8 mm em 5 meses». Dizer quantos meses se compararam (de 120?) ou guardar a comparação num ficheiro (hoje não é reprodutível).
3. **N41 (Lisboa, dezembro de 2022).** O boletim de dezembro de 2022 dá 368,4 mm na tabela «Resumo mensal relativo às capitais de distrito» e 379,5 mm para Lisboa/G.C. na tabela de recordes de precipitação mensal (que repete 379,5 também para Lisboa/Tapada). O dossier usa 368,4. Confirmar qual é o certo: a média 2020–2025 de Lisboa passa de 658,8 para 660,7.
4. **E2 e A3 (mm por dia de chuva).** E2 ainda escreve «10,9 mm por dia de chuva, o dobro de Londres (5,5)»: são a chuva do ano a dividir pelos dias (N35, N36), não a média nos dias de chuva (N69: 10,7 e 5,3). Alinhar E2 com a nota de N35.
5. **A2 (descida por década).** Acrescentar que os anos 1970 (938,8 mm, N17) estão ao nível de 1931–1960 (942,9 mm, N13), para que a descida abaixo dos níveis anteriores comece nos anos 1980; «desde o pico dos anos 1960» não diz isto. A pergunta 1 ao analista (médias por década fora de N17: anos 1930 a 1950) só se torna precisa se o editor quiser V2 por décadas.
6. **Cabeçalho.** A linha «complementado/corrigido em» não menciona N70 (1 mm = 1 L/m²), que está na tabela.
7. **Mapa de números.** A linha «cada milímetro é um litro por metro quadrado — fora do dossier (pergunta ao analista)» já tem ID: N70; a pergunta 2 ao analista no rascunho está resolvida.

## 4. Revisão linguística

**Ortografia/AO90.** Sem erros. «Pluviómetro», «udómetro», «facto», «reanálise», «Amesterdão», «Copenhaga», «Varsóvia» estão em PT-PT.

**Brasileirismos.** Nenhum.

**Números e unidades.**
- Sem «bilhão»/«bilião». Vírgula decimal e «mm» certos; percentagens sem espaço (estilo da casa); milhares de quatro algarismos sem espaço (1098, 1065), coerentes em todo o texto.
- «à volta do normal» → «à volta da normal» (a normal climatológica), três ocorrências (feito).
- «1 em cada 5», «1 em cada 3»: no texto corrido, «um em cada cinco» seria mais natural; é decisão de estilo.
- Datas em minúscula (8 de dezembro de 2026; 9 de agosto de 2022; 21 de novembro de 2017) certas.

**Gramática e redação.**
- «que dão o mesmo» → «que dão a mesma conclusão» (Método) (feito).
- «Contando desde que ela nasceu» e «A começar em 2001»: gerúndios não progressivos, certos em PT-PT.
- «Desenhar uma descida faz sentido»: o parágrafo assume que o leitor desenhou uma descida; quem desenhou uma linha plana lê uma frase que não lhe corresponde. A frase gerada por baixo do gráfico (especificada em V1) podia adaptar-se; sem alteração obrigatória.

## 5. Legibilidade

As 5 mudanças que mais valem:

1. **Explicar «reta de tendência» na primeira vez** (Essencial). Antes: «A reta de tendência desce 18 mm por década…» → depois: «A reta de tendência (a que melhor acompanha os 26 totais anuais) desce 18 mm por década…». (Aplicado.)
2. **Resposta a «desde quando?»** (R1). Antes: «Desde os anos 1960, a década mais chuvosa da série, a chuva foi descendo, década a década, até aos anos 2000. Depois, deixou de descer.» → depois: «Depois do pico dos anos 1960, a década mais chuvosa da série (1079 mm por ano), cada década teve menos chuva do que a anterior, até aos anos 2000. Mas os anos 1970 (939 mm) ainda estavam ao nível de 1931–1960 (943 mm): a chuva só ficou abaixo do que era antes a partir dos anos 1980. Nos anos 2010, deixou de descer.» (Aplicado; Essencial sobe de 413 para 453 palavras.)
3. **Título de V2** (R7). Antes: «Os anos mais secos da série concentram-se neste século» → depois: «Seis dos dez anos mais secos são deste século». (Aplicado.)
4. **Secção 5, menos números por parágrafo.** O segundo parágrafo tem seis valores (18, 123, 86, 7, 62, 46) que V3 já mostra. Antes: «E parando em 2024, desce 46 mm por década (o mesmo número dos 46 mm da secção 1, por coincidência, mas aqui por década, não no total).» → depois: «E parando em 2024, desce 46 mm por década (não confundir com os 46 mm no total da secção 1).» (Aplicado a esta frase; cortar o resto dos valores é decisão do redator, a página tem o gráfico.)
5. **Q1: dar a base para a opção «3».** Antes: «De 1931 a 2025 passaram 95 anos. Dos dez mais secos, quantos foram de 2000 para cá?» → depois: «De 1931 a 2025 passaram 95 anos, 26 deles desde 2000. Dos dez mais secos, quantos foram de 2000 para cá?» Sem a base, a opção «3» («o que o acaso daria») não se consegue calcular. (Não aplicado: edita a especificação de Q1; os dois números são N18 e N2.)

Também: a secção 3 tem 6 valores no primeiro parágrafo (797, 632, 26%, 632, 593, 854), dois deles iguais (Londres e Paris, 632); com V4 ao lado, «Paris e Berlim ficam atrás» chega. Não aplicado.

## 6. Texto revisto

O artigo completo, corrigido. As mudanças de substância estão marcadas com notas **[EDITOR: …]**; as de língua não. As especificações dos gráficos são as do rascunho, sem outras alterações além das notadas (título de V2 e legenda de V4). O mapa de números deve receber as entradas novas: «no último meio século» (E3); «cerca de 117 mm» (N16, variação ajustada de 1967–2016); «943 mm» de 1931–1960 (N13); «sete janelas desde 2000, cinco descem e duas sobem, nenhuma com p < 0,2» (N3, N44 a N49); e a frase «cada milímetro é um litro por metro quadrado» passa a N70.

---

## Título
Chove menos do que antigamente. Desde quando?

[EDITOR: pergunta «desde quando», não de sim/não. A premissa é verdadeira (média de 2000–2025 13% abaixo da de
1931–1990, N14) e não dá a resposta que o leitor vai desenhar (desde 2000 não desce, N3). Não promete dias de chuva.]

## Subtítulo (resumo)
Desenha quanto choveu em Portugal continental em cada ano desde 2000 e compara com o que caiu de facto.

[EDITOR: saiu «A resposta depende de onde se começa a contar» (recomendação da revisão 1: anunciava a reviravolta).]

## Conclusão
Desde 2000, não se vê descida da chuva em Portugal continental: sobe e desce à volta da normal, sem tendência que se
distinga de zero. Comparado com 1931–1990, chove 13% menos, e a maioria dos dez anos mais secos desde 1931 é deste
século: depois do pico dos anos 1960, a chuva desceu década a década até aos anos 2000.

[EDITOR: «não tem diminuído» passou a «não se vê descida»: com 26 anos, o intervalo de confiança (−123 a +86 mm por
década, N3) admite uma descida grande, por isso o que os dados dizem é que ela não se deteta, não que não exista. «À volta
da normal» (feminino: a normal climatológica). «Depois do pico dos anos 1960»: ver Rigor, R1.]

[EDITOR: a Conclusão dá a resposta de V1. Se a página a mostrar antes do gráfico (por exemplo no cabeçalho), estraga o
palpite: usar só em metadados, partilha e listagens, ou depois da revelação.]

- Categoria: Sociedade · Período dos dados: 1931–2025 (2021–2025 provisório) · Data: (data de publicação)
- Assinatura: versão 3.0 do fluxo · edição de João Saro

## Imagem de abertura
[EDITOR: a definir. Proposta: um pluviómetro numa estação ao ar livre, metade do enquadramento sob chuva e metade ao
sol; sem números. Respeitar a zona segura das capas.]
- Texto alternativo: Ilustração de um pluviómetro numa estação meteorológica, entre a chuva e o sol.
- Legenda: Ilustração: o pluviómetro mede quanta chuva cai, em milímetros.

---

## Essencial

<!-- essencial -->

«Chove cada vez menos.» Ouve-se em cada seca, e não só na rua: em 2022, o DN escrevia que o Instituto Português do Mar
e da Atmosfera (IPMA) alertava para secas mais longas e mais abrangentes.

Desde 2000, a chuva em Portugal continental tem mesmo descido? Antes de veres os números, desenha o teu palpite.

[V1: RainDrawIt — «desenha tu» com revelação em barras, D3 à medida (há `lib/charts/create-you-draw-it-chart.ts`, mas
desenha os anos antes de `knownFrom` e revela uma linha; aqui o leitor desenha os 26 anos e a revelação é em barras:
adaptar ou criar uma variante, decisão de quem implementa).
Pergunta que responde: quanto choveu no continente em cada ano, de 2000 a 2025?
Antes de desenhar: eixo horizontal 2000–2025; eixo vertical em mm, de 0 a 1200, com zero; uma linha tracejada com rótulo
«Ano normal (1991–2020): 819 mm» (N1), como régua. Nenhum valor de 2000–2025 visível. Título nesta vista, sem
resposta: «Quanto choveu em cada ano desde 2000?». Dica: «Arrasta da esquerda para a direita. Quando acabares, vê a
chuva real.»
Depois de desenhar os 26 anos, o botão «Ver a chuva real» revela: uma barra por ano (`mainlandAnnual`, 2000–2025), a
linha do leitor por cima com rótulo «O teu palpite», a linha da normal, e rótulos em 2005 «503 mm» e em 2014 «1098 mm»
(N5, N6). Barras de 2021–2025 com padrão de riscas (`lib/charts/patterns.ts`) e rótulo direto «provisório», não só cor.
Sem linha de tendência. Título depois da revelação: «Desde 2000, a chuva sobe e desce sem rumo». Frase gerada por baixo,
a partir do desenho do leitor e dos dados, sem números escritos à mão: por exemplo «O teu palpite começa em X mm e
acaba em Y mm. A chuva real foi do ano mais seco desde 1931 (2005) ao mais chuvoso deste século (2014).»
Teclado e leitores de ecrã: o botão «Ver sem desenhar» revela logo; a tabela de todos os anos fica no separador Dados.
Descrição: «Precipitação anual no continente, de 2000 a 2025, em barras, com a normal de 1991–2020. Valores de 2021 a
2025 provisórios.» Texto alternativo depois da revelação: «Barras anuais de 2000 a 2025 que sobem e descem à volta da
linha da normal, 819 mm, sem descida visível. O mínimo é 2005, com 503 mm; o máximo é 2014, com 1098 mm.»
Legenda: «Média do continente calculada pelo IPMA. 2021–2025: valores provisórios dos boletins. A normal 1991–2020
inclui 21 destes 26 anos.» Fonte: IPMA, série Portugal Continental e boletins climatológicos; cálculo próprio. Dados:
`chuva-continente-anual.csv`.
A 360 px: barras finas sem rótulos de ano intermédios (2000, 2005, 2010, 2015, 2020, 2025); a área de desenho ocupa a
largura toda.]

[OCULTO ATÉ AO PALPITE (V1) — início: tudo até à marca de fim só aparece depois de «Ver a chuva real» ou «Ver sem
desenhar».]

Desenhar uma descida faz sentido: 2005 e 2017, ainda recentes, estão entre os anos mais secos desde 1931.

Mas não se vê uma descida: a chuva sobe e desce. O ano mais seco, 2005, teve 503 mm (cada milímetro é um litro por metro quadrado);
o mais chuvoso, 2014, teve 1098 mm, mais do dobro. Num ano típico, a chuva muda 184 mm em relação ao anterior.

A reta de tendência (a que melhor acompanha os 26 totais anuais) desce 18 mm por década, mas a margem de erro vai de uma descida de 123 a uma subida de 86 mm por
década: não se distingue de zero. A começar em 2001, a reta já sobe.

[EDITOR: «reta de tendência» explicada na primeira vez. «Não se vê uma descida» em vez de «a chuva não desce»: ver Rigor, R2.]

A média desde 2000, 812 mm por ano, é quase a de um ano normal: 819 mm, a média de 1991 a 2020 (que inclui 21 destes
26 anos).

A Inês (personagem fictícia) nasceu em 2000. Aos 5 anos, viveu o ano mais seco desde 1931; aos 14, o mais chuvoso
deste século. No ano em que fez 25, em 2025, choveu 1065 mm, mais do dobro de 2005. Ao longo da vida dela, a chuva não
desceu: oscilou. Mas choveu 7% menos do que nos 26 anos antes de ela nascer.

E é aí que a frase do início acerta. Olhando mais para trás, chove menos: a média desde 2000 está 13% abaixo da de
1931–1990, e a maioria dos dez anos mais secos desde 1931 é deste século. Dos dez mais chuvosos, nenhum.

Duas ressalvas. Os valores de 2021 a 2025 são provisórios. E estes números dizem quanto choveu, não porquê nem em
quantos dias: não encontrámos uma série observada de dias de chuva para o continente.

Então, chove cada vez menos? Desde 2000, não se vê: chove aos solavancos, à volta da normal. Comparado com antes de 1990,
sim. E desde quando? Depois do pico dos anos 1960, a década mais chuvosa da série (1079 mm por ano), cada década teve menos
chuva do que a anterior, até aos anos 2000. Mas os anos 1970 (939 mm) ainda estavam ao nível de 1931–1960 (943 mm): a chuva
só ficou abaixo do que era antes a partir dos anos 1980. Nos anos 2010, deixou de descer.

[EDITOR: N17 e N13: os anos 1970 (938,8 mm) e 1931–1960 (942,9 mm) coincidem; a resposta a «desde quando?» não pode
começar num pico sem o dizer: ver Rigor, R1. O pico (1079) e a frase «Nos anos 2010, deixou de descer» (831,5 mm) são de N17.]

[OCULTO ATÉ AO PALPITE (V1) — fim.]

No Artigo completo: a série desde 1931, Lisboa contra Londres, o calendário da chuva em seis cidades e a tendência medida
em sete períodos.

[EDITOR: a frase original, sempre visível, dizia que a tendência «muda com o ano em que se começa a contar»: respondia ao palpite antes de o leitor desenhar. Ver B2.]

<!-- /essencial -->

---

## Artigo completo

<!-- completo -->

[SectionLinks: índice com as seis secções: 1. Chove cada vez menos? · 2. E antes de 2000? · 3. Lisboa ou Londres? ·
4. Onde e quando chove? · 5. A tendência em sete períodos · 6. Então, chove cada vez menos?]

## 1. Chove cada vez menos?

«Chove cada vez menos.» Ouve-se em cada seca, e não só na rua: em 2022, o DN escrevia que o Instituto Português do Mar
e da Atmosfera (IPMA) alertava para secas mais longas e mais abrangentes. Desde 2000, a chuva em Portugal continental
tem mesmo descido?

Antes de veres os números, desenha.

[V1: RainDrawIt — o mesmo gráfico do Essencial, com a mesma especificação. Se o leitor já desenhou no Essencial, o
gráfico abre revelado, com o palpite guardado, e o bloco oculto abaixo abre já visível.]

[OCULTO ATÉ AO PALPITE (V1) — início.]

Desenhar uma descida faz sentido: 2005 e 2017, ainda recentes, estão entre os anos mais secos desde 1931.

Mas não se vê uma descida: a chuva sobe e desce. O ano mais seco, 2005, teve 503 mm (cada milímetro é um litro por metro quadrado);
o mais chuvoso, 2014, teve 1098 mm, mais do dobro. A média desde 2000, 812 mm por ano, é quase a de um ano normal: 819
mm, a média de 1991 a 2020. Mas as duas partilham 21 anos. Sem anos em comum: 838 mm por ano em 1991–1999, 811 em
2000–2020 e 816 em 2021–2025. Os valores de 2021 a 2025 são provisórios.

[HeroCounter: `value` 184, unidade «mm». Linha: «quanto muda a chuva, num ano típico, de um ano para o seguinte». Por
baixo, sem animação: «A reta de tendência pelos 26 anos desce 46 mm no total.» Valores de `summary.mainland` (N8, N3).
Fica aqui, dentro do bloco oculto, e não no topo: antes do desenho seria a resposta.]

Num ano típico, a chuva muda 184 mm de um ano para o seguinte: quatro vezes a descida que a reta de tendência atribui
aos 26 anos inteiros, 46 mm no total, e que nem sequer se distingue de zero.

A Inês (personagem fictícia) nasceu em 2000. Aos 5 anos, viveu o ano mais seco desde 1931; aos 14, o mais chuvoso
deste século. No ano em que fez 25, em 2025, choveu 1065 mm, mais do dobro de 2005. Ao longo da vida dela, a chuva não
desceu: oscilou. Mas choveu 7% menos do que nos 26 anos antes de ela nascer, de 1974 a 1999 (876 mm por ano).

Se desde 2000 não se vê descida, de onde vem a ideia?

[EDITOR: frase movida de «2. E antes de 2000?» para dentro do bloco oculto: estava fora dele e dava a resposta de V1 a
quem ainda não tinha desenhado. Ver B1.]

[OCULTO ATÉ AO PALPITE (V1) — fim.]

## 2. E antes de 2000?

Recua até 1931.

[Q1: GuessQuiz — «De 1931 a 2025 passaram 95 anos. Dos dez mais secos, quantos foram de 2000 para cá?» Opções: «2»,
«3», «6», «9» (valores 2, 3, 6, 9; `actual` 6, de `summary.mainland`, N18). As erradas são as intuições plausíveis:
só os dois já citados (2005 e 2017), cerca de três (o que o acaso daria), quase todos. Resposta: «Seis. Vê quais no
gráfico.» Nenhum valor que responda aparece antes de o leitor escolher.]

[OCULTO ATÉ AO PALPITE (Q1) — início: inclui V2.]

[V2: LongRainChart — barras anuais (Plot), 1931–2025, eixo em zero. Pergunta: chove menos do que antigamente, e desde
quando? Título: «Seis dos dez anos mais secos são deste século». Sobre as barras, linhas horizontais finas com
rótulo direto das médias de 30 anos: «1931–1960: 943 mm», «1961–1990: 933 mm», «1991–2020: 819 mm», e uma quarta
«2000–2025: 812 mm» (N13, N1, N2). Restrição do dossier (V2, revisão 1): as fronteiras dos períodos de 30 anos são
convenções e a descida foi gradual; a legenda di-lo. Os 10 anos mais secos com contorno e o ano escrito por cima da
barra (2005, 2007, 2017, 2004, 2015, 2012, 1944, 1938, 1998 e 1980; N52–N61): o rótulo é a pista, não a cor. Barras de
2021–2025 com padrão de riscas e rótulo «provisório». Ponteiro ou toque numa barra mostra ano, mm e posição desde 1931.
Descrição: «Precipitação anual no continente de 1931 a 2025, com as médias de quatro períodos e os dez anos mais secos
assinalados.» Texto alternativo: «Barras anuais de 1931 a 2025. As médias de 1931–1960 e de 1961–1990 rondam 940 mm; a
de 1991–2020 e a de 2000–2025 rondam 815 mm. Seis dos dez anos mais secos, assinalados com o ano, são de 2004 a 2017.»
Legenda: «Média do continente calculada pelo IPMA; 2021–2025 provisórios, nenhum entre os dez mais secos. Os períodos de
30 anos são convenções: por década, a chuva desceu aos poucos dos anos 1960 aos anos 2000.» Fonte: IPMA; cálculo
próprio. Dados: `chuva-continente-anual.csv`. A 360 px: rótulos de ano só nos dez mais secos, na vertical; eixo com
1931, 1960, 1990 e 2025.]

Seis: 2005, 2007, 2017, 2004, 2015 e 2012. Se os anos secos caíssem ao acaso, seriam cerca de três. Dos dez mais
chuvosos, nenhum é deste século.

A média desde 2000 está 126 mm abaixo da de 1931–1990: menos 13%. Mas a queda não foi de agora, nem de uma vez. Os anos
1960 foram a década mais chuvosa da série, com 1079 mm por ano. Depois, cada década teve menos chuva do que a anterior:
939 mm nos anos 1970 (ainda ao nível dos 943 mm de 1931–1960), 859 nos anos 1980, 824 nos anos 1990 e 798 nos anos 2000. Nos anos 2010, 832: deixou de descer.

[OCULTO ATÉ AO PALPITE (Q1) — fim.]

## 3. Lisboa ou Londres?

Agora, a Europa. A imagem é conhecida: Lisboa seca e soalheira, Londres sempre de guarda-chuva na mão.

[Q2: GuessQuiz — «Entre 2000 e 2019, onde caiu mais chuva por ano?» Opções: «Londres», «Lisboa», «Mais ou menos o
mesmo» (valores 2, 1, 3; `actual` 1). Resposta: «Lisboa. Mas repara no número de dias.»]

[OCULTO ATÉ AO PALPITE (Q2) — início: inclui V4.]

[V4: CapitalsRainScatter — dispersão (Plot), 2000–2019, 11 cidades: Lisboa, Londres, Paris, Berlim, Madrid, Amesterdão,
Viena, Copenhaga, Varsóvia, Estocolmo e Budapeste (`capitals`, período 2000-2019; N35–N40). Pergunta: onde chove mais,
em água e em dias? Eixo x: dias de chuva por ano, de 0 a 150; eixo y: mm por ano, de 0 a 900; ambos a partir de zero.
Título: «Lisboa recebe mais chuva do que Londres, em muito menos dias». Lisboa com a cor de destaque e ponto maior; as
outras a cinzento; todas com o nome escrito junto ao ponto (não só cor). Anotações: Lisboa «797 mm em 73 dias»,
Londres «632 mm em 115 dias». Ponteiro ou toque mostra cidade, estação, mm, dias e a média da chuva nos dias de chuva
(coluna `media_mm_nos_dias_de_chuva`, N69; não a chuva do ano a dividir pelos dias). Descrição: «Dias de chuva e
quantidade de chuva por ano em 11 capitais europeias, médias de 2000 a 2019, uma estação por cidade.» Texto
alternativo: «Lisboa fica no canto superior esquerdo: muita chuva, poucos dias. Londres, Paris e Berlim têm menos
chuva e mais dias. Só Amesterdão recebe mais chuva do que Lisboa, com quase o dobro dos dias.» Legenda: «Dia de chuva:
pelo menos 1 mm. Uma estação por cidade: Lisboa/Instituto Geofísico, Londres/Heathrow, Paris/Orly, Berlim/Dahlem,
Madrid/Retiro, Amesterdão/Schiphol; as outras no separador Dados. Dublin fica de fora por falhas nos dados (sobretudo em 2010–2012).» Fonte:
ECA&D (Klein Tank et al., 2002), com dados do IPMA e dos serviços meteorológicos de cada país; cálculo próprio. Dados:
`capitais-europeias.csv`. A 360 px: nomes das cidades do grupo central em lista ao lado, se sobrepostos; Lisboa,
Londres, Madrid e Amesterdão sempre com nome.]

[EDITOR: a legenda de V4 passou a «por falhas nos dados (sobretudo em 2010–2012)»: seis anos de 2000–2019 não chegam aos 360 dias válidos de Dublin (2006, 2007, 2009, 2010, 2011, 2012), não só os três de 2010–2012.]

Em Lisboa: 797 mm por ano, contra 632 em Londres, 26% mais. São os números de uma estação por cidade: o Instituto
Geofísico, em Lisboa, e o aeroporto de Heathrow, em Londres. Lisboa recebeu também mais do que Paris (632) e Berlim
(593). Das capitais comparadas, só Amesterdão recebeu mais (854 mm).

Mas o guarda-chuva tem razão. Contando como dia de chuva um dia com pelo menos 1 mm, Lisboa teve 73 dias de chuva por
ano: 1 em cada 5. Londres teve 115: 1 em cada 3. Num dia de chuva, caíram em média 10,7 mm em Lisboa e 5,3 em Londres,
o dobro. Em Lisboa chove mais, em menos dias.

De 2020 a 2025, Lisboa ficou ao nível de Londres e de Paris: 659 mm por ano, contra 645 e 651. Mas são só seis anos, e
os valores de Lisboa vêm de outras estações, são provisórios e não trazem dias de chuva.

[OCULTO ATÉ AO PALPITE (Q2) — fim.]

## 4. Onde e quando chove?

Dentro do país, o calendário da chuva muda muito de cidade para cidade.

[Q3: GuessQuiz — «Num julho normal, em quantos dias chove em Faro?» Opções: «Menos de 1», «2», «4», «7» (valores 0,5,
2, 4, 7; `actual` 0,2, de `cityNormals`, N32). Resposta: «Menos de um: 0,2 dias.»]

[OCULTO ATÉ AO PALPITE (Q3) — início: inclui V5.]

[V5: RainCalendarGrid — grelha cidade × mês (Plot, marca de células), normais 1991–2020. Pergunta: em que cidades e em
que meses chove mais vezes? Linhas, do maior para o menor número de dias por ano: Porto, Coimbra, Bragança, Lisboa,
Beja, Faro. Colunas: janeiro a dezembro e uma coluna «Ano» separada. Cada célula com a percentagem dos dias com pelo
menos 1 mm escrita dentro (valor inteiro; N62–N67), sobre uma escala sequencial de uma só cor (`lib/charts/theme.ts`),
com a legenda numérica; a leitura não depende da cor. Coluna «Ano»: Porto 29%, Coimbra 26%, Bragança 24%, Lisboa 21%,
Beja 17%, Faro 13% (N27, N28, N29, N26, N30, N31). Ponteiro ou toque mostra também os dias e os mm desse mês.
Título: «Chove mais vezes no norte e no inverno». Descrição: «Percentagem dos dias com chuva, por mês, em seis cidades,
normais de 1991 a 2020.» Texto alternativo: «Grelha de seis cidades por doze meses. As células de inverno do Porto
passam de um terço dos dias; as de julho e agosto de Beja e Faro ficam perto de zero.» Nota para quem implementa: o texto
alternativo final deve usar os valores da tabela gerada, `cityNormals`.
Legenda: «Normais 1991–2020 do IPMA, séries híbridas: observações completadas com o modelo WRF (o IPMA não diz que parte
é modelada). Dia de chuva: pelo menos 1 mm. Estações: Porto/Pedras Rubras, Coimbra/Bencanta, Bragança,
Lisboa/Instituto Geofísico, Beja, Faro. Os dias de chuva de Lisboa na normal (76 por ano) não coincidem com as médias
observadas de outros períodos (73 em 2000–2019, 74 em 1990–2019).» Fonte: IPMA, Normais climatológicas 1991-2020.
Dados: `normais-1991-2020-cidades.csv`. A 360 px: a grelha roda (meses nas linhas, cidades nas colunas, nomes
abreviados).]

Num julho normal, chove em Faro em 0,2 dias: um dia de chuva a cada cinco julhos. No Porto, em 3. No ano todo, chove em
105 dias no Porto (29% dos dias) e em 49 em Faro (13%). São normais do IPMA: médias de 1991 a 2020, em séries que juntam
observações e um modelo meteorológico.

[OCULTO ATÉ AO PALPITE (Q3) — fim.]

Terá chovido em menos dias nos últimos anos? Com o que encontrámos, não se consegue dizer. Para o continente, não
encontrámos uma série observada de dias de chuva: os boletins do IPMA dão a quantidade, não os dias. E as séries
diárias observadas das cidades que encontrámos acabam em 2010 (a de Lisboa, no princípio de 2020).

Em Lisboa, a média de 30 anos passou de 81 dias de chuva por ano (1941–1970) para 74 (1990–2019). É uma descida
possível, mas não demonstrada: a tendência, menos 1 dia por década, não se distingue de zero.

## 5. A tendência em sete períodos

Em 2017, o físico e especialista em alterações climáticas Filipe Duarte Santos disse ao DN que, no último meio século,
«Portugal perdeu cerca de 200 mm da sua precipitação anual». Com dados até 2025, uma reta desde 1961 dá menos 34 mm por
década, cerca de 220 mm em 65 anos. Mas 1961 cai na década mais chuvosa da série, e começar aí puxa a descida. Nos 50 anos
até 2016, a reta desce 24 mm por década, cerca de 117 mm no total, e não se distingue de zero.

[EDITOR: «no último meio século» faz parte da frase do DN e é o período que importa; o total de 117 mm (N16, variação
ajustada de 1967–2016) é a medida comparável com os 200 mm de Santos, que o texto dava só por década.]

[V3: TrendWindowsChart — pontos com barras de incerteza (Plot), uma linha por janela, linha vertical em zero com rótulo
«sem tendência». Pergunta: quanto desce ou sobe a chuva por década, conforme o ano em que se começa? Janelas, de cima
para baixo: 2000–2025, 2000–2024, 2001–2025, 2005–2025, 1967–2016, 1961–2025, 1931–2025 (`tendencias-continente.csv`;
N3, N44, N45, N46, N16, N15). Cada janela: ponto no declive (mm por década) e barra do intervalo de confiança a 95%, com
o valor escrito ao lado do ponto e a unidade no eixo (−18, −46, +7, +62, −24, −34, −20 mm por década). As janelas cuja
barra cruza o zero levam, além disso, o rótulo «não se distingue de zero»; as outras, nenhum (não só cor). Todas as
janelas da lista, não só as que contam a história (restrição do dossier). Título: «Desde 2000, um ano a mais ou a menos
muda o sinal». Descrição: «Tendência da precipitação anual no continente, em mm por década, com o intervalo de
confiança a 95%, para sete períodos.» Texto alternativo: «As quatro janelas que começam em 2000 ou depois têm barras
largas que atravessam o zero, duas a descer e duas a subir. As janelas desde 1961 e desde 1931 descem e as barras ficam
abaixo de zero; a de 1967–2016 atravessa o zero.» Legenda: «Reta pelos totais anuais (mínimos quadrados), em mm por
década. 2021–2025 provisórios.» Fonte: IPMA; cálculo próprio. Dados: `tendencias-continente.csv`. A 360 px: rótulos
das janelas por cima de cada linha.]

Com a Inês passa-se o mesmo. Contando desde que ela nasceu, em 2000, a reta desce 18 mm por década, mas a margem de
incerteza (o intervalo de confiança a 95%) vai de menos 123 a mais 86 mm por década: tanto pode descer muito como subir.
Contando desde o primeiro aniversário dela, em 2001, sobe 7 mm por década. A começar em 2005, o ano mais seco, sobe 62.
E parando em 2024, desce 46 mm por década (não confundir com os 46 mm no total da secção 1). Com anos tão diferentes uns dos outros, um ano a mais ou a menos muda o sinal. Das sete janelas que calculámos desde 2000, cinco descem e duas sobem, e nenhuma se distingue de zero (todas no separador Dados).

[EDITOR: acrescentado para que a seleção de V3 não incline a leitura: das sete janelas com início em 2000 ou depois (N3, N44 a N49), o gráfico mostra quatro, duas a descer e duas a subir; as três omitidas descem. Nenhuma tem p inferior a 0,2.]

## 6. Então, chove cada vez menos?

Desde 2000, não se vê: a chuva sobe e desce à volta da normal, e a tendência depende do ano em que se começa a contar.
Comparado com antes de 1990, sim: chove menos, e seis dos dez anos mais secos desde 1931 são deste século. A descida
veio antes: depois do pico dos anos 1960, década a década, até aos anos 2000.

Estes números dizem quanto choveu, não porquê. Vinte e seis anos são pouco para separar uma tendência das oscilações
naturais, e não usámos estudos que atribuam causas.

Da próxima vez que um ano seco parecer a prova de que chove cada vez menos, ou um ano chuvoso a prova do contrário,
lembra-te: um ano, sozinho, diz pouco.

### Em resumo
- Desde 2000, a chuva em Portugal continental oscila sem rumo visível: a tendência não se distingue de zero, e a média (812 mm
  por ano) é quase a normal de 1991–2020 (819 mm), com a qual partilha 21 anos.
- Comparado com 1931–1990, chove 13% menos, e seis dos dez anos mais secos desde 1931 são deste século. A descida veio depois do pico
  dos anos 1960, década a década, até aos anos 2000.
- Em 2000–2019, Lisboa recebeu mais chuva por ano do que Londres, Paris ou Berlim, mas em muito menos dias.

<!-- /completo -->

---

## Fontes
Todas consultadas a 8 de dezembro de 2026.
- IPMA, Séries longas, série «Portugal Continental» (precipitação mensal 1931–2020):
  https://www.ipma.pt/pt/oclima/series.longas/
- IPMA, Boletins climatológicos mensais e anuais de Portugal continental (2020–2025):
  https://www.ipma.pt/pt/publicacoes/boletins.jsp?cmbDep=cli&cmbTema=pcl&idDep=cli&idTema=pcl
- IPMA, Séries longas, séries mensais das estações: https://www.ipma.pt/pt/oclima/series.longas/list.jsp
- IPMA, Normais climatológicas 1991-2020 e fichas das seis estações (nota «Série híbrida»):
  https://www.ipma.pt/pt/oclima/normais.clima/1991-2020/ (por exemplo
  https://www.ipma.pt/bin/file.data/climate-normal/cn_91-20_LISBOA_GEOFISICO.pdf)
- IPMA, DataClima, página de método (dias de chuva modelados): https://dataclima.ipma.pt/en/about-project/
- ECA&D, European Climate Assessment & Dataset (KNMI), séries diárias de precipitação:
  https://www.ecad.eu/dailydata/predefinedseries.php. Klein Tank, A.M.G. and Coauthors, 2002, Int. J. of Climatol., 22,
  1441-1453.
- DN, 9 de agosto de 2022 (sobre a seca e os alertas do IPMA):
  https://www.dn.pt/sociedade/seca-14-dos-ultimos-20-anos-foram-de-pouca-chuva-15079858.html
- DN, 21 de novembro de 2017 (declarações de Filipe Duarte Santos):
  https://www.dn.pt/sociedade/interior/nos-proximos-meses-tera-de-chover-quase-tanto-como-a-media-anual-8931583.html

[EDITOR: a citação literal do IPMA na peça de 2022 («Em 14 dos últimos 20 anos registámos défice de precipitação…»)
não é usada: o dossier não reproduz o «14» (ressalva 9).]

---

## Separador Dados

Os números do artigo, ano a ano e mês a mês. Precipitação em mm. Desde 2021, os valores do continente são provisórios.

[TablesTabs com cinco tabelas:]
1. **O continente, ano a ano (1931–2025)** — ano, mm, diferença para a normal 1991–2020, % da normal, posição entre os
   mais secos e os mais chuvosos desde 1931, estado (definitivo ou provisório). Alternativa a V1 e V2.
   (`mainlandAnnual`; `chuva-continente-anual.csv`; N1–N18)
2. **O continente, mês a mês (2000–2025)** — uma linha por ano, uma coluna por mês, em % da normal desse mês, com
   ModeToggle «% da normal» / «mm». É a proposta V7 do dossier, em tabela. (`mainlandMonthly`;
   `chuva-continente-mensal.csv`; N20, N21)
3. **Tendências** — período, número de anos, média, declive em mm por década, intervalo de confiança a 95%.
   Alternativa a V3. (`tendencias-continente.csv`; N3, N15, N16, N44–N51)
4. **Seis cidades, ano normal (1991–2020)** — por cidade e por mês: mm, dias de chuva, % dos dias. Normais do IPMA,
   séries híbridas (observações e modelo WRF). Alternativa a V5. (`cityNormals`; `normais-1991-2020-cidades.csv`;
   N26–N32, N62–N67)
5. **Lisboa e as capitais** — 2000–2019 (mm, dias, % dos dias, média da chuva nos dias de chuva, estação) e 2020–2025
   (mm; dias só das capitais; Lisboa de outras estações, provisório). Alternativa a V4. (`capitals`;
   `capitais-europeias.csv`, `lisboa-boletins-2020-2025.csv`; N35–N41, N69)

[TabNote, por baixo da tabela 5: «Uma estação por cidade. Lisboa em 2020–2025: soma dos valores mensais dos boletins do
IPMA, de três estações (Gago Coutinho até maio de 2025, Instituto Geofísico depois e Relógio em abril de 2021), sem
dias de chuva.»]

[EDITOR: a proposta V6 do dossier (dias de chuva em Lisboa, 1941–2019) fica só como download
(`lisboa-geofisico-anual-1864-2019.csv`); a frase do texto, na secção 4, usa os números dela (N24, N23). Se o editor a
quiser como tabela, é uma sexta aba.]

[DownloadList, de `apps/web/public/data/chuva-portugal/`:]
- `chuva-continente-anual.csv` — o continente ano a ano, 1931–2025, com a posição de cada ano e o estado
- `chuva-continente-mensal.csv` — o continente mês a mês, 1931–2025, com a normal de cada mês
- `chuva-continente-calendario.csv` — normal 1991–2020 e média, mínimo e máximo de 2000–2025, por mês
- `tendencias-continente.csv` — tendências e médias para vários períodos
- `normais-1991-2020-cidades.csv` — normais mensais de seis cidades (séries híbridas): mm, dias de chuva, % dos dias
- `chuva-cidades-anual.csv` — seis cidades ano a ano, 2000–2018 (quantidade) e até 2010 (dias de chuva; Lisboa até 2019)
- `lisboa-geofisico-anual-1864-2019.csv` — Lisboa/Instituto Geofísico, quantidade e dias de chuva, 1864–2019
  (comparável desde 1941)
- `capitais-europeias.csv` — Lisboa e as capitais, 2000–2019 e 2020–2025
- `lisboa-boletins-2020-2025.csv` — Lisboa, valores mensais dos boletins do IPMA, 2020–2025
- `validacao-era5.csv` — porque não usámos a reanálise ERA5

## Separador Método

**O continente.** Usámos a precipitação média de Portugal continental calculada pelo IPMA: a série homogeneizada de 1931
a 2020, feita com cerca de 50 estações, e, de 2021 a 2025, os valores dos boletins climatológicos mensais e anuais, que
são provisórios e usam a rede atual. Nos meses de 2011–2020 que foi possível comparar, boletins e série coincidem, exceto
em cinco, em que diferem de 0,1 a 1,8 mm. A normal é a média de 1991 a 2020. Como inclui 21 dos 26 anos de
2000–2025, comparamos também períodos sem anos em comum: 1991–1999, 2000–2020, 2021–2025 e os 26 anos de 1974–1999.

**Tendências.** Medimos a tendência com uma reta pelos totais anuais (mínimos quadrados), com intervalo de confiança a
95%, e confirmámo-la com o teste de Mann-Kendall e o declive de Sen, que dão a mesma conclusão. Repetimos o cálculo mudando o
primeiro e o último ano. O intervalo assume que os anos são independentes; a reta é uma medida descritiva.

**Dias de chuva.** Um dia de chuva é um dia com pelo menos 1 mm, a convenção da Organização Meteorológica Mundial que o
IPMA usa nas normais. Não encontrámos uma série observada de dias de chuva para o continente nem, depois de 2010, para as
seis cidades. Os boletins do IPMA dão a quantidade, não os dias. O DataClima do IPMA tem um indicador de dias de chuva,
mas é modelado (modelo WRF alimentado pela reanálise ERA5, 1979–2022) e agregado por concelho, distrito ou região; a
vista das estações do DataClima não a conseguimos verificar. O E-OBS (Copernicus) é uma grelha interpolada, não uma
série de estação. Para as cidades, usámos as normais 1991–2020 do IPMA e as séries diárias que o IPMA cedeu à base
europeia ECA&D, que acabam em 2010 (Lisboa, em março de 2020). Um ano só conta se tiver pelo menos 360 dias válidos. Por
isso não mostramos dias de chuva por cidade nos últimos anos: para os ter, o caminho é pedir os dados ao IPMA.

**As normais das cidades.** As normais 1991–2020 das seis cidades são, segundo as fichas do IPMA, «séries híbridas»:
dados observados (estações clássicas e automáticas) completados com dados modelados com o modelo WRF. Não encontrámos
que parte de cada série é modelada. O calendário da chuva (secção 4) vem destas normais, e não de observações puras.

**ERA5.** Testámos a reanálise ERA5, um modelo, para preencher a falta de dias de chuva e rejeitámo-la: conta dias de
chuva a mais nas capitais, e cada vez mais. Nenhum número do artigo vem diretamente do ERA5. Mas as normais das cidades
incluem dados do modelo WRF, que o IPMA diz, no DataClima, alimentar com o ERA5; a ficha das normais não diz com que
dados.

**As cidades.** A mesma cidade pode ter estações diferentes conforme a fonte: no Porto, Pedras Rubras (normais e série
diária) e Serra do Pilar (série mensal, até 2004); em Coimbra, Bencanta (normais) e Geofísico (séries). Não as
comparamos como se fossem a mesma estação. Em Lisboa, as tendências começam em 1941, quando o pluviómetro desceu de uma
torre para o nível do solo.

**As capitais.** Uma estação por cidade, do ECA&D, com dados dos serviços meteorológicos de cada país e o mesmo controlo
de qualidade. Lisboa é o Instituto Geofísico, Londres é Heathrow, Paris é Orly e Amesterdão é Schiphol. Roma, Bruxelas
e Atenas ficam de fora por falta de série recente; Dublin só entra em 2020–2025. A média da chuva num dia de chuva é a
soma da chuva dos dias com pelo menos 1 mm a dividir pelo número desses dias. Em 2020–2025, Lisboa não está no ECA&D:
usámos a soma dos valores mensais dos boletins do IPMA, de três estações (Gago Coutinho até maio de 2025, Instituto
Geofísico depois e Relógio em abril de 2021), e não há dias de chuva.

**O que não dizemos.** Estes números mostram quanto choveu, não porquê: nada aqui atribui a descida de longo prazo, ou
os anos secos recentes, às alterações climáticas. Também não dizemos que a chuva ficou mais intensa ou mais concentrada,
nem que choveu em menos dias no país todo.

**Créditos dos dados.** Séries diárias do ECA&D, citadas como a política de dados do ECA&D pede:

> We acknowledge the data providers in the ECA&D project.
> Klein Tank, A.M.G. and Coauthors, 2002. Daily dataset of 20th-century surface air temperature and precipitation series for the European Climate Assessment. Int. J. of Climatol., 22, 1441-1453.
> Data and metadata available at https://www.ecad.eu

Uso não comercial, de investigação e educação, nos termos da política de dados do ECA&D.

Código: `scripts/build-chuva-portugal.py`. Fontes consultadas a 8 de dezembro de 2026.

---

---

## 7. Fontes consultadas

Todas abertas a 8 de dezembro de 2026.

- IPMA, Séries longas, série «Portugal Continental» (PT100; precipitação mensal 1931–2020, última atualização 16/9/2021, cerca de 50 estações): https://www.ipma.pt/pt/oclima/series.longas/
- IPMA, Boletim climatológico anual 2025 (reeditado a 9/11/2026): https://www.ipma.pt/resources.www/docs/im.publicacoes/edicoes.online/20261109/gUGpDBOpwsfOzIULcCAJ/cli_20251229_20261231_pcl_aa_co_pt.pdf
- IPMA, Boletins climatológicos anuais de 2020 a 2024: https://www.ipma.pt/resources.www/docs/im.publicacoes/edicoes.online/20210819/LFIMMoMGFYtEbLbCHRTw/cli_20200101_20201231_pcl_aa_po_pt.pdf (2020); .../20220114/OsDbAwhZGBQbebLJSLoA/cli_20211201_20211231_pcl_aa_co_pt.pdf (2021); .../20230328/RLuazVlyZulVPByQUNey/cli_20220101_20221231_pcl_aa_co_pt.pdf (2022); .../20240325/NJwiNVXlahTAVKioLFka/cli_20231201_20231231_pcl_aa_co_pt.pdf (2023); .../20251127/doppsRVLJJpnqeqUkuzF/cli_20241201_20251231_pcl_aa_co_pt.pdf (2024), todos em https://www.ipma.pt/resources.www/docs/im.publicacoes/edicoes.online/
- IPMA, Boletins climatológicos mensais (Lisboa, tabela das capitais de distrito): dezembro de 2025 (.../20260114/QxxYOSqOoUJzqNSJuYqt/cli_20251201_20251231_pcl_mm_co_pt.pdf), junho de 2025 (.../20250721/bSdLZAZThHLdMJajLbQZ/cli_20250601_20250630_pcl_mm_co_pt.pdf), dezembro de 2022 (.../20230125/bzjZPwxraQOvFwEExFwF/cli_20221201_20221231_pcl_mm_co_pt.pdf) e abril de 2021 (.../20210507/URlRamBfRUsvkSWMGywb/cli_20210401_20210430_pcl_mm_co_pt.pdf), no mesmo diretório.
- IPMA, Normais climatológicas 1991-2020, fichas de Faro, Porto/Pedras Rubras, Lisboa/Geofísico e Bragança: https://www.ipma.pt/bin/file.data/climate-normal/cn_91-20_FARO.pdf (e `_PORTO_PEDRAS_RUBRAS`, `_LISBOA_GEOFISICO`, `_BRAGANCA`)
- IPMA, DataClima, página de método e página «Observed historical»: https://dataclima.ipma.pt/en/about-project/ e https://dataclima.ipma.pt/ho?l=en
- ECA&D (KNMI), séries diárias de precipitação combinadas (`ECA_blend_rr.zip`, ficheiro de 12/11/2026, lido por intervalos de bytes): https://knmi-ecad-assets-prd.s3.amazonaws.com/download/ECA_blend_rr.zip; estações 214, 1860, 11249, 41, 593, 230, 121, 16, 25254, 10, 209 e 64; `stations.txt` e `sources.txt` do mesmo ficheiro
- ECA&D, Data Policy for ECA&D and E-OBS: https://www.ecad.eu/documents/ECAD_datapolicy.pdf
- DN, 9 de agosto de 2022, «Seca: 14 dos últimos 20 anos foram de pouca chuva»: https://www.dn.pt/sociedade/seca-14-dos-ultimos-20-anos-foram-de-pouca-chuva-15079858.html
- DN, 21 de novembro de 2017 (Filipe Duarte Santos): https://www.dn.pt/sociedade/interior/nos-proximos-meses-tera-de-chover-quase-tanto-como-a-media-anual-8931583.html
- Dados do repositório conferidos contra as fontes acima: `apps/web/public/data/chuva-portugal/*.csv` e `scripts/build-chuva-portugal.py`.
