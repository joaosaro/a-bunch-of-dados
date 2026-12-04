# Revisão 10: temperatura-portugal (rascunho v12 e página, barra «Até ao ano»)

Revisor independente (skill `editor-dados`), 2026-12-04. Revisão parcial desde `revisao-9.md`: rascunho v12 (barra «Até ao ano» na V7) e a página alinhada com ele (`YearSpiralChart.tsx`, `lib/temperatura/temperatura.ts`, `lib/temperatura/series-lock.ts`, `lib/charts/create-year-spiral-chart.ts`, `lib/charts/year-spiral.ts`). Temas: nenhum (o dossier diz «temas: nenhum»). Data de publicação: assumo 4 de dezembro de 2026.

## 1. Veredito

**Publicar com correções. 1 correção bloqueante (B1), 3 recomendações.**

A parte editorial da barra está certa. As décadas parciais são honestas: a média de uma década só aparece quando o último ano dela já está visível, a década em curso aparece sem número, e «2020–out. 2026» só tem número com a barra no fim. A barra nunca tira 1931. Antes do palpite, não revela nada sobre máximas contra mínimas: só a série média está disponível, e a coluna das décadas segue a série ativa. A página bate com o rascunho (rótulo, valor escrito, dica, `prefers-reduced-motion`, sem JavaScript, 360 px). O corpo tem 498 / 500 palavras (`count-words.py` passa); `npm test` (184 testes), `typecheck` e `lint` passam.

O que bloqueia é de acessibilidade, não de conteúdo. O valor escrito ao lado da barra é um `<output>`, que o browser trata como região viva educada (`status`, `live=polite`, `atomic`). Durante a animação de entrada muda 95 vezes em menos de 5 segundos, e o rascunho diz o contrário («O `aria-live` não anuncia cada ano; só "Espiral completa…" no fim»). Corrige-se com uma linha, sem mexer em palavras.

**O que vi:**
- O rascunho v12 inteiro (corpo, marcador V7, dica, descrição acessível, legenda), o mapa v12 e `revisao-9.md`.
- O código acima e os testes de `temperatura.test.ts` que cobrem `decadeRows`, `untilYearText` e `clampRevealYear`.
- A página servida pelo `next dev` já a correr (não corri `build`), num browser (Playwright, Chromium): 1280×900, 360 px com toque, movimento reduzido e sem JavaScript. Testei a barra com Home, End, setas, PageUp e PageDown; os limites das décadas (1931, 1938, 1939, 2019, 2020, 2025, 2026); as três séries antes e depois de responder ao quiz; a árvore de acessibilidade do Chromium; e o número de alterações do valor escrito durante a animação.
- Recalculei do CSV `anomalias-1931-1960-mensal.csv` as médias por década das três séries; batem com o que a página mostra em todas as décadas e séries testadas.

**O que ficou de fora:**
- Os dados, o dossier e o gerador não mudaram desde as revisões 8 e 9 (os CSV são das 16:17; a revisão 9 é das 17:04). Não refiz a passagem «dossier contra fonte primária».
- Não usei um leitor de ecrã (VoiceOver, NVDA). O que digo sobre o que é anunciado vem da árvore de acessibilidade do Chromium; ver R3.
- Não testei o arrasto a rato nem por toque do polegar, nem a rotação com a barra a meio. Não revi de novo V1, V2, o quiz, o Método e as tabelas: não mudaram.

## 2. Correção bloqueante

**B1. O valor escrito da barra é uma região viva e é anunciado a cada ano.**
- **Onde:** `YearSpiralChart.tsx`, `<output htmlFor={sliderId}>{untilYearText(…)}</output>`.
- **Prova:** na árvore de acessibilidade do Chromium, o `<output>` aparece como `status` com `live=polite`, `atomic=true`. Com um `MutationObserver`, mudou 95 vezes durante a animação de entrada («até 1931» … «até outubro de 2026, provisório»). Com a barra em foco e o teclado, a mesma mudança é anunciada duas vezes: pelo controlo (`aria-valuetext`) e pela região viva.
- **Porque é bloqueante:** o rascunho fixa que o `aria-live` não anuncia cada ano (marcador V7, «Desenho ao chegar»), e a primeira coisa que um leitor de ecrã encontra no artigo é este gráfico. Um leitor que o use ouve uma rajada de anos ao abrir a página.
- **Correção (uma linha, sem custo em palavras):** trocar o `<output>` por um `<span aria-hidden="true">` com o mesmo estilo (o controlo já diz o valor por `aria-valuetext`), ou manter o `<output>` com `aria-live="off"`. Depois, confirmar na árvore de acessibilidade que o valor deixou de ser `status`.

## 3. A barra e a honestidade das décadas parciais

Testado no browser, série «Média» (antes do palpite), com a barra em cada valor:

| Barra em | Coluna «Diferença média por década» | Honesto? |
|---|---|---|
| 1931 a 1938 | só «1931–… (em curso)» | Sim, sem número |
| 1939 | «1931–39 −0,4 °C» | Sim: a década (nove anos, 1931–1939) está completa |
| 1946 | «1931–39 −0,4 °C», «1940–… (em curso)» | Sim |
| 1975 | cinco décadas, a última «1970–… (em curso)» | Sim |
| 2019 | até «2010–19 +0,9 °C», sem 2020 | Sim: ainda não há ano de 2020 visível |
| 2020 a 2025 | «2020–… (em curso)» | Sim, sem número |
| 2026 | «2020–out. 2026 +1,6 °C» | Sim: o período completo publicado, com o fim escrito, e o Método diz que são 82 meses |

Valores recalculados do CSV (média simples dos meses): média 1931–39 −0,423; 1940s +0,359; 1950s +0,031; 1960s +0,113; 1970s −0,270; 1980s +0,457; 1990s +0,765; 2000s +0,701; 2010s +0,862; 2020–out. 2026 +1,598 (82 meses). Máximas: 1990s +0,824, 2010s +1,450, 2020– +2,158; mínimas: 1990s +0,705, 2010s +0,275, 2020– +1,038. Todos batem com a página e com a frase depois de V2 («0,8 e 0,7»; «+2,2 … +1,0»).

Outras verificações:
- **A barra nunca remove 1931.** `clampRevealYear` limita o ano entre 1931 e 2026 (testado: 1900 dá 1931). Com a barra em 1931, a volta de 1931 e os círculos continuam.
- **A barra não mexe na série nem na escala.** Mudar de série (depois do palpite) mantém o ano da barra; «Máxima» e «Mínima» com a barra em 2025 mostram «2020–… (em curso)» sem número; só com a barra em 2026 aparece +2,2 e +1,0.
- **O ponteiro só mostra pontos visíveis** (o índice do cursor volta a nulo se o ponto deixa de estar visível; `render` e `nearestPoint` usam `visibleCount`).
- **Antes do palpite, a barra não revela dias contra noites.** Os botões «Máxima» e «Mínima» continuam desativados (cliquei com força: nada muda; o subtítulo continua «Temperatura média: …»); a coluna das décadas, a legenda, o valor escrito e a dica são só da média. A dica diz «As máximas e as mínimas ficam disponíveis depois de responderes à pergunta abaixo». A barra só controla o ano.
- **«Em curso» descreve a barra, não o calendário.** Com a barra em 1975, «1970–… (em curso)» quer dizer «a década ainda não está completa no que estás a ver». Faz sentido com a dica («mostra a espiral até ao ano que escolheres»); não pede correção.

## 4. Acessibilidade da barra

| Ponto | Resultado |
|---|---|
| Rótulo | `<label htmlFor>` visível «Até ao ano»; nome acessível «Até ao ano» (confirmado na árvore) |
| Tipo e limites | `input type="range"` nativo; `min` 1931, `max` 2026, `step` 1 (os `aria-valuemin`/`aria-valuemax` vêm do tipo nativo) |
| Teclado | Setas (um ano), Home (1931), End (2026), PageUp e PageDown (cerca de 10 anos) funcionam. A barra fica fora do contentor do gráfico, por isso as setas não rodam a câmara quando a barra tem o foco |
| `aria-valuetext` | No DOM: «até 1975» e, em 2026, «até outubro de 2026, provisório». Ver R3 sobre a exposição pelo browser |
| Valor escrito | Visível («até 1975»). **Região viva: ver B1** |
| Movimento reduzido | A barra abre em 2026, sem «Repetir» e sem a frase sobre «Repetir» na dica (testado) |
| Sem JavaScript | Não há barra (nenhum `input` na página servida), como o rascunho diz; a espiral estática fica completa, em média |
| 360 px | Sem deslocamento horizontal (`scrollWidth` 360); a barra tem 282 × 44 px; as décadas passam para baixo, com o mesmo texto |
| Área de toque | O controlo tem 44 px de altura (CSS: `height: 44px`, `touch-action: pan-y`); o polegar em si é mais pequeno, mas tocar na pista também move a barra |

## 5. A página bate com o rascunho

| Elemento do rascunho | Na página |
|---|---|
| Rótulo «Até ao ano», 1931–2026, passo de um ano | Igual |
| Valor escrito «até 1975»; em 2026 «até outubro de 2026, provisório» | Igual (`untilYearText`) |
| Dica base, mais a frase do bloqueio e a frase do «Repetir» | Igual, palavra por palavra (incluindo «A barra «Até ao ano» mostra a espiral até ao ano que escolheres; as setas mudam um ano.») |
| Décadas só das visíveis; «1970–… (em curso)»; «2020–out. 2026» com valor só em 2026 | Igual (secção 3) |
| A animação move a barra; mexer na barra para a animação | Sim (teclado e clique): a animação para no ano escolhido |
| `aria-live` só anuncia o fim da animação | **Não: ver B1** |
| Sem desbloqueio, sem Máxima e sem Mínima | Igual |

## 6. Verificação de factos

Acesso: 2026-12-04. «Rev.» = cálculo meu a partir do CSV.

