# Revisão 3: ligas-europeias

Revisão parcial, a 2026-12-28, do que mudou entre `b1800e6` e `f77ab5f`: rascunho v4, dossier, mapa de números, página, separadores, gráficos, script e CSV.

## 1. Veredito

**Publicar com correções. Não há correções bloqueantes.** A bloqueante da revisão 2 (a causa sem prova no Método) está resolvida. As contas novas batem certo com os CSV, e o título, os achados e os gráficos mantêm-se.

Ficaram três correções a fazer antes de publicar e um erro no dossier. Duas das correções nasceram das últimas mudanças.

### Correções não bloqueantes

1. **Secção 3: «No meio» ficou sem referente.** O corte tirou os intervalos do primeiro e do último grupo. Agora «No meio, a população já não chega para adivinhar» vem a seguir à Bélgica e à Noruega, e o leitor não sabe no meio de quê.
   - Sugestão: «Nos países de tamanho médio, como o nosso, a população já não chega para adivinhar.»
2. **Secção 2: o botão «Mostrar todos» nem sempre existe.** Só aparece quando há filtro (`hidden={from === 0 && to === last}` em `RangeSlider.tsx`). Quem não filtrou na secção 1 não o encontra. A frase veio de uma sugestão da revisão 2, que não reparou nisto.
   - Sugestão: «Volta ao mapa e escolhe 2016/17. Se o filtraste, carrega antes em «Mostrar todos».»
3. **`populacao.csv`, Ucrânia: falta a ligação do Big Kyiv.** A célula diz «…e, sobre o território, pelo Big Kyiv, https://www.pravda.com.ua/…». A única ligação é a do Ukrainska Pravda e parece ser a do Big Kyiv. Juntar a segunda ligação em `OTHER_POPULATION`, no script, e voltar a corrê-lo.

### Erro no dossier (não está na página)

**Chéquia, 2020/21: a ordem dos factos está trocada.** Ver «Correções ao dossier».

### Recomendações (o editor decide)

1. **«O dobro da população» de quê?** Falta o segundo termo. Sugestão: «a liga de um país com o dobro da população de outro tem, em média, mais 1,8 clubes». Vale para o artigo, a chave da linha do G3 e o Método.
2. **Telemóvel: Bélgica e Noruega sem nome no G3.** A 390 px só têm nome Inglaterra, Portugal, Turquia, País de Gales, Hungria e Moldávia. A frase nova fala de dois pontos que o leitor não identifica. Juntar `'BEL'` e `'NOR'` à lista `named` em `page.tsx` e ver se não se sobrepõem a Portugal.
3. **«6» e «seis».** O artigo escreve «seis países»; a legenda do G3 e o Método escrevem «6». O Método escreve ainda «4 grupos». Usar `formatCountWord`, como nas outras contagens.
4. **Fonte do Big Kyiv na página:** juntar a data (22 de outubro de 2026), como na do Ukrainska Pravda.

### O que vi e o que ficou de fora

- **Vi desenhados**, a 390 px e 1280 px: o mapa nas vistas «Formato» e «N.º de clubes», as faixas e o G3. Vi a 1280 px o filtro de 9 a 12 milhões e a vista por clubes de 2016/17 (classes pelo texto). Sem transbordo horizontal e sem erros de consola.
- **Li no DOM:** o texto do artigo, que é o do rascunho; o separador Método; o texto para leitores de ecrã do filtro.
- **Corri:** `npm test` (325 testes, sem falhas), `lint`, `typecheck`, `count-words.py` (782 palavras, limite 1800) e o script de dados numa cópia fora do repositório. Os seis CSV e o `leagues-data.ts` saem iguais aos do repositório.
- **Ficou de fora:** `npm run build`; o que a revisão 2 verificou e não mudou; o script do mapa (só o li); o separador Dados, além de uma vista parcial.

## 2. Verificação de factos

