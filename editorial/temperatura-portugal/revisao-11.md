# Revisão 11 (curta): temperatura-portugal (correções da revisão 10 e cor por ano na V7)

Revisor independente (skill `editor-dados`), 2026-12-04. Revisão parcial desde `revisao-10.md`. Temas: nenhum (o dossier diz «temas: nenhum»). Data de publicação: assumo 4 de dezembro de 2026.

## 1. Veredito

**Pronto a publicar, no que mudou. 0 correções bloqueantes, 3 recomendações.**

As três correções da revisão 10 estão resolvidas e testadas no browser. A cor por ano é honesta e acessível: a luminosidade desce sempre do primeiro ao último ano (confirmado em OKLab e em luminância WCAG, nos 96 anos), a legenda tem os anos escritos, a cor repete o que a altura já diz, o contraste mínimo é 3,4:1 e a vista a cinzentos mantém a ordem. A cor não depende da série, por isso não revela máximas contra mínimas antes do palpite. A página bate com o rascunho (adenda à v12). Fica uma pergunta de leitura que o editor deve decidir (R1: coral para o passado e azul para o presente inverte a associação habitual quente/frio).

**O que vi:**
- O rascunho v12 com a adenda da cor (corpo, marcador V7, dica, legenda), o mapa de números e `revisao-10.md`.
- O código alterado: `YearSpiralChart.tsx`, `lib/charts/year-color.ts` e o seu teste, `theme.ts` (`yearColorStops`), `create-year-spiral-chart.ts`, `year-spiral.ts` (`depthWidth`), `Temperatura.module.css`.
- A página servida pelo `next dev` já a correr (não corri `build`), em Chromium (Playwright): 1280 px, 360 px com toque, movimento reduzido, sem JavaScript, e capturas de ecrã a cores e a cinzentos (vista de lado e inclinada).
- `npm test` (188 testes), `typecheck` e `lint` (prettier, eslint, stylelint) passam. `count-words.py`: 498 / 500 palavras, passa.
- Calculei, para cada ano de 1931 a 2026, a cor, a luminância relativa, o L de OKLab e o contraste sobre branco, e li as cores reais dos traços no SVG.

**O que ficou de fora:**
- Os dados, o dossier e o gerador não mudaram (os CSV são das 16:17, anteriores à revisão 10). Não refiz «dossier contra fonte primária» nem os números das décadas.
- Não usei leitor de ecrã (VoiceOver, NVDA); ver R3.
- Não testei o modo escuro (não encontrei estilos de modo escuro na página), nem simulação de daltonismo com ferramenta: o argumento é a luminosidade monótona, confirmada nos cinzentos.
- Não revi de novo V1, V2, o quiz, o Método nem as tabelas.

## 2. Resolução da revisão 10

| Item | Resultado | Prova |
|---|---|---|
| **B1** (valor escrito era região viva) | **Resolvido** | `<output>` substituído por `<span aria-hidden="true">` (`YearSpiralChart.tsx`). Na página há 0 elementos `output`. Com `MutationObserver` em todas as regiões vivas durante a animação de entrada: a única que muda é a do `aria-live` educado, 1 vez, com «Espiral completa, de 1931 a outubro de 2026». O valor escrito deixou de ser `status`. |
| **R1** (animação passava por cima do ano escolhido) | **Resolvido** | `onChange` da barra faz `userMovedRef.current = true` e `entryRef.current?.disconnect()`. Teste: viewport de 300 px de altura, gráfico 32 % visível (abaixo dos 35 %), barra movida com o teclado para 1961, subida da página até ao gráfico, espera de 7 s: a barra continua em 1961. Sem mexer na barra, a animação corre e anuncia o fim (B1). «Repetir» e depois uma seta para a esquerda: a animação pára no ano (1946 → 1946 após 1,5 s). |
| **R2** (dica ambígua) | **Resolvido** | Página e rascunho dizem «… com a barra em foco, as setas mudam um ano.» Palavra por palavra igual. |
| **R3** (`aria-valuetext` fora do DOM) | **Em aberto** | Ver R3 abaixo. |