| Nº | ID | Afirmação | Estado | Valor correto ou nota | Fonte |
|---|---|---|---|---|---|
| C1 | N51 | «Na temperatura média, as décadas até aos anos 1970 ficam a menos de 0,5 °C da média de 1931–1960» | Verificado | Maior módulo 0,423 (1931–39) | CSV; Rev. |
| C2 | N51 | «nos anos 2010, +0,9 °C» | Verificado | +0,862 | CSV; Rev. |
| C3 | N51 | «entre 2020 e outubro de 2026, +1,6 °C» | Verificado | +1,598 (82 meses, provisório desde 11/2020) | CSV; Rev. |
| C4 | N51 | «até aos anos 1990 … (nessa década, 0,8 e 0,7 °C acima da média de 1931–1960)» | Verificado | +0,824 e +0,705 | CSV; Rev. |
| C5 | N51 | «entre 2020 e outubro de 2026, +2,2 °C nas máximas e +1,0 °C nas mínimas» | Verificado | +2,158 e +1,038 | CSV; Rev. |
| C6 | N51 | Colunas de décadas na página, nas três séries (por exemplo máximas 1931–39 −0,5; mínimas 2010–19 +0,3; média 1950–59 0,0) | Verificado | −0,495; +0,275; +0,031 | CSV; Rev. |
| C7 | N20 a N29, N48 e restantes | Corpo, V2, Método, V1 | Verificado | Sem alterações desde a revisão 9 (o corpo do rascunho é igual; v12 só mexe no marcador V7) | Revisão 9 |

Fora do dossier: nenhum número, data ou atribuição novos. **Correções ao dossier:** nenhuma.

## 7. Rigor

- **Décadas parciais:** resolvido (secção 3). A média de parte de uma década nunca se apresenta como a da década; a única parcial com número, «2020–out. 2026», diz onde acaba e está dita no Método (82 meses).
- **Técnica Veritasium:** a barra não acrescenta nenhuma pista. O título, o resumo, a frase de entrada, a descrição e a dica continuam como na revisão 9.
- **Causalidade, generalização, escala:** sem alterações; o fecho continua a nomear os períodos.

## 8. Revisão linguística

Ortografia (AO90), brasileirismos, números e unidades, gramática: sem erros novos. As frases novas (rótulo, valor escrito, dica) são curtas e claras. Vírgula decimal, «°C» com espaço, «+» e «−» consistentes.

## 9. Recomendações (não bloqueantes)

**R1. A animação de entrada pode passar por cima do ano que o leitor escolheu.** A animação começa quando 35 % do gráfico entra no ecrã. Se o leitor chega à barra antes disso (por exemplo, ao recarregar a página a meio, ou num telemóvel com a barra visível e só a parte de baixo do gráfico), move-a e depois volta a subir, a animação arranca de 1931 e deita fora o ano escolhido. Reproduzido: com 21 % do gráfico visível, cliquei a barra (1976), subi a página, e a barra passou a 1960 e foi até 2026. O rascunho diz que o leitor que mexe na barra pára a animação; aqui nunca chegou a haver animação. Correção: ao mexer na barra, desligar o observador da entrada (`entry.disconnect()`), para a animação só correr se o leitor ainda não tiver mexido. Custo: código, nenhuma palavra.

**R2. A dica junta duas coisas diferentes que as setas fazem.** «… e as setas também, com o gráfico em foco. … A barra «Até ao ano» mostra a espiral até ao ano que escolheres; as setas mudam um ano.» As setas rodam o gráfico quando o gráfico tem o foco e mudam um ano quando a barra tem o foco; a segunda frase não diz qual. Proposta: «… com a barra em foco, as setas mudam um ano.» (a dica fica fora das 500 palavras). A dica é longa, e quem a lê no telemóvel vê-a como um bloco; se o editor quiser cortar, a frase sobre passar o ponteiro ou tocar num ponto é a mais dispensável.

**R3. `aria-valuetext` não confirmado fora do DOM.** O atributo está no DOM com o texto certo («até 1975»; «até outubro de 2026, provisório»). Mas a árvore de acessibilidade do Chromium que consultei mostrou o valor numérico («1975», «2026») e não o texto, tanto no `input` nativo da página como num `role="slider"` de teste isolado, por isso pode ser limitação da ferramenta e não da página. ❓ Se o `valuetext` não for exposto, o leitor de ecrã diz «2026» sem «outubro, provisório». Passa a ser mais importante resolver o B1 assim: se o valor escrito sair da região viva, convém confirmar com VoiceOver ou NVDA que o valor completo é dito ao mudar a barra. O que a página já mostra à vista (o valor escrito e a legenda «2026 só até outubro») não depende disto.

## 10. Fontes consultadas

Sem fontes novas nesta revisão. Dados: `apps/web/public/data/temperatura-portugal/anomalias-1931-1960-mensal.csv` (1 150 meses; IPMA, série PT100 e boletins mensais; acesso a 4 de dezembro de 2026). A verificação contra a fonte primária é a das revisões 8 e 9.
