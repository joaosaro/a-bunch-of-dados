# Mapa de números: rendas-evolucao — versão 9

Cada número do `rascunho.md` (v9, 2026-12-23) e dos gráficos, com o ID do `dossier.md`. Na página, os valores vêm de `rents-wages-data.ts` (gerado) e das contas em `article-data.ts` e `lib/rents/rents.ts`. Subidas e euros são reais (euros de 2025, IPC total), salvo indicação.

**Arred.** = arredondado do valor do dossier (mesma unidade, período e base). **Calc.** = conta simples com números do dossier. **Est.** = inclui o salário estimado de 2025.

## Artigo

| Onde | Como aparece | Valor no dossier | ID | Nota |
|---|---|---|---|---|
| 1 | «As rendas sobem sempre muito mais do que os salários» | crença comum | E1 | sem a atribuir a ninguém |
| 1 | julho de 2025, o ECO, desde 2020, «mediana das rendas escalou acima do crescimento dos salários» | citação | E1 | reconfirmada no ECO a 2026-12-15 |
| 1 | 2021: país 350 e 521 euros; Lisboa 480 e 936 | 351,5; 521; 481,9; 936 | N349, N287, N352, N288 | medianas, às dezenas |
| 1 | 2025: 650 euros no país, 1 182 em Lisboa | 650; 1 182 | N293, N294 | |
| 1 | inferência da mediana: 430 euros no país (360 a 480); 650 em Lisboa (490 a 810) | 434,6; 653,7, às dezenas | N365, N366 | **inferência nossa**, dito na frase |
| 2 | 198 → 394 euros (+99%), salário médio 22% | 198; 394; +98,8%; +22,2% | N239, N245, N192 | Arred. |
| 2 | sem descontar a inflação: +172% e +67% | +171,7%; +67,1% | N27, N45 | nominal |
| 2 | descontar a inflação encolhe as duas, não muda a ordem | — | ressalva «Nominal e real» | |
| 2 | Lisboa 2001: 190 euros, abaixo do país; mais contratos antigos | 190 < 198 | N240, N239, A2 | |
| 2 | Lisboa 2021: 555 euros, a mais alta dos seis | 555 | N245–N250 | |
| 2 | país: de 14% para 22% do salário médio | 13,7%; 22,2% | N51, N52 | Arred. |
| 2 | Lisboa: de 9% para 23% do salário médio | 8,6%; 23,0% | N53, N54 | Arred. |
| 2 | a maior mudança é a de Lisboa | +14,4 pontos, contra +5,6 a +8,8 nos outros | N51–N62 | Calc. |
| 2 | «a renda de cada inquilino duplicou? Não necessariamente» | +98,8% é a média de casas diferentes | N192, E4 | |
| HeroCounter | 65%; 487 e 223 euros de 2025 | 64,9%; 487; 223 | N80, N251, N252 | em vez dos 413 e 189 nominais (N81, N82) |
| 2 | país 2017–2025, contratos novos: entre 65% e 70%, contra 22% | +64,6% a +69,5%; +21,8% | N269, N281 | Arred.; Est. |
| 3 | 2025: 61% Lisboa, 55% Porto, 39% a 47% nos outros | 61,0; 55,1; 39,3 a 46,9 | N299–N304 | Arred.; Est. |
| 2 | salário médio, 2017: 24% no país, 37% em Lisboa | 24,0%; 36,8% | N383, N384 | Acertado para a Metodologia 2026, ligação em 2020 |
| 2 | salário médio, 2025: 33% no país, 45% em Lisboa | 33,5%; 45,2% | N305, N306 | Arred. (33,45 → 33); Est. |
| 3 | subiu nos seis desde 2021 | 2021 contra 2025 | N172, N174, N176, N178, N180, N182, N299–N304 | Est. |
| 3 | Lisboa e Porto quase não mexem desde 2023 | 62,7 → 61,0; 54,9 → 55,1 | N216, N217, N300, N301 | Est. |
| 3 | +5,7%, a subida do país | +5,7% | N224 | |
| HeroCounter | «desde 2012» | épocas 2012–2016 e 2017–2021 do Censo 2021 | N80 | |
| 4 | «Sim, nos dois retratos… nos seis locais» | sobe nos seis, nos dois | N51–N62; N305–N310, N341–N346 | |
| Caixa em `casa-em-anos-de-salario` | 61% em Lisboa, 2025 | 61,0% | N300 | Arred.; Est. |
| Resumo | 14% → 22%; 9% → 23%; 33%; 45%; mediano: 44% no país, 61% em Lisboa | ver acima; 44,4%; 61,0% | N51–N54, N305, N306, N299, N300 | Est. |

## Gráficos

| Gráfico | Valores | ID |
|---|---|---|
| G1, reais | renda mediana de todos os contratos (às dezenas) e contrato novo de 70 m² | N347–N364, N287–N298; restantes anos em `peso-contrato-novo-70m2.csv` |
| G1, inferência 2022–2025 | mediana e desvio por local, iguais nas duas vistas | N365–N370, **inferência nossa** |
| G1, nominais | renda mediana; contrato novo | `stock-renda-mediana-censos.csv`; `peso-contrato-novo-70m2.csv` |
| G2, Todos os contratos | peso da renda média no salário médio, 2001 e 2021 (2011 no CSV) | N51–N62 |
| G2, Contratos novos | % do salário médio, 2017 e 2025 | N341–N346; N305–N310; restantes anos em `peso-contrato-novo-70m2.csv` |
| G2, Valores (€) | renda média e inferência; contrato novo; salário médio real × 14 ÷ 12 | N239–N250, N311–N316; N293–N298; Calc. de `salarios-por-local.csv` |
| G5 | % do salário em 2021 e 2025; renda de 70 m² | N172–N182 (2021), N218–N223, N299–N310, N293–N298 |

## Método

| Como aparece | ID |
|---|---|
| mediana: escalão de 2021, erros dos dois testes e margens | N349, N365–N382 |
| 39% em vez de 42% no país; 65% em vez de 75% em Lisboa (nominal) | N210, N211 |
| 14% (titulares ativos, 1981) | N26 |
| peso de 2017: de 23% para 24% no país, 37% em Lisboa; com a diferença de 2024, 25% e 37% | N341, N342, N383, N384 |
| Metodologia 2026: 6% acima no país, 2% em Lisboa (2024) | N141, N142 |
| ligar em 2024: país +65%, Braga +75%, Lisboa +42%; diferença máxima de 9,3 pontos (Faro) | N269–N274 |
| 1 604 e 1 696 euros; +5,7% | N224 |
| erro do salário de 2025: 0,9% e 4,1% (médio); 1,5% e 3,0% (mediano) | N225, N226 |
| +5,6% em `casa-em-anos-de-salario` | ressalva «Salário de 2025» |
| inferência: parte nova no país 43% | N323 |
| teste 2011→2021: −7% a +2% (índice: −30% a −6%); 2001→2011: −20% a −2% | N329–N334; N335–N340 |
| margens: país 11%, Lisboa 20%, Porto 16% | N311, N312, N313 |
| erro do salário de 2001: 0,9% em média, 3,0% no máximo | N190 |
