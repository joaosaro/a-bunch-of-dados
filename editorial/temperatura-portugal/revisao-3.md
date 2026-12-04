# Revisão 3: temperatura-portugal (rascunho v3)

Revisor independente (skill `editor-dados`), 2026-12-04. Revisão parcial: o que mudou desde `revisao-2.md`. Temas: nenhum (o dossier não indica skill de tema; não carreguei nenhuma). Data de publicação: assumo 4 de dezembro de 2026.

## 1. Veredito

**Publicar com correções. 2 correções bloqueantes.** A Técnica Veritasium está cumprida no essencial: título e subtítulo não dão a resposta, o palpite vem antes de qualquer número, o método só aparece depois da primeira revelação e o fecho responde à pergunta. Não encontrei nenhum número errado. Os valores mensais da vista 2 de V2 estão certos, mas ainda não têm ID, e uma instrução do separador Dados pode produzir um deles arredondado de forma errada. A frase nova sobre a exceção generaliza demais.

**O que vi:** o rascunho v3 inteiro, o mapa de números v3 e a diferença para o v2. Voltei a descarregar a série PT100 e as normais das estações e corri o gerador numa cópia fora do repositório: os 7 CSV são idênticos. Recalculei à parte, a partir da série e dos valores mensais, as diferenças mensais dos dois pares de períodos e os declives. Confirmei nas páginas do IPMA o boletim mais recente (outubro de 2026), o abrigo e a altura de 1,5 m.

**O que ficou de fora:** não voltei a abrir os PDF dos boletins mensais nem anuais (a `revisao-1.md` e a `revisao-2.md` conferiram-nos; o gerador confirma a coerência com a série); os números do dossier que não entram no artigo; Pplware e OMM, que não estão no texto. Não há página implementada: quiz e gráficos foram revistos só pela especificação.

`count-words.py`: **469 / 500, passa**. Só há Essencial.

### Bloqueantes

**B1. «Em tendências mais curtas» generaliza.**
O corpo diz: «Não é uma regra: em tendências mais curtas, por exemplo entre 1971 e 2000, as mínimas subiram um pouco mais depressa». Lê-se como se isso acontecesse nas tendências curtas em geral. Não acontece: em 1981–2010 o declive das máximas é 0,20 °C por década e o das mínimas 0,00; em 1991–2020, 0,39 e −0,14 (cálculo meu). A inversão só existe em alguns intervalos (1961–1990, 1971–2000, 1976–2000).

Corrigir para: «Não é uma regra: em alguns intervalos mais curtos, como 1971–2000, as mínimas subiram um pouco mais depressa (cálculo nosso).» Também resolve o termo «tendências», que o corpo não explica. O texto encurta.

**B2. Vista 2 de V2 e tabela 2: valores sem ID e instrução que arredonda mal.**
- Os 24 valores mensais de 1961–1990 → 1991–2020 não estão no dossier nem no gerador (o gerador só calcula `tmaxChange` e `tminChange` de 2016–2025 contra 1931–1960).
- O separador Dados manda calcular as diferenças «a partir do módulo», que já vem arredondado a duas casas. Em agosto, nas máximas, isso dá 29,89 − 28,64 = 1,25, que o código pode mostrar como 1,2. O valor sem arredondar é 1,255, ou seja, 1,3. Contradiz a frase do Método «As diferenças são calculadas antes de arredondar».

Corrigir: o analista acrescenta os valores ao dossier (tabela em «Correções ao dossier») e ao gerador, sem arredondar; na tabela 2 do rascunho, trocar «calculadas a partir do módulo» por «calculadas pelo gerador antes de arredondar»; atualizar o mapa (tirar o «pendente»). O texto do artigo não muda.

### Antes de publicar (decisões do editor)
- **Título.** Passa o teste da skill (não responde, premissa verdadeira, não é de sim/não). Mas `references/titulos.md` diz «perguntas só do tipo porquê/como», e este é uma pergunta de alternativa. Foi proposto pelo editor: confirmar a exceção. Sozinho, «O continente» também pode ler-se como a Europa; «Portugal continental aqueceu. Mais de dia ou de noite?» evita-o.
- **Frase de conclusão** (publication gate): ver recomendação R1.

