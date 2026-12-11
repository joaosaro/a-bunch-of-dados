# Mapa de números: chuva-portugal — versão 13

Cada número, data, citação e atribuição do `rascunho.md` (versão 13, 2026-12-10: V4 com caixa; Roma nas capitais de 1991–2020; V4 em 1991–2020 com as cidades portuguesas (N88–N92); sem personagens; revisão 4 (N86, N87); V1 em % da normal (N77–N81); sem palpites nem blocos ocultos; revisão 3; correções das revisões 1 e 2; V1 sem desenho e um só artigo, fluxo 4.0, paragem 3), com o ID do
`dossier.md` corrigido e o sítio dos dados. Os CSV são de `apps/web/public/data/chuva-portugal/` e os objetos
(`mainlandAnnual`, `mainlandMonthly`, `cityNormals`, `capitals`, `summary`) de `chuva-portugal-data.ts`. Na página,
estes valores vêm dos módulos de dados e de funções em `lib/`, nunca de literais no JSX (AGENTS.md).

**Arred.** = arredondado a partir do valor do dossier (mesma unidade, período e base). **Calc.** = conta simples com
números do dossier. **Prov.** = inclui valores provisórios (continente 2021–2025; Lisboa 2020–2025).

## Título, subtítulo e conclusão

| Onde | Como aparece | Valor no dossier | ID | Nota |
|---|---|---|---|---|
| Título | «Chove menos do que antigamente» | média 2000–2025 −125,7 mm (−13,4%) face a 1931–1990 | N14, A2 | premissa verdadeira; não diz desde quando |
| Conclusão | não se vê descida; sem tendência que se distinga de zero | −18,4 mm por década (IC95 −123,2 a +86,4) | N3, A1 | |
| Conclusão | 13% menos | −13,4% | N14 | Arred. |
| Conclusão | a maioria dos dez anos mais secos desde 1931 | 6 de 10 | N18 | |
| Conclusão | depois do pico dos anos 1960, desceu década a década até aos anos 2000 | 1079,0 / 938,8 / 859,4 / 823,6 / 797,7 | N17, A2 | sem «degrau» (A2 corrigido) |
| Conclusão | abaixo do nível de 1931–1960 a partir dos anos 1980 | anos 1970 938,8 ≈ 1931–1960 942,9; anos 1980 859,4 | N17, N13 | revisão 2, R1 |
| Metadados | Período dos dados 1931–2025; 2021–2025 provisório | — | secção 4, ressalva 2 | |
| Metadados | data: 9 de dezembro de 2026 | decisão do editor | — | |

## Artigo: secção 1 (V1)

