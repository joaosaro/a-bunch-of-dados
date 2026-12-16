# Mapa de números: campeonatos-nacionais — versão 8

Cada número do `rascunho.md` (v8, 2026-12-16) e dos gráficos, com o ID do `dossier.md`. Na página, os valores vêm de `championships-data.ts` (gerado) e das contas em `article-data.ts` e `lib/campeonatos/campeonatos.ts`; `campeonatos.test.ts` compara-os com os CSV.

**Arred.** = arredondado do valor do dossier (mesma unidade, período e base). **Calc.** = conta simples com números do dossier.

## Artigo

| Onde | Como aparece | Valor no dossier | ID | Nota |
|---|---|---|---|---|
| Subtítulo | 92 campeonatos desde 1934/35 | 92; 1934/35–2025/26 | N1 | |
| 1 | «sempre repartiram os campeonatos entre si» | crença | E1 | prova indireta: dita como intuição, sem a atribuir a ninguém |
| HeroCounter | 90 dos 92 | 90 de 92 | N7, N1 | |
| HeroCounter | Belenenses (1945/46), Boavista (2000/01) | 1 e 1 | N5, N6 | |
| 1 | Sporting: 8 dos 11, 1943/44 a 1953/54 | 8 em 11 | N8 | |
| 1 | Benfica: 14 dos 18, 1959/60 a 1976/77; os outros quatro do Sporting | 14 em 18; outros 4: Sporting | N9 | |
| 1 | FC Porto: 20 dos 29, 1984/85 a 2012/13 | 20 em 29 | N10 | |
| 1 | três eras, 58 das 92 épocas | 58 | N11 | |
| 1 | 7 títulos em 10 épocas seguidas | regra | N22 | escolha nossa, dito no parágrafo |
| 1 | a era alarga-se se a percentagem, arredondada, não baixar; sem isso, a do FC Porto começaria em 1987/88, com 18 em 26 | 69,2% e 69,0%; só muda essa era | N82, N83 | nasceu do caso do FC Porto, dito no texto |
| 1 | 11 vezes três ou mais seguidos; cinco só o FC Porto, 1994/95 a 1998/99 | 11 (7 tri, 3 tetra, 1 penta) | N20 | datas em `mini-ciclos.csv` |
| 1 | grossura: 4 no início da era do Sporting (1943/44), 6 em 1940/41, do Benfica, sem dono | 4; 6 | N78, N79 | |
| 1 | 1954/55 a 1958/59: quatro das cinco épocas com os mesmos pontos, a outra com mais um | 0, 0, 1, 0, 0 | N29, N15, A3 | |
| 1 | desde 2013/14: Benfica 6, FC Porto 4, Sporting 3; 13 épocas, o mais longo sem dono | 13; 6, 4, 3 | N17, N14–N16, A2 | |
| 1 | 2017/18 a 2023/24: o campeão mudou sete épocas seguidas, a série mais longa | 7 | N19 | |
| 1 | acabou em 2024/25, quando o Sporting, campeão em 2023/24, voltou a ganhar | — | N19, `campeoes-por-epoca.csv` | |
| 2 | com 5 a 8 em 10: Benfica cobre 1959/60–1976/77; FC Porto cobre 1989/90–1998/99 e 2002/03–2012/13 | secção 5, «O que é robusto» | N21–N23 | vale também nas outras quatro regras |
| 2 | com 9 ninguém tem era; nunca um clube ganhou tanto em 10 épocas | máximo 8 | N85 | |
| 2 | com 8 em 10, o Sporting fica sem era | — | N23 | |
| 2 | 6 em 10: Benfica de 2009/10 a 2022/23, a começar dentro da do FC Porto; com 7 e 8, ninguém desde 2013/14 | 7/14 | N21–N23, A2 | |
| 2 | Campeonato de Portugal, 1922 a 1938; o Sporting reclama os que ganhou; nenhuma das três eras muda | 0 eras alteradas | N28, E2, F7 | |
| 3 | derrotas: 7,9%, a parte mais baixa de todos os períodos | 91 em 1158 | N97 | |
| 3 | de 1943/44 a 2012/13, entre 67,7% e 73,1%, conforme o período; «à volta dos 70%» | 71,0; 67,9; 69,4; 73,1; 67,7 | N87–N91 | |
| 3 | 78,7% desde 2013/14 | 78,7 | N74 | |
| 3 | 81,8% em 1962/63 | 81,8 | N93 | a mais alta entre 1943/44 e 2012/13 |
| 3 | 77,7% nos primeiros campeonatos, com 8 a 12 clubes | 77,7 | N86 | |
| 3 | Belenenses nos três primeiros em 5 das 9 épocas | 5 em 9 | N95 | |
| 4 | 10 anos em 1960: 14 em 18; em 1985: 20 em 29 | secção 6, «Quem nasceu quando» | N9, N10 | exemplo por situação, sem personagem |
| Resumo | as três eras; 7 em 10; 78,7% e 69,1% | idem | N8–N10, N22, N74, N92 | |