## 2. Técnica Veritasium

| Passo | Estado | Nota |
|---|---|---|
| 1. Uma pergunta concreta | Cumprido, com reparo | «Aqueceram mais os dias ou as noites?». Há depois um segundo palpite (V1) e uma segunda pergunta («E 2026?»), ambos decisão de ordem do editor (R6) |
| 2. O leitor compromete-se | Cumprido | Q1 sem números; as três opções são plausíveis. Nenhum título, subtítulo, legenda de imagem ou parágrafo anterior responde |
| 3. A intuição levada a sério | Cumprido, com reparo | Só justifica as duas opções erradas (R3) |
| 4. Revelação | Cumprido | V2 e três frases. Confirma «dias» e traz o inesperado: março desceu nas mínimas |
| 5. Porquê e como | Cumprido | Método depois da revelação. Antes dela só há a definição de dia e noite, necessária para a pergunta. Não há «porquê» causal, e o texto di-lo |
| 6. Volta à pergunta | Cumprido | «Então, dias ou noites?» responde. O Essencial continua com 2026 (R1) |

A resposta do quiz e o título de V2 aparecem logo a seguir ao palpite: é a revelação, não é uma fuga. O título de V1 («14 °C») também é a revelação desse bloco.

## 3. Verificação de factos

Acesso: 2026-12-04. «Rev.» = cálculo meu sobre os dados do IPMA. Siglas F1–F6 na secção 8.

| Nº | ID | Afirmação | Estado | Valor correto ou nota | Fonte |
|---|---|---|---|---|---|
| C1 | N22, N23, A2 | Título e abertura: o continente aqueceu / está mais quente | Verificado | +1,30 e +0,65 °C | F1; Rev. |
| C2 | — | Subtítulo: máximas e mínimas desde 1931, mês a mês | Verificado | Série desde 01/1931 | F1 |
| C3 | N20, N21, N23 | Q1: mais os dias | Verificado | Máximas sobem mais nos dois pares de períodos, nos 12 meses | F1; Rev. |
| C4 | N20, N21 | +1,9 e +0,7 | Verificado | 1,94; 0,66 | F1; Rev. |
| C5 | N25 | Máximas subiram em todos os meses, 1,2 a 2,8 | Verificado | Nov. 1,16; mar. 1,20; maio 2,76 | F1; Rev. |
| C6 | N26 | Mínimas subiram menos; março −0,3 | Verificado | −0,30. Ver R7 (redação) | F1; Rev. |
| C7 | N23 | 1961–1990 → 1991–2020: +0,9 e +0,4 | Verificado | 0,90; 0,40 | F1; Rev. |
| C8 | N48 | Exceção 1971–2000 | **Impreciso** (B1) | 0,54 contra 0,50 °C por década está certo; «em tendências mais curtas» generaliza | F1; Rev. |
| C9 | N39 | Calculado pelo IPMA; cerca de 50 estações; combinação não descrita | Verificado | Sem alteração desde a revisão 2 | F1 |
| C10 | N40, N46 | 1,5 m e abrigo contra sol e chuva | Verificado | «abrigo de plástico ou de fibra de vidro» | F3, F4 |
| C11 | N42, N43 | 00–24 UTC; temperatura média = ponto a meio | Verificado | Meia soma confirmada nos dados pelo gerador; as notas do boletim (00–24 UTC) não foram reabertas, vêm da revisão 2 | F6 |
| C12 | N11, N15 | Cerca de 14 °C em agosto, 8 °C em dezembro | Verificado | 13,96; 8,32 | F1; Rev. |
| C13 | N4, N11, N2 | Máx. 13,4 a 29,9; mín. 4,7 a 15,9; média anual 15,6 | Verificado | 15,615. O limite do arredondamento está no Método | F1 |
| C14 | N38 | Bragança 29,6 / 14,0; Faro 29,2 / 19,9 | Verificado | — | F2 |
| C15 | N20, N21, N23 | Fecho: aqueceram mais os dias | Verificado | Ver R1 | F1; Rev. |
| C16 | N29 | Jan.–out. 2026: 17,9; máximo desde 1931; +1,3 sobre 16,5 | Verificado | 17,87; 16,53; segue-se 2025 (17,54) | F1, F5; Rev. |
| C17 | N25, N26, N20, N21 | V2, vista 1: título, maio +2,8, março −0,3, ano +1,9 / +0,7 | Verificado | — | F1; Rev. |
| C18 | N23 | V2, vista 2: ano +0,9 / +0,4; título «o mesmo padrão» | Verificado | Máximas sobem mais nos 12 meses | F1; Rev. |
| C19 | sem ID | V2, vista 2: fevereiro nas mínimas cerca de −0,5, e restantes meses | **Fora do dossier** (B2); valores certos | −0,485. É o único mês negativo. Tabela no fim | F1; Rev. |
| C20 | N11, N15 | V1: título e anotações 14,0 e 8,3 | Verificado | — | F1 |
| C21 | N48 | Método: máximas sobem mais nas tendências longas; exceção «por exemplo» | Verificado | — | Rev. |
| C22 | N1–N3, N18, N19 | Separadores Dados e Método (texto não alterado) | Verificado | CSV idênticos aos do gerador | F1 |
| C23 | N29–N31, N45 | Tabela 3 (2026 mês a mês) | Verificado | A uma casa, as diferenças tiradas do módulo coincidem com as do CSV | Rev. |
| C24 | ressalva 8 | Último boletim: outubro de 2026 | Verificado | Novembro ainda não está na lista | F5 |