## 3. Cor por ano: honestidade e acessibilidade

**O que a página faz.** Cada volta tem a cor do seu ano: gradiente contínuo coral-500 `#e0654c` (1931), azul-600 `#49699f` (1960), azul-900 `#112954` (2026), interpolado em OKLab. Os hexadecimais são os dos tokens da marca (`brand/tokens`). Legenda em barra por cima do gráfico, `aria-hidden`, com 1931, 1960, 1990 e 2026 escritos; a profundidade passa a espessura (0,6 / 0,9 / 1,3 px) em vez de opacidade.

| Critério | Resultado |
|---|---|
| Luminosidade monótona | **Sim.** L (OKLab) 0,653 (1931) → 0,521 (1960) → 0,416 (1990) → 0,289 (2026); a luminância WCAG também só desce (nenhuma inversão nos 96 anos; 0,257 → 0,140 → 0,071 → 0,023). Degraus entre as marcas da legenda: 0,105 (1960–1990) e 0,127 (1990–2026), acima do 0,06 que o teste exige. Na captura a cinzentos (filtro `grayscale`) a ordem do mais claro para o mais escuro mantém-se. |
| Legenda com anos | **Sim.** A barra tem 1931, 1960, 1990 e 2026 escritos, posicionados por ano (1960 a 30,5 %, 1990 a 62,1 %, onde o gradiente tem as âncoras). Em 360 px a legenda tem 318 px, sem deslocamento horizontal da página (`scrollWidth` 360), e os quatro anos não se sobrepõem. Fica também na página sem JavaScript. |
| Não só cor | **Sim.** A altura (eixo dos anos, 1931 / 1960 / 1990 / 2026) diz o mesmo que a cor; o último ano mantém tracejado, espessura e rótulo. A legenda está escondida dos leitores de ecrã, e isso é aceitável porque não acrescenta informação. |
| Contraste | **Mínimo 3,42:1 sobre branco (1931)**; 4,26 em 1945; 5,52 em 1960; 14,3 em 2026. Cumpre os 3:1 de marcas gráficas. Ver R2 sobre as linhas finas. O texto da legenda usa a tinta de texto. |
| Não revela máximas contra mínimas | **Sim.** `yearColor` depende só do ano; é o mesmo gradiente nas três séries, antes e depois do palpite. A legenda de cor não diz nada sobre séries. Antes do palpite continuam só a média, os botões «Máxima» e «Mínima» desativados e o texto de bloqueio. |
| Valores e escala | **Inalterados.** A cor não mexe nos números (décadas, ponteiro, escala). As médias por década da captura (−0,4; +0,4; 0,0; +0,1; −0,3; +0,5; +0,8; +0,7; +0,9; +1,6) são as da revisão 10. |
| Rascunho vs página | Âncoras, método (OKLab), «L de 0,65 a 0,29», «3,4:1», legenda com os quatro anos, metade de trás «mais fina» (e não «mais clara»), larguras 0,6 / 0,9 / 1,3 px: tudo igual. |

## 4. A página bate com o rascunho

| Elemento | Na página |
|---|---|
| Valor escrito da barra (não é região viva) | Igual (B1) |
| Dica completa (base, bloqueio antes do palpite, «Repetir» só sem movimento reduzido) | Igual; com movimento reduzido: barra em 2026, 0 botões «Repetir», sem a frase «Repetir» na dica |
| Legenda da espiral (frase da série ativa, «A metade de trás de cada volta é mais fina», provisório, fonte) | Igual |
| Mapa de números, linha «V7, legenda» (cor pelo ano, anos na legenda de cor, sem números novos) | Igual |
| 360 px | Sem deslocamento horizontal; décadas em duas colunas por baixo da barra |
| Sem JavaScript | Sem barra, com a legenda de cor e a espiral estática completa em média |

## 5. Verificação de factos