| Frase ou gráfico | Como aparece | Valor no dossier | ID | Nota |
|---|---|---|---|---|
| Abertura | Ouve-se em cada seca: em 2022, o Diário de Notícias (DN) escrevia que o IPMA alertava para secas mais longas e mais abrangentes | paráfrase da redação do DN, 9/8/2022 | E1 | sem aspas; saiu «e não só na rua», sem prova (revisão 3, R5) |
| Abertura | «Aqui, olhamos só para a chuva» | — | — | delimita o tema; sem número (revisão 2, R4) |
| V1, linha de referência | «Ano normal (1991–2020) = 100%» | 819,3 mm = 100% | N1, N77 | |
| V1, legenda | 100% = média de 1991–2020 no continente (819 mm); a normal inclui 21 destes 26 anos | 819,3; 21 de 26 | N1, ressalva 15 | Arred. |
| V1, rótulos | 2005 «61%»; 2014 «134%» (telemóvel: só 134%) | 61,4; 134,0 | N77 | Arred. |
| V1, barras | 26 valores anuais 2000–2025 em % da normal | `chuva-continente-percentagem-normal.csv`, `mainlandPctNormal` | N77 | 2021–2025 Prov. |
| V1, reta de tendência e chave | «tendência: −2% por década (entre −15% e +11%)», com a faixa do IC95 | −2,25 (IC95 −15,04 a +10,54) % da normal por década | N78 | Arred. |
| V1, texto alternativo | à volta de 100%; mínimo 2005, 61%; máximo 2014, 134% | 61,4; 134,0 | N77 | Arred. |
| V1, título | «Desde 2000, a chuva sobe e desce sem rumo visível» | IC95 −15,04 a +10,54 | N78, A1 | «visível» (revisão 4, R1) |
| Secção 1 | a ideia de uma descida percebe-se: 2005 e 2017 estão entre os anos mais secos desde 1931 | 1.º e 3.º mais secos | N52, N54, N18 | |
| Secção 1 | não se vê uma descida | IC95 de −123,2 a +86,4 mm por década | N3, A1 | «não se vê», não «não desce» (revisão 2, R2) |
| Secção 1 | 819 mm; cada milímetro é um litro por metro quadrado | 819,3; 1 mm = 1 L/m² (IPMA: 1 mm = 1 kg/m²) | N1, N70 | Arred. |
| Secção 1 | repara em 2005 e 2014, o ano mais seco e o mais chuvoso do gráfico: entre os dois, a chuva mais do que duplica | 61,4; 134,0; razão 2,18 | N77, N7 | «do gráfico»: 2014 é só o 17.º desde 1931 (revisão 4, R4) |
| Secção 1 | não quer dizer que tenha ficado igual: 26 anos irregulares não excluem uma descida, mas também não a mostram | IC95 de N3 inclui −123 mm por década | N3, A1 | reescrita sem Q0 (v7) |
| Secção 1 | em média, desde 2000, choveu 99% de um ano normal | 99,2 | N81 | Arred. Prov. |
| Secção 1 | 819 mm, a média de 1991 a 2020, que inclui 21 destes 26 anos | 819,3; 21 de 26 | N1, ressalva 15 | Arred. (R1) |
| Secção 1 | comparado com os 26 anos anteriores, de 1974 a 1999, choveu 7% menos desde 2000 | 99,15 contra 106,95% (812,3 contra 876,2 mm): −7,3% | N68, N86, ressalva 15 | Arred. Prov. |

## Artigo: secções 1 a 6

