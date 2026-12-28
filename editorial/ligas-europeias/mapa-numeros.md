# Mapa de números: ligas-europeias — versão 5

Cada número do `rascunho.md` (v5, 2026-12-28) e dos gráficos, com o ID do `dossier.md`. Na página, os valores vêm de `leagues-data.ts` (gerado) e das contas em `article-data.ts` e `lib/ligas/ligas.ts`; `ligas.test.ts` compara-os com os CSV.

**Arred.** = arredondado do valor do dossier (mesma unidade, período e base). **Calc.** = conta simples com números do dossier.

## Artigo

| Onde | Como aparece | Valor no dossier | ID | Nota |
|---|---|---|---|---|
| Título, subtítulo | 38 ligas; 2016/17 a 2026/27; dez anos | 38 | N1 | |
| 1 | «é fácil pensar que é assim em toda a Europa» | crença | E1 | dita como intuição, sem a atribuir a ninguém |
| 1 | Portugal: 18 clubes, duas voltas | 18 · 2V | N101 | |
| 1 | Inglaterra, Espanha, Itália, Alemanha e França a duas voltas, com 18 ou 20 clubes | 2V nas duas épocas; 20, 20, 20, 18 e 18 | N106, N102, N126, N118, N103, E1 | verificado em `article-data.ts` |
| 1 | duas voltas: 13 de 38; fase final: 15; três ou quatro voltas: 10 | 13, 15, 10 | N5, N7, N6 | 2026/27 |
| 1 | Escócia: 12 clubes, três voltas, dois grupos de seis | 12 · FF | N107 | grupos em `ligas-por-epoca.csv` |
| 1 | Croácia: 10 clubes, quatro voltas | 10 · 3-4V · 36 | N128 | confiança média, dito no quadro do país e no Método |
| 1 | com 18 ou mais clubes, todas a duas voltas; com 14 ou menos, nenhuma | 10 em 10; 0 em 22 | N25, N26 | vale também em 2016/17 |
| 1 | 12 clubes, 22 jogos; 18 clubes, 34 jogos | 22 e 34 | A1–A3 (secundário), N28 | Calc.: (clubes − 1) × 2 |
| 1 | oito países entre 9 e 12 milhões usam os três formatos | 8 países, três categorias | N24 | |
| 2 | mudaram 21 das 38; nove com mais clubes, oito com menos | 21; 9; 8 | N9, N14, N15 | |
| 2 | quatro iguais nas pontas que mudaram pelo meio: Bulgária, Estónia, Macedónia do Norte, Turquia | 4 | N30 | |
| 2 | Turquia: 21 clubes em 2020/21, por causa da suspensão das descidas na época anterior; de volta aos 18 | 18 → 21 → … → 18 | N30, N138; secção 5 | fonte: TFF |
| 2 | oito passaram a ter fase final, cinco largaram-na | 8 e 5 | N16, A2 | |
| 2 | Suíça: 2023/24, de 10 para 12 clubes | 10 → 12, desde 2023/24 | N120 | |
| 2 | Bélgica: largou a fase final esta época; 18 clubes, duas voltas | desde 2026/27 | N104 | |
| G2 | a Estónia e a Sérvia mudaram e voltaram atrás | Estónia: FF só em 2020 e 2021; Sérvia: 2V só em 2020/21 | N30, N18, `historico.csv` | |
| 2 | fase final: 15 contra 12; já foram 16 | 12, 15; máximo 16 | N4, N7, N17 | |
| 3 (novo) | 38 países em quatro grupos | 12 · 11 · 8 · 7 | N32 | os intervalos de cada grupo estão só nas fichas do G3 |
| 3 (novo) | Hungria, 9,5 milhões e 12 clubes; Portugal, 11,4 milhões e 18 | 9 488 428; 11 424 031 | N124, N101 | Arred. |
| 3 (novo) | mais 1,8 clubes na liga de um país com o dobro da população de outro | 1,77 | N35 | Arred. |
| 3 (novo) | a linha daria cerca de 15 clubes a Portugal; só o País de Gales se afasta mais; a Bélgica e a Noruega, quase tanto | 14,7; +3,3 e +4,6; +3,2 e +3,1 | N36 | Arred. |
| 3 (novo) | os sete vizinhos de grupo de Portugal | 8 − 1 | N32 | |
| 3 (novo) | seis países mudavam de grupo | 6 | N33 | |
| G3 | fichas: população, clubes e formato mais comum | | N32, N34 | |
| 4 | Portugal sem mudança em 11 épocas | sem mudança | N19, N101 | |
| 4 | 18 clubes e duas voltas: eram quatro (com Alemanha, Países Baixos e Turquia), são sete (mais Bélgica, França e Polónia) | 4 e 7 | N20, N21 | |
| 4 | dos 10 países com 18 ou mais clubes, Portugal tem menos habitantes | 10; 11 424 031 | N22 | |
| 4 | em 19 das 38, o campeão faz mais do que 34 jogos | 19; 34 | N28 | corrigido na revisão 1 (era 20) |
| Resumo | em regra, mais gente, ligas maiores; Portugal acima do esperado | 1,77; +3,3 | N35, N36 | |
| Resumo | 13, 15 e 10; 21; como hoje em mais seis ligas | idem; 7 − 1 | N5–N7, N9, N21 | Calc. |

