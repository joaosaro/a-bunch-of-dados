# Revisão 1: ligas-europeias

Revisão completa, a 2026-12-28, do `rascunho.md` v1, do dossier, do mapa de números, da página (commit `2c641a9`) e dos dois gráficos. Vi os gráficos desenhados a 390 px e a 1280 px e li o código.

## 1. Veredito

**Publicar com correções.** Há **3 correções bloqueantes**. O título, os três achados principais e a escolha dos gráficos mantêm-se.

As contagens principais batem certo (13, 10 e 15; 12, 14 e 12; 21 mudaram; 8 adotaram e 5 largaram a fase final). Falham um número de um achado secundário e dois valores nos gráficos.

### Bloqueantes

**B1. São 19 ligas, e não 20, em que o campeão joga mais do que o português.**
- Na Grécia, o campeão joga **32** jogos (26 e mais 6). Os 36 são dos clubes do grupo da permanência. Na RSSSF 2025/26, o AEK foi campeão com 32 jogos; o Sport-FM mostra o mesmo calendário para 2026/27.
- A conta usa o máximo de jogos de qualquer clube como se fosse o do campeão. Compara o campeão português com um clube grego que luta para não descer.
- Ficam: **19** com mais jogos, 7 com os mesmos 34 e **12** com menos.
- O que mudar:
  - Texto: «em **19** das 38 ligas».
  - `article-data.ts`, `longerThanPortugal`: contar os jogos do campeão, `voltas × (clubes − 1)`, mais `(clubes do 1.º grupo − 1) × voltas desse grupo`. Juntar esta frase à lista `claims`.
  - `ligas.test.ts`, linha 138: 20 passa a 19 (o teste confirma hoje o valor errado).
  - `build-ligas-europeias.py`, resumo impresso (perto da linha 586): o máximo está rotulado «(o campeão)».
  - `mapa-numeros.md` e dossier (N28, E2).

**B2. Albânia: «É assim desde 2026/27» está errado; é desde 2023/24.**
- A Albânia tem 10 clubes e fase final desde 2023/24. O G2 mostra-o, e o Método define «desde» como «a primeira época com o número de clubes e o formato atuais, juntos».
- O erro aparece no quadro do país (G1), na coluna «Assim desde» do separador Dados e em `mudancas.csv`.
- Causa: `build-ligas-europeias.py`, linha 412, usa `history[-1]["from"]`. Em 2026/27 a Albânia só mudou os grupos, o que abriu uma linha nova no histórico.
- O que mudar: recuar no histórico enquanto o número de clubes e a categoria forem iguais aos atuais, e voltar a correr o script. É o único caso nas 38 ligas.

**B3. G2: o texto alternativo dá épocas erradas às ligas de ano civil.**
- Um leitor de ecrã ouve «Fase final, 2019/20 a 2026/27» para a Finlândia. O certo é «2019 a 2026». O quadro do G1 diz «desde 2019».
- O mesmo acontece com a Lituânia («2020/21», devia ser «2020»), a Estónia («2020/21 a 2021/22», devia ser «2020 a 2021») e a Moldávia em 2017 e 2018–2019 («2017/18», devia ser «2017»).
- O que mudar: em `FormatTimeline.tsx` e `formatSpans`, escrever o ano tal como está no histórico, como já faz a tabela «Época a época» (`row.from.includes('/')`).

### Outras correções (não bloqueantes)
1. **Números escritos à mão no JSX:** «20 ligas» e «2025/26» em `metodo/page.tsx`; «2025/26» na nota de confiança baixa em `article-data.ts`. Os valores estão certos, mas deviam vir dos dados.
2. **Método, «As outras 28 ligas têm por trás regulamentos, ligas ou federações, calendários ou resultados»:** o dossier diz que o formato de Portugal, Bélgica, Polónia, Itália, Turquia e Roménia foi lido na imprensa (o da Chéquia também vem de agência noticiosa). Sugestão: acrescentar «em alguns casos, como o de Portugal, o formato foi lido na imprensa».
3. **Asterisco do Kosovo:** a legenda diz «formato por confirmar», mas o quadro e o Método dizem que o número de clubes também o está. Sugestão: «marca um número de clubes e um formato por confirmar».
4. **Frase fora do rascunho:** «Preferes uma tabela? Estão lá as 38 ligas, com a fonte de cada uma.» está na página e não no `rascunho.md`.
5. **Português:** artigos em falta antes de nomes de países e um particípio solto («Somadas»). Ver a secção 4.

