# Revisão 12 (curta): temperatura-portugal (rascunho v13 e cores por ano da V7)

Revisor independente (skill `editor-dados`), 2026-12-04. Revisão parcial desde `revisao-11.md`. Temas: nenhum (o dossier diz «temas: nenhum»). Data de publicação: assumo 4 de dezembro de 2026 (a que a página mostra).

## 1. Veredito

**Publicar com correções. 1 correção bloqueante, 4 recomendações.**

A Técnica Veritasium está intacta: nada no título, no subtítulo, na frase de entrada, no parágrafo depois da espiral, na legenda, na descrição, na dica nem na cor revela se aqueceram mais os dias ou as noites antes do palpite. O número novo (1,6 °C) bate com os dados e com a fonte. As cores por ano cumprem o que o rascunho promete (luminosidade monótona, contraste mínimo 3,42:1, âncoras distintas, ordem legível na vista de lado e de cima) e resolvem a recomendação R1 da revisão 11 (agora o presente é laranja e o passado azul, como a intuição quente/frio). A página bate com o rascunho palavra por palavra no que mudou.

O que bloqueia não vem desta ronda de edições, mas está visível na página: o cabeçalho diz **«52 min de leitura»** num artigo de 486 palavras (B1). Fora isso, a adenda da v12 no cabeçalho do rascunho descreve o gradiente antigo (R1) e reutilizar o laranja e o azul de V2 com outro sentido em V7 pode confundir uma parte dos leitores (R2).

**O que vi:**
- Rascunho v13 inteiro (cabeçalho, corpo, blocos V7, V2, V1, Dados, Método), mapa de números e `revisao-11.md`.
- Página servida pelo `next dev` já a correr (porta 3000; não corri `build`): Chromium (Playwright) a 1280 px e 360 px, vista de lado, vista de cima (inclinação máxima), cinzentos (filtro `grayscale`), depois de desbloquear (Máxima), e `/metodo`. Texto da página contra o rascunho (título, subtítulo, metadados, introdução, legenda, dica, descrição, quiz, Método).
- `count-words.py`: 486 / 500, passa. `npm test`: 189 testes passam. `typecheck`: passa.
- Cores: recalculei a cor de cada um dos 96 anos (OKLab, luminância WCAG, contraste sobre branco), distâncias entre âncoras e entre anos vizinhos (visão normal e simulação de deuteranopia, protanopia e tritanopia, matrizes de Machado).
- Número novo: recomputei a média das anomalias de 2020 a outubro de 2026 a partir de `temperatura-continente-mensal.csv` e de `anomalias-1931-1960-mensal.csv`; comparei as 1 078 linhas da série até outubro de 2020 com a página do IPMA (ver secção 5).

**O que ficou de fora:**
- Não repeti «boletins mensais (nov. 2020 a out. 2026) contra os PDF do IPMA»; os CSV e o gerador não mudaram desde as revisões 8 a 11 (CSV das 16:17).
- Não revi de novo V1, V2, o quiz, as tabelas nem os números fora do que mudou (a página só foi comparada nesses pontos).
- Sem leitor de ecrã (continua em aberto a R3 da revisão 11, `aria-valuetext`) e sem ferramenta de simulação de daltonismo própria do `dataviz` (usei as matrizes de Machado; ver secção 3).

## 2. Correção bloqueante

**B1. «52 min de leitura» num artigo de 486 palavras.** O cabeçalho da página mostra «52 min de leitura»; o texto do Essencial dá uns 3 min. Causa: `ReadingTime` clona o `<article>` e tira os elementos de `NON_PROSE_SELECTOR` (`table, svg, nav, script, style, [aria-hidden="true"]`), mas não o `<noscript>`. Com JavaScript ligado, o conteúdo do `<noscript>` é texto e entra na contagem: o `<noscript>` da espiral estática (V7 sem JavaScript) tem 8 980 «palavras» de marcação SVG (medi: 10 499 palavras no total, 9 332 só na figura da espiral, 52 minutos a 200 palavras por minuto). É um número errado, mostrado ao leitor logo no topo.
Correção: acrescentar `noscript` ao `NON_PROSE_SELECTOR` em `apps/web/src/lib/article/reading.ts` e um caso em `reading.test.ts` (código partilhado: confirmar que os outros artigos não mudam, porque não usam `<noscript>`). Depois de corrigido, a página deve mostrar uns 3 min. Não toquei no código.