| N.º | ID | Afirmação | Estado | Nota | Fonte |
|---|---|---|---|---|---|
| C1 | não se aplica | 1: alternar entre «Formato» e «N.º de clubes» | Verificado | Os botões têm esses nomes | página |
| C2 | não se aplica | 2: «carrega em «Mostrar todos»» | Impreciso | O botão só existe com filtro (correção 2) | `RangeSlider.tsx` |
| C3 | N35 | 3 e G3: um país com o dobro da população, mais 1,8 clubes | Verificado | 1,770 | `populacao.csv`, `ligas-por-epoca.csv` |
| C4 | N36 | 3: só o País de Gales está mais acima; Bélgica e Noruega quase tanto | Verificado | Gales +4,57; Portugal +3,30; Bélgica +3,19; Noruega +3,11. O seguinte, Países Baixos, fica em +2,13 | regressão refeita |
| C5 | N35, N36 | Resumo: Portugal tem mais clubes do que a população faria esperar | Verificado | 18 contra 14,7 | idem |
| C6 | N21 | Resumo: como hoje em mais seis ligas | Verificado | Sete com 18 clubes e duas voltas, menos Portugal | `ligas-por-epoca.csv` |
| C7 | N32 | 3: os sete vizinhos de grupo | Verificado | | `grupos.csv` |
| C8 | N16, N30 | G2: «desde» é do formato atual | Verificado | Explica as diferenças para o quadro que a revisão 2 apontou | `historico.csv` |
| C9 | não se aplica | G3: os 10 clubes do Kosovo por confirmar; sem R² | Verificado | | página |
| C10 | N35, N37 | Método: 0,74; 1,5 a 2,1; 95%; 10 mil; falha em 10 dos 38 | Verificado | | script e conta própria |
| C11 | adenda | Método: mantém-se sem cada país, sem o Reino Unido e com a Ucrânia de 2022 | Verificado | 1,72 a 1,83; 1,84; 1,75 | idem |
| C12 | adenda | Método: bem mais fraca acima de 12,5 milhões | Verificado | 10 países, declive 0,92, R² 0,27. A causa saiu | idem |
| C13 | N33 | Método: entre um e três países por variante, seis ao todo | Verificado | 3, 2, 2, 1, 2 | script |
| C14 | N34 | Método: o número de clubes diz tanto sobre o formato como os grupos | Verificado | 33 contra 32 de 38 | conta própria |
| C15 | N137 | Ucrânia: 28,5 milhões, meados de 2026 | Verificado | Não diz o território | [Ukrainska Pravda, 22-10-2026](https://www.pravda.com.ua/eng/news/2026/10/22/8059280/) |
| C16 | N137 | Ucrânia: só o território controlado pelo governo | Verificado | «Нова оцінка, як і попередня, стосується підконтрольної території.» É uma frase do jornal, não uma citação da diretora do instituto | [Big Kyiv, 22-10-2026](https://bigkyiv.com.ua/naselennya-ukrayiny-skorotylosya-do-285-miljona-lyudej-libanova/) |
| C17 | dossier, secção 5 | Sérvia: pandemia, sem fase final nem descidas, 20 clubes, só duas voltas | Verificado | Fora da página | [RSSSF](https://rsssf.org/tabless/serv2020.html), [Danas, 31-07-2020](https://www.danas.rs/sport/superliga-jaca-od-korona-virusa/) |
| C18 | dossier, secção 5 | Chéquia: ninguém desceu, 18 clubes, e «decidiu-se então» suprimir a fase final | Errado | Os 18 clubes sem fase final foram aprovados antes. Fora da página | [CNN Prima, 17-07-2020](https://cnn.iprima.cz/revoluce-v-prvni-ceske-fotbalove-lze-poprve-ji-bude-hrat-18-klubu), [RSSSF](https://rsssf.org/tablest/tsje2020.html) |
| C19 | dossier, secção 5 | Fronteiras: o script escolhe os países pelos códigos de `leagues-data.ts` | Impreciso | Os códigos são os mesmos, mas estão escritos no próprio script (`COUNTRIES`, `UNITS`) | `build-ligas-europeias-mapa.py` |

Não encontrei na página factos que faltem no dossier.

## 3. Rigor

- **Comparações:** não há nenhuma nova com bases diferentes. A comparação entre países substituiu bem a de «quando a população duplica», que soava a mudança no tempo.
- **Causalidade:** «Em regra» e «não prova que seja a população a decidir» estão no sítio certo. O resumo não afirma causa.
- **«Quase tão acima como nós»:** sustentado. As distâncias são 0,1 e 0,2 clubes, contra um erro médio de 1,5.
- **«Desde», G2 contra o quadro:** resolvido com a frase nova na legenda.
- **Vista por clubes:** os quatro verdes distinguem-se entre si. O mais claro já se separa melhor do cinzento «fora da comparação».
- **Mapa de números:** bate com o rascunho e com a página. A linha do resumo ainda diz «mais seis ligas iguais», sem consequência.
- **Método contra legenda do G2:** o Método fala de três ligas com o que se jogou em 2020 (Letónia, Lituânia, Estónia) e a legenda de uma exceção (Estónia). Não se contradizem, porque só na Estónia muda a cor.

## 4. Revisão linguística

- **Ortografia/AO90:** nada a assinalar.
- **Brasileirismos:** nada a assinalar.
- **Números e unidades:** «6» e «4» onde o artigo usa palavras (recomendação 3). «1 milhão de habitantes» está corrigido.
- **Gramática:** «No meio» sem referente (correção 1); «o dobro da população» sem segundo termo (recomendação 1).

## 5. Legibilidade

1. **Dar referente à terceira ideia da secção 3.**
   - Antes: «No meio, a população já não chega para adivinhar.»
   - Depois: «Nos países de tamanho médio, como o nosso, a população já não chega para adivinhar.»
2. **Não mandar carregar num botão que pode não estar lá.**
   - Antes: «Volta ao mapa, carrega em «Mostrar todos» e escolhe 2016/17.»
   - Depois: «Volta ao mapa e escolhe 2016/17. Se o filtraste, carrega antes em «Mostrar todos».»
3. **Completar a comparação.**
   - Antes: «a liga de um país com o dobro da população tem, em média, mais 1,8 clubes.»
   - Depois: «a liga de um país com o dobro da população de outro tem, em média, mais 1,8 clubes.»

## 6. Texto revisto

Nenhuma mudança é obrigatória.

**Título:** Em que países da Europa se joga um campeonato como o nosso?

**Subtítulo:** Quantos clubes tem cada liga, como se joga e o que mudou em dez anos: um mapa de 2016/17 a 2026/27.

### 1. Joga-se como cá?

Dezoito clubes, todos contra todos, em casa e fora. Quem soma mais pontos é campeão. É assim em Portugal e, com 18 ou 20 clubes, em Inglaterra, Espanha, Itália, Alemanha e França. É fácil pensar que é assim em toda a Europa.

Será? Vê quantos clubes tem a liga principal de cada país e como se decide o campeão.

[G1]

Duas voltas não são a regra. Em 2026/27, só 13 das 38 ligas decidem o campeão assim. Em 15 há uma **fase final**: depois da fase regular, os primeiros jogam entre si e é aí que se decide o título. Na Escócia, por exemplo, os 12 clubes jogam três voltas e depois dividem-se em dois grupos de seis.

Nas outras 10, os clubes encontram-se **três ou quatro vezes**, sem divisão. Na Croácia, são 10 clubes e quatro voltas.

O formato anda a par do tamanho da liga: alterna o mapa entre «Formato» e «N.º de clubes». Todas as que têm 18 ou mais clubes jogam a duas voltas; nenhuma com 14 ou menos o faz. A conta ajuda a perceber: com 12 clubes, duas voltas dão só 22 jogos a cada um. Com 18, dão 34.

Já o tamanho do país não chega para adivinhar o formato. Filtra o mapa entre 9 e 12 milhões de habitantes: ficam a Áustria, a Bélgica, a Chéquia, a Grécia, a Hungria, Portugal, a Suécia e a Suíça. Juntos, usam os três.

### 2. E era assim há dez anos?

Volta ao mapa e escolhe 2016/17. Se o filtraste, carrega antes em «Mostrar todos». Um traço por baixo do número marca as ligas que mudaram de tamanho ou de formato: são 21 das 38. Nove têm hoje mais clubes e oito têm menos. **[REVISOR: correção 2.]**

Há ainda quatro que parecem não ter mexido, mas mudaram pelo meio: Bulgária, Estónia, Macedónia do Norte e Turquia. A liga turca chegou a ter 21 clubes em 2020/21, porque a pandemia levou a federação a suspender as descidas na época anterior. Entretanto, voltou aos 18.

E o formato, mudou em que sentido?

[G2]

Nos dois. Oito ligas passaram a ter fase final e cinco largaram-na. A Suíça adotou-a em 2023/24, quando passou de 10 para 12 clubes. A Bélgica largou-a esta época e joga agora como nós: 18 clubes, duas voltas. Outras duas mudaram e voltaram atrás.

As outras 23 mantiveram sempre o mesmo formato, embora dez delas tenham mexido no número de clubes.

Feitas as contas, há hoje mais ligas com fase final do que em 2016/17: 15, contra 12. Mas já foram 16. Porque é que cada uma mudou, não investigámos.

### 3. País grande, liga grande?

Os países com mais gente têm ligas maiores? E com quem se parece Portugal? Juntámos os 38 países em quatro grupos, só pela população e pelo número de clubes.

[G3]

Em regra, sim: a liga de um país com o dobro da população de outro tem, em média, mais 1,8 clubes. **[REVISOR: recomendação 1.]**

Portugal está bem acima da linha. Com a nossa população, ela daria cerca de 15 clubes, e temos 18. Só o País de Gales se afasta mais para cima; a Bélgica e a Noruega ficam quase tão acima como nós.

Nos países de tamanho médio, como o nosso, a população já não chega para adivinhar. A Hungria tem 9,5 milhões de habitantes e 12 clubes; Portugal tem 11,4 milhões e 18. O nosso grupo é o dos países médios com ligas grandes, com a Bélgica, a Chéquia, a Noruega, os Países Baixos, a Roménia, a Suécia e a Ucrânia. **[REVISOR: correção 1.]**

Os grupos são aproximados: seis países, como o País de Gales e a Irlanda, mudavam de grupo com outra forma de fazer a conta. E uma coisa andar a par da outra não prova que seja a população a decidir o tamanho da liga.

### 4. Então, somos a exceção?

Não somos os únicos, mas também não somos a regra. Portugal não mudou em nenhuma das 11 épocas e ganhou companhia: as ligas com 18 clubes e duas voltas eram quatro e são sete. Além da nossa, são as da Alemanha, dos Países Baixos e da Turquia e, agora, também as da Bélgica, da França e da Polónia.

Dos 10 países com 18 ou mais clubes, Portugal é o que tem menos habitantes. Também não é cá que o campeão joga mais: em 19 das 38 ligas, faz mais do que os 34 jogos do português.

**Em resumo**

- **Duas voltas são a minoria:** 13 das 38 ligas decidem assim o campeão; 15 têm fase final e 10 jogam três ou quatro voltas.
- **Mais de metade mudou:** 21 ligas têm hoje outro número de clubes, outro formato ou as duas coisas, e não foram todas no mesmo sentido.
- **Mais gente, ligas maiores, em regra:** Portugal tem mais clubes do que a sua população faria esperar.
- **Portugal ficou igual:** 18 clubes e duas voltas, como hoje em mais seis ligas.

## Correções ao dossier

1. **Secção 5, «Sérvia e Chéquia».** A frase da Chéquia inverte a ordem. A CNN Prima é de 17 de julho de 2020 e já dá por aprovados os 18 clubes sem fase final para 2020/21. Nessa data, as duas últimas jornadas da permanência ainda estavam marcadas para 23 e 26 de julho. Só depois o grupo ficou por acabar.
   - Sugestão: «Na Chéquia, com a época atrasada pela pandemia e casos de covid-19 no Karviná, os clubes aprovaram a 17 de julho de 2020 cancelar o play-off de descida e jogar 2020/21 com 18 clubes e sem fase final (CNN Prima). O grupo da permanência acabou depois por não se concluir e ninguém desceu (RSSSF).»
   - A conclusão «consequência da pandemia» mantém-se. O `estado.md` dá esta ponta por fechada: fecha depois de emendada a frase.
2. **Secção 5, «Como obter».** O script do mapa tem os códigos escritos nele; não os lê de `leagues-data.ts`.
3. **Secção 9.** Faltam as fontes novas: Big Kyiv, TFF, RSSSF da Sérvia e da Chéquia de 2019/20, Danas e CNN Prima.

## 7. Fontes consultadas

Acesso a 2026-12-28.

- [Big Kyiv, 22-10-2026](https://bigkyiv.com.ua/naselennya-ukrayiny-skorotylosya-do-285-miljona-lyudej-libanova/): 28,5 milhões e território controlado.
- [Ukrainska Pravda, 22-10-2026](https://www.pravda.com.ua/eng/news/2026/10/22/8059280/): 28,5 milhões, sem território.
- [RSSSF, Sérvia 2019/20](https://rsssf.org/tabless/serv2020.html).
- [Danas, 31-07-2020](https://www.danas.rs/sport/superliga-jaca-od-korona-virusa/).
- [RSSSF, Chéquia 2019/20](https://rsssf.org/tablest/tsje2020.html).
- [CNN Prima, 17-07-2020](https://cnn.iprima.cz/revoluce-v-prvni-ceske-fotbalove-lze-poprve-ji-bude-hrat-18-klubu).
- CSV do artigo em `apps/web/public/data/ligas-europeias/`, base das contas refeitas.
