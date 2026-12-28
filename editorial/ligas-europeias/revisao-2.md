# Revisão 2: ligas-europeias

Revisão parcial, a 2026-12-28, do que mudou desde o commit `2c641a9` (HEAD `b1800e6`): rascunho v2, adenda do dossier (N31 a N37), mapa de números, página, separadores Dados e Método e os três gráficos.

## 1. Veredito

**Publicar com correções.** Há **1 correção bloqueante**, de uma só oração, no separador Método. O título, os achados, a escolha dos gráficos e todos os números do artigo mantêm-se.

As três correções bloqueantes da revisão 1 foram aplicadas e confirmei-as. O G3, os grupos e a regressão reproduzem-se a partir dos CSV com código meu.

### Bloqueante

**B1. Método, «A linha de tendência»: a explicação «porque nenhuma liga passa dos 20 clubes» não está no dossier e os dados não a sustentam.**
- O dossier regista só o facto: acima de 12,5 milhões (10 países) o R² cai para 0,27. Não dá causa.
- Os três países mais populosos desses dez têm 18 clubes, abaixo do limite de 20: França (69,1 milhões), Alemanha (83,5) e Turquia (85,7). Ficam 1,3 a 1,8 clubes abaixo da linha. O teto não explica isso.
- Com 10 países e um intervalo curto, um R² menor tem outras leituras possíveis. Nenhuma foi testada.
- O que mudar, em `metodo/page.tsx` e no rascunho: «Acima de 12,5 milhões de habitantes a relação é bem mais fraca.» Cortar o resto da frase.

### Correções não bloqueantes

1. **O filtro fica ligado entre as secções 1 e 2.** A secção 1 manda filtrar de 9 a 12 milhões. A secção 2 diz «Volta ao mapa… são 21 das 38», mas o mapa filtrado mostra «com traço… (5)» e «com pontos… (0)». Acrescentar: «Volta ao mapa, carrega em «Mostrar todos» e escolhe 2016/17.»
2. **G2, «desde» sem definição à vista.** Nas faixas conta só o formato; no quadro e na tabela conta formato e clubes juntos. Os anos diferem em cinco países:

   | País | Faixas (G2) | Quadro e tabela |
   |---|---|---|
   | Polónia | 2020/21 | 2021/22 |
   | Ucrânia | 2020/21 | 2021/22 |
   | Lituânia | 2020 | 2021 |
   | Bósnia e Herzegovina | 2018/19 | 2025/26 |
   | Sérvia | 2021/22 | 2026/27 |

   Juntar à legenda do G2: «“desde” é a época em que começou o formato atual, mesmo que o número de clubes tenha mudado depois.»
3. **G3 não assinala o Kosovo.** Os 10 clubes estão por confirmar e o mapa marca-os com asterisco. Juntar à legenda do G3: «Os 10 clubes do Kosovo estão por confirmar.»
4. **Leitor de ecrã no filtro:** ouve «1 milhões de habitantes». Usar o singular em `formatValue` (`LeaguesMap.tsx`).
5. **Números escritos à mão no Método:** «12,5 milhões», «10 mil», «95%» e «um e três países» (`metodo/page.tsx`). Os valores estão certos, mas deviam vir do script.
6. **Ucrânia, «só no território controlado pelo governo»:** a notícia não o diz para os 28,5 milhões. Só o diz para uma estimativa de julho, de 29 milhões. É uma dedução plausível, mas o Método, o quadro, o CSV e o dossier apresentam-na como da fonte. Sugestão: «…para meados de 2026; pelo valor, refere-se ao território controlado pelo governo, embora a notícia não o diga». A revisão 1 notou-o (C37) e a frase ficou igual.
7. **Rasto das contas do Método:** o script não faz as contas sem cada país, sem o Reino Unido, acima de 12,5 milhões nem só com o número de clubes. O `mapa-numeros.md` também não lista os números do Método sobre a linha e os grupos. Refiz as contas e batem certo.

### Recomendações (o editor decide)