### Recomendações (o editor decide)
1. **Responder ao título.** O artigo pergunta «Em que países…?» e nunca nomeia os seis que jogam como cá. Faltam no texto os Países Baixos, a Alemanha e a Turquia. É a recomendação com mais valor.
2. **Turquia e pandemia.** Os 21 clubes de 2020/21 resultam de a federação ter suspendido as descidas em 2019/20 por causa da pandemia ([TFF, TamSaha 189](https://www.tff.org/Resources/Tamsaha/189/38-39/); [Daily Sabah](https://www.dailysabah.com/sports/no-relegation-from-turkish-super-lig-this-season-federation-says/news/amp)). O artigo usa esse ano como exemplo sem o dizer. O analista deve juntar o facto ao dossier; depois: «A liga turca chegou a ter 21 clubes em 2020/21, quando a pandemia suspendeu as descidas». O mesmo vale para a ida e volta da Sérvia.
3. **G2: mostrar o ano da mudança.** Há só três anos no eixo. Não se consegue ler em que época a Finlândia ou a Chéquia mudaram. Juntar o ano a cada linha, por exemplo «Suíça · 2023/24».
4. **G1 no telemóvel: a aproximação aos Balcãs vem depois do quadro do país.** Sete ligas não têm número no mapa principal. Quem toca na aproximação não vê o quadro mudar, porque ficou acima. Pôr a aproximação logo abaixo do mapa.
5. **G1, legenda das marcas:** o «18» de exemplo lê-se como número («18 mudou de tamanho…»). Usar um traço sem número.
6. **Imagem de capa:** no telemóvel corta números no topo, e os padrões não têm chave.
7. **Etiquetas dos Balcãs:** Albânia e Macedónia do Norte tocam-se; no computador, também Eslovénia e Croácia (poucos píxeis).

## 2. Verificação de factos

Épocas até 2025/26: descarreguei de novo as páginas da RSSSF, liga a liga e época a época, e comparei clubes e jogos com `historico.csv`. Não encontrei diferenças. As páginas de 2026 da Irlanda, da Noruega e da Finlândia não existem; usei o football-data.co.uk.

| N.º | ID | Afirmação | Estado | Valor correto ou nota | Fonte |
|---|---|---|---|---|---|
| C1 | N1 | 38 ligas, 2016/17 a 2026/27 | Verificado | 38 linhas por época | `ligas-por-epoca.csv` |
| C2 | N101 | Portugal: 18 clubes, duas voltas, 34 jogos | Verificado | | [Flashscore](https://www.flashscore.pt/noticias/liga-portugal-formato-e-criterios-de-classificacao/YasGteoI/); football-data (P1) |
| C3 | N102, N103, N106, N118, N126 | Espanha, França, Inglaterra, Alemanha e Itália a duas voltas | Verificado | 20, 18, 20, 18 e 20 clubes | páginas das ligas; football-data |
| C4 | E1 | «É fácil pensar que é assim em toda a Europa» | Verificado | Dito como intuição, sem atribuição | dossier E1 |
| C5 | N5 | 13 das 38 a duas voltas | Verificado | | recontagem própria |
| C6 | N7 | 15 com fase final | Verificado | | idem |
| C7 | N6 | 10 a três ou quatro voltas | Verificado | | idem |
| C8 | N107 | Escócia: 12 clubes, três voltas, dois grupos de seis | Verificado | | [SPFL](https://spfl.co.uk/news/key-dates-for-202627); RSSSF |
| C9 | N128 | Croácia: 10 clubes, quatro voltas | Verificado | | [HNS](https://hns-cff.hr/files/documents/24410/Odluka%20o%20sustavu%20stalnih%20natjecanja.pdf) |
| C10 | N25 | Com 18 ou mais clubes, todas a duas voltas | Verificado | Em 2026/27. Não foi assim em todas as épocas (Bélgica, 2020–2023) | recontagem |
| C11 | N26 | Com 14 ou menos, nenhuma | Verificado | 0 em 22 | idem |
| C12 | N28 | 12 clubes dão 22 jogos; 18 dão 34 | Verificado | | conta |
| C13 | N24 | Oito países entre 9 e 12 milhões usam os três formatos | Verificado | São oito | [Eurostat tps00001](https://ec.europa.eu/eurostat/databrowser/view/tps00001/default/table?lang=en) |
| C14 | N9 | 21 das 38 mudaram | Verificado | | recontagem |
| C15 | N14, N15 | 9 têm mais clubes, 8 menos | Verificado | | idem |
| C16 | N30 | Bulgária, Estónia, Macedónia do Norte e Turquia mudaram pelo meio | Verificado | | RSSSF |
| C17 | N30, N138 | Turquia: 21 clubes em 2020/21, de volta aos 18 | Verificado | Ver recomendação 2 (pandemia) | RSSSF |
| C18 | N16 | 8 passaram a ter fase final, 5 largaram-na | Verificado | | recontagem; RSSSF |
| C19 | N120 | Suíça: 2023/24, de 10 para 12 | Verificado | | RSSSF; [SFL](https://sfl.ch/de/articles/die-sfl-prasentiert-den-datenplan-fur-die-saison-202627) |
| C20 | N104 | Bélgica: largou a fase final esta época; 18 clubes, duas voltas | Verificado | | [Sporza, 16-06-2025](https://sporza.be/nl/2025/06/16/competitiehervorming-eindelijk-goedgekeurd-maar-echte-strijd-barst-straks-wellicht-pas-los~1750085737752/); football-data (B1) |
| C21 | N18, N30 | Estónia e Sérvia mudaram e voltaram atrás | Verificado | As duas ligadas à pandemia | RSSSF |
| C22 | N4, N7 | Fase final: 15 contra 12 | Verificado | | recontagem |
| C23 | N17 | «Já foram 16» | Verificado | 2019/20 e 2023/24 a 2025/26 | idem |
| C24 | N19, N101 | Portugal igual nas 11 épocas | Verificado | | RSSSF |
| C25 | N20, N21 | 18 clubes e duas voltas: eram 4, são 7 | Verificado | | recontagem |
| C26 | N22 | Portugal é o menos populoso dos 10 com 18 ou mais | Verificado | 11,42 milhões; Bélgica, 11,96 | Eurostat; [ONS](https://www.ons.gov.uk/peoplepopulationandcommunity/populationandmigration/populationestimates/bulletins/annualmidyearpopulationestimates/mid2025) |
| C27 | N28, E2 | Em 20 das 38, o campeão joga mais de 34 | **Errado** | **19** (B1) | [RSSSF, Grécia 2025/26](https://rsssf.org/tablesg/grk2026.html); [Sport-FM, 16-07-2026](https://www.sport-fm.gr/article/podosfairo/superleague1/Stoiximan-Super-League-2026-27-olokliro-to-programma/5136409) |
| C28 | N5–N7, N9, N21 | «Em resumo» (13, 15, 10, 21, mais seis) | Verificado | | recontagem |
| C29 | N8 | G1: título «Na maioria das 38 ligas…» | Verificado | 25 em 2026/27; 26 em 2016/17 | idem |
| C30 | N132 | G1: Albânia «É assim desde 2026/27» | **Errado** | 2023/24 (B2) | RSSSF; `historico.csv` |
| C31 | N101–N138 | G1: clubes e formato dos quadros em 2026/27 | Verificado, salvo o Kosovo | 37 ligas confirmadas. Kosovo: ver abaixo | fontes da secção 7 |
| C32 | N131 | Kosovo 2026/27: 10 clubes, quatro voltas | Não verificável (formato) | A fonte do dossier devolveu 403 e não achei o regulamento. Agregadores mostram 16–17 jornadas em dezembro, o que é compatível. O artigo já o marca | pesquisa |
| C33 | N16 | G2: título e grupos | Verificado | | RSSSF |
| C34 | N30 | G2: épocas no texto alternativo | **Errado** | (B3) | `historico.csv` |
| C35 | secção 5 | 31 países do Eurostat a 1-1-2026; Turquia a 1-1-2025 | Verificado | Atualização de 26-11-2026; 31 valores iguais, mais a Turquia | API do Eurostat |
| C36 | secção 5 | ONS (quatro nações) e Kosovo | Verificado | Kosovo, 2025: 1 582 322 | ONS; [ASK](https://askdata.rks-gov.net/api/v1/en/ASKdata/Population/Estimate%2C%20projection%20and%20structure%20of%20population/Population%20estimate/estimationCensus1921_2024.px) |
| C37 | N137 | Ucrânia: 28,5 milhões; 41,0 em janeiro de 2022 | Verificado | A notícia não diz, para os 28,5, «território controlado»; deduz-se da estimativa de julho (29 milhões) que cita | [Ukrainska Pravda, 22-10-2026](https://www.pravda.com.ua/eng/news/2026/10/22/8059280/); Eurostat |
| C38 | secção 8 | Clubes de 20 ligas conferidos no football-data | Verificado | Os 20 números batem | [football-data.co.uk](https://www.football-data.co.uk/data.php) |
| C39 | N119 | Áustria deixou de cortar os pontos | Verificado | Passam todos | [Regulamento 2026/27](https://cdn.bundesliga.at/website_content/2026-06-17/BL1-Spielbetriebsrichtlinien_ab%2001072026.pdf) |
| C40 | N136 | Moldávia: um clube da Transnístria joga na liga | Verificado | O Sheriff está na de 2026/27 | [RSSSF 2026/27](https://rsssf.org/tablesm/mold2027.html) |
| C41 | secção 5 | A ONU reconhece a Crimeia como ucraniana | Verificado | | [A/RES/68/262](https://digitallibrary.un.org/record/767883) |
| C42 | N138 | Quadro da Turquia: «o instituto turco conta 86 092 168» | Falta fonte | O número confirma-se ([Daily Sabah](https://www.dailysabah.com/turkiye/turkiyes-population-reaches-86m-as-growth-rate-increases/news/amp)), mas a página não dá ligação | imprensa |
| C43 | secção 5 | Próximas mudanças: Sérvia e Albânia, 12 clubes em 2027/28 | Verificado | | [021.rs](https://www.021.rs/info/sport/411110/fss-superliga-srbije-se-smanjuje-12-umesto-16-kluba); [FSHF](https://fshf.org/sq/komiteti-ekzekutiv-i-fshf-se-miraton-ndryshimin-e-formatit-te-kampionatit-abissnet-superiore-per-sezonet-2026-2027-2027-2028-dhe-2028-2029/) |

Não há factos no corpo do artigo que faltem no dossier.

## 3. Rigor

### Comparações

| Comparação | Mesma base? | Decisão |
|---|---|---|
| Jogos do campeão, liga a liga, contra os 34 de Portugal | **Não**: na Grécia entra um clube do grupo da permanência | Bloqueante (B1). Há dados para pôr na mesma base |
| 2016/17 contra 2026/27 | 2016/17 jogado, 2026/27 previsto | Aceitável: a legenda diz-o e o formato previsto é a mesma medida do histórico |
| Ligas de ano civil, 2016 contra 2026 | Épocas diferentes das restantes | Aceitável: dito na legenda do G1. Falha só no texto alternativo do G2 (B3) |
| População dos 10 países com 18 ou mais | ONS a meados de 2025; Eurostat a janeiro de 2026 | Aceitável: a Inglaterra tem cinco vezes a população portuguesa; a conclusão não muda |
| Países de 9 a 12 milhões | Mesma fonte e data | Certo |
| Habitantes por clube (Ucrânia e Moldávia) | Território controlado; o Sheriff fica fora da população | Aceitável: dito no quadro e no Método; não sustenta conclusões do artigo |
| «15, contra 12. Mas já foram 16» | Mesma medida e universo | Certo |

### Raciocínio
- **«Mas não é cá que se joga mais».** O «Mas» não liga com a frase anterior, sobre população. Sugestão no texto revisto: «Também não é cá que o campeão joga mais».
- **«O formato anda a par do tamanho da liga».** Está dito como associação, não como causa. A conta dos 22 e 34 jogos é uma explicação plausível, não testada. Aceitável com «ajuda a perceber».
- **Turquia:** o exemplo escolhe o ano anormal da pandemia sem o dizer (recomendação 2).
- **«Somos a exceção?»:** a resposta («nem os únicos, nem a regra») é sustentada pelos dados.

### Página e gráficos
- O texto da página é o do rascunho, salvo a frase do separador Dados (correção 4). Os dois gráficos estão no sítio marcado, sempre visíveis, depois da pergunta.
- G1: os títulos dizem o que o mapa mostra; há cor e padrão, lista de países, quadro e tabelas. Sem erros de consola nem transbordo horizontal.
- G2: faixas corretas nas 15 ligas. O problema é o texto alternativo (B3) e a falta de anos visíveis.
- **Veritasium:** título, subtítulo e parágrafos não respondem antes da pergunta. Cumpre. Falta só fechar a pergunta do título (recomendação 1).
- **Os gráficos primeiro:** as frases sobre o tamanho da liga e sobre a população defendem-se só em texto. Podem ficar, por serem curtas; se for preciso cortar, sai primeiro a da população. «Nos dois. Oito… cinco… A Estónia e a Sérvia…» repete os cabeçalhos do G2.
- **Extensão:** `count-words.py` dá 514 palavras (limite 1800).

### Confiança média (nota para o analista)
Encontrei suporte para o que a página assume em Grécia (14 clubes), Sérvia, Bulgária, Croácia, Hungria, Irlanda do Norte, Macedónia do Norte, Eslováquia e Eslovénia (10 clubes). Nenhuma divergência.

## 4. Revisão linguística

**Ortografia/AO90:** nada a assinalar.

**Brasileirismos:** nada a assinalar.

**Números e unidades:** correção B1. No resto, formato coerente.

**Gramática**

| Onde | Antes | Depois |
|---|---|---|
| Secção 1 | «Áustria, Bélgica, Chéquia, Grécia, Hungria, Portugal, Suécia e Suíça têm» | «A Áustria, a Bélgica, a Chéquia, a Grécia, a Hungria, Portugal, a Suécia e a Suíça têm» |
| Secção 2 | «Somadas, há hoje mais ligas» | «Feitas as contas, há hoje mais ligas» |
| Secção 3 | «com a entrada de Bélgica, França e Polónia» | «com a entrada da Bélgica, da França e da Polónia» |
| Legenda do G1 e Método | «Em Estónia, Finlândia, Irlanda, Letónia, Lituânia, Noruega e Suécia» | «Na Estónia, na Finlândia, na Irlanda, na Letónia, na Lituânia, na Noruega e na Suécia» |
| Método | «Em Bulgária, Croácia, …» | «Na Bulgária, na Croácia, na Eslováquia, na Eslovénia, na Grécia, na Hungria, na Irlanda do Norte, na Macedónia do Norte e na Sérvia» |
| Método | «Ficam de fora, entre outros, Rússia, Bielorrússia, Chipre e Israel» | «…a Rússia, a Bielorrússia, Chipre e Israel» |
| Método | «Açores, Madeira e Canárias estão» | «Os Açores, a Madeira e as Canárias estão» |
| Dados, tabela «Habitantes por clube» | «da liga com menos para a que tem mais» | «da que tem menos habitantes por clube para a que tem mais» |

As listas geradas com `formatList` precisam de um artigo por país no código.

## 5. Legibilidade

1. **Fechar a pergunta do título.**
   - Antes: «…eram quatro e são sete, com a entrada de Bélgica, França e Polónia.»
   - Depois: «…eram quatro e são sete. Além da nossa, são as dos Países Baixos, da Alemanha e da Turquia e, agora, da Bélgica, da França e da Polónia.»
2. **Ligar a frase dos jogos.**
   - Antes: «Mas não é cá que se joga mais: em 20 das 38 ligas…»
   - Depois: «Também não é cá que o campeão joga mais: em 19 das 38 ligas…»
3. **Cortar a repetição do G2.**
   - Antes: «A Suíça adotou-a… A Estónia e a Sérvia mudaram e voltaram atrás.»
   - Depois: cortar a última frase, que o gráfico já mostra.
4. **Precisar a abertura.**
   - Antes: «É assim em Portugal e, com mais ou menos clubes, em Inglaterra…»
   - Depois: «É assim em Portugal e em Inglaterra, Espanha, Itália, Alemanha e França, com 18 ou 20 clubes.»
5. **Explicar o exemplo turco**, depois de o facto entrar no dossier (recomendação 2).

## 6. Texto revisto

**Título:** Em que países da Europa se joga um campeonato como o nosso?

**Subtítulo:** Quantos clubes tem cada liga, como se joga e o que mudou em dez anos: um mapa de 2016/17 a 2026/27.

### 1. Joga-se como cá?

Dezoito clubes, todos contra todos, em casa e fora. Quem soma mais pontos é campeão. É assim em Portugal e em Inglaterra, Espanha, Itália, Alemanha e França, com 18 ou 20 clubes. **[REVISOR: recomendação; precisa o número de clubes, N102, N103, N106, N118, N126.]** É fácil pensar que é assim em toda a Europa.

Será? Vê quantos clubes tem a liga principal de cada país e como se decide o campeão.

[G1]

Duas voltas não são a regra. Em 2026/27, só 13 das 38 ligas decidem o campeão assim. Em 15 há uma **fase final**: depois da fase regular, os primeiros jogam entre si e é aí que se decide o título. Na Escócia, por exemplo, os 12 clubes jogam três voltas e depois dividem-se em dois grupos de seis.

Nas outras 10, os clubes encontram-se **três ou quatro vezes**, sem divisão. Na Croácia, são 10 clubes e quatro voltas.

O formato anda a par do tamanho da liga. Todas as que têm 18 ou mais clubes jogam a duas voltas; nenhuma com 14 ou menos o faz. A conta ajuda a perceber: com 12 clubes, duas voltas dão só 22 jogos a cada um. Com 18, dão 34.

Já o tamanho do país não chega para adivinhar o formato. A Áustria, a Bélgica, a Chéquia, a Grécia, a Hungria, Portugal, a Suécia e a Suíça têm entre 9 e 12 milhões de habitantes e, juntos, usam os três.

### 2. E era assim há dez anos?

Volta ao mapa e escolhe 2016/17. Um traço por baixo do número marca as ligas que mudaram de tamanho ou de formato: são 21 das 38. Nove têm hoje mais clubes e oito têm menos.

Há ainda quatro que parecem não ter mexido, mas mudaram pelo meio: Bulgária, Estónia, Macedónia do Norte e Turquia. A liga turca chegou a ter 21 clubes, em 2020/21, e voltou aos 18.

E o formato, mudou em que sentido?

[G2]

Nos dois. Oito ligas passaram a ter fase final e cinco largaram-na. A Suíça adotou-a em 2023/24, quando passou de 10 para 12 clubes. A Bélgica largou-a esta época e joga agora como nós: 18 clubes, duas voltas.

**[REVISOR: recomendação; cortada a frase sobre a Estónia e a Sérvia, que o G2 mostra.]**

Feitas as contas, há hoje mais ligas com fase final do que em 2016/17: 15, contra 12. Mas já foram 16. Porque é que cada uma mudou, não investigámos.

### 3. Então, somos a exceção?

Não somos os únicos, mas também não somos a regra. Portugal não mudou em nenhuma das 11 épocas e ganhou companhia: as ligas com 18 clubes e duas voltas eram quatro e são sete. Além da nossa, são as dos Países Baixos, da Alemanha e da Turquia e, agora, da Bélgica, da França e da Polónia. **[REVISOR: recomendação; nomeia os países, N20 e N21.]**

Dos 10 países com 18 ou mais clubes, Portugal é o que tem menos habitantes. Também não é cá que o campeão joga mais: em **19** das 38 ligas, faz mais do que os 34 jogos do português. **[REVISOR: bloqueante B1; eram 20. Falta corrigir N28.]**

**Em resumo**

- **Duas voltas são a minoria:** 13 das 38 ligas decidem assim o campeão; 15 têm fase final e 10 jogam três ou quatro voltas.
- **Mais de metade mudou:** 21 ligas têm hoje outro número de clubes, outro formato ou as duas coisas, e não foram todas no mesmo sentido.
- **Portugal ficou igual:** 18 clubes e duas voltas, agora com mais seis ligas iguais.

### Textos dos gráficos e separadores (só o que muda)
- **G1, legenda:** «…Na Estónia, na Finlândia, na Irlanda, na Letónia, na Lituânia, na Noruega e na Suécia, a época é o ano civil… O asterisco (Kosovo) marca um número de clubes e um formato por confirmar…»
- **Método:** as frases da secção 4 e, depois de «calendários ou resultados», «em alguns casos, como o de Portugal, o formato foi lido na imprensa».

## Correções ao dossier

| Onde | Está | Deve estar |
|---|---|---|
| N28 | o campeão joga mais de 34 em 20; menos em 11 | **19** e **12** (Grécia: 32 jogos para o campeão) |
| E2 | «em 20 das 38 ligas o campeão faz mais jogos» | 19 |
| Tabela por país, N132 (Albânia), «Desde» | 2026/27 | 2023/24 |
| N30 e secção 6 (Turquia) | sem causa dos 21 clubes | registar a suspensão das descidas em 2019/20 |
| N18 (Sérvia e Chéquia só em 2020/21) | sem causa | a Sérvia cancelou a fase final de 2019/20 pela pandemia ([RSSSF](https://rsssf.org/tabless/serv2020.html)); confirmar a ligação à época seguinte e o caso checo |

## Ficou de fora desta revisão
- Não corri `npm test`, `lint`, `typecheck` nem `build`, por não mudar código.
- Não voltei a gerar a geometria do Natural Earth.
- Não vi as miniaturas na página inicial (o carregamento automático excedeu o tempo); vi a capa no artigo e a imagem de partilha.
- Das fontes de E1 e E2, que o artigo não cita, só abri a da Flashscore.

## 7. Fontes consultadas
Acesso a 2026-12-28.
- [RSSSF](https://rsssf.org/results-eur.html): uma página por liga e época, 2016 a 2026 (`rsssf.org/tables…`), e a Moldávia 2026/27.
- [Eurostat, tps00001](https://ec.europa.eu/eurostat/databrowser/view/tps00001/default/table?lang=en) (API, atualização de 26-11-2026); [ONS, meados de 2025](https://www.ons.gov.uk/peoplepopulationandcommunity/populationandmigration/populationestimates/bulletins/annualmidyearpopulationestimates/mid2025); [ASK, Kosovo](https://askdata.rks-gov.net/api/v1/en/ASKdata/Population/Estimate%2C%20projection%20and%20structure%20of%20population/Population%20estimate/estimationCensus1921_2024.px); [Ukrainska Pravda](https://www.pravda.com.ua/eng/news/2026/10/22/8059280/).
- [football-data.co.uk](https://www.football-data.co.uk/data.php): 20 ligas.
- Fontes de 2026/27: as ligações de `ligas-por-epoca.csv` (regulamentos, ligas, federações e imprensa). Todas abriram, salvo a do Kosovo (dailysports.net, 403). As da Irlanda, Noruega, Suécia, Estónia e Letónia são ficheiros do football-data.co.uk ou da RSSSF, já acima.
- Turquia 2019/20: [TFF, TamSaha 189](https://www.tff.org/Resources/Tamsaha/189/38-39/) e [Daily Sabah](https://www.dailysabah.com/sports/no-relegation-from-turkish-super-lig-this-season-federation-says/news/amp) (vistos pelo resultado de pesquisa).
- [ONU, A/RES/68/262](https://digitallibrary.un.org/record/767883) (vista pelo resultado de pesquisa).