### Vista 2 de V2: diferença 1991–2020 menos 1961–1990 (°C, cálculo meu, sem arredondamento intermédio)

| Mês | Máximas | Mínimas |
|---|---|---|
| janeiro | +0,410 | +0,052 |
| fevereiro | +0,664 | −0,485 |
| março | +1,373 | +0,715 |
| abril | +1,381 | +0,696 |
| maio | +1,324 | +0,887 |
| junho | +1,534 | +0,658 |
| julho | +1,030 | +0,479 |
| agosto | +1,255 | +0,823 |
| setembro | +0,378 | +0,045 |
| outubro | +0,482 | +0,337 |
| novembro | +0,383 | +0,303 |
| dezembro | +0,536 | +0,262 |
| ano (N23) | +0,896 | +0,398 |

## 4. Rigor

- **B1** (acima): generalização a partir de um exemplo.
- **R1. «Nos períodos que comparámos» (recomendada).** O parágrafo da exceção acaba de mostrar que também olhámos para 1971–2000, onde ganham as noites. O fecho deve nomear os períodos, como pede a ressalva 16: «Os dias. Entre 1931–1960 e 2016–2025, e também entre 1961–1990 e 1991–2020, a média das máximas subiu mais do que a das mínimas.» O campo «Conclusão» diz que esta é a frase que fecha o Essencial, mas o Essencial fecha com 2026: corrigir essa nota no rascunho e no mapa.
- **R2. Pergunta do quiz (recomendada).** «Desde os primeiros 30 anos da série» não diz até quando, e «série» ainda não foi explicada. Sugestão: «Entre 1931–1960 e 2016–2025, o que aqueceu mais no continente?», com as opções «Os dias / As noites / Por igual» (valores e resposta iguais).
- **R3. A intuição (recomendada).** «Apostar nas noites parece razoável» e «"Por igual" também tem lógica» são, para quem ainda não clicou, uma pista de que a certa é a opção não mencionada. Dar uma razão às três, sem factos novos (secção 7).
- **R4. Escala de V2 (recomendada, para a implementação).** Usar o mesmo domínio vertical nas duas vistas (cerca de −0,6 a +3 °C). Com escalas diferentes, as barras de +0,9 parecem tão altas como as de +1,9.
- **R5. Título da vista 2 (recomendada).** «O mesmo padrão» depende da outra vista. Sugestão: «Entre 1961–1990 e 1991–2020, as máximas também subiram mais em todos os meses» (verificado).
- **R6. Segundo palpite (decisão do editor).** «Quantos graus achas que há...» abre um segundo jogo sem quiz, quando a técnica pede uma pergunta só, e o título de V1 responde-lhe logo. Alternativa: «Um ano normal é a média de 1991 a 2020. Em agosto, quanto separa a tarde da noite?»
- Causalidade, base de comparação e 2026 (mesmos meses, provisório): sem problemas.

