# Revisão 7: temperatura-portugal (rascunho v9)

Revisor independente (skill `editor-dados`), 2026-12-04. Revisão parcial: o que mudou desde `revisao-6.md` (rascunho v9, mapa v9, página alinhada). Temas: nenhum (o dossier indica «temas: nenhum»; não carreguei skill de tema). Data de publicação: assumo 4 de dezembro de 2026.

## 1. Veredito

**Publicar com correções. 2 correções bloqueantes, ambas pequenas e só na página (o texto do corpo do rascunho está certo).** A frase nova depois de V7 está certa e vem depois do palpite e da revelação. O raio de base (B1 da revisão 6) está fixado e coerente em rascunho, código e teste. O corpo tem 498 / 500 palavras. Os dois problemas estão nos textos que o rascunho não fixa:
- **B1.** Dois rótulos das médias por década aparecem com um valor que não é o calculado (arredondamento duplo): máximas dos anos 2010 mostram +1,5 °C e o valor certo é +1,4 °C; mínimas dos anos 1950 mostram +0,1 °C e o valor certo é 0,0 °C.
- **B2.** A dica diz «Repetir» volta a desenhar desde 1931, mas o botão «Repetir» não existe com `prefers-reduced-motion` (nem no HTML do servidor, antes de a página carregar).

**O que vi:** o rascunho v9 inteiro; o mapa v9; o dossier (N51, N17, V7, ressalva 20); `revisao-6.md`; a secção «Técnica Veritasium» e a lista de verificação da skill `jornalista-redator`. Corri `count-words.py` (498 / 500, passa). Recalculei do CSV `temperatura-continente-mensal.csv` as 3 × 1 150 anomalias, os extremos e as médias por década (com decimais exatos, sem arredondamentos intermédios) e comparei com `anomalias-1931-1960-mensal.csv`, `monthlyAnomalies` e `summary`. Descarreguei de novo a série PT100 do IPMA (1 078 meses, atualização de 2021-09-16) e refiz as décadas 1931–39, 1960s, 1970s, 1990s, 2000s e 2010s: iguais ao CSV (diferença máxima 0,0003 °C). Refiz os declives de 1961–1990 e 1971–2000 (ressalva 16). Li a página (`page.tsx`, `article-data.ts`, `YearSpiralChart.tsx`, `lib/charts/year-spiral.ts`, `create-year-spiral-chart.ts`, `lib/temperatura/temperatura.ts`, a página do Método e a tabela «Todos os meses desde 1931») e o HTML que o servidor de desenvolvimento devolve. Corri `npm test` (178 testes, todos passam) e `npm run typecheck` (sem erros). Escrevi um pequeno script para imprimir os rótulos que a página gera (anéis, médias por década, legenda).

**O que ficou de fora:** não vi a página num browser (nem a animação, nem a posição dos rótulos, nem a 360 px, nem com leitor de ecrã). Os boletins mensais de novembro de 2020 a outubro de 2026 (72 meses) não foram reabertos; verificados nas revisões 1 a 5. Por isso a década 2020–out. 2026 (+2,16 / +1,60 / +1,04) assenta nesses boletins e no que a revisão 6 recalculou do CSV; não a refiz a partir da fonte primária. O título («O continente», pendente desde a revisão 5, decisão do editor) não foi revisto de novo.

### Bloqueantes

**B1. Rótulos das médias por década com arredondamento duplo.**
`summary.anomaly1931to1960ByDecade` guarda as médias a duas casas (gerador, linha `round(..., 2)`), e `decadeLabels` arredonda esses valores a uma casa. Quando o valor exato acaba em 0,0x49…, o duplo arredondamento sobe uma décima. Comparei os 30 rótulos (3 séries × 10 períodos) com o arredondamento do valor exato:
- **Média das máximas, 2010–19:** exato +1,4498 °C → deve dizer +1,4; a página diz **+1,5** (vem de 1,45).
- **Média das mínimas, 1950–59:** exato +0,0456 °C → deve dizer 0,0; a página diz **+0,1** (vem de 0,05).
- Os outros 28 rótulos estão certos (por exemplo, −0,3503 → −0,4 e +2,158 → +2,2).