| Frase ou gráfico | Como aparece | Valor no dossier | ID | Nota |
|---|---|---|---|---|
| Secção 1 | se desde 2000 não se vê descida, de onde vem a ideia? | — | A1 | |
| Secção 1 | esses dois períodos partilham 21 anos; sem anos em comum: 102% (1991–1999), 99% (2000–2020), 100% (2021–2025) | 102,26; 99,03; 99,65 | N86, ressalva 15 | Arred. Prov. (2021–2025) (revisão 4, R3) |
| HeroCounter | 22%, quanto muda a chuva num ano típico, em % de um ano normal | 22,48 (= 184,2 mm) | N87, N8 | Arred.; não pôr ao lado dos −22,5% de N84 |
| Secção 1 | num ano típico, a chuva muda o equivalente a 22% de um ano normal | 22,48 | N87 | Arred. |
| Secção 1 | a reta de tendência do gráfico desce, entre 2000 e 2025, cerca de 6% de um ano normal: um quarto do que muda de um ano para o outro | −5,62; 5,62 / 22,48 = 0,25 | N79, N87 | Arred.; Calc. |
| Secção 1 | a faixa à volta da reta inclui descidas e subidas: não se distingue de zero | IC95 −15,04 a +10,54 | N78 | números só na chave de V1 (revisão 4, R6b) |
| Secção 2, pergunta | desde quando chove menos? | — | A2 | pergunta do separador por defeito de V2 (v8) |
| V2, título | «Desde os anos 1980, nenhuma década voltou aos níveis de antes» | décadas de 1980 a 2020–2025: 97,4–104,9%; anteriores: 110,7–131,7% | N83, A2 | resposta do separador «Décadas» |
| V2 «Décadas», barras | 1931–39 115; 1940 111; 1950 113; 1960 132; 1970 115; 1980 105; 1990 101; 2000 97; 2010 101; 2020–25 98 (% da normal) | 115,2; 110,7; 112,9; 131,7; 114,6; 104,9; 100,52; 97,4; 101,49; 98,2 | N83 | Arred. uma só vez a partir dos mm (revisão 4, R5); 1931–1939 e 2020–2025 incompletas; 2020–2025 Prov. |
| V2 «Décadas», ponteiro | mm de cada década | 943,6; 907,3; 925,0; 1079,0; 938,8; 859,4; 823,6; 797,7; 831,5; 804,8 | N71–N74, N17 | |
| V2 «Décadas», texto alternativo | 1931–1979 entre 111% e 132%, pico nos anos 1960; desde os anos 1980 entre 97% e 105% | 110,7; 131,7; 97,4; 104,9 | N83 | Arred. |
| V2 «Décadas», legenda | 100% = 819 mm; 1931–1939: 9 anos; 2020–2025: 6 anos, 2021–2025 provisórios | 819,3 | N1, N83 | |
| V2 «Anos», barras | 95 valores anuais em % da normal | 1931 92,3 … 2025 130,0 | N82 | 2021–2025 Prov. |
| V2 «Anos», reta e chave | «tendência: −2,4% por década (entre −4,3% e −0,5%)» | −2,39 (IC95 −4,27 a −0,52) | N84 | Arred. |
| V2 «Anos», dez mais secos | 2005, 2007, 2017, 2004, 1944, 1938, 2015, 1998, 1980, 2012 | 61,4 … 77,6% | N85, N52–N61 | ordem pelos mm (2017 e 2004 com 66,1) |
| V2 «Anos», linha por baixo do título | «Seis dos dez anos mais secos desde 1931 são deste século» | 6 de 10 | N18 | |
| V2 «Anos», texto alternativo | faixa da reta toda do lado da descida; dez mais secos entre 61% e 78%, seis de 2004 a 2017 | IC95 −4,27 a −0,52; 61,4; 77,6 | N84, N85 | Arred. |
| Secção 2 | anos 1960 a década mais chuvosa; anos 1970 ao nível das anteriores; desde os anos 1980 nenhuma voltou lá; desde os anos 2000 quase não mexem; 2020–2025 incompleto e provisório | ver N83 | N83, N17, N71–N74, A2 | sem números no texto |
| Secção 2 | em média, desde 2000 chove 13% menos do que em 1931–1990 | −13,4% | N14 | Arred. |
| Secção 2 | no separador «Anos»: seis dos dez mais secos são deste século (2005, 2007, 2017, 2004, 2015, 2012) | 6 de 10 | N18 | |
| Secção 2 | se caíssem ao acaso, cerca de três | esperado 2,7 | N18 | Arred.; saiu «dos dez mais chuvosos, nenhum» (revisão 4, R10) |
| Secção 2 | a reta de 1931 a 2025 desce cerca de 2% por década, quase o mesmo ritmo da reta desde 2000 | −2,39 contra −2,25 | N84, N78, A2 | revisão 4, R2 |
| Secção 2 | a margem: com 95 anos, toda do lado da descida; com 26, inclui também subidas; em 26 anos, uma descida a este ritmo não se veria com segurança | IC95 −4,27 a −0,52; −15,04 a +10,54 | N84, N78, A2 | |
| Secção 3, pergunta | num ano normal, onde cai mais chuva, e em quantos dias? | — | N88, N90 | |
| V4, pontos | por defeito, Lisboa e 11 capitais europeias (12 pontos); com a caixa, mais 19 cidades portuguesas (31) | — | N88, N90 | Leiria e Viana sem normal (N89); Dublin fora (N90) |
| V4, texto alternativo (por defeito) | capitais entre 420 e 851 mm e entre 59 e 134 dias; Lisboa 794 mm em 76 dias, mais chuva do que todas menos Amesterdão; Londres 616 mm em 112 dias | 420,5–850,8; 59,3–133,6; 793,5/75,5; 850,8; 616,3/111,7 | N90, N88 | Arred. |
| V4, anotações | «Lisboa: 794 mm em 76 dias»; «Londres: 616 mm em 112 dias» | 793,5 / 75,5; 616,3 / 111,7 | N88, N90 | Arred. |
| V4, nomes | Braga (máximo de chuva), Faro (mínimo de chuva e de dias), Horta (máximo de dias) | 1387,3; 455,1 / 48,9; 129,1 | N92 | |
| V4, anotações de quadrante | «Muita chuva em poucos dias»; «Pouca chuva em muitos dias» | — | N92 (quadrantes) | qualitativas |
| V4, eixos | 0–150 dias, 0–1500 mm | máximos: Amesterdão 133,6 dias; Braga 1387,3 mm | N90, N88 | escolha de escala |
| V4, ponteiro | chuva por dia de chuva = total ÷ dias com ≥ 1 mm | ver N92 | N92, ressalva 16 | a mesma medida nas duas camadas |
| V4, texto alternativo (com a caixa) | capitais europeias com 420 a 851 mm e 59 a 134 dias; Faro 455 mm em 49 dias; Braga 1387 mm em 114; Açores 120 a 129 dias; Lisboa 794 mm em 76; Londres 616 mm em 112 | 420,5–850,8; 59,3–133,6; 455,1/48,9; 1387,3/113,5; 119,6–129,1; 793,5/75,5; 616,3/111,7 | N90, N88 | Arred. |
| V4, legenda | 19 das 20 em séries híbridas; Leiria e Viana sem normal; Roma/Collegio Romano; Madrid 29 anos; Dublin fora; Lisboa no ECA&D 786 mm e 74 dias (1991–2019) | 785,7 / 74,1 | N88, N89, N90, N91, ressalva 16 | Arred. |
| Secção 3 | num ano normal, Lisboa 794 mm, Londres 616 | 793,5; 616,3 | N88 (N26), N90 | Arred. |
| Secção 3 | Paris e Berlim também ficam atrás; das capitais europeias, só Amesterdão recebe mais | 622,2; 582,3; 850,8 (Roma 733,3 < 793,5) | N90 | valores só no gráfico |
| Secção 3 (imagem do guarda-chuva) | dia de chuva ≥ 1 mm; Lisboa 76 dias por ano, 1 em cada 5; Londres 112, cerca de 1 em cada 3 | 75,5 (20,7%); 111,7 (111,7 / 365,25 = 30,6%) | N26, N90 | Arred.; Calc. |
| Secção 3 | marca a caixa…; entre as 20, Lisboa fica a meio: 12.ª de 20 em chuva, 13.ª em dias | — | N92 | convite à caixa (v13) |
| Secção 3 | 15 das 20 recebem mais chuva do que Londres; só Braga e as três dos Açores têm mais dias | — | N92 | |
| Secção 3 | todas recebem mais chuva por dia de chuva do que as capitais europeias, com uma exceção: Roma, a meio das cidades portuguesas | portuguesas 8,1–12,4; capitais sem Roma 5,4–7,1; Roma 9,9, acima de 9 e abaixo de 11 das 20 | N92 (corrigido), N90 | v12 |
| Secção 4, pergunta | num julho normal, em quantos dias chove em Faro? | — | N32 | linha do texto, sem quiz (v7) |
| V5, anotação e legenda | Faro em julho: «0,2 dias» | 0,2 | N32 | resposta à pergunta (v7) |
| V5, coluna «Ano» | Porto 29%, Coimbra 26%, Bragança 24%, Lisboa 21%, Beja 17%, Faro 13% | 28,9; 25,7; 23,6; 20,7; 17,3; 13,4 | N27, N28, N29, N26, N30, N31 | Arred. |
| V5, células mensais | % dos dias com chuva por mês | valores mensais | N62–N67 | só no gráfico |
| V5, legenda | séries híbridas (observações e modelo meteorológico WRF); o IPMA não diz que parte é modelada | — | ressalva 13, ressalva 4 | |
| V5, legenda | Lisboa: 76 dias na normal; 73 em 2000–2019; 74 em 1990–2019 | 75,5; 73,3; 74,1 | N26, N35, N24 | Arred.; R7 |
| Secção 4 | Faro, julho, 0,2 dias: um a cada cinco julhos | 0,2 | N32, secção 6 | Calc. (1 / 0,2) |
| Secção 4 | Porto, julho, 3 | 3,1 | N32 | Arred. |
| Secção 4 | Porto, 105 dias (29%) | 105,4; 28,9% | N27 | Arred. |
| Secção 4 | Faro, 49 (13%) | 48,9; 13,4% | N31 | Arred. |
| Secção 4 | normais do IPMA, 1991–2020, séries que juntam observações e um modelo | — | ressalva 13 | B4 |
| Secção 4 | para o continente, não encontrámos uma série observada de dias de chuva; os boletins dão a quantidade, não os dias | — | A («o que os dados não permitem dizer»), ressalva 3 | B3 |
| Secção 4 | séries diárias observadas para as cidades portuguesas acabam em 2010; a de Lisboa, no princípio de 2020 | ECA&D até 2010; Lisboa até 11/03/2020 | ressalva 3 | «portuguesas» (revisão 3, R9a) |
| Secção 4 | menos 1 dia por década, não se distingue de zero | −1,0 (IC95 −2,4 a +0,4) | N23 | |
| Secção 5 | em 2017, o físico e especialista em alterações climáticas Filipe Duarte Santos ao DN, no último meio século: «Portugal perdeu cerca de 200 mm da sua precipitação anual» | DN, 21/11/2017; «há 50 anos» | E3 | citação literal; «no último meio século» fora das aspas (revisão 2, R5) |
| Secção 5 | reta desde 1961: menos 34 mm por década, cerca de 220 mm entre 1961 e 2025 | −34,3; variação ajustada −220 (× 64 anos) | N16 | Arred. Prov.; «entre 1961 e 2025» (revisão 4, R9) |
| Secção 5 | 1961 cai na década mais chuvosa | anos 1960: 1079,0 | N17, E3 | |
| Secção 5 | 50 anos até 2016: desce 24 mm por década, cerca de 117 mm no total | −23,9; variação ajustada −117 | N16 | Arred. |
| Secção 5 | margem de menos 61 a mais 13 mm por década; inclui zero e os 200 mm de Santos (40 mm por década) | IC95 −60,8 a +13,1; 200 ÷ 5 = 40 | N16, N75 | Arred. (revisão 3, R3) |
| Secção 5 | os dados não o desmentem, mas também não o confirmam com segurança | veredito de E3 corrigido | E3 | revisão 3, R3 |
| V3, janelas desde 2000 | 2000–2025 −18; 2000–2024 −46; 2000–2022 −51; 2000–2020 −48; 2001–2025 +7; 2005–2025 +61; 2000–2012 −206; 2013–2025 −38 (mm por década) | −18,4; −46,0; −50,8; −48,3; +7,2; +61,48; −205,9; −37,7 | N3, N44, N47, N76, N45, N46, N48, N49 | Arred.; as oito (revisão 3, R4) |
| V3, séries longas | 1967–2016 −24; 1961–2025 −34; 1931–2025 −20 (mm por década) | −23,9; −34,3; −19,6 | N16, N15 | Arred. |
| V3, barras de incerteza | IC95 de cada janela; 2000–2012 de −544 a +132; 1931–2025 de −35 a −4; escala própria por grupo | ver IDs; −544,0 a +132,2; −35,0 a −4,2 | N3, N15, N16, N44–N49, N76 | Arred. |
| V3, título | «Desde 2000, nenhuma tendência se distingue de zero» | as oito janelas com IC95 a cruzar zero | N3, N44–N49, N76 | |
| Secção 5 | desde 2000, a reta desce 18 mm por década (os 2% por década do primeiro gráfico: N78); IC de −123 a +86 mm por década | −18,4 (−123,2 a +86,4) | N3 | Arred. |
| Secção 5 | basta começar em 2001 em vez de 2000 para a reta passar a subir 7 mm por década | +7,2 | N45 | Arred. |
| Secção 5 | só com a série homogeneizada (até 2020), desce 48 mm por década; o que a aproxima dos −18 é sobretudo 2025, muito chuvoso e provisório | −48,3 (IC95 −203,6 a +107,0); 2025: 1064,8 | N76, N3, N11 | Arred. (revisão 3, R4) |
| Secção 5 | das oito janelas desde 2000, seis descem e duas sobem, nenhuma se distingue de zero | N3, N44, N47, N48, N49, N76 descem; N45, N46 sobem; IC95 de todas cruza zero | N3, N44–N49, N76 | revisão 3, R4 |
| Secção 6 | desde 2000 não se vê; nenhuma tendência desde 2000 distinguível de zero; antes de 1990 sim; seis dos dez | — | A1, A2, N3, N44–N49, N18 | |
| Secção 6, «desde quando?» | depois do pico dos anos 1960, cada década com menos chuva até aos anos 2000; os anos 1970 ainda ao nível de 1931–1960; abaixo a partir dos anos 1980; desde os anos 2000, as décadas quase não mexem | 1079,0 → 797,7; 938,8 contra 942,9; 859,4; 831,5; 804,8 | A2, N17, N13, N74 | |
| Secção 6 | vinte e seis anos são pouco; não usámos estudos de atribuição | — | A («o que os dados não permitem dizer», causa) | |
| Em resumo | tendência não distinguível de zero; em média 99% de um ano normal, que partilha 21 anos com o período | N78; 99,15 | N78, N86, ressalva 15 | Arred. (revisão 4, R3) |
| Em resumo | 13% menos; seis dos dez; descida depois do pico dos anos 1960, até aos anos 2000 | −13,4%; 6 de 10; N17 | N14, N18, N17 | |
| Em resumo | num ano normal, Lisboa mais chuva do que Londres, Paris ou Berlim, em muito menos dias; as portuguesas mais chuva por dia de chuva do que as capitais, exceto Roma | 793,5 contra 616,3, 622,2, 582,3; 75,5 contra 111,7, 108,6, 106,0; Roma 9,9 | N88, N90, N92 | v12 |