## Gráficos

| Gráfico | Dados | ID |
|---|---|---|
| G1, cobra | campeões, períodos, mini-ciclos e contagem de títulos | N1–N6, N8–N10, N14–N17, N20 |
| G1, grossura e dica | títulos do clube mais ganhador nas 10 épocas à volta, de 4 a 8 | N78 |
| G1, chegadas e explicações | datas, épocas contadas, títulos, com quem e antes | N30, N32, N36, N38, N40–N42, N48, N49; tabela das chegadas |
| G1, dica | pontos de avanço e segundo classificado | `campeoes-por-epoca.csv`; ressalvas de 1944/45 e 2007/08 |
| G2, régua | eras com 5 a 9 títulos em 10 épocas (datas e contagens em `robustez-das-eras.csv`); o que muda em cada regra é calculado dessas eras | N21–N23, N8–N10 |
| G3, três grandes | por época e nos sete períodos; entre 8 e 20 clubes | N74, N75, N77, N86–N91, `tres-grandes-contra-os-outros.csv`, `tres-grandes-por-periodo.csv` |
| Imagem de partilha | 38, 31 e 21 títulos, acumulados | N2–N4 |

## Separadores

| Onde | Como aparece | ID |
|---|---|---|
| Dados, campeões | 2 pontos por vitória até 1994/95, 3 depois; 1944/45; 6 pontos em 2007/08 | secção 5 |
| Dados, mudança de Amorim | dez jogadores da Academia, 10 768 minutos até à 32.ª jornada | N51 |
| Dados, chegadas | todas as contas | N30–N49, N64–N67 |
| Dados e Método | épocas a mais: 0, 1, 2 e 3 | N80, N81 |
| Dados e Método | Camacho, Guttmann no FC Porto, Szabo e Cândido de fora | secção 5 |
| Dados e Método, outras regras | nove regras: as cinco da régua e 5 e 6 em 8, 8 e 9 em 12 | N21–N27, N84, N85 |
| Dados, eras e períodos | sem o alargamento: 1987/88 a 2012/13, 18 em 26 | N82 |
| Método | segundo passo: 18 em 26, 69,2%; 20 em 29, 69,0%; nas outras eras, qualquer extensão baixa a percentagem | N82, N83 |
| Método | grossura: de 4 a 8; as épocas em que não coincide com as eras | N78, N79 |
| Método | entre 8 e 20 clubes; 318 jogos no primeiro período | N77, N86 |
| Método | 10 épocas seguidas: 72,9% no máximo de 1943/44 a 2012/13, 78,8% nas últimas | N94, N72 |
| Método | 4 das 70 épocas acima do período atual | N93 |
| Dados e Método | 83,3% no primeiro período sem os jogos contra o Belenenses (220 em 264) | N95 |
| Método | AG da FPF, junho de 2022 | secção 5, F6, F7 |