A diferença é de 0,05 °C e não muda a leitura (a tendência continua clara), mas é um número publicado que não é o calculado, num gráfico que diz ser exato. Os dois rótulos aparecem à direita da espiral (ou na lista por baixo, em ecrãs estreitos).
Corrigir na origem (o `*-data.ts` tem o cabeçalho «Do not edit by hand»): no gerador, guardar as médias por década com mais casas (quatro, por exemplo) e rodar `python3 -I scripts/build-temperatura-portugal.py`. A frase do corpo («0,8 e 0,7», «+2,2» e «+1,0») continua certa com os valores exatos (0,824 / 0,705 / 2,158 / 1,038). Depois de corrigir, o teste de `temperatura.test.ts` deve comparar os rótulos com o arredondamento do valor exato. Na especificação de V7, acrescentar: «as médias por década são arredondadas a partir do valor sem arredondar».

**B2. A dica fala de «Repetir» quando o botão não existe.**
`page.tsx` passa uma dica fixa que termina em «“Repetir” volta a desenhar desde 1931.» O botão só se mostra quando `animated` é verdadeiro, que é falso no servidor e com `prefers-reduced-motion` (`YearSpiralChart.tsx`: `{animated ? <button>Repetir</button> : null}`). Confirmei no HTML do servidor: a dica tem «Repetir» e os botões são só «Inclinar mais», «Inclinar menos» e «Repor vista». A dica também faz parte da descrição acessível do gráfico (`aria-describedby`), por isso quem usa leitor de ecrã e tem movimento reduzido ouve uma instrução para um botão que não há. O próprio rascunho tem a inconsistência: a especificação diz que com `prefers-reduced-motion` o botão não aparece e fixa a dica com «Repetir».
Corrigir: na especificação, dizer que a última frase da dica («“Repetir” volta a desenhar desde 1931.») só aparece quando o botão aparece; na página, tirar essa frase da dica fixa e juntá-la dentro de `YearSpiralChart` quando `animated` for verdadeiro (por exemplo, uma propriedade `repeatHint`). 0 palavras do corpo.

### Resolução da revisão 6

| Item | Estado | Nota |
|---|---|---|
| B1 raio de base | Resolvido | `ANOMALY_AXIS_OFFSET = 3` declarado em `article-data.ts` com comentário; raio = (anomalia + 4,5 + 3) / 15: −4,5 °C a 20 %, 0 a 50 % do raio máximo, 37,5 % do intervalo. Rascunho, código e teste (`temperatura.test.ts`: `radiusOf(0) = 0,5`, `radiusOf(−4,5) = 0,2`, distância ao círculo 0 = anomalia nos 3 × 1 150 pontos) coincidem. O teste genérico de geometria (`year-spiral.test.ts`) ainda usa outras escalas (base 0 e base −5), sem prejuízo |
| R1 frase depois de V7 | Resolvido (versão do editor) | Frase nova (ver C1 a C3 abaixo). Diz o que V2 não tinha: quase juntas até aos anos 1990, separação depois |
| R2 Método | Resolvido | Rascunho e página do Método têm a frase da espiral, com 82 meses |
| R3 amplitude por série | Resolvido | Legenda muda com a série; valores certos (C5) |
| R4 dica | Resolvido | «O seletor “Máxima / Média / Mínima” troca de série para comparar.» na dica |
| R5 rótulos «1931–39» e «2020–out. 2026» | Resolvido | Confirmados na página |
| R6 uma casa nas décadas | Resolvido, com defeito | Ver B1 |
| R7 legenda curta | Resolvido | Legenda mais curta; a repetição de «Valores exatos» ficou só na legenda e na descrição acessível |
| Rótulo de 2026 desde o início | Resolvido | `setTopLabel(options.lastLabel)` corre sempre, desde o primeiro desenho |

## 2. Técnica Veritasium

Cumprida, sem alterações. Título e subtítulo não dão a resposta. O palpite vem antes de qualquer número. A revelação é V2; o método vem depois. V7 entra depois do método, de V1 e do fio B, com uma pergunta sem resposta («E se cada ano fosse uma volta de uma espiral, comparada mês a mês com a média de 1931–1960?»). A frase nova depois de V7 repete o padrão já revelado por V2 e acrescenta o caminho (décadas), por isso não antecipa nada. O fecho («Os dias.») responde à pergunta inicial com os períodos nomeados.