## 5. Revisão linguística

**Ortografia / AO90:** sem erros.

**Brasileirismos:** nenhum.

**Números e unidades:** vírgula decimal e «°C» coerentes.

**Gramática e clareza (recomendadas):**
- R7. «As mínimas subiram menos em todos os meses e, em março, até desceram»: em março não subiram. Sugestão: «Em todos os meses, as mínimas ficaram atrás das máximas e, em março, até desceram 0,3 °C.»
- R8. «guarda-se a máxima e a mínima» → «guardam-se a máxima e a mínima».
- R9. «tarde» continua por definir (o texto usa «entre a tarde e a noite» e «as tardes de Bragança e de Faro»): «Quando falamos do dia ou da tarde, referimo-nos à temperatura máxima de cada dia; da noite, à mínima.» Vinha da `revisao-2.md`.

## 6. Legibilidade (as mudanças que mais valem)

1. «em tendências mais curtas, por exemplo entre 1971 e 2000» → «em alguns intervalos mais curtos, como 1971–2000» (B1).
2. «Nos períodos que comparámos, aqueceram mais os dias» → «Os dias.», seguido dos períodos (R1).
3. «Desde os primeiros 30 anos da série (1931–1960), o que aqueceu mais?» → «Entre 1931–1960 e 2016–2025, o que aqueceu mais?» (R2).
4. «Quando falamos do dia, ...» → «Quando falamos do dia ou da tarde, ...» (R9).
5. «As mínimas subiram menos em todos os meses e, em março, até desceram» → «Em todos os meses, as mínimas ficaram atrás das máximas e, em março, até desceram» (R7).

## 7. Texto revisto

Só B1 é obrigatória no texto do artigo; as outras mudanças marcadas são recomendadas. B2 não muda o corpo. O corpo abaixo, com B1, R1, R3, R7, R8 e R9 aplicadas (sem R6), contado numa cópia com `count-words.py`, dá **482 / 500**.

### Título e subtítulo
Sem alterações (ver «decisões do editor»).

### Corpo (Essencial)

O continente está mais quente. Aqueceram mais os dias ou as noites?

Quando falamos do dia ou da tarde, referimo-nos à temperatura máxima de cada dia; da noite, à mínima. **[EDITOR: «tarde» definida, R9.]** Antes de veres os números, escolhe.

[Q1: pergunta «Entre 1931–1960 e 2016–2025, o que aqueceu mais no continente?»; opções «Os dias / As noites / Por igual». **[EDITOR: R2.]** Resto sem alterações.]

Cada resposta tem a sua lógica. É de tarde que o calor aperta. Uma noite quente que não deixa dormir fica na memória. E, se o clima aquece, porque não aqueceria tudo ao mesmo ritmo? **[EDITOR: razão para as três opções, sem factos novos, R3.]**

#### O que dizem os dados?

[V2: títulos e escala como em R4 e R5; vista 2 com os valores do gerador, B2.]

Entre 1931–1960 e a última década, 2016–2025, a média das máximas subiu 1,9 °C e a das mínimas 0,7 °C. As máximas subiram em todos os meses, entre 1,2 °C (novembro e março) e 2,8 °C (maio). Em todos os meses, as mínimas ficaram atrás das máximas e, em março, até desceram 0,3 °C.

Dez anos são pouco, e há valores provisórios desde novembro de 2020. Mas entre dois períodos de 30 anos, 1961–1990 e 1991–2020, o padrão repete-se: +0,9 °C nas máximas, +0,4 °C nas mínimas. Não é uma regra: em alguns intervalos mais curtos, como 1971–2000, as mínimas subiram um pouco mais depressa (cálculo nosso). **[EDITOR: B1, a exceção deixa de se aplicar às tendências curtas em geral.]** E estes números mostram quanto aqueceu, não porquê.