## 3. Cor por ano na V7

**Verificado (página e cálculo próprio):**

| Critério | Resultado |
|---|---|
| Âncoras | `#112954` (1931), `#3d6ab0` (1960), `#e0654c` (2026). As duas últimas são `temperatureColors` de V2 (`tmin`, `tmax`); a primeira é `palette.blue.900`. Confere com `theme.ts`, página e rascunho |
| Luminosidade (OKLab L) | 0,289 (1931), 0,527 (1960), 0,584 (1990), 0,653 (2026): sobe em todos os 96 anos. Bate com «L 0,29 → 0,65» |
| Degraus de L | 1931→1960: +0,238 (0,008 por ano); 1960→1990: +0,057; 1990→2026: +0,069 (0,002 por ano); por década, nos anos recentes, cerca de +0,02. A afirmação do rascunho («o troço entre 1960 e 2026 sobe menos em luminosidade, e aí a ordem lê-se sobretudo pela legenda e pela altura») é honesta e verdadeira |
| Contraste sobre branco | Mínimo 3,42:1 (2026), 3,54 (2020), 4,3 (1990), 5,4 (1960), 14,3 (1931). Cumpre os 3:1 de marcas gráficas. Bate com «3,4:1; o mínimo é o laranja de 2026» |
| Distância entre âncoras (OKLab ×100) | 1931–1960: 24; 1960–2026: 29 (visão normal); em protanopia 25 e 18; em deuteranopia 24 e 27; em tritanopia 24 e 32. Distinguem-se bem nos três tipos |
| Anos vizinhos | Entre décadas, no troço recente, 4,4 (normal), 4,1 (deuteranopia), 2,6 a 3,1 (protanopia). Esperado num gradiente contínuo; a ordem lê-se pela altura (vista de lado) e pela posição radial (vista de cima), não pela distinção entre dois anos |
| Vista de lado | Azul-escuro em baixo, laranja em cima; lê-se bem a cores. A cinzentos, a ordem mantém-se na barra e na metade de baixo, mas na metade de cima (1960–2026) os cinzentos quase se confundem; aí vale a altura e o eixo dos anos |
| Vista de cima (inclinação máxima) | Os anos antigos ficam por dentro, azuis; os recentes por fora, laranja, desenhados por cima. A mensagem do título («saem do círculo») lê-se. É a vista em que a cor mais trabalha, e funciona |
| Legenda de cor | Barra com 1931, 1960, 1990 e 2026, posicionados por ano; 360 px sem deslocamento horizontal (`scrollWidth` 360), anos sem sobreposição. A barra é `aria-hidden` (aceitável: a cor repete o que a altura e o eixo dizem) |
| Não revela máximas contra mínimas | A cor depende só do ano; é a mesma nas três séries, antes e depois do palpite |
| Espessuras | 0,8 / 1,0 / 1,4 px na página e no código (`depthWidth`), como no rascunho |

**A cor por ano é acessível e legível.** Não é a única pista (a altura e o eixo dizem o ano), o contraste cumpre o mínimo, e o troço recente depende de matiz mais do que de luminosidade, o que o rascunho admite.