1. **«Quando a população duplica»** soa a mudança no tempo. A conta compara países no mesmo ano. Sugestão: «um país com o dobro da população tem, em média, mais 1,8 clubes». Vale para o artigo, a chave da linha e o Método («vale mais 1,8 clubes»).
2. **Portugal não está isolado acima da linha.** Portugal fica +3,3, a Bélgica +3,2 e a Noruega +3,1. «Só o País de Gales se afasta mais para cima» é verdade, mas sugere um segundo lugar destacado. Sugestão: dizer que a Bélgica e a Noruega ficam quase tão acima. Os dois valores têm de entrar primeiro no dossier.
3. **«Muda o mapa para “N.º de clubes”: o formato anda a par…»** Nessa vista, o formato deixa de se ver. Sugestão: «Alterna o mapa entre “Formato” e “N.º de clubes”».
4. **Secção 3 repete as fichas** (intervalos dos grupos e vizinhos de Portugal). Os grupos foram feitos com o número de clubes, por isso os intervalos de clubes não são prova independente. A prova é a linha: pô-la primeiro.
5. **«Em resumo» não tem o achado da secção 3.** Juntar um ponto (ver o texto revisto).
6. **«Agora com mais seis ligas iguais»** pode ler-se como seis novas. Entraram três.
7. **Vista por clubes:** o verde mais claro (`#dfeed8`) tem quase a mesma luminosidade do cinzento «fora da comparação» (`#e3e7ee`). Os números distinguem-nos, mas convém escurecer o primeiro tom.
8. **G3, acesso aos valores:** o desenho está escondido dos leitores de ecrã e as fichas não dão os clubes e a população de cada país. Estão na tabela «Grupos de países»: juntar por baixo do gráfico uma ligação para «Dados», como no mapa.
9. **«R² = 0,74»** na legenda do G3 é jargão sem explicação. Já está no Método: tirar da legenda.
10. **Tempo de leitura:** a página diz «11 min» para 782 palavras de artigo. O contador do site parece incluir o texto dos gráficos.
11. **Capa** (revisão 1, recomendação 6): continua por decidir, como regista o `estado.md`.

### Estado das correções da revisão 1

| Revisão 1 | Estado |
|---|---|
| B1: 20 → 19 ligas | Aplicada no texto, na conta (`championGames`), no teste, no script, no dossier e no mapa de números |
| B2: Albânia «desde 2023/24» | Aplicada no quadro, na tabela e em `mudancas.csv` |
| B3: épocas de ano civil no texto alternativo do G2 | Aplicada; ouvi o texto de Finlândia, Lituânia, Estónia e Moldávia no DOM |
| Correções 1 a 5 | Aplicadas. Entraram novos números à mão (correção 5 acima) |
| Recomendações 1 a 5 e 7 | Aplicadas. A 6 (capa) está pendente |

### O que vi e o que ficou de fora

- **Vi desenhados:** os três gráficos a 390 px e 1280 px; a vista por número de clubes nas duas épocas; o filtro de 9 a 12 milhões; o G3 também a 320, 768, 820 e 1000 px; os 38 quadros de país; a imagem de partilha. Sem erros de consola, sem transbordo horizontal e sem nomes sobrepostos no G3. No G3, os pontos, as marcas do eixo e a linha batem com os dados.
- **Corri:** `npm test` (325 testes, sem falhas) e `count-words.py` (782 palavras, limite 1800).
- **Não corri:** `lint`, `typecheck`, `build` nem os scripts de dados (escreveriam ficheiros).
- **Ficou de fora:** as fontes de cada liga que não mudaram desde a revisão 1; o ONS e o Kosovo na origem (verificados na revisão 1); o desenho da geometria; a página inicial. No separador Dados só vi desenhada a primeira tabela.

## 2. Verificação de factos