## Separadores Dados e Método

| Onde | Como aparece | ID ou fonte | Nota |
|---|---|---|---|
| Método, continente | série homogeneizada 1931–2020, cerca de 50 estações; boletins 2021–2025, rede atual; a série homogeneizada acaba em 2020 | secção 8, ressalva 2 | sem «92 a 95 estações» |
| Método, continente | em 2020, total do boletim anual (746,8 mm) igual ao da série | ressalva 2 | corrigido pelo coordenador: a comparação mensal 2011–2020 não foi guardada (ressalva 2 atualizada na revisão 2) |
| Método, continente | normal inclui 21 dos 26 anos; períodos sem sobreposição 1991–1999, 2000–2020, 2021–2025, 1974–1999 | ressalva 15, N68 | R1 |
| Método, tendências | mínimos quadrados, IC95; Mann-Kendall e Sen dão a mesma conclusão | secção 8, ressalva 12, N3 | revisão 2, R9 |
| Método, dias | ≥ 1 mm (OMM); sem série observada para o continente nem, depois de 2010, para as cidades; boletins só com quantidade | ressalva 3, A («não permitem dizer») | B3 |
| Método, dias | DataClima: dias de chuva modelados (WRF com ERA5, 1979–2022), por concelho, distrito ou região; vista das estações não verificada | ressalva 3 | B3 |
| Método, dias | E-OBS é uma grelha interpolada | ressalva 3 | |
| Método, dias | séries diárias até 2010, Lisboa até março de 2020; ≥ 360 dias válidos; o caminho é pedir ao IPMA | secção 8, ressalva 3 | |
| Método, normais | «séries híbridas»: observações e modelo WRF; não se sabe que parte é modelada | ressalva 13 | B4 |
| Método, ERA5 | rejeitado: conta dias a mais, e cada vez mais; nenhum número diretamente do ERA5; WRF alimentado pelo ERA5 (DataClima) | ressalva 4, N42, N43 | B4 |
| Método, cidades | Porto: Pedras Rubras e Serra do Pilar (até 2004); Coimbra: Bencanta e Geofísico | ressalva 8 | |
| Método, Lisboa | tendências desde 1941, pluviómetro desce da torre para o solo; em 1980 muda outra vez de posição | ressalva 7 | revisão 3 |
| Método, capitais | uma estação por cidade; Lisboa Geofísico, Londres Heathrow, Paris Orly, Amesterdão Schiphol; Roma e Atenas fora (sem série completa recente), Bruxelas fora (sem série de precipitação no ECA&D); Dublin só 2020–2025 | ressalva 10, N35–N41 | revisão 3 |
| Método, cidades e capitais 1991–2020 | normais do IPMA de 20 cidades (Leiria e Viana sem normal); 11 capitais do ECA&D 1991–2020, com Roma (Madrid 29 anos; Dublin fora); Lisboa 793,5/75,5 contra 785,7/74,1; chuva por dia de chuva = total ÷ dias | N88–N92, ressalva 16 | v11 |
| Método e TabNote | Lisboa 2020–2025: boletins, Gago Coutinho até maio de 2025, Instituto Geofísico depois, Relógio em abril de 2021 | N41, ressalva 5 | C36 |
| Método, créditos | texto de agradecimento e citação do ECA&D, tal como está; uso não comercial de investigação e educação | secção 9, ressalva 11 | B7 |
| Fontes | ligações e data de consulta (8 de dezembro de 2026); fichas das normais; DataClima | secção 9 | |