**Reutilizar o laranja e o azul de V2 em V7: pode confundir, não bloqueia (ver R2).**
- Em V2, laranja cheio = média das máximas e azul tracejado (padrão) = média das mínimas. Em V7, as mesmas cores dizem o ano (azul = passado, laranja = presente).
- O choque concreto aparece depois do palpite: com a série «Mínima» ligada, as voltas recentes de V7 são laranja; no gráfico seguinte (V2), as mínimas são azuis. O mesmo conjunto de dados passa de laranja a azul entre dois gráficos seguidos. Com «Máxima», as cores coincidem por acaso (topo laranja, máximas laranja), o que reforça a leitura errada «laranja = máximas».
- Mitigações já presentes: a barra com os anos por cima de V7, o nome escrito na legenda direta de V2, o padrão tracejado nas mínimas (não só cor). A maioria dos leitores vai ler a barra; alguns vão ler V2 com a ideia de V7 («azul = antes, laranja = depois») e estranhar. Não afeta o palpite, porque V2 vem depois.
- Vantagem: antes do palpite, o laranja no presente e o azul no passado batem com a intuição quente/frio (resolve a R1 da revisão 11), e a paleta mantém-se coerente com o artigo.

## 4. Veritasium e número novo

- **Subtítulo:** «Uma espiral mostra, volta a volta desde 1931, o continente a aquecer. Antes de a separarmos em dias e noites, faz o teu palpite: qual subiu mais?» Abre a pergunta, não responde; «aquecer» já está no título e é verdadeiro. Passa.
- **Frase de entrada:** «Desde 1931, cada ano desenha uma volta. Repara no que acontece às de cima.» Não traz número nem resposta. Passa.
- **Depois da espiral:** «As voltas recentes saem do círculo: entre 2020 e outubro de 2026, a temperatura média dos meses ficou 1,6 °C acima da de 1931–1960.» Só a média, que não distingue máximas de mínimas. Uma pessoa atenta poderia dizer «a média está a meio por definição», mas isso não responde a qual subiu mais. Passa.
- **Definição de dia e noite** («Só que esta espiral mistura o dia e a noite… Separando as duas, qual subiu mais?»): define os termos antes de perguntar, é necessária, e a pergunta é uma só. Passa. O quiz usa 2016–2025, a espiral 2020–outubro de 2026; as duas bases são diferentes mas ambas são nomeadas.
- **O método só depois da primeira revelação:** a legenda de V7 antes do palpite (círculo 0, escala, provisório) é a leitura do gráfico, não o método de medição; o método continua depois de V2. Passa.
- **1,6 °C (N51, 2020–out. 2026, temperatura média, +1,5977):** verificado. Recalculei a partir de `temperatura-continente-mensal.csv` (anomalia de cada mês contra a média do mesmo mês em 1931–1960, 82 meses): +1,5977; a coluna `anomalia_tmed_c` do CSV de anomalias dá +1,5976 (3 casas). Arredonda a 1,6. Os restantes números da coluna de décadas na página também batem com N51 (por exemplo 1931–39 −0,4; 2010–19 +0,9; máximas 2020–out. 2026 +2,2 e mínimas +1,0, recalculados: 2,158 e 1,038; anos 1990: 0,824 e 0,705).
- Duas notas de redação: a frase repete o título do gráfico («As voltas recentes saem do círculo…», R4), e a frase de entrada deixou de dizer «temperatura» (a revisão 8, R1, pedia-o; o leitor só o vê no subtítulo do cartão da espiral).

## 5. Verificação de factos (só o que mudou)