#### De onde vêm estes números?

O valor do continente é calculado pelo Instituto Português do Mar e da Atmosfera (IPMA). A série histórica usa cerca de 50 estações; as páginas que consultámos não dizem como são combinadas.

Hoje, nas estações automáticas do IPMA, a temperatura do ar é medida a 1,5 metros do chão, num abrigo que protege o sensor do sol e da chuva. De cada dia, das 0 às 24 horas UTC, a hora universal (na hora de verão, da 1h à 1h), guardam-se a máxima e a mínima. Não verificámos como se media em 1931.

A média das máximas de um mês é a média dessas máximas diárias; o mesmo para as mínimas. A «temperatura média» é o ponto a meio entre as duas: não é a leitura de um termómetro.

#### Como é um ano normal?

Um ano normal é a média de 1991 a 2020. Quantos graus achas que há, em agosto, entre a tarde e a noite?

[V1: sem alterações.]

Cerca de 14 °C, contra 8 °C em dezembro. A média das máximas vai de 13,4 °C em janeiro a 29,9 °C em agosto; a das mínimas, de 4,7 °C a 15,9 °C. A temperatura média do ano é 15,6 °C.

Mas ninguém mora na média do continente. Num agosto normal, as tardes de Bragança e de Faro quase empatam (29,6 °C e 29,2 °C de média das máximas), mas as noites não: 14,0 °C contra 19,9 °C.

#### Então, dias ou noites?

Os dias. Entre 1931–1960 e 2016–2025, e também entre 1961–1990 e 1991–2020, a média das máximas subiu mais do que a das mínimas. **[EDITOR: períodos nomeados, R1.]**

E 2026? De janeiro a outubro, a temperatura média foi 17,9 °C, a mais alta desde 1931 nesses dez meses: mais 1,3 °C do que o normal do mesmo período, 16,5 °C. São valores provisórios, e faltam novembro e dezembro.

### Fontes, separador Método e imagem
Sem alterações.

### Separador Dados
- Tabela 2: «e as diferenças 1931–1960 → 2016–2025 e 1961–1990 → 1991–2020, calculadas pelo gerador antes de arredondar e mostradas com uma casa.» **[EDITOR: B2.]**

## Correções ao dossier (para o analista)

1. **Novo ID (por exemplo N49):** diferenças mensais da média das máximas e das mínimas, 1961–1990 → 1991–2020 (tabela da secção 3), calculadas pelo gerador sem arredondar (B2). Nov. e dez. 2020 provisórios.
2. **Ressalva 16, E1, A2 e N48:** continua por acrescentar a janela 1961–1990, em que as mínimas também sobem mais depressa (0,235 contra 0,224 °C por década; cálculo meu). Em alternativa, escrever «por exemplo».

Nenhuma muda um número do corpo do artigo.

## 8. Fontes consultadas

Todas a 2026-12-04.
- F1. IPMA, Séries longas, série «Portugal Continental»: https://www.ipma.pt/pt/oclima/series.longas/ (descarregada de novo)
- F2. IPMA, Normais 1991-2020: https://www.ipma.pt/pt/oclima/normais.clima/1991-2020/ (descarregada de novo)
- F3. IPMA, observação de superfície, valores diários: https://www.ipma.pt/pt/otempo/obs.superficie/index-map-dia-chart.jsp
- F4. IPMA, Área educativa, temperatura e humidade: https://www.ipma.pt/pt/educativa/observar.tempo/index.jsp?page=ema.temp.humid.xml
- F5. IPMA, lista de boletins climatológicos: https://www.ipma.pt/pt/publicacoes/boletins.jsp?cmbDep=cli&cmbTema=pcl&idDep=cli&idTema=pcl
- F6. IPMA, boletins mensais, não reabertos nesta revisão; valores e notas conferidos nas revisões 1 e 2 (ligações em `scripts/build-temperatura-portugal.py`)