## Gráficos

| Gráfico | O que mostra | IDs |
|---|---|---|
| G1 (V1), mapa | clubes e formato de cada país nas duas épocas | N101–N138 |
| G1, legenda | ligas por formato: 12, 14, 12 e 13, 10, 15; mudaram 21; mudaram pelo meio 4 | N2–N7, N9, N30 |
| G1, vista «N.º de clubes» | entre 8 e 20 clubes; ligas por classe: 10, 13, 7, 8 (2016/17) e 11, 11, 6, 10 (2026/27) | N101–N138, `ligas-por-epoca.csv`; Calc. |
| G1, filtro da população | população de cada país; os degraus são escolha de desenho | N101–N138, `populacao.csv`; de 9 a 12 milhões ficam os oito de N24 |
| G1, quadro do país | clubes, formato, jogos, desde quando, população e habitantes por clube | N101–N138, `historico.csv`, `populacao.csv`; população Arred. |
| G1, título | «na maioria das 38 ligas» | N8 (25 de 38); em 2016/17, N3 + N4 = 26 |
| G2 e secção 2, «não mudaram de formato» | 23 ligas, dez com outro número de clubes em alguma época | `historico.csv`; Calc.: 38 − 15; 23 − 13 sem qualquer mudança |
| G2 (V2, transformada) | formato por época das 38 ligas; 15 mudaram de categoria em alguma época | N16, N17, N18, N30, `historico.csv`; exceções da pandemia e transição da Moldávia: secção 5 |

## Separador Método

| Como aparece | ID ou secção |
|---|---|
| 31 países do Eurostat; exceções do Reino Unido, Turquia, Kosovo e Ucrânia | secção 5, «População» |
| Ucrânia: 28,5 milhões (estimativa); 41,0 milhões em janeiro de 2022 | N137; secção 5 (40 997 698, Arred.) |
| 20 ligas conferidas no football-data.co.uk | secção 8 |
| Linha: R² 0,74; mais 1,8 clubes, entre 1,5 e 2,1 (95%) | N35 (0,743; 1,77; 1,46 a 2,08, Arred.) |
| Linha: 10 mil baralhamentos, nenhum tão forte | adenda, «Acaso» |
| Linha: mantém-se sem cada país, sem as quatro ligas do Reino Unido e com a Ucrânia de 2022 | adenda, «Estabilidade» |
| Linha: falha por mais de dois clubes em 10 dos 38 | N37 |
| Linha: bem mais fraca acima de 12,5 milhões | adenda, «Limites» (R² 0,27) |
| Grupos: quatro; entre um e três países mudam em cada variante, seis ao todo | N32, N33 |
| O número de clubes diz tanto sobre o formato como os grupos | adenda (33 de 38, contra 32: N34) |
| Kosovo, confiança baixa; nove ligas, média; 28, alta | coluna «Confiança» de N101–N138 |