| Nº | ID do dossier | Afirmação | Estado | Nota | Fonte |
|---|---|---|---|---|---|
| C1 | N51 | 2020 a out. 2026: temperatura média dos meses +1,6 °C face a 1931–1960 | ✅ Verificado (dados do repositório; fonte primária parcial) | +1,5977 pelo meu cálculo. Os 82 meses são 10 da série (até out. 2020), 72 dos boletins (provisórios). Os 1 078 meses da série longa coincidem com a página do IPMA (0 diferenças em `tmax`, `tmed`, `tmin`, tolerância 0,005); os 72 boletins não os reabri | IPMA, Séries longas (acedido a 4 de dezembro de 2026); `temperatura-continente-mensal.csv` |
| C2 | N51 | Coluna de décadas da V7 (1931–39 −0,4 … 2020–out. 2026 +1,6) | ✅ | Igual a `summary.anomaly1931to1960ByDecade` | `anomalias-1931-1960-mensal.csv` |
| C3 | N51 | Legenda: amplitudes (−4,1 a +4,4 na média; −3,9 a +7,3 nas máximas) | ✅ | Igual a N51 | idem |
| C4 | — | Cores: 3,4:1, L 0,29 → 0,65, «ΔE ≥ 16» | ✅ / ⚠️ | 3,42:1 e L 0,289 → 0,653 confirmados. O «ΔE ≥ 16 entre vizinhas» é do validador `dataviz` e não o corri: pelas minhas contas, em OKLab ×100, as âncoras ficam entre 18 e 32 (mínimo 18,3 em protanopia), por isso é compatível, mas a unidade pode não ser a mesma do teste (que exige 15) | `year-color.test.ts` |
| C5 | — | «azul-900 `#112954` (a cor mais escura da paleta do site)» (bloco V7) | ❌ Errado | `blue.950` `#04183c`, `neutral.950` `#151b24` e `coral.950` `#350900` são mais escuros (`brand/tokens`). Tirar o parêntesis (ver R3) | `apps/web/src/lib/brand/tokens.ts` |
| C6 | — | «52 min de leitura» (cabeçalho da página, não vem do rascunho) | ❌ Errado | Ver B1; devia ser cerca de 3 min | `reading.ts` |

**Fora do dossier:** nada de novo no corpo. **Correções ao dossier:** nenhuma.

## 6. A página bate com o rascunho

| Elemento | Resultado |
|---|---|
| Título, subtítulo, metadados (`description`, `og:description`) | Iguais ao rascunho |
| Frase de entrada; parágrafo depois da espiral; frase do palpite | Iguais |
| Legenda de V7 (inclui «Cada volta é um ano, de 1931 (em baixo) a 2026 (em cima)…», «A metade de trás de cada volta é mais fina») | Igual, antes e depois de desbloquear («A mesma escala nas três séries» só depois) |
| Dica, descrição acessível, rótulos «Até ao ano», «2026: janeiro a outubro, provisório» | Iguais |
| Cor por ano: âncoras, legenda em barra com 1931, 1960, 1990 e 2026, espessuras, destaque de 2026 | Iguais ao bloco V7 (linhas 171–183) |
| Método (`/metodo`) | Igual, palavra por palavra |
| Palavras | 486 / 500 |
| 360 px | Sem deslocamento horizontal; barra de cor com os quatro anos visíveis |
| Cabeçalho da página | **Diferente em substância:** «52 min de leitura» (B1) |

## 7. Recomendações (não bloqueantes)

**R1. A adenda da v12 no cabeçalho do rascunho está desatualizada.** As linhas 12–14 dizem «gradiente coral → azul → azul-escuro, luminosidade monótona, legenda em barra com 1931, 1960, 1990 e 2026; a profundidade passa a espessura. Na legenda, «mais clara» → «mais fina»». O bloco V7 (linhas 171–183) descreve já o gradiente novo (azul-escuro → azul → laranja), e o cabeçalho da v13 diz que «o resto do bloco [V7: …] não mudou», o que deixou de ser verdade (a cor foi reescrita depois). Sugestão: reescrever a adenda para «a V7 passa a ter cor pelo ano (gradiente contínuo azul-900 1931 → azul das mínimas de V2 1960 → laranja das máximas de V2 2026, em OKLab; luminosidade monótona; legenda em barra com 1931, 1960, 1990 e 2026; a profundidade passa a espessura; metade de trás 0,8 px, revisão 11, R2). Corpo sem alterações» e acrescentar à v13 «e cores revistas da V7 (bloco)». O mapa de números fala de «cor pelo ano», sem cores, e não precisa de mudar.

