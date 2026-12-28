# Dossier: o formato das ligas europeias de futebol
formato: dossier v1 · temas: desporto · preparado em: 2026-12-28 · por: analista-dados

## 1. Pergunta do leitor
Os campeonatos europeus são todos como o nosso, com 18 clubes e duas voltas? E era assim há dez anos?

Âmbito: a liga principal masculina de 38 países europeus escolhidos pelo editor, em 2016/17 e em 2026/27. Nas sete ligas de ano civil (Irlanda, Noruega, Suécia, Finlândia, Estónia, Letónia e Lituânia) comparamos 2016 com 2026. A época de 2026/27 está em curso: conta o que está previsto. As ligas de 2026 já acabaram.

O editor deixou de fora os países com menos de um milhão de habitantes. Dos 41 da lista anterior, são só três: Luxemburgo (690 959), Islândia (394 324) e Montenegro (622 902), a 1 de janeiro de 2026 ([Eurostat](https://ec.europa.eu/eurostat/databrowser/view/tps00001/default/table?lang=en)). Nenhum dos 38 está perto do limite: o menos populoso é a Estónia, com 1 360 745.

Ângulos alternativos: a série completa das 11 épocas (pauta, B; ficou recolhida em `historico.csv`, porque foi preciso para apanhar as mudanças que se anulam); o que mudaria em Portugal com outro formato (pauta, C; não investigado).

### As três categorias
A regra é uma só: **como se decide o campeão**. Aplica-se igual a todos os países e às duas épocas.

| Categoria | Sigla nas tabelas | Regra |
|---|---|---|
| **Duas voltas** | 2V | Todos contra todos, em casa e fora. Quem fica em primeiro é campeão. |
| **Três ou quatro voltas** | 3-4V | O mesmo, mas cada par de clubes joga três ou quatro vezes. Sem divisão. |
| **Fase regular e fase final** | FF | Depois da fase regular, os primeiros jogam entre si uma segunda fase, e é ela que decide o título. O número de voltas antes da divisão não conta. |

Os play-offs só para lugares europeus, permanência ou descida não mudam a categoria: estão numa coluna à parte.

**Casos de fronteira:**
- **Escócia, Irlanda do Norte, Suíça, Albânia e Moldávia** jogam três voltas e depois dividem-se. Ficam em «fase final», porque o título se decide depois da divisão.
- **Grécia 2016/17:** havia um play-off entre o 2.º e o 5.º, só para as provas europeias. O campeão estava decidido ao fim de 30 jornadas. Fica em «duas voltas».
- **Países Baixos:** tem play-off europeu, mas o campeão sai das 34 jornadas. Fica em «duas voltas».
- **Lituânia 2016:** quatro voltas e, depois, só os seis primeiros jogam mais uma. Fica em «fase final».
- **Albânia 2023/24 a 2025/26** (só no histórico): quatro voltas e uma «Final 4», a eliminar nas duas primeiras épocas e em grupo na última. Fica em «fase final».
- **Moldávia 2016/17:** dois clubes acabaram iguais em pontos e jogaram um desempate. Fica em «três ou quatro voltas»: o desempate não é uma fase prevista para todos os anos.

## 2. Equívocos
| ID | Crença comum | Prova de que é comum | Veredito | Números | Nota |
|---|---|---|---|---|---|
| E1 | «Duas voltas, todos contra todos, é a regra na Europa.» | A própria [Bundesliga](https://www.bundesliga.com/en/faq/what-are-the-rules-and-regulations-of-soccer/how-is-european-soccer-structured-with-leagues-and-cup-competitions-10568) escreve que «the most common format consists of each team playing the other twice». Em português, a [Flashscore](https://www.flashscore.pt/noticias/liga-portugal-formato-e-criterios-de-classificacao/YasGteoI/) diz que Portugal é diferente de «alguns campeonatos europeus» com grupos depois da fase regular. Não encontrámos sondagem. | **Falso** neste universo | N1–N8 | Em 13 de 38 ligas joga-se a duas voltas. O formato mais comum é o da fase final, com 15. Mas a crença vale para as ligas que mais se veem: Inglaterra, Espanha, Itália, Alemanha e França jogam todas a duas voltas. |
| E2 | «Uma liga com 18 clubes é grande demais para Portugal.» | Em 2021, a Liga anunciou uma proposta para passar a 16 clubes ([ECO](https://eco.sapo.pt/2021/04/07/clubes-estudam-reducao-da-i-liga-para-16-equipas-na-epoca-2022-23/)) e o presidente da FPF admitiu a redução, por haver jogos a mais ([Observador](https://observador.pt/2021/02/25/fernando-gomes-admite-reduzir-numero-de-clubes-da-1a-liga-e-reformular-tacas-os-cenarios-estao-todos-em-aberto/)). | **Incompleto** | N20–N24, N28 | Portugal é mesmo o país com menos habitantes entre os dez com 18 ou mais clubes. Mas a Bélgica, quase do mesmo tamanho, acaba de passar para 18, e em 19 das 38 ligas o campeão faz mais jogos do que o português. Se é «demais» é uma opinião: os dados não respondem. |

Terceira crença, da pauta («os formatos quase não mudam»): não encontrámos prova de que alguém o diga, por isso não entra. O contrário está documentado em A2.

## 3. Achados
- **A1 (principal):** O nosso formato não é a regra. Em 2026/27, só 13 das 38 ligas decidem o campeão em duas voltas. Em 15, os primeiros jogam uma fase final; em 10, há três ou quatro voltas. Há dez anos já era assim: 12, 12 e 14. Números: N1–N8.
- **A2:** Em dez anos, 21 das 38 ligas mudaram de tamanho ou de formato, e não foram todas no mesmo sentido. Oito passaram a ter fase final (Áustria, Suíça, Eslováquia, Finlândia, Albânia, Moldávia, Chéquia e Grécia) e cinco largaram-na (Bélgica, Polónia, Ucrânia, Lituânia e Bósnia e Herzegovina). Números: N9–N15, N16.
- **A3:** Portugal não mudou, mas ganhou companhia. As ligas com 18 clubes e duas voltas eram 4 (Portugal, Países Baixos, Alemanha e Turquia) e são 7, com a França, a Bélgica e a Polónia. Das sete, Portugal é o país com menos habitantes. Números: N20–N24.
- **Secundário, útil para explicar o mapa:** o tamanho da liga anda a par do formato. Nas duas épocas, todas as ligas com 18 ou 20 clubes jogam a duas voltas e nenhuma com 14 ou menos o faz. Só nas de 16 há dos dois casos. A conta ajuda a perceber: com 12 clubes, duas voltas dão 22 jogos; com 18, dão 34. Números: N25–N28.

**Sobre os três achados e o mapa:** A1 e A3 leem-se no mesmo mapa, com o botão das duas épocas. A2 lê-se ao tocar em cada país. Não são precisos três gráficos.

**O que os dados não permitem dizer:**
- Que o tamanho do país causa o número de clubes ou o formato. Portugal, Bélgica, Suécia, Chéquia, Grécia, Áustria, Suíça e Hungria têm todos entre 9 e 12 milhões de habitantes e, juntos, usam as três categorias, com 12 a 18 clubes (N24).
- Que um formato é melhor, mais justo ou mais competitivo. Não medimos nada disso.
- Porque é que cada liga mudou. Os comunicados dão razões (jogos mais interessantes, preparação para a Europa, receitas), mas não as investigámos.
- Que há uma tendência. A fase final chegou a 16 ligas em quatro das onze épocas e está agora em 15; as duas voltas variaram entre 10 e 14 (N17, N18).
- O que se passa «na Europa» toda. São 38 ligas de um universo escolhido: ficam de fora, entre outros, Rússia, Bielorrússia, Chipre, Malta, Israel e o Cáucaso. Escrever sempre «nas 38 ligas» ou «nos 38 países».
- Que uma mudança é recente só porque aparece em 2026/27. A primeira época de cada modelo está em N101–N138 e em `mudancas.csv`.

## 4. Números
Consulta de todos: 2026-12-28. Estado: as épocas até 2025/26 e as ligas de 2026 são definitivas; 2026/27 é o previsto no início da época. **S** = contagem de `scripts/build-ligas-europeias.py` sobre N101–N138, com as fontes de cada linha. Os CSV estão em `apps/web/public/data/ligas-europeias/`.

| ID | Valor | Unidade | O que mede | Período | Base | Fonte | Consulta | Estado |
|---|---|---|---|---|---|---|---|---|
| N1 | 38 | ligas | Universo: ligas principais masculinas | 2016/17 e 2026/27 | contagem | pauta, «Escolha do editor» | 2026-12-28 | definitivo |
| N2 | 12 | ligas | Duas voltas | 2016/17 | de 38 | S, `contagens.csv` | 2026-12-28 | definitivo |
| N3 | 14 | ligas | Três ou quatro voltas | 2016/17 | de 38 | S | 2026-12-28 | definitivo |
| N4 | 12 | ligas | Fase regular e fase final | 2016/17 | de 38 | S | 2026-12-28 | definitivo |
| N5 | 13 | ligas | Duas voltas | 2026/27 | de 38 (34%) | S | 2026-12-28 | em curso |
| N6 | 10 | ligas | Três ou quatro voltas | 2026/27 | de 38 | S | 2026-12-28 | em curso |
| N7 | 15 | ligas | Fase regular e fase final | 2026/27 | de 38 | S | 2026-12-28 | em curso |
| N8 | 25 | ligas | Não usam as duas voltas: N6 + N7 | 2026/27 | de 38 | S | 2026-12-28 | em curso |
| N9 | 21 | ligas | Mudaram de número de clubes, de categoria ou das duas coisas | 2016/17 contra 2026/27 | de 38 | S, `mudancas.csv` | 2026-12-28 | definitivo |
| N10 | 17 | ligas | Iguais nas duas épocas, em clubes e em categoria | idem | de 38 | S | 2026-12-28 | definitivo |
| N11 | 8 | ligas | Mudaram só o número de clubes: França, País de Gales, Irlanda, Dinamarca, Letónia, Sérvia, Kosovo, Roménia | idem | de 38 | S | 2026-12-28 | definitivo |
| N12 | 4 | ligas | Mudaram só o formato: Finlândia, Chéquia, Eslováquia, Albânia | idem | de 38 | S | 2026-12-28 | definitivo |
| N13 | 9 | ligas | Mudaram as duas coisas: Bélgica, Lituânia, Áustria, Suíça, Polónia, Grécia, Bósnia e Herzegovina, Moldávia, Ucrânia | idem | de 38 | S | 2026-12-28 | definitivo |
| N14 | 9 | ligas | Têm mais clubes: País de Gales e Ucrânia (+4); Bélgica, Letónia, Lituânia, Áustria, Suíça, Polónia e Roménia (+2) | idem | de 38 | S | 2026-12-28 | definitivo |
| N15 | 8 | ligas | Têm menos clubes: Moldávia (−3); França, Irlanda, Dinamarca, Grécia, Bósnia e Herzegovina, Sérvia e Kosovo (−2). No total, 523 clubes passaram a 528 | idem | de 38 | S | 2026-12-28 | definitivo |
| N16 | 8 e 5 | ligas | Passaram a ter fase final (6 vindas das três ou quatro voltas, 2 das duas voltas) e largaram-na (3 para duas voltas, 2 para quatro voltas) | idem | 13 trocas de categoria | S | 2026-12-28 | definitivo |
| N17 | 12 a 16 | ligas | Fase final, mínimo e máximo por época; 16 em 2019/20, 2023/24, 2024/25 e 2025/26 | 2016/17–2026/27 | de 38, formato previsto | S, `historico.csv` | 2026-12-28 | definitivo |
| N18 | 10 a 14 | ligas | Duas voltas, mínimo e máximo por época; 10 em 2019/20, 14 em 2020/21, quando a Chéquia, a Sérvia, a Polónia e a Ucrânia passaram a duas voltas (as duas primeiras só nessa época) | 2016/17–2026/27 | de 38, formato previsto | S, `historico.csv` | 2026-12-28 | definitivo |
| N19 | 13 | ligas | Sem mudança de clubes nem de categoria em nenhuma das 11 épocas: Portugal, Espanha, Países Baixos, Inglaterra, Escócia, Irlanda do Norte, Noruega, Suécia, Alemanha, Hungria, Eslovénia, Itália, Croácia | 2016/17–2026/27 | de 38 | S, `historico.csv` | 2026-12-28 | definitivo |
| N20 | 4 | ligas | 18 clubes e duas voltas: Portugal, Países Baixos, Alemanha, Turquia | 2016/17 | de 38 | S | 2026-12-28 | definitivo |
| N21 | 7 | ligas | 18 clubes e duas voltas: N20 mais França, Bélgica e Polónia. Não há ligas de 18 com outro formato | 2026/27 | de 38 | S | 2026-12-28 | em curso |
| N22 | 10 | países | Ligas com 18 ou mais clubes: as sete de N21 e Espanha, Inglaterra e Itália, com 20. O menos populoso é Portugal (11 424 031), logo antes da Bélgica (11 955 308) | 2026/27; população de 2026 | de 38 | S, `populacao.csv`; Eurostat | 2026-12-28 | Bélgica: provisório |
| N23 | 634 668 | habitantes por clube | Portugal: 11 424 031 / 18. É a 21.ª liga a contar da que tem menos habitantes por clube; a mediana das 38 é 526 595 | população a 1 jan. 2026, clubes de 2026/27 | de 38 | S, `populacao.csv` | 2026-12-28 | definitivo |
| N24 | 634 668 a 790 702 | habitantes por clube | Os oito países entre 9 e 12 milhões de habitantes, do menor para o maior: Portugal (18 clubes, 2V), Suécia (16, 2V), Bélgica (18, 2V), Chéquia (16, FF), Grécia (14, FF), Suíça (12, FF), Áustria (12, FF), Hungria (12, 3-4V) | idem | 8 países | S, `populacao.csv` | 2026-12-28 | Bélgica, Suíça e Grécia: provisório |
| N25 | 8 em 8 e 10 em 10 | ligas | Com 18 ou mais clubes, jogam a duas voltas | 2016/17 e 2026/27 | ligas com 18 ou mais | S | 2026-12-28 | definitivo |
| N26 | 0 em 23 e 0 em 22 | ligas | Com 14 clubes ou menos, jogam a duas voltas | 2016/17 e 2026/27 | ligas com 14 ou menos | S | 2026-12-28 | definitivo |
| N27 | 4 em 7 e 3 em 6 | ligas | Com 16 clubes, jogam a duas voltas; as outras têm fase final | 2016/17 e 2026/27 | ligas com 16 | S | 2026-12-28 | definitivo |
| N28 | 34 | jogos | Por clube na liga portuguesa. O campeão joga mais do que isso em 19 das 38 ligas (o máximo é 40, na Roménia), o mesmo em 7 e menos em 12, com a Grécia, onde faz 32 e só o grupo da permanência chega aos 36 (o mínimo é 30, na Noruega, na Suécia e na Ucrânia) | 2026/27 | jogos previstos, sem play-offs à parte | S, `ligas-por-epoca.csv` | 2026-12-28 | em curso |
| N29 | 4 e 3 | ligas | Cortam a metade os pontos da fase regular no grupo do título: Bélgica, Polónia, Sérvia e Roménia; agora Albânia, Roménia e Moldávia | 2016/17 e 2026/27 | ligas com fase final (12 e 15) | S | 2026-12-28 | em curso |
| N30 | 4 | ligas | Iguais nas duas épocas, mas mudaram pelo meio: Turquia (18 → 21 → 20 → 19 → 20 → 19 → 18), Bulgária (14 → 16 → 14), Macedónia do Norte (10 clubes e quatro voltas → 12 e três → 10 e quatro), Estónia (fase final só em 2020 e 2021) | 2016/17–2026/27 | incluídas nas 17 de N10 | S, `historico.csv` | 2026-12-28 | definitivo |

### Tabela por país
Cada linha: clubes · categoria · jogos por clube (mínimo–máximo, sem play-offs à parte). «Desde»: primeira época do modelo atual (clubes e categoria juntos); «—» se não mudou desde 2016/17 ou antes. População: Eurostat, 1 de janeiro de 2026, exceto os casos da secção 5. «Hab./clube»: valor e posição, a contar da liga com menos. Confiança: a da época de 2026/27.

| ID | País | 2016/17 | 2026/27 | Mudou | Desde | População | Hab./clube | Fonte 2016/17 | Fonte 2026/27 | Confiança |
|---|---|---|---|---|---|---|---|---|---|---|
| N101 | Portugal | 18 · 2V · 34 | 18 · 2V · 34 | nada | — | 11 424 031 | 634 668 (21.º) | [RSSSF](https://rsssf.org/tablesp/port2017.html) | [Flashscore (formato); football-data.co.uk (18 clubes)](https://www.flashscore.pt/noticias/liga-portugal-formato-e-criterios-de-classificacao/YasGteoI/) | alta |
| N102 | Espanha | 20 · 2V · 38 | 20 · 2V · 38 | nada | — | 49 590 099 | 2 479 505 (33.º) | [RSSSF](https://rsssf.org/tabless/span2017.html) | [LaLiga (calendário); football-data.co.uk (20 clubes)](https://www.laliga.com/noticias/ya-se-conoce-el-calendario-al-completo-de-laliga-ea-sports-2026-27) | alta |
| N103 | França | 20 · 2V · 38 | 18 · 2V · 34 | clubes | 2023/24 | 69 112 309 | 3 839 573 (36.º) | [RSSSF](https://rsssf.org/tablesf/fran2017.html) | [Ligue 1 (34.ª e última jornada); football-data.co.uk (18 clubes)](https://ligue1.com/fr/articles/l1_article_5284-ligue-1-mc-donald-s-le-calendrier-de-la-saison-26-27) | alta |
| N104 | Bélgica | 16 · FF · 30–40 | 18 · 2V · 34 | ambos | 2026/27 | 11 955 308 | 664 184 (23.º) | [RSSSF](https://rsssf.org/tablesb/belg2017.html) | [Sporza (reforma aprovada); football-data.co.uk (18 clubes)](https://sporza.be/nl/2025/06/16/competitiehervorming-eindelijk-goedgekeurd-maar-echte-strijd-barst-straks-wellicht-pas-los~1750085737752/) | alta |
| N105 | Países Baixos | 18 · 2V · 34 | 18 · 2V · 34 | nada | — | 18 130 208 | 1 007 234 (29.º) | [RSSSF](https://rsssf.org/tablesn/ned2017.html) | [KNVB (calendário, 34 jornadas); football-data.co.uk (18 clubes)](https://www.knvb.nl/downloads/bestand/30062/definitiefcompetitieprogrammavriendenloterijeredivisie) | alta |
| N106 | Inglaterra | 20 · 2V · 38 | 20 · 2V · 38 | nada | — | 58 834 800 | 2 941 740 (34.º) | [RSSSF](https://rsssf.org/tablese/eng2017.html) | [Premier League](https://www.premierleague.com/en/news/4324541) | alta |
| N107 | Escócia | 12 · FF · 38 | 12 · FF · 38 | nada | — | 5 545 500 | 462 125 (16.º) | [RSSSF](https://rsssf.org/tabless/scot2017.html) | [SPFL (33.ª e 38.ª jornadas); football-data.co.uk (12 clubes); RSSSF 2025/26 (divisão)](https://spfl.co.uk/news/key-dates-for-202627) | alta |
| N108 | País de Gales | 12 · FF · 32 | 16 · FF · 33–35 | clubes | 2026/27 | 3 175 200 | 198 450 (6.º) | [RSSSF](https://rsssf.org/tablesw/wal2017.html) | [Federação de Gales (FAW)](https://faw.cymru/cymru-leagues/news/the-new-structure-how-the-novira-cymru-premier-will-work/) | alta |
| N109 | Irlanda do Norte | 12 · FF · 38 | 12 · FF · 38 | nada | — | 1 928 400 | 160 700 (3.º) | [RSSSF](https://rsssf.org/tablesn/nil2017.html) | [Glentoran (calendário: 33 jornadas, divisão e mais 5); 12 clubes no calendário do Soccerway](https://www.glentoran.com/news/2026-27-boylesports-premiership-fixtures-released/) | média |
| N110 | Irlanda (ano civil) | 12 · 3-4V · 33 | 10 · 3-4V · 36 | clubes | 2018 | 5 510 565 | 551 056 (20.º) | [RSSSF](https://rsssf.org/tablesi/ier2016.html) | [football-data.co.uk (resultados da época completa)](https://www.football-data.co.uk/ireland.php) | alta |
| N111 | Noruega (ano civil) | 16 · 2V · 30 | 16 · 2V · 30 | nada | — | 5 627 400 | 351 712 (12.º) | [RSSSF](https://rsssf.org/tablesn/noo2016.html) | [football-data.co.uk (resultados da época completa)](https://www.football-data.co.uk/norway.php) | alta |
| N112 | Suécia (ano civil) | 16 · 2V · 30 | 16 · 2V · 30 | nada | — | 10 605 529 | 662 846 (22.º) | [RSSSF](https://rsssf.org/tablesz/zwed2016.html) | [RSSSF; football-data.co.uk (resultados da época completa)](https://rsssf.org/tablesz/zwed2026.html) | alta |
| N113 | Dinamarca | 14 · FF · 32–36 | 12 · FF · 32 | clubes | 2020/21 | 6 025 603 | 502 134 (19.º) | [RSSSF](https://rsssf.org/tablesd/den2017.html) | [Superliga (jornadas 1–22, fase regular; 23–32, fase final); football-data.co.uk (12 clubes)](https://cms.superliga.dk/media/amockaym/datoplan-efter%C3%A5r-2026.pdf) | alta |
| N114 | Finlândia (ano civil) | 12 · 3-4V · 33 | 12 · FF · 27–32 | formato | 2019 | 5 652 881 | 471 073 (18.º) | [RSSSF](https://rsssf.org/tablesf/fin2016.html) | [football-data.co.uk (resultados da época completa); Flashscore (formato)](https://www.flashscore.com/news/soccer-veikkausliiga-veikkausliiga-2026-season-preview-kups-title-again-or-can-hjk-bounce-back/OSSLRfPG) | alta |
| N115 | Estónia (ano civil) | 10 · 3-4V · 36 | 10 · 3-4V · 36 | nada | 2022 | 1 360 745 | 136 074 (1.º) | [RSSSF](https://rsssf.org/tablese/est2016.html) | [RSSSF](https://rsssf.org/tablese/est2026.html) | alta |
| N116 | Letónia (ano civil) | 8 · 3-4V · 28 | 10 · 3-4V · 36 | clubes | 2022 | 1 845 096 | 184 510 (5.º) | [RSSSF](https://rsssf.org/tablesl/let2016.html) | [RSSSF](https://rsssf.org/tablesl/let2026.html) | alta |
| N117 | Lituânia (ano civil) | 8 · FF · 28–33 | 10 · 3-4V · 36 | ambos | 2021 | 2 887 592 | 288 759 (9.º) | [RSSSF](https://rsssf.org/tablesl/lito2016.html) | [Federação da Lituânia (regulamento); RSSSF](https://toplyga.lt/uploads/files/2026-sezono-TOPLYGA-cempionato-varzybu-nuostatai.pdf) | alta |
| N118 | Alemanha | 18 · 2V · 34 | 18 · 2V · 34 | nada | — | 83 467 117 | 4 637 062 (37.º) | [RSSSF](https://rsssf.org/tablesd/duit2017.html) | [Bundesliga (34.ª jornada); football-data.co.uk (18 clubes)](https://www.bundesliga.com/de/bundesliga/news/rahmenterminkalender-saison-start-termine-daten-spieltage-winterpause-22043) | alta |
| N119 | Áustria | 10 · 3-4V · 36 | 12 · FF · 32 | ambos | 2018/19 | 9 215 956 | 767 996 (27.º) | [RSSSF](https://rsssf.org/tableso/oost2017.html) | [Bundesliga austríaca (regulamento de 2026/27)](https://cdn.bundesliga.at/website_content/2026-06-17/BL1-Spielbetriebsrichtlinien_ab%2001072026.pdf) | alta |
| N120 | Suíça | 10 · 3-4V · 36 | 12 · FF · 38 | ambos | 2023/24 | 9 124 288 | 760 357 (26.º) | [RSSSF](https://rsssf.org/tablesz/zwit2017.html) | [Swiss Football League (33.ª e 38.ª jornadas); football-data.co.uk (12 clubes)](https://sfl.ch/de/articles/die-sfl-prasentiert-den-datenplan-fur-die-saison-202627) | alta |
| N121 | Chéquia | 16 · 2V · 30 | 16 · FF · 35 | formato | 2021/22 | 10 915 839 | 682 240 (24.º) | [RSSSF](https://rsssf.org/tablest/tsje2017.html) | [ČTK/České noviny (30 jornadas e fase final de cinco); RSSSF 2025/26 (grupos)](https://www.ceskenoviny.cz/zpravy/2841606) | alta |
| N122 | Eslováquia | 12 · 3-4V · 33 | 12 · FF · 32 | formato | 2017/18 | 5 409 407 | 450 784 (14.º) | [RSSSF](https://rsssf.org/tabless/slow2017.html) | [Niké liga (modelo sem mudanças em 2026/27); RSSSF 2025/26 (grupos e pontos)](https://www.nikeliga.sk/clanok/4505-novy-rocnik-nike-ligy-2026-2027-odstartuje-na-konci-jula) | alta |
| N123 | Polónia | 16 · FF · 37 | 18 · 2V · 34 | ambos | 2021/22 | 36 332 765 | 2 018 487 (32.º) | [RSSSF](https://rsssf.org/tablesp/pol2017.html) | [Eska (calendário, 34 jornadas); football-data.co.uk (18 clubes)](https://www.eska.pl/news/sport/znamy-pelny-terminarz-ekstraklasy-na-sezon-202627-wielkie-hity-i-historyczny-jubileusz-aa-YCKn-DrVa-1PDt.html) | alta |
| N124 | Hungria | 12 · 3-4V · 33 | 12 · 3-4V · 33 | nada | — | 9 488 428 | 790 702 (28.º) | [RSSSF](https://rsssf.org/tablesh/hong2017.html) | [Federação da Hungria (MLSZ, regulamento de 2026/27)](https://dokumentumtar.mlsz.hu/file/dokumentumtar/4750/file/2026-2027--evi-nb-i--ferfi-felnott-nagypalyas-versenykiiras-2026-04-14.pdf) | alta |
| N125 | Eslovénia | 10 · 3-4V · 36 | 10 · 3-4V · 36 | nada | — | 2 135 107 | 213 511 (7.º) | [RSSSF](https://rsssf.org/tabless/slov2017.html) | [RTV Slovenija (quatro voltas, 36 jogos); Global Sports Archive (10 clubes)](https://www.rtvslo.si/n/788364) | alta |
| N126 | Itália | 20 · 2V · 38 | 20 · 2V · 38 | nada | — | 58 942 828 | 2 947 141 (35.º) | [RSSSF](https://rsssf.org/tablesi/ital2017.html) | [Sky TG24 (calendário da Lega Serie A, 38 jornadas); football-data.co.uk (20 clubes)](https://tg24.sky.it/sport/2026/06/05/sorteggio-calendario-serie-a-2026-2027) | alta |
| N127 | Grécia | 16 · 2V · 30 | 14 · FF · 32–36 | ambos | 2019/20 | 10 366 586 | 740 470 (25.º) | [RSSSF](https://rsssf.org/tablesg/grk2017.html) | [Sport-FM (datas da fase regular, dos play-offs e dos play-outs); football-data.co.uk (14 clubes); RSSSF 2025/26 (grupos e pontos)](https://www.sport-fm.gr/article/podosfairo/superleague1/Stoiximan-Super-League-2026-27-olokliro-to-programma/5136409) | média |
| N128 | Croácia | 10 · 3-4V · 36 | 10 · 3-4V · 36 | nada | — | 3 876 002 | 387 600 (13.º) | [RSSSF](https://rsssf.org/tablesk/kroa2017.html) | [Federação da Croácia (regulamento de 2026/27)](https://hns.family/files/documents/33080/Propozicije%20natjecanja%20SuperSport%20HNL%2026-27.pdf) | alta |
| N129 | Bósnia e Herzegovina | 12 · FF · 32 | 10 · 3-4V · 36 | ambos | 2025/26 | 3 396 134 | 339 613 (11.º) | [RSSSF](https://rsssf.org/tablesb/bih2017.html) | [Federação da Bósnia e Herzegovina (regulamento de 2026/27)](https://www.nfsbih.ba/images/2026-D/Dokumenti_2026/Propozicije_i_kalendar_WWIN_Liga_i_KUP_BiH_2026_27.pdf) | alta |
| N130 | Sérvia | 16 · FF · 37 | 14 · FF · 31–33 | clubes | 2026/27 | 6 532 019 | 466 573 (17.º) | [RSSSF](https://rsssf.org/tabless/serv2017.html) | [SuperLiga da Sérvia (regulamento de 2026/27)](https://www.superliga.rs/wp-content/uploads/2026/06/Propozicije-SLS-26-27.pdf) | alta |
| N131 | Kosovo | 12 · 3-4V · 33 | 10 · 3-4V · 36 | clubes | 2020/21 | 1 582 322 | 158 232 (2.º) | [RSSSF](https://rsssf.org/tablesk/kosovo2017.html) | [Federação do Kosovo (regulamento de 2026/27)](https://minio.linkplus.dev:9000/ffk/PDFs/Rregullore%20e%20Garave%20te%CC%88%20Superlige%CC%88s%20dhe%20Kupe%CC%88s%20se%CC%88%20Kosove%CC%88s%20Edicioni%202026%202027.pdf) | alta |
| N132 | Albânia | 10 · 3-4V · 36 | 10 · FF · 36–37 | formato | 2023/24 | 2 335 930 | 233 593 (8.º) | [RSSSF](https://rsssf.org/tablesa/alba2017.html) | [Federação da Albânia (FSHF)](https://fshf.org/sq/komiteti-ekzekutiv-i-fshf-se-miraton-ndryshimin-e-formatit-te-kampionatit-abissnet-superiore-per-sezonet-2026-2027-2027-2028-dhe-2028-2029/) | alta |
| N133 | Macedónia do Norte | 10 · 3-4V · 36 | 10 · 3-4V · 36 | nada | 2026/27 | 1 819 074 | 181 907 (4.º) | [RSSSF](https://rsssf.org/tablesf/fyrom2017.html) | [Macedonian Football (calendário da federação)](https://macedonianfootball.com/?p=83312) | alta |
| N134 | Roménia | 14 · FF · 36–40 | 16 · FF · 39–40 | clubes | 2020/21 | 19 041 322 | 1 190 083 (30.º) | [RSSSF](https://rsssf.org/tablesr/roem2017.html) | [Flashscore (formato); football-data.co.uk (16 clubes)](https://www.flashscore.ro/stiri/fotbal-superliga-format-play-off-play-out-criterii-de-departajare/rZ4ZSdJl/) | alta |
| N135 | Bulgária | 14 · FF · 32–36 | 14 · FF · 31–32 | nada | 2026/27 | 6 423 207 | 458 800 (15.º) | [RSSSF](https://rsssf.org/tablesb/bulg2017.html) | [Federação da Bulgária (BFS, regulamento de 2026/27)](https://bfu-burgas.bg/wp-content/uploads/2024/08/naredba-za-parvenstva-i-turniri-2026-2027.pdf) | alta |
| N136 | Moldávia | 11 · 3-4V · 30 | 8 · FF · 21–31 | ambos | 2022/23 | 2 365 645 | 295 706 (10.º) | [RSSSF](https://rsssf.org/tablesm/mold2017.html) | [Federação da Moldávia (regulamento de 2026/27); RSSSF](https://fmf.md/cdn/docs/Regulamentul%20Campionatului%20RM%20la%20fotbal%20%28ComEx%2019.06.2026%29.pdf) | alta |
| N137 | Ucrânia | 12 · FF · 32 | 16 · 2V · 30 | ambos | 2021/22 | 28 500 000 | 1 781 250 (31.º) | [RSSSF](https://rsssf.org/tableso/oekr2017.html) | [Federação da Ucrânia (regulamento de 2026/27); RSSSF](https://uaf.ua/storage/documents/01KY221YR02T3ZYSFSNE293CG6.pdf) | alta |
| N138 | Turquia | 18 · 2V · 34 | 18 · 2V · 34 | nada | 2025/26 | 85 664 944 | 4 759 164 (38.º) | [RSSSF](https://rsssf.org/tablest/tur2017.html) | [Habertürk (18 clubes); football-data.co.uk; RSSSF 2025/26 (duas voltas)](https://www.haberturk.com/super-lig-de-statlar-yeni-sezona-hazir-3904791-spor) | alta |

## 5. Ressalvas
**O que é mais frágil**
- **Confirmação de 2026-12-28 (segunda volta).** Das dez ligas que estavam com confiança baixa ou média, oito passaram a alta. Nenhum número de clubes, formato ou total de jogos mudou.
  - **Regulamento de 2026/27 lido:** Kosovo (art. 18.1: 10 clubes; arts. 19 e 20: quatro fases, 36 jornadas), Croácia (arts. 1 e 3: 10 clubes, «9 + 9 + 9 + 9 = 36»), Hungria (pontos 5 e 6: 12 clubes, 3 × 11 jornadas; a versão de 2 de dezembro mantém-no), Sérvia (arts. 20 a 25: 14 clubes, 26 jornadas e grupos de 6 e 8 a uma volta) e Bulgária (arts. 1 e 2: 14 clubes, grupos de 4, 4 e 6; os pontos passam por inteiro).
  - **Sérvia, pontos:** o regulamento ordena a tabela final pelos pontos ganhos e não prevê corte.
  - **Eslováquia:** a liga diz que o modelo da prova não muda; os grupos e os pontos são os de 2025/26 (RSSSF).
  - **Macedónia do Norte:** o calendário da federação, descrito pelo Macedonian Football, tem 10 clubes, quatro voltas e 36 jornadas.
  - **Eslovénia:** a RTV Slovenija diz quatro voltas e 36 jogos por clube; os 10 clubes vêm do Global Sports Archive.
- **Grécia, 2026/27 (média).** A federação aprovou o regulamento a 21 de julho de 2026 ([Sportal](https://www.sportal.gr/podosfairo/article/perasan-apo-tin-epo-oi-prokiryxeis-stoiximan-super-league-kai-superbet-league-2)), mas não o encontrámos. O [Foxbet](https://www.foxbet.gr/308029/play-off-superleague), site de apostas, descreve a época de 2026/27 tal como a temos: grupos de 4, 4 e 6 e pontos cortados a metade só do 5.º ao 8.º.
- **Irlanda do Norte, 2026/27 (média).** O Glentoran, ao anunciar o calendário da liga, fala em 33 jornadas, divisão e mais cinco. Não encontrámos o regulamento.
- As outras 28 já tinham regulamento, liga ou federação, calendário completo ou resultados por trás. Nos casos de Portugal, Bélgica, Polónia, Itália, Turquia e Roménia, o formato foi lido na imprensa e o número de clubes foi contado nos resultados.
- Nenhum valor depende só da Wikipédia.

**Critérios que mudam a leitura**
- **Clubes no início da época.** Três épocas do quadro acabaram com menos: Eslováquia 2016/17 (o Spartak Myjava desistiu; 11 clubes, 30 jogos), Lituânia 2026 (o Riteriai foi excluído; 9 clubes, 32 jogos) e, no histórico, Eslovénia 2025/26 (o Domžale desistiu). A tabela usa o previsto e o CSV regista o que se jogou.
- **Pandemia.** Em 2019/20 e 2020, várias ligas acabaram mais cedo. O histórico usa o formato previsto, quando se sabe. As exceções são a Letónia 2020 (três voltas jogadas) e a Lituânia 2020 (seis clubes; previstas seis voltas, jogadas quatro). Na Estónia, a fase final de 2020 nasceu da interrupção; em 2021 repetiu-se.
- **Mudanças dentro da mesma categoria** não contam como «mudou o formato»: na Irlanda e no Kosovo as voltas passaram de três para quatro; no País de Gales os grupos passaram de 6 e 6 para 6, 4 e 6; na Áustria os pontos deixaram de ser cortados a metade em 2026/27. Dizê-lo no texto quando se falar desses países.
- **Mudanças que se anulam.** Turquia, Bulgária, Macedónia do Norte e Estónia estão iguais nas duas pontas, mas mudaram pelo meio (N30). O mapa não pode dizer «não mudou» sem o explicar.
- **Turquia, os 21 clubes de 2020/21.** A federação anulou as descidas de 2019/20 em todas as ligas, a pedido dos clubes e por causa da pandemia, e anunciou logo a época seguinte com 21 clubes ([TFF, TamSaha n.º 189, agosto de 2020](https://www.tff.org/Resources/Tamsaha/189/38-39/), consulta: 2026-12-28).
- **Sérvia e Chéquia, duas voltas só em 2020/21.** Consequência da pandemia, confirmada a 2026-12-28; o artigo não o diz. Na Sérvia, a interrupção de 2019/20 levou a cancelar a fase final e as descidas, e a liga passou a 20 clubes ([RSSSF](https://rsssf.org/tabless/serv2020.html)); com tantos clubes, jogou-se só a duas voltas ([Danas](https://www.danas.rs/sport/superliga-jaca-od-korona-virusa/)). Na Chéquia, com a época atrasada pela pandemia e casos de covid-19 no Karviná, os clubes aprovaram a 17 de julho de 2020 cancelar o play-off de descida e jogar 2020/21 com 18 clubes e sem fase final ([CNN Prima](https://cnn.iprima.cz/revoluce-v-prvni-ceske-fotbalove-lze-poprve-ji-bude-hrat-18-klubu)). O grupo da permanência acabou depois por não se concluir e ninguém desceu ([RSSSF](https://rsssf.org/tablest/tsje2020.html)).
- **Bélgica.** Em 2016/17 a fase final do título tinha 6 clubes; do 7.º ao 15.º jogava-se um play-off europeu, com três clubes da segunda divisão, que fica à parte.
- **Moldávia.** Passou para o ano civil (época curta de transição em 2017, com duas voltas) e voltou ao calendário do verão à primavera em 2020/21. As duas épocas comparadas são do mesmo tipo. Não encontrámos outra mudança de calendário nos 38 países, nem uma aprovada para 2027; a pesquisa sobre 2027 foi curta.
- **Hungria.** Alguns resumos de pesquisa dizem que há uma fase final desde 2026/27. É a liga **feminina** ([Telex](https://telex.hu/sport/2026/04/15/magyar-foci-osztalyozok-mlsz)). Na masculina só entrou um play-off de permanência.
- **Moldávia na Wikipédia.** A página em inglês descreve duas voltas em 2026/27; o regulamento e a tabela da RSSSF dão três (21 jornadas). Vale o regulamento.

**Mudanças já aprovadas para depois**
- **Sérvia:** 12 clubes a partir de 2027/28 ([021.rs](https://www.021.rs/info/sport/411110/fss-superliga-srbije-se-smanjuje-12-umesto-16-kluba)). A época de 2026/27, com 14, é de transição.
- **Albânia:** 12 clubes, duas voltas e fase final a partir de 2027/28 ([FSHF](https://fshf.org/sq/komiteti-ekzekutiv-i-fshf-se-miraton-ndryshimin-e-formatit-te-kampionatit-abissnet-superiore-per-sezonet-2026-2027-2027-2028-dhe-2028-2029/)).
- Pode haver outras: procurámos nos países onde as fontes davam sinal, não nos 38 um a um. Na Bélgica, a Wikipédia diz que clubes grandes querem menos clubes; não confirmámos e não há decisão conhecida.

**População**
- 31 países têm a mesma fonte e a mesma data: Eurostat, 1 de janeiro de 2026. Alguns valores são provisórios ou estimados (ver `populacao.csv`).
- **Inglaterra, Escócia, País de Gales e Irlanda do Norte:** ONS, meados de 2025, arredondado às centenas.
- **Turquia:** Eurostat, 1 de janeiro de 2025; 2026 ainda não existe. A imprensa cita 86 092 168 do instituto turco a 31 de dezembro de 2025, mais 0,5% ([Daily Sabah](https://www.dailysabah.com/turkiye/turkiyes-population-reaches-86m-as-growth-rate-increases/news/amp)); a página não usa este número.
- **Kosovo:** estimativa da ASK para 31 de dezembro de 2025, feita a partir dos Censos de 2024. O Eurostat parou em 2022 (1 773 971), antes dos Censos.
- **Ucrânia:** 28,5 milhões, estimativa do Instituto de Demografia Ptukha para meados de 2026, no território controlado pelo governo, lida na imprensa: o valor no [Ukrainska Pravda](https://www.pravda.com.ua/eng/news/2026/10/22/8059280/), que não diz o território; o território no [Big Kyiv](https://bigkyiv.com.ua/naselennya-ukrayiny-skorotylosya-do-285-miljona-lyudej-libanova/) («a nova estimativa, como a anterior, refere-se ao território controlado»; consulta: 2026-12-28). O instituto de estatística ainda não publicou um número oficial. O último do Eurostat é 40 997 698, a 1 de janeiro de 2022, sem a Crimeia. Com esse valor seriam 2 562 356 habitantes por clube em vez de 1 781 250, e a Ucrânia passaria da 31.ª para a 33.ª posição. Mostrar sempre «estimativa».
- **Moldávia:** só o território controlado pelo governo, sem a Transnístria. O Sheriff, de Tiraspol, joga na liga: a população por clube está, por isso, subestimada.
- Habitantes por clube junta a população mais recente aos clubes de 2026/27. Não comparar com 2016/17: não recolhemos a população dessa altura.

**Fontes que não abriram**
- **zerozero:** responde com uma verificação anti-robô, incluindo no robots.txt. Não insistimos e não o usámos.
- Também recusaram: superliga.rs, European Leagues, prvaliga.si, nifootballleague.com. Usámos outras.
- **RSSSF:** o robots.txt não existe e cada página permite copiar com crédito aos autores. Uma página por segundo, cerca de 450. Creditar a RSSSF no artigo.

### Fronteiras do mapa
- **Fonte:** [Natural Earth](https://www.naturalearthdata.com/), escala 1:50 milhões, versão 5.2.0-pre do repositório [natural-earth-vector](https://github.com/nvkelso/natural-earth-vector/tree/master/geojson). **Licença:** domínio público, sem obrigação de crédito ([condições](https://www.naturalearthdata.com/about/terms-of-use/)).
- **Que ficheiros:** `ne_50m_admin_0_countries` para 33 países; `ne_50m_admin_0_map_units` para Inglaterra (ENG), Escócia (SCT), País de Gales (WLS), Irlanda do Norte (NIR) e França com a Córsega e sem o ultramar (FXX). O Kosovo está separado (KOS). A escala 1:110 milhões não serve: junta o Reino Unido.
- **Atenção à Crimeia.** O Natural Earth põe-na na Rússia. No recorte de trabalho está unida à Ucrânia, como a reconhecem a ONU e a UE, com o ficheiro `ne_50m_admin_0_map_subunits` (RUC). Fica um polígono residual de 10 pontos junto à costa, que se pode apagar. O editor deve confirmar.
- **Não usar o ficheiro de subunidades para tudo:** divide a Bélgica, a Bósnia e a Sérvia (Voivodina).
- **Tamanho:** os 38 países, com duas casas decimais, têm 183 KB (51 KB comprimidos); sem as ilhas mais pequenas, 167 KB (46 KB). Os vizinhos a cinzento, cortados à moldura, somam 82 KB (23 KB). Dá para reduzir mais com TopoJSON e simplificação que respeite as fronteiras comuns.
- **Como obter:** `python3 -I scripts/build-ligas-europeias-mapa.py`, que descarrega os três ficheiros, escolhe os países pelos códigos escritos no script (os mesmos de `leagues-data.ts`), simplifica e corta à moldura.
- **Açores, Madeira e Canárias** estão no recorte. Obrigam a alargar muito a moldura: ou ficam de fora, com nota, ou vão num quadro à parte.

## 6. Material para o fio B
Tudo são países reais; não há personagens fictícias.
- **Portugal e Bélgica.** Quase a mesma população (11,4 e 12,0 milhões). Em 2016/17 eram opostos: 18 clubes a duas voltas contra 16 com fase final. A Bélgica passou por 18, voltou a 16 e, em 2026/27, tem o nosso formato. Números: N101, N104.
- **Bélgica e Áustria em sentidos contrários.** Uma largou a fase final; a outra adotou-a em 2018/19 e este ano deixou de cortar os pontos a metade. Números: N104, N119.
- **Portugal e a Chéquia.** Populações parecidas (11,4 e 10,9 milhões). Lá, depois de 30 jornadas a duas voltas, os seis primeiros jogam mais cinco para decidir o título. Números: N101, N121.
- **Quantas vezes se encontram os mesmos.** Em Portugal, dois clubes jogam entre si duas vezes por campeonato. Na Estónia, na Croácia ou na Eslovénia, quatro. Na Escócia, três ou quatro. Números: N101, N107, N115, N125, N128.
- **País de Gales.** Passou de 12 para 16 clubes em 2026/27. Tem 3,2 milhões de habitantes: 198 450 por clube, menos de um terço dos 634 668 de Portugal. Números: N108, N23.
- **Turquia, a que parece não ter mexido.** Tem 18 clubes nas duas épocas, mas chegou a ter 21 em 2020/21. Números: N30, N138.

## 7. Propostas de visualização
Dados em `apps/web/public/data/ligas-europeias/` e, prontos para a página, em `leagues-data.ts`.

| ID | Conclusão que o gráfico mostra | Dados | Restrições de honestidade | Bom para "adivinha primeiro"? |
|---|---|---|---|---|
| V1 (o artigo) | Mapa: em 25 das 38 ligas o campeão não se decide em duas voltas | `ligas-por-epoca.csv`, `mudancas.csv` | Cor **e** padrão para as três categorias; número de clubes escrito em cima do país; botão 2016/17 – 2026/27 com a mesma escala; países fora do universo a cinzento, com legenda «não incluído»; lista ou tabela alternativa com os mesmos dados, para teclado e para os países pequenos (Kosovo, Macedónia do Norte, Eslovénia, Irlanda do Norte) | Sim: «em quantas destas 38 ligas se joga como cá, todos contra todos a duas voltas?». É uma contagem que se dá por intuição e a resposta, 13, contraria E1 |
| V2 (só se fizer falta) | Barra das três categorias nas duas épocas: 12-14-12 e 13-10-15 | `contagens.csv` | Partes de 38, com a contagem escrita; não ligar com setas de tendência | Não |

**O que mostrar ao tocar num país:** clubes e formato nas duas épocas; «desde quando»; mudanças pelo meio, se as houve; a seguir, se já há mudança aprovada.

**Como mostrar a população sem complicar o mapa:** só no quadro do país, numa linha: «11,4 milhões de habitantes, 634 668 por clube, 21.ª de 38». Não entra na cor nem no tamanho de nada. Para quem quer comparar, a tabela alternativa pode ordenar por habitantes por clube. Se o editor quiser usar a população como argumento, uma frase chega: «Dos dez países com 18 ou mais clubes, Portugal é o que tem menos habitantes» (N22).

**Evitar:** um segundo mapa para «o que mudou»; o mapa pode assinalar com um contorno os 21 países que mudaram. Evitar também um gráfico de população contra número de clubes, que sugere uma causa.

## 8. Metodologia
Comparámos a liga principal masculina de 38 países europeus, todos com mais de um milhão de habitantes, em 2016/17 e em 2026/27. Onde a época coincide com o ano civil, comparámos 2016 com 2026. Contámos os clubes que começaram cada época e dividimos os formatos em três, conforme a forma de decidir o campeão: duas voltas; três ou quatro voltas; ou uma fase regular seguida de uma fase final entre os primeiros. Os play-offs que só dão lugares europeus ou decidem a permanência não contam para esta divisão.

As épocas até 2025/26 vêm da RSSSF, um arquivo de estatísticas de futebol. Para 2026/27 lemos regulamentos, calendários e comunicados das ligas e federações e, quando não abriram, a imprensa. Conferimos os dados de três maneiras: o número de clubes, voltas e grupos tem de dar os jogos por clube publicados; lemos por programa 387 classificações da RSSSF, de 11 épocas, para apanhar mudanças pelo meio; e contámos os clubes de 2026/27 em 20 ligas nos resultados do football-data.co.uk. A população é a do Eurostat a 1 de janeiro de 2026, com outras fontes para o Reino Unido, a Turquia, o Kosovo e a Ucrânia.

Contas em `scripts/build-ligas-europeias.py`. Com `--verificar`, o script volta a descarregar e a comparar as fontes que se leem por programa.

## 9. Fontes
Consulta de todas: 2026-12-28. A fonte de cada liga está em N101–N138.
- [RSSSF](https://rsssf.org/results-eur.html), uma página por país e época (cópia permitida com crédito).
- [football-data.co.uk](https://www.football-data.co.uk/data.php), resultados de 2026/27 em 20 ligas.
- Regulamentos de 2026/27: [Kosovo](https://minio.linkplus.dev:9000/ffk/PDFs/Rregullore%20e%20Garave%20te%CC%88%20Superlige%CC%88s%20dhe%20Kupe%CC%88s%20se%CC%88%20Kosove%CC%88s%20Edicioni%202026%202027.pdf), [Croácia](https://hns.family/files/documents/33080/Propozicije%20natjecanja%20SuperSport%20HNL%2026-27.pdf), [Hungria](https://dokumentumtar.mlsz.hu/file/dokumentumtar/4750/file/2026-2027--evi-nb-i--ferfi-felnott-nagypalyas-versenykiiras-2026-04-14.pdf), [Sérvia](https://www.superliga.rs/wp-content/uploads/2026/06/Propozicije-SLS-26-27.pdf), [Bulgária](https://bfu-burgas.bg/wp-content/uploads/2024/08/naredba-za-parvenstva-i-turniri-2026-2027.pdf), [Áustria](https://cdn.bundesliga.at/website_content/2026-06-17/BL1-Spielbetriebsrichtlinien_ab%2001072026.pdf), [Bósnia e Herzegovina](https://www.nfsbih.ba/images/2026-D/Dokumenti_2026/Propozicije_i_kalendar_WWIN_Liga_i_KUP_BiH_2026_27.pdf), [Moldávia](https://fmf.md/cdn/docs/Regulamentul%20Campionatului%20RM%20la%20fotbal%20%28ComEx%2019.06.2026%29.pdf), [Ucrânia](https://uaf.ua/storage/documents/01KY221YR02T3ZYSFSNE293CG6.pdf) e, para 2026, [Lituânia](https://toplyga.lt/uploads/files/2026-sezono-TOPLYGA-cempionato-varzybu-nuostatai.pdf).
- População: [Eurostat, tps00001](https://ec.europa.eu/eurostat/databrowser/view/tps00001/default/table?lang=en) (atualização de 26 nov. 2026; [notas sobre a Moldávia e a Ucrânia](https://ec.europa.eu/eurostat/cache/metadata/en/demo_pop_esms.htm)); [ONS, meados de 2025](https://www.ons.gov.uk/peoplepopulationandcommunity/populationandmigration/populationestimates/bulletins/annualmidyearpopulationestimates/mid2025); [ASK, Kosovo](https://askdata.rks-gov.net/api/v1/en/ASKdata/Population/Estimate%2C%20projection%20and%20structure%20of%20population/Population%20estimate/estimationCensus1921_2024.px); [Ukrainska Pravda, 22 out. 2026](https://www.pravda.com.ua/eng/news/2026/10/22/8059280/), sobre a estimativa do Instituto Ptukha.
- Fronteiras: [Natural Earth](https://www.naturalearthdata.com/about/terms-of-use/), domínio público.
- Pandemia e Ucrânia: [TFF, TamSaha n.º 189](https://www.tff.org/Resources/Tamsaha/189/38-39/), RSSSF de 2019/20 da [Sérvia](https://rsssf.org/tabless/serv2020.html) e da [Chéquia](https://rsssf.org/tablest/tsje2020.html), [Danas](https://www.danas.rs/sport/superliga-jaca-od-korona-virusa/), [CNN Prima](https://cnn.iprima.cz/revoluce-v-prvni-ceske-fotbalove-lze-poprve-ji-bude-hrat-18-klubu), [Big Kyiv](https://bigkyiv.com.ua/naselennya-ukrayiny-skorotylosya-do-285-miljona-lyudej-libanova/).
- Crenças: [Bundesliga](https://www.bundesliga.com/en/faq/what-are-the-rules-and-regulations-of-soccer/how-is-european-soccer-structured-with-leagues-and-cup-competitions-10568), [ECO](https://eco.sapo.pt/2021/04/07/clubes-estudam-reducao-da-i-liga-para-16-equipas-na-epoca-2022-23/), [Observador](https://observador.pt/2021/02/25/fernando-gomes-admite-reduzir-numero-de-clubes-da-1a-liga-e-reformular-tacas-os-cenarios-estao-todos-em-aberto/).

## Adenda (2026-12-28): população, número de clubes e grupos
Pedida pelo editor depois da revisão 1. Contas de `scripts/build-ligas-europeias.py` (função `cluster`), sobre a população e os clubes de N101–N138; resultado em `grupos.csv`.

| ID | Valor | O quê | Base |
|---|---|---|---|
| N31 | 0,88 | Correlação de ordem (Spearman) entre população e número de clubes; 0,86 (Pearson) com a população em logaritmo | 38 países, 2026/27. Conta à parte, não está no script nem na página |
| N32 | 12 · 11 · 8 · 7 | Países por grupo: pequenos com ligas pequenas (1,4–5,5 milhões; 8–12 clubes); médios com ligas médias (3,2–10,4; 12–16); médios com ligas grandes (5,6–28,5; 16–18), onde está Portugal; grandes com ligas grandes (36,3–85,7; 18–20) | `grupos.csv` |
| N33 | 6 | Países de fronteira: País de Gales, Irlanda do Norte, Irlanda, Noruega, Polónia e Ucrânia. Mudam de grupo em pelo menos uma de cinco variantes (população sem logaritmo; raiz quadrada; peso dos clubes ×0,7 e ×1,4; Ucrânia com 41,0 milhões); entre 1 e 3 por variante | `grupos.csv` |
| N34 | 9/12 · 10/11 · 6/8 · 7/7 | Ligas com o formato mais comum do seu grupo: três ou quatro voltas; fase final; duas voltas; duas voltas. Total, 32 de 38 | `grupos.csv` |

- **Porquê quatro grupos:** silhueta de 0,53, a melhor entre 3 e 6 grupos (0,48 a 0,53; com dois é 0,58, mas só separa grandes de pequenos). É uma separação moderada: há um contínuo, não fronteiras nítidas.
- **O que não se pode dizer:** que os grupos «explicam» o formato. O número de clubes, sozinho, acerta em 33 de 38; a população, em quatro classes, em 24. A população não acrescenta nada ao que o tamanho da liga já diz.
- Também não se pode dizer que a população causa o tamanho da liga: é uma associação entre 38 países escolhidos pelo editor.

### Regressão (N35 a N37)
| ID | Valor | O quê | Base |
|---|---|---|---|
| N35 | 1,77 | Clubes a mais por cada duplicação da população; intervalo de 95% (HC3) de 1,46 a 2,08. Reta: clubes = 8,48 + 1,77 × log2(milhões); R² 0,743 | 38 países, 2026/27; `scripts/build-ligas-europeias.py`, função `trend`; `clubes_pela_regressao` em `grupos.csv` |
| N36 | 14,7 | Clubes que a reta dá a Portugal, que tem 18 (+3,3). Só o País de Gales está mais acima (+4,6); a Bélgica (+3,2) e a Noruega (+3,1) ficam quase iguais | idem |
| N37 | 10 de 38 | Países em que a reta falha por mais de dois clubes; erro absoluto médio de 1,5 | conta à parte |

Diagnóstico. A estabilidade (salvo a conta sem as ligas de confiança média), o limite dos 12,5 milhões e os baralhamentos são contas do script (`trend` e `trend_checks`), que para se deixarem de valer; o resto foi feito à parte:
- **Acaso:** 0 em 10 mil baralhamentos com um declive tão grande. Reamostragem (bootstrap): 1,50 a 2,08.
- **Forma:** o logaritmo ajusta melhor (R² 0,74) do que a raiz (0,66) e a população simples (0,52). Um termo quadrático não acrescenta nada (F = 0,31).
- **Resíduos:** sem assimetria preocupante (Jarque-Bera 2,2; limiar 6,0) e sem variância crescente (0,07). Só o País de Gales sai do intervalo de previsão de 95% e tem influência acima do habitual (Cook 0,15).
- **Estabilidade:** declive de 1,72 a 1,83 sem cada um dos países; 1,84 sem o Reino Unido; 1,81 sem as duas ligas de confiança média; 1,75 com a Ucrânia de 2022. R² deixando um de fora: 0,72.
- **Limites:** acima de 12,5 milhões (10 países) o R² cai para 0,27, com declive de 0,92. Portugal está dentro do intervalo de previsão (10,9 a 18,5): é alto, mas não anómalo. Os 38 países não são uma amostra ao acaso, por isso o intervalo descreve a incerteza da reta e não se generaliza a outros países.