## 3. Verificação de factos

Acesso: 2026-12-04. «Rev.» = cálculo meu. F1 = série PT100 do IPMA, descarregada de novo.

| Nº | ID | Afirmação | Estado | Valor correto ou nota | Fonte |
|---|---|---|---|---|---|
| C1 | N51 | «Até aos anos 1990 … nessa década, 0,8 e 0,7 °C acima de 1931–1960» | Verificado | Anos 1990: máximas +0,824, mínimas +0,705 (F1 e CSV iguais). Página: «0,8» e «0,7 °C» | F1; Rev. |
| C2 | N51 | «máximas e mínimas sobem e descem quase juntas» até aos anos 1990 | Verificado | Diferença entre as médias das máximas e das mínimas, por década: 1931–39 −0,15; 1940s +0,22; 1950s −0,03; 1960s +0,02; 1970s +0,25; 1980s +0,19; 1990s +0,12 °C. Depois: 2000s +0,62; 2010s +1,18; 2020s +1,12. Lê-se nas médias por década, não ano a ano; «quase» está justificado (nunca mais de 0,26 °C, 0,253 sem arredondar) | Rev. |
| C3 | N51 | «Depois separam-se: entre 2020 e outubro de 2026, +2,2 °C nas máximas e +1,0 °C nas mínimas» | Verificado | +2,158 e +1,038 (82 meses; provisório desde novembro de 2020; dito no Método e na legenda). A separação já existia em 2000s e 2010s; a janela citada não é a que mais separa (1,12 contra 1,18 nos anos 2010), por isso não é escolha a dedo | Rev.; CSV |
| C4 | N51 | Anotações por década (30 rótulos, 3 séries × 10 períodos) | **Impreciso (B1)** | 28 certos; erram máximas 2010–19 (+1,5, devia ser +1,4) e mínimas 1950–59 (+0,1, devia ser 0,0) | CSV; Rev. |
| C5 | N51 | Legenda por série: máximas −3,9 a +7,3; média −4,1 a +4,4; mínimas −4,3 a +4,9 °C | Verificado | Extremos exatos: −3,875 / +7,258; −4,067 / +4,415; −4,268 / +4,919. A página escreve exatamente estas frases | CSV; Rev. |
| C6 | N51 | Rótulo do círculo mais grosso «0 (média de 1931–1960)»; círculos −4, −2, +2, +4, +6; «de 2 em 2 °C» | Verificado | Impresso pela página: «−4», «−2», «0 (média de 1931–1960)», «+2», «+4», «+6 °C» | Rev. |
| C7 | N51 | Escala: círculo 0 a 37,5 % do intervalo −4,5 a +7,5 °C; −4,5 °C a 20 % e 0 a 50 % do raio máximo | Verificado | (0 + 4,5)/12 = 0,375; (−4,5 + 7,5)/15 = 0,2; 7,5/15 = 0,5 | Rev.; teste |
| C8 | N51 | Título dos anéis/«Diferença média por década» | Verificado (texto da página) | Título a negrito por cima da coluna de décadas (ou da lista por baixo); a descrição por baixo do título diz «Média das máximas: diferença face a 1931–1960». Diz diferença, não temperatura | `YearSpiralChart.tsx` |
| C9 | N51 | Método: «2020–2026 tem só 82 meses» | Verificado | 6 × 12 + 10 = 82 | CSV |
| C10 | N48 | «em alguns intervalos de 30 anos ou menos, como 1971–2000, as mínimas subiram um pouco mais depressa» (corpo) e «1961–1990 e 1971–2000» (Método) | Verificado | Declives (anuais, por década): 1961–1990: máximas 0,224, mínimas 0,235; 1971–2000: 0,505 e 0,544. Em 1981–2010 e 1991–2020 as máximas lideram, por isso «alguns» | CSV; Rev. |
| C11 | N20, N21, N23, N29 | Resto do corpo, inalterado | Verificado | Não alterado desde a revisão 6 (+1,9 / +0,7; +0,9 / +0,4; 17,9 e 16,5 °C) | Revisões 5 e 6 |
| C12 | N50, N51 | Dica do ponteiro, exemplo «setembro de 2000 · … 27,5 °C, +1,8 °C» | Verificado | 27,45 e +1,771 (revisão 6, C7) | CSV |