**R2. Cores de V2 reutilizadas com outro sentido em V7.** Ver a secção 3. Duas saídas, a decidir pelo editor:
(a) manter e juntar um rótulo «Ano» à barra de cor, para que se leia como tempo e não como série (a barra tem os anos mas nenhuma palavra; não conta nas 500 palavras), e, se houver margem, na legenda de V2 não dizer nada: os nomes diretos e o padrão chegam;
(b) dar a V7 um gradiente com tons que V2 não usa (por exemplo um só tom: azul-claro → azul-900, ou violeta, que o cabeçalho já usa), perdendo a intuição quente/frio mas ganhando zero ambiguidade.
A minha leitura: a (a) é suficiente; o risco só existe depois do palpite, e a barra com os anos fica a ver quando se muda de série.

**R3. Retirar «(a cor mais escura da paleta do site)» do bloco V7 (linha 173).** É falso (C5); o resto da frase, com `#112954`, está certo. Corrigir também o comentário em `lib/charts/year-spiral.ts` (junto a `depthBand`: «desenhar a metade de trás mais clara», agora é «mais fina»).

**R4. Duas pequenas melhorias de leitura (custam 2 palavras do orçamento, sobram 14):**
- «Desde 1931, cada ano **de temperaturas** desenha uma volta.» (antes: «cada ano desenha uma volta»): a frase de entrada deixou de dizer «temperatura» (revisão 8, R1).
- A frase depois da espiral repete o título do gráfico. Sugestão: «Nas voltas recentes, a temperatura média dos meses, entre 2020 e outubro de 2026, ficou 1,6 °C acima da de 1931–1960.» ou manter e mudar o título do cartão; é opcional.

## 8. Rigor

- Sem causalidade, generalização ou escala novas. A frase «As voltas recentes saem do círculo» fala de uma média de 82 meses de 2020–2026, incompleta e com provisórios; a legenda diz «Provisório desde novembro de 2020; 2026 só até outubro» e o Método diz «2020–2026 tem só 82 meses».
- Honestidade do gradiente: contínuo, sem categorizar décadas, âncoras às posições reais na legenda. Não exagera contrastes entre períodos (degraus de L parecidos antes e depois de 1960 por ano, ver tabela da secção 3).
- A cor é a mesma nas três séries, por isso não sugere que as máximas aqueceram mais do que as mínimas.

## 9. Revisão linguística

- Sem erros novos nas frases alteradas: AO90, vírgula decimal, «°C» com espaço, «−» e «+» consistentes, «porque não aqueceria» aceitável.
- «Aqui, «dia» (ou «tarde») quer dizer a máxima e «noite», a mínima»: claro. Mais abaixo, «quanto separa a tarde da noite?» usa os mesmos termos; coerente.
- Nota de trabalho dentro do marcador da dica («(revisão 10, R2)», linha 197) não é texto do artigo.

## 10. Texto revisto

Só as frases afetadas por B1 e R4 (o resto do texto não muda). Mudanças de substância marcadas.

> Desde 1931, cada ano de temperaturas desenha uma volta. Repara no que acontece às de cima. **[EDITOR: opcional (R4); +2 palavras, 488 / 500.]**

Cabeçalho da página: depois de corrigir `ReadingTime`, deve mostrar cerca de 3 min de leitura. **[EDITOR: B1; é código, não texto.]**

## 11. Fontes consultadas

- IPMA, Séries longas, série «Portugal Continental» (PT100): https://www.ipma.pt/pt/oclima/series.longas/ (acedido a 4 de dezembro de 2026; 1 078 meses, até outubro de 2020, comparados com `temperatura-continente-mensal.csv`, sem diferenças; última atualização indicada na página: 2021-09-16).
- Dados do repositório: `apps/web/public/data/temperatura-portugal/anomalias-1931-1960-mensal.csv`, `temperatura-continente-mensal.csv`, `temperatura-portugal-data.ts` (gerado, sem alterações de valores desde a revisão 9).
- Tokens da marca: `apps/web/src/lib/brand/tokens.ts` (gerado).
- Matrizes de simulação de daltonismo: Machado, Oliveira e Fernandes (2009), usadas no cálculo, sem ligação consultada.