Nenhum número, data ou atribuição novos: a adenda só traz cor, legenda e espessuras. Os anos da legenda (1931, 1960, 1990, 2026) coincidem com os `yearTicks` do eixo. Os valores das âncoras (hexadecimais) conferem com os tokens da marca; L e contraste recalculados por mim batem com o que o rascunho diz (0,65 → 0,29; 3,4:1). Fora do dossier: nada. **Correções ao dossier:** nenhuma.

## 6. Recomendações (não bloqueantes)

**R1. Coral no passado e azul no presente inverte a associação quente/frio.** Os leitores tendem a ler coral como «quente» e azul como «frio», e o resto do site usa o coral para subidas (`changeColors.up`, coral). Aqui as voltas recentes, as mais quentes, são as mais azuis, e a legenda diz «para fora, mais quente». Vê-se na captura: a ponta de cima, azul-escura, é a que mais sai do círculo para o lado quente. Não é um erro (a cor é o ano, a legenda di-lo e a barra tem os anos), mas é a maior pergunta de leitura da escolha. Duas saídas: (a) pôr um rótulo à barra («Ano») para que a cor seja lida como tempo e não como temperatura; (b) escolher um gradiente de um só tom (por exemplo, azul claro → azul-escuro), em que o escuro seja o recente e nenhuma cor sugira temperatura. A (a) não custa palavras do corpo; só mexe na legenda de cor, que não conta nas 500 palavras. A decisão é do editor.

**R2. A metade de trás é fina (0,6 px) e a ponta clara é a mais coral.** O contraste de 3,4:1 é o da cor sólida; num traço de 0,6 px o anti-aliasing reduz-no. Na captura, as voltas de trás de 1931–1945 são as mais pálidas e as mais difíceis de seguir. O critério dos 3:1 é cumprido, e a vista de lado mostra sobretudo a metade da frente. Sugestão, só se o editor a achar apagada: subir a largura mínima da metade de trás de 0,6 para 0,8 px, ou escurecer um pouco a âncora de 1931 (por exemplo, a meio caminho de coral-500 e coral-600, mantendo o L monótono).

**R3. `aria-valuetext` continua não confirmado fora do DOM.** O atributo está certo no DOM («até outubro de 2026, provisório»), mas a árvore de acessibilidade do Chromium mostra `valuetext=2026` na barra, como na revisão 10. Pode ser limitação da ferramenta. Agora que o valor escrito saiu da região viva (B1), o leitor de ecrã só ouve o que a barra expõe; confirmar com VoiceOver ou NVDA, antes de publicar, que o texto completo («até outubro de 2026, provisório») é dito. Se só disser «2026», o leitor perde o «provisório». O valor está também no texto da legenda («2026 só até outubro») e no rótulo do gráfico.

## 7. Rigor e Técnica Veritasium

- A cor não é uma pista para a resposta do quiz: título, subtítulo, frase de entrada, descrição, dica e legenda (de cor e da espiral) não dizem se os dias ou as noites aqueceram mais. Verificado no texto da página antes de responder.
- Honestidade do gradiente: o gradiente é contínuo, não categoriza décadas, e a legenda mostra a posição real das âncoras. Não há exagero de contraste entre períodos (os degraus de L são parecidos antes e depois de 1990).
- Sem alterações nos argumentos de causalidade, generalização ou escala.

## 8. Revisão linguística

Sem erros novos. A adenda («mais fina», legenda de cor, «Até ao ano») é curta e clara; PT-PT, AO90, vírgula decimal, «°C» com espaço, «+» e «−» consistentes. O rascunho mantém uma nota de revisão dentro do marcador da dica («(revisão 10, R2)»), que não é texto do artigo.

## 9. Fontes consultadas

Sem fontes novas. Dados: `apps/web/public/data/temperatura-portugal/anomalias-1931-1960-mensal.csv` (IPMA, série PT100 e boletins mensais; acesso a 4 de dezembro de 2026; sem alterações desde a revisão 9). Tokens: `apps/web/src/lib/brand/tokens.ts` (gerado). A verificação contra a fonte primária é a das revisões 8 e 9.