Fora do dossier: nenhum número, data ou atribuição novos. O mapa v9 cobre a frase nova e as décadas; a linha «Depois de V7» do mapa diz «nunca mais de 0,26 °C» e o exato é 0,253: continua verdadeiro.

### Correções ao dossier

Nenhum número do dossier está errado. N51 dá as médias por década a duas casas (+1,45 e +0,05), o que é correto; o problema de B1 está em arredondar de novo a uma casa. Acrescentar a N51 a nota: «para mostrar uma casa, arredondar o valor sem arredondar (máximas 2010s: +1,4498; mínimas 1950s: +0,0456)».

No mapa de números (não é o dossier): o cabeçalho (linhas 3 e 4) tem uma frase truncada («correções da revisão 6 à V7 em anomalias sobre o Essencial reescrito com a Técnica Veritasium»); reformular. A linha das médias por década deve dizer que o arredondamento a uma casa parte do valor sem arredondar (B1).

## 4. Rigor

- **Honestidade da escala:** sem reparos novos. O centro não é 0 nem uma temperatura, o círculo 0 está desenhado e rotulado, a escala é igual nas três séries, a projeção é ortogonal e a distância ao círculo 0 é a anomalia (testada). A base (3 °C) é uma convenção declarada e não foi escolhida para dramatizar.
- **A frase nova não sugere subida contínua** («sobem e descem») e nomeia as duas janelas e o período de referência. Honesta com os dados: usa décadas, não meses.
- **Dado incompleto assinalado:** 2020–out. 2026 tem 82 meses e valores provisórios; está dito na legenda (provisório desde novembro de 2020; 2026 só até outubro) e no Método.
- **Ano corrente na animação:** o ano que se está a desenhar aparece ao lado do último ponto desenhado (`yearLabel`, `revealYear`) e desaparece quando a espiral está completa; o rótulo «2026: janeiro a outubro, provisório» está no topo desde o primeiro desenho. A animação dura 95 × 50 ms = 4,75 s (o rascunho diz «uns 5 s»). Certo.
- **Leitura honesta durante a animação (observação):** as médias por década aparecem à medida que a animação chega a cada década (`revealYear >= item.from`), mas cada valor é a média da década inteira, incluindo anos ainda não desenhados (por exemplo, «2020–out. 2026 +2,2 °C» aparece quando só se desenhou 2020). Não é um erro (o valor é o certo), só vale a pena saber. Opcional: mostrar todas as médias desde o início ou só quando a década estiver completa.

## 5. Revisão linguística

**Ortografia / AO90:** sem erros. **Brasileirismos:** nenhum. **Números e unidades:** vírgula decimal, «°C» com espaço, sinal «−» e «+» consistentes; na frase nova, «0,8 e 0,7 °C acima de» (sem sinal, com «acima») e «+2,2 °C … +1,0 °C» (com sinal) — aceitável, e cada frase tem no máximo dois números além das datas. **Gramática:** «Até aos anos 1990» é ligeiramente ambíguo (inclui ou não a década?); «nessa década» resolve, porque diz que os 0,8 e 0,7 são dos anos 1990. Sem alteração.

## 6. Recomendações (não bloqueantes)

**R1. Anúncio de «Espiral completa…» não se repete.** `setAnnounced(completeText)` guarda sempre a mesma frase; no segundo «Repetir», o estado não muda e o leitor de ecrã não volta a anunciar. Limpar o texto no início de cada animação (`setAnnounced('')` quando `reveal.playing` passa a verdadeiro) ou aceitar que só se anuncia uma vez.