| N.º | ID | Afirmação | Estado | Valor correto ou nota | Fonte |
|---|---|---|---|---|---|
| C1 | N102, N103, N106, N118, N126 | Cinco grandes ligas a duas voltas, com 18 ou 20 clubes | ✅ | | `ligas-por-epoca.csv` |
| C2 | N25, N26 | 18 ou mais: todas a duas voltas; 14 ou menos: nenhuma | ✅ | Nas duas épocas | recontagem |
| C3 | N24 | De 9 a 12 milhões ficam oito países, com os três formatos | ✅ | 3 a duas voltas, 1 a três ou quatro, 4 com fase final; bate com o mapa filtrado | recontagem; API do Eurostat |
| C4 | N30, secção 5 | Turquia: 21 clubes em 2020/21 por as descidas terem sido suspensas com a pandemia | ✅ | | [TFF, TamSaha 189](https://www.tff.org/Resources/Tamsaha/189/38-39/) |
| C5 | N16, N30 | 8 passaram a ter fase final, 5 largaram-na, 2 voltaram atrás | ✅ | | `historico.csv` |
| C6 | cálculo | 23 mantiveram o formato; 10 delas mudaram de tamanho | ✅ | França, País de Gales, Irlanda, Dinamarca, Letónia, Kosovo, Macedónia do Norte, Roménia, Bulgária, Turquia | `historico.csv` |
| C7 | N4, N7, N17 | Fase final: 15 contra 12; já foram 16 | ✅ | | idem |
| C8 | N32 | Quatro grupos: 12, 11, 8 e 7 países | ✅ | Reproduzido com k-means próprio | `populacao.csv`, `ligas-por-epoca.csv` |
| C9 | N32 | Primeiro grupo: até 5,5 milhões, 8 a 12 clubes | ✅ | 1,36 a 5,51 milhões | idem |
| C10 | N32 | Último grupo: mais de 36 milhões, 18 ou 20 clubes | ✅ | 36,3 a 85,7 milhões | idem |
| C11 | N35 | Mais 1,8 clubes por duplicação da população | ✅ | 1,77. Ver recomendação 1 sobre a redação | regressão refeita |
| C12 | N36 | A linha dá a Portugal cerca de 15 clubes | ✅ | 14,7 | idem |
| C13 | N36 | Só o País de Gales se afasta mais para cima | ✅ | Gales +4,6; Portugal +3,3; Bélgica +3,2; Noruega +3,1 | idem |
| C14 | N101, N124 | Hungria 9,5 milhões e 12 clubes; Portugal 11,4 e 18 | ✅ | | API do Eurostat |
| C15 | N32 | Os sete vizinhos de grupo de Portugal | ✅ | | recontagem |
| C16 | N33 | Seis países mudavam de grupo | ✅ | Gales, Irlanda do Norte, Irlanda, Noruega, Polónia, Ucrânia | cinco variantes refeitas |
| C17 | N20, N21 | 18 clubes e duas voltas: eram quatro, são sete, com os nomes | ✅ | | recontagem |
| C18 | N22 | Portugal é o menos populoso dos 10 com 18 ou mais | ✅ | | `populacao.csv` |
| C19 | N28 | Em 19 das 38, o campeão faz mais de 34 jogos | ✅ | 19 mais, 7 iguais, 12 menos | `ligas-por-epoca.csv` |
| C20 | N5 a N7, N9, N21 | «Em resumo» | ✅ | 13, 15, 10, 21, seis | recontagem |
| C21 | N101 a N138 | G1: 8 a 20 clubes; classes 10, 13, 7, 8 (2016/17) e 11, 11, 6, 10 (2026/27) | ✅ | | recontagem; vistas desenhadas |
| C22 | N132 | G1: Albânia «É assim desde 2023/24» | ✅ | | `historico.csv` |
| C23 | N34 | G3: 9 em 12, 10 em 11, 6 em 8, 7 em 7 | ✅ | | recontagem |
| C24 | N31, N35 | Método: R² 0,74; intervalo de 1,5 a 2,1; nada tão forte em 10 mil baralhamentos | ✅ | 0,743; 1,46 a 2,08; 0 em 10 mil com outra semente | cálculo próprio |
| C25 | adenda | Método: o resultado mantém-se sem cada país, sem o Reino Unido e com a Ucrânia de 2022 | ✅ | Declive 1,72 a 1,83; 1,84; 1,75 | idem |
| C26 | N37 | Falha por mais de dois clubes em 10 dos 38 | ✅ | | idem |
| C27 | não está | Acima de 12,5 milhões é mais fraca «porque nenhuma liga passa dos 20 clubes» | 🚩 | O R² de 0,27 confirma-se; a causa não (B1) | idem |
| C28 | N33, adenda | Em cada variante mudam um a três países; o número de clubes diz tanto sobre o formato como os grupos | ✅ | 3, 2, 2, 1, 2; 33 contra 32 ligas | idem |
| C29 | N101 a N138 | Populações do Eurostat, incluindo a da Turquia (2025) e a Ucrânia de 2022 | ✅ | 32 valores iguais; 40 997 698 | [API do Eurostat, tps00001](https://ec.europa.eu/eurostat/databrowser/view/tps00001/default/table?lang=en), atualização de 26-11-2026 |
| C30 | N137 | Ucrânia: 28,5 milhões, «só no território controlado pelo governo» | ⚠️ | O valor confirma-se; o âmbito é dedução (correção 6). Não mudou desde a revisão 1 | [Ukrainska Pravda, 22-10-2026](https://www.pravda.com.ua/eng/news/2026/10/22/8059280/) |

Fora C27, não encontrei factos na página que faltem no dossier.

## 3. Rigor

### Comparações

| Comparação | Mesma base? | Decisão |
|---|---|---|
| Jogos do campeão, liga a liga, contra os 34 de Portugal | Sim | Certo |
| Populações no G3 (ONS 2025, Turquia 2025, Ucrânia estimada em 2026) | Datas e território diferentes | Aceitável: a escala é logarítmica, o Método diz as diferenças e a conta com a Ucrânia de 2022 não muda a conclusão |
| Clubes por população, 38 países em 2026/27 | Mesma época prevista | Certo |
| «Desde» nas faixas contra «É assim desde» no quadro | **Não**: formato contra formato e clubes | Correção não bloqueante 2: as duas contas estão certas, falta dizer qual é qual |
| Contagens do mapa filtrado contra o texto da secção 2 | **Não** enquanto o filtro estiver ligado | Correção não bloqueante 1 |
| Cinco variantes do agrupamento | Mesmos países e época | Certo |

### Raciocínio
- **Causalidade no artigo:** bem tratada. «Não prova que seja a população a decidir» está junto do gráfico. A exceção é a chave «quando a população duplica» (recomendação 1) e a causa de B1.
- **Grupos:** a separação é moderada (silhueta de 0,53) e os nomes sobrepõem-se: Gales, com 3,2 milhões, é «médio» e a Irlanda, com 5,5, é «pequeno». O artigo diz que são aproximados. Aceitável.
- **Dossier, secção 7:** desaconselhava um gráfico de população contra número de clubes. O editor decidiu fazê-lo. O artigo leva a ressalva.
- **Veritasium:** a secção 3 pergunta antes do gráfico, e o gráfico está logo abaixo, sempre visível. Cumpre.
- **Os gráficos primeiro:** recomendação 4.

## 4. Revisão linguística

- **Ortografia/AO90:** nada a assinalar.
- **Brasileirismos:** nada a assinalar.
- **Números e unidades:** «1 milhões de habitantes» no texto para leitores de ecrã (correção 4).
- **Gramática:** nada a assinalar no corpo do artigo nem nos separadores.

## 5. Legibilidade

1. **Desligar o filtro antes de contar.**
   - Antes: «Volta ao mapa e escolhe 2016/17.»
   - Depois: «Volta ao mapa, carrega em «Mostrar todos» e escolhe 2016/17.»
2. **Comparar países, não o tempo.**
   - Antes: «quando a população duplica, a liga tem, em média, mais 1,8 clubes.»
   - Depois: «um país com o dobro da população tem, em média, mais 1,8 clubes.»
3. **Pedir o que se consegue ver.**
   - Antes: «Muda o mapa para «N.º de clubes»: o formato anda a par do tamanho da liga.»
   - Depois: «O formato anda a par do tamanho da liga: alterna o mapa entre «Formato» e «N.º de clubes».»
4. **Secção 3 mais curta.**
   - Antes: «Em regra, sim. Os 12 países do primeiro grupo… Os sete do último… A linha de tendência resume-o…»
   - Depois: «Em regra, sim: um país com o dobro da população tem, em média, mais 1,8 clubes.»
5. **Fechar a secção 3 no resumo.**
   - Antes: três pontos.
   - Depois: juntar «**Mais gente, ligas maiores, em regra:** Portugal tem mais clubes do que a sua população faria esperar.»

## 6. Texto revisto

Só B1 é obrigatória. As outras mudanças marcadas são correções não bloqueantes ou recomendações.

**Título:** Em que países da Europa se joga um campeonato como o nosso?

**Subtítulo:** Quantos clubes tem cada liga, como se joga e o que mudou em dez anos: um mapa de 2016/17 a 2026/27.

### 1. Joga-se como cá?

Dezoito clubes, todos contra todos, em casa e fora. Quem soma mais pontos é campeão. É assim em Portugal e, com 18 ou 20 clubes, em Inglaterra, Espanha, Itália, Alemanha e França. É fácil pensar que é assim em toda a Europa.

Será? Vê quantos clubes tem a liga principal de cada país e como se decide o campeão.

[G1]

Duas voltas não são a regra. Em 2026/27, só 13 das 38 ligas decidem o campeão assim. Em 15 há uma **fase final**: depois da fase regular, os primeiros jogam entre si e é aí que se decide o título. Na Escócia, por exemplo, os 12 clubes jogam três voltas e depois dividem-se em dois grupos de seis.

Nas outras 10, os clubes encontram-se **três ou quatro vezes**, sem divisão. Na Croácia, são 10 clubes e quatro voltas.

O formato anda a par do tamanho da liga: alterna o mapa entre «Formato» e «N.º de clubes». Todas as que têm 18 ou mais clubes jogam a duas voltas; nenhuma com 14 ou menos o faz. A conta ajuda a perceber: com 12 clubes, duas voltas dão só 22 jogos a cada um. Com 18, dão 34. **[REVISOR: recomendação 3.]**

Já o tamanho do país não chega para adivinhar o formato. Filtra o mapa entre 9 e 12 milhões de habitantes: ficam a Áustria, a Bélgica, a Chéquia, a Grécia, a Hungria, Portugal, a Suécia e a Suíça. Juntos, usam os três.

### 2. E era assim há dez anos?

Volta ao mapa, carrega em «Mostrar todos» e escolhe 2016/17. Um traço por baixo do número marca as ligas que mudaram de tamanho ou de formato: são 21 das 38. Nove têm hoje mais clubes e oito têm menos. **[REVISOR: correção 1; o filtro da secção 1 continua ligado.]**

Há ainda quatro que parecem não ter mexido, mas mudaram pelo meio: Bulgária, Estónia, Macedónia do Norte e Turquia. A liga turca chegou a ter 21 clubes em 2020/21, porque a pandemia levou a federação a suspender as descidas na época anterior. Entretanto, voltou aos 18.

E o formato, mudou em que sentido?

[G2]

Nos dois. Oito ligas passaram a ter fase final e cinco largaram-na. A Suíça adotou-a em 2023/24, quando passou de 10 para 12 clubes. A Bélgica largou-a esta época e joga agora como nós: 18 clubes, duas voltas. Outras duas mudaram e voltaram atrás.

As outras 23 mantiveram sempre o mesmo formato, embora dez delas tenham mexido no número de clubes.

Feitas as contas, há hoje mais ligas com fase final do que em 2016/17: 15, contra 12. Mas já foram 16. Porque é que cada uma mudou, não investigámos.

### 3. País grande, liga grande?

Os países com mais gente têm ligas maiores? E com quem se parece Portugal? Juntámos os 38 países em quatro grupos, só pela população e pelo número de clubes.

[G3]

Em regra, sim: um país com o dobro da população tem, em média, mais 1,8 clubes. **[REVISOR: recomendações 1 e 4; os intervalos dos grupos já estão nas fichas.]**

Portugal está bem acima da linha. Com a nossa população, ela daria cerca de 15 clubes, e temos 18. Só o País de Gales se afasta mais para cima.

No meio, a população já não chega para adivinhar. A Hungria tem 9,5 milhões de habitantes e 12 clubes; Portugal tem 11,4 milhões e 18. O nosso grupo é o dos países médios com ligas grandes, com a Bélgica, a Chéquia, a Noruega, os Países Baixos, a Roménia, a Suécia e a Ucrânia.

Os grupos são aproximados: seis países, como o País de Gales e a Irlanda, mudavam de grupo com outra forma de fazer a conta. E uma coisa andar a par da outra não prova que seja a população a decidir o tamanho da liga.

### 4. Então, somos a exceção?

Não somos os únicos, mas também não somos a regra. Portugal não mudou em nenhuma das 11 épocas e ganhou companhia: as ligas com 18 clubes e duas voltas eram quatro e são sete. Além da nossa, são as da Alemanha, dos Países Baixos e da Turquia e, agora, também as da Bélgica, da França e da Polónia.

Dos 10 países com 18 ou mais clubes, Portugal é o que tem menos habitantes. Também não é cá que o campeão joga mais: em 19 das 38 ligas, faz mais do que os 34 jogos do português.

**Em resumo**

- **Duas voltas são a minoria:** 13 das 38 ligas decidem assim o campeão; 15 têm fase final e 10 jogam três ou quatro voltas.
- **Mais de metade mudou:** 21 ligas têm hoje outro número de clubes, outro formato ou as duas coisas, e não foram todas no mesmo sentido.
- **Mais gente, ligas maiores, em regra:** Portugal tem mais clubes do que a sua população faria esperar. **[REVISOR: recomendação 5; N35, N36.]**
- **Portugal ficou igual:** 18 clubes e duas voltas, agora uma de sete ligas assim. **[REVISOR: recomendação 6; N21.]**

### Textos dos gráficos e separadores (só o que muda)

- **Método, «A linha de tendência»:** «…Acima de 12,5 milhões de habitantes a relação é bem mais fraca. E estes países são os que o editor escolheu, não uma amostra ao acaso.» **[REVISOR: bloqueante B1; cortada a causa.]**
- **Método, «A população» (correção 6):** «Ucrânia: 28,5 milhões, estimativa do Instituto Ptukha para meados de 2026; pelo valor, refere-se ao território controlado pelo governo, embora a notícia não o diga; não há número oficial.»
- **Método, mesma entrada da linha:** «Um país com o dobro da população tem, em média, mais 1,8 clubes, com um intervalo de confiança de 95% entre 1,5 e 2,1.»
- **G2, legenda, a juntar:** «“desde” é a época em que começou o formato atual, mesmo que o número de clubes tenha mudado depois.»
- **G3, linha:** «Linha de tendência: um país com o dobro da população tem, em média, mais 1,8 clubes.»
- **G3, legenda, a juntar:** «Os 10 clubes do Kosovo estão por confirmar.»

## Correções ao dossier

Não encontrei valores errados. N31 a N37 reproduzem-se a partir dos CSV.

- **N137 e secção 5:** marcar «território controlado pelo governo» como dedução a partir da estimativa de julho, e não como dito pela fonte para os 28,5 milhões.

Se o editor aceitar a recomendação 2, o analista deve registar primeiro os resíduos da Bélgica (+3,2) e da Noruega (+3,1) junto de N36.

## 7. Fontes consultadas

Acesso a 2026-12-28.
- [Eurostat, tps00001](https://ec.europa.eu/eurostat/databrowser/view/tps00001/default/table?lang=en), pela API (2022, 2025 e 2026; atualização de 26-11-2026).
- [Federação turca, TamSaha n.º 189](https://www.tff.org/Resources/Tamsaha/189/38-39/): descidas de 2019/20 anuladas e 21 clubes em 2020/21.
- [Ukrainska Pravda, 22-10-2026](https://www.pravda.com.ua/eng/news/2026/10/22/8059280/): 28,5 milhões, sem indicar o território.
- CSV do artigo em `apps/web/public/data/ligas-europeias/`, base das contas refeitas. As fontes de cada liga, do ONS e do Kosovo são as verificadas na revisão 1.