**R2. Dica do ponteiro: 160 de 3 450 valores mensais** diferem em 0,1 do arredondamento do valor exato (por exemplo, −0,3453 aparece como −0,4 porque a página arredonda os −0,35 já guardados). É coerente com a tabela «Todos os meses desde 1931» (que mostra −0,35) e por isso não bloqueio; se o editor quiser a mesma regra de B1 em todo o lado, exportar `monthlyAnomalies` com três casas (o CSV já as tem).

**R3. Comentários e testes antigos no código** (não afetam o artigo): `year-spiral.ts` diz «a distância ao eixo é a temperatura» e `heightToRadius` fala de «raio da escala (35 °C)»; a escala agora é de 15 °C (de −7,5 a +7,5). Os testes de geometria em `year-spiral.test.ts` (base 0 e base −5) ainda descrevem escalas anteriores.

**R4. Pôr no rascunho o que está só na página.** A especificação de V7 não fixa o título da coluna de décadas («Diferença média por década»), o rótulo do círculo 0 («0 (média de 1931–1960)») nem o texto do ano corrente durante a animação (o número do ano ao lado do traço). Convém registá-los, para a próxima revisão não depender da página.

## 7. Legibilidade (as mudanças que mais valem)

1. Dica: tirar «“Repetir” volta a desenhar desde 1931.» da dica fixa e mostrá-la só quando o botão existe (B2).
2. Médias por década: arredondar a partir do valor sem arredondar (B1).
3. Registar no rascunho o título «Diferença média por década» e o rótulo «0 (média de 1931–1960)» (R4).

Nada mais a mexer no corpo: a frase nova lê-se bem e cumpre o limite.

## 8. Texto revisto

Revisão parcial: só as passagens alteradas. O resto do rascunho fica como na v9.

**Dica de V7 (especificação), última frase condicional:**
«Arrasta para rodar e inclinar; os botões «Inclinar mais» e «Inclinar menos» fazem o mesmo, e as setas também, com o gráfico em foco. Passa o ponteiro ou toca num ponto para ver o mês. O seletor «Máxima / Média / Mínima» troca de série para comparar. [só quando o botão «Repetir» aparece:] «Repetir» volta a desenhar desde 1931.» **[EDITOR: B2; com `prefers-reduced-motion` o botão não aparece e a última frase também não; 0 palavras do corpo.]**

**Médias por década (especificação):**
«… as médias por década das anomalias da série ativa (N51), com uma casa, arredondadas a partir do valor sem arredondar, e rótulos «1931–39», «1940–49» … «2020–out. 2026» …» **[EDITOR: B1; as máximas dos anos 2010 são +1,4 °C e as mínimas dos anos 1950 são 0,0 °C.]**

**Legenda e título (registo do que está na página):**
Título da coluna de décadas: «Diferença média por década». Rótulo do círculo 0: «0 (média de 1931–1960)». Durante a animação, o ano que se está a desenhar escreve-se ao lado do último traço. **[EDITOR: R4; confirmado na página.]**

## 9. Fontes consultadas

Todas a 2026-12-04.
- F1. IPMA, Séries longas, série «Portugal Continental» (PT100), descarregada de novo (atualização 2021-09-16, 1 078 meses, de janeiro de 1931 a outubro de 2020): https://www.ipma.pt/pt/oclima/series.longas/
- CSV locais: `apps/web/public/data/temperatura-portugal/temperatura-continente-mensal.csv` e `anomalias-1931-1960-mensal.csv`; `temperatura-portugal-data.ts` (`monthlyAnomalies`, `summary`); `scripts/build-temperatura-portugal.py`.
- Página: `apps/web/src/app/(public)/publicacoes/temperatura-portugal/` (`page.tsx`, `article-data.ts`, `YearSpiralChart.tsx`, `metodo/page.tsx`, `TemperaturaTablesTabs.tsx`); `apps/web/src/lib/charts/year-spiral.ts` e `create-year-spiral-chart.ts`; `apps/web/src/lib/temperatura/temperatura.ts`.
- Dossier (N17, N48, N51, V7, ressalvas 16 e 20), mapa v9, `revisao-6.md`, `.claude/skills/jornalista-redator/SKILL.md` (técnica Veritasium).
- Boletins climatológicos mensais do IPMA (novembro de 2020 a outubro de 2026): não reabertos; verificados nas revisões 1 a 5.
