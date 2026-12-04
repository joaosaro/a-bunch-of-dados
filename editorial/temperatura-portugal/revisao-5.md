# Revisão 5: temperatura-portugal (rascunho v6)

Revisor independente (skill `editor-dados`), 2026-12-04. Revisão parcial: o que mudou desde `revisao-4.md` (rascunho v6, dossier com V7 e N17 a 0,53 °C, mapa v6), mais a página já implementada. Temas: nenhum (o dossier não indica skill de tema; não carreguei nenhuma). Data de publicação: assumo 4 de dezembro de 2026.

## 1. Veredito

**Publicar com correções. 1 correção bloqueante.** B1, B2 e B3 da revisão 4 e as recomendações R1 a R6 estão resolvidos no rascunho, no mapa e na página, e nenhum número está errado. N17 (0,53 e 33,34 °C) bate certo com a série do IPMA. A frase «Nesta escala, a subida de 1,9 °C nas máximas pouco se vê» confirma-se contra a geometria e contra a imagem renderizada: pode ficar, e a nota [EDITOR] do rascunho pode sair. Falta uma correção no texto da página que o rascunho não fixava: a legenda e a descrição acessível de V7 mandam o leitor para a «tabela 4», e nenhuma tabela da página se chama assim (B1 abaixo). O resto são recomendações de texto e de acabamento.

**O que vi:** o rascunho v6 inteiro, o mapa v6, o dossier (N17 e a linha V7 inteiras; o resto pelo diff da revisão 4), a página renderizada (artigo, Dados e Método) a 1100 px e a 360 px, no servidor de desenvolvimento em curso, com Playwright, e o código de V7 (`lib/charts/year-spiral.ts`, `create-year-spiral-chart.ts`, `YearSpiralChart.tsx`, `page.tsx`, `article-data.ts`, tabelas). Recalculei do CSV: diferenças de período, 2026, declives, mínimo e máximo mensais; descarreguei de novo a série PT100 do IPMA e confrontei N17. Testei na página: botões «Inclinar mais» e «Repor vista», seletor de série e `aria-live`, teclado, dica ao passar o ponteiro, tabela 4 com cabeçalhos fixos.

**O que ficou de fora:** os outros números do dossier (conferidos nas revisões 1 a 4, sem alterações desde então), os 70 boletins mensais não reabertos, leitor de ecrã real e ecrã tátil real (só emulei a largura de 360 px; não testei gestos). Não usei dados novos: tudo o que está no artigo vem do CSV e do IPMA.

`count-words.py`: **499 / 500, passa** (só há Essencial). A correção bloqueante mexe só na legenda e na descrição acessível, que não contam para o limite: o corpo fica em 499. `npm test` (174 testes, incluindo `year-spiral` e tabela 4): passa.

### Bloqueante

**B1. «Tabela 4» não existe para o leitor.**
O rascunho (especificação de V7, legenda e descrição acessível) e a página dizem «Valores exatos: ponteiro, tabela 4 ou CSV» e «Os valores exatos estão na tabela 4 e no CSV». No separador Dados, os quatro separadores chamam-se «Um ano normal (1991–2020)», «Quanto subiu, por mês», «2026 mês a mês» e «Todos os meses desde 1931»: nenhum tem número. A «tabela 4» só existe na numeração interna do rascunho e do mapa. Quem lê no teclado, que não tem ponteiro e para quem a tabela é a única forma de ler valores (a especificação di-lo), fica com uma instrução que não consegue cumprir sem contar separadores.
Corrigir, no rascunho e na página (`page.tsx`, `spiralDescription` e `spiralCaption`):
- Legenda: «Valores exatos: ponteiro, separador Dados («Todos os meses desde 1931») ou CSV.»
- Descrição acessível: «Os valores exatos estão no separador Dados, na tabela «Todos os meses desde 1931», e no CSV.»
- Na especificação, trocar «tabela 4» por «a tabela «Todos os meses desde 1931»». Em alternativa, numerar os separadores («1. Um ano normal…»), mas isso mexe nas outras tabelas.
Custa 0 palavras do corpo.

### Resolução da revisão 4

| Item | Estado | Nota |
|---|---|---|
| B1 «intervalos de 30 anos ou menos» | Resolvido | Rascunho, mapa, página e Método dizem «30 anos ou menos». Página: `f.windows.cited.years` = 30 |
| B2 projeção e escala | Resolvido | Projeção ortográfica (`project`), anéis a 10, 20 e 30 °C com rótulo, centro «0 °C», rótulos jan, abr, jul, out, régua 1931, 1960, 1990, 2026, `heightToRadius = 4` com comentário, aviso sobre a vista de lado na legenda |
| B3 toque e teclado | Resolvido | Botões «Inclinar mais», «Inclinar menos», «Repor vista»; o contentor tem `tabindex="0"` e `role="group"`, com contorno de foco visível; setas rodam e inclinam; sem «foco num ponto»; os valores por teclado estão na tabela de todos os meses (ver B1) |
| R1 frase depois de V7 | Resolvido e confirmado | Ver secção 3, C9 |
| R2 «séries» | Resolvido no rascunho e na página | O dossier (linha V7) ainda diz «três vistas»; ver Correções ao dossier |
| R3 modo ativo escrito | Resolvido | A linha sob o título muda («Média das mínimas de cada mês») e o `aria-live` anuncia-a; confirmado |
| R4 contas antes de arredondar | Resolvido | 499 / 500 |
| R5 altura a 360 px | Resolvido | A figura tem cerca de 500 px de altura útil a 320 px de largura, acima dos 480 px propostos; a vista de lado lê-se (ver R3 abaixo) |
| R6 descrição acessível | Resolvido | «o verão afasta-se mais do centro do que o inverno»; confirmado nas três séries |
| Título «O continente» | Continua pendente | Decisão do editor, ver «Antes de publicar» |

## 2. Técnica Veritasium

Sem alterações de estrutura desde a revisão 4. O título («Mais de dia ou de noite?»), o subtítulo, a pergunta antes de V7 («E se cada ano fosse uma volta de uma espiral, de janeiro a dezembro?»), o título de V7 («as estações desenham a mesma onda, ano após ano»), a linha sob o título («Média das máximas de cada mês»), a legenda e a descrição acessível não respondem à pergunta antes de o leitor escolher e de ver V2. A frase depois de V7 não adianta nada que V2 já não tenha mostrado. Cumprido.

## 3. Verificação de factos

Acesso: 2026-12-04. «Rev.» = cálculo meu sobre o CSV `temperatura-continente-mensal.csv`, que já confrontei com a série PT100 (0 diferenças nos 1 078 meses; revisão 4). Só listo o que mudou ou entrou, mais o que reconfirmei.

| Nº | ID | Afirmação | Estado | Valor correto ou nota | Fonte |
|---|---|---|---|---|---|
| C1 | N17 | V7: valores mensais «de 0,53 a 33,34 °C» (escala 0–35, base 0) | Verificado | PT100: 0,53 (mínimas, fevereiro de 1956; nesse mês, máximas 9,84) e 33,34 (máximas, julho de 2020). O mínimo e o máximo das três séries nos 1 150 meses do CSV são os mesmos; nenhum mês passa de 35 nem fica abaixo de 0 | F1; Rev. |
| C2 | N17 (dossier) | N17 diz «0,53 mín. (fev 1956)… o valor mensal mais baixo das três séries» | Verificado | Idem. O dossier não tem erro | F1 |
| C3 | N48 | «em alguns intervalos de 30 anos ou menos, como 1971–2000, as mínimas subiram um pouco mais depressa» | Verificado | 0,544 contra 0,505 °C por década (1971–2000). 1961–1990: 0,235 contra 0,224. Em 1981–2010 e 1991–2020 as máximas sobem mais (0,198 contra 0,004; 0,385 contra −0,137) | F1; Rev. |
| C4 | N20, N21 | 1931–1960 → 2016–2025: +1,9 e +0,7 °C | Verificado | 1,939; 0,659 | F1; Rev. |
| C5 | N23 | 1961–1990 → 1991–2020: +0,9 e +0,4 °C | Verificado | 0,896; 0,398 | F1; Rev. |
| C6 | N29 | 2026, jan.–out.: 17,9 °C, a mais alta desde 1931 nesses dez meses; +1,3 sobre 16,5; «contas feitas antes de arredondar» | Verificado | 17,865; normal 16,530; +1,335. Segue-se 2025 com 17,545, depois 2023 e 2017 | F1; Rev. |
| C7 | N11, N15 | V1: 14 e 8 °C de diferença em agosto e dezembro | Verificado | 13,96; 8,32 (recalculado do CSV, normal 1991–2020) | F1; Rev. |
| C8 | N50 | V7: 1 150 meses, janeiro de 1931 a outubro de 2026; provisório desde novembro de 2020; 2026 só até outubro | Verificado | Legenda da página: «Provisório desde novembro de 2020; 2026 só até outubro». Reconfirmado na revisão 4 (72 provisórios) | F1 |
| C9 | N20, N17 | «Nesta escala, a subida de 1,9 °C nas máximas pouco se vê» | Verificado (geometria e imagem) | 1,94 / 35 = 5,5 % do raio. Em píxeis, com 130 px por raio (1100 px de largura): 7 px; a 320 px de largura (112 px por raio), 6 px. Para comparar: entre as médias de julho das máximas de 1931–1960 e de 2016–2025 há 2,2 °C, ou 8 px; o desvio-padrão do julho de ano para ano é 1,5 °C, ou 6 px; o espaço entre voltas é 5 px. A subida tem a mesma ordem de grandeza do ruído de um ano para o outro. Na imagem renderizada nota-se uma ligeira inclinação do extremo de julho, mas só se distingue com atenção. **Manter «pouco se vê»**; a nota [EDITOR] do rascunho pode sair | F1; Rev.; imagem |
| C10 | N4, N11, N38 | V1 e fio B (14,0 / 19,9; 29,6 / 29,2; 13,4 e 29,9) | Verificado | Sem alteração desde a revisão 4 | F1, F2 |
| C11 | N49 | V2, as duas vistas | Verificado | Sem alteração; o texto da página bate com o rascunho palavra a palavra | F1 |
| C12 | — | Legenda de V7: «De lado, só se lê o valor de janeiro e de julho; abril e outubro ficam sempre no eixo» | Verificado, com reparo (R2) | Verdadeiro na vista inicial (rotação 0°). Em `angleOfFraction`, janeiro cai em −x, julho em +x e abril e outubro em 0 | Código; render |
| C13 | N50 | Tooltip de V7 (exemplo: setembro de 2000, «Média das máximas: 27,5 °C», «Definitivo») | Verificado | CSV: 27,45 (definitivo), tooltip arredonda a uma casa | F1; página |
| C14 | N50 | Tabela «Todos os meses desde 1931»: cabeçalho «Ano, janeiro … dezembro»; legenda «Todos os meses desde 1931, em °C: média das máximas de cada mês. * Provisório (desde novembro de 2020); 2026 só até outubro.» | Verificado | 96 linhas × 12 meses; cabeçalhos fixos ao deslocar; duas casas, como as outras tabelas; seletor «Máxima / Média / Mínima» com teclado | Página |
| C15 | N1–N3 | Tabela 1, linha «Ano» | Verificado | Sem alteração | F1 |
| C16 | ressalva 8 | Último boletim: outubro de 2026 | Verificado | Reconfirmado na revisão 4; não reaberto | F5 |

Fora do dossier: nenhum número, data ou atribuição novos no artigo. Os textos da página que o rascunho não fixava só têm números que já estão no dossier ou na escala de V7 (10, 20, 30, 0 °C; novembro de 2020; outubro de 2026).

## 4. Rigor

Sem problemas de causalidade, de base de comparação, de datas escolhidas a dedo ou de previsão. O Essencial continua a não dizer porquê aqueceu. A escala de V7 (0–35 °C, base 0 °C) está declarada e verificada; 2026 está marcado como incompleto e provisório; a projeção é ortográfica. Reparos:

- **R1. A dica de interação (recomendada).** O texto da página é «Arrasta para rodar. Com o gráfico selecionado, as setas rodam e inclinam.» Tem três falhas: (a) a vista inicial é de lado (inclinação 0°), e rodar a partir daí só muda que meses ficam no eixo, não mostra o cone; o 3D só aparece ao inclinar, e a dica não diz que o arrasto vertical inclina (no rato) nem que os botões fazem o mesmo (no toque, o arrasto vertical é da página); (b) «com o gráfico selecionado» é vago; (c) não diz como se lê um valor. Proposta: «Arrasta para rodar e inclinar; os botões «Inclinar mais» e «Inclinar menos» fazem o mesmo, e as setas também, com o gráfico em foco. Passa o ponteiro ou toca num ponto para ver o mês.» Ver também o reparo de «Inclinar menos» na secção 5.
- **R2. «De lado» (recomendada).** A legenda diz «De lado, só se lê o valor de janeiro e de julho». É verdade só na vista inicial: rodando, passam a ser outros meses. Dizer «Na vista inicial, de lado, …» (+3 palavras na legenda).
- **R3. A vista de lado lê-se como traços, não como uma onda (recomendada).** O título («desenham a mesma onda») é uma metáfora aceitável e fiel à ideia (o ciclo das estações repete-se). Mas na vista de lado, com 96 voltas em cerca de 500 px, cada volta é um traço quase horizontal de 5 px de altura: o que se vê é uma pilha de traços, mais compridos para o lado de julho do que para o de janeiro. A descrição acessível diz que «desenha uma onda»; para quem não vê, é mais exata a descrição do que realmente se vê. Sugestão para a descrição: «Vista de lado, cada volta é um traço que se estende mais para o lado de julho do que para o de janeiro: o verão afasta-se mais do centro do que o inverno, e o padrão repete-se todos os anos.» Inclinar mostra as voltas.
- **R4. A sombra da profundidade não está na legenda (opcional).** As metades de trás e de frente das voltas têm opacidades diferentes (0,3 a 0,85). O código diz que não codifica dados, e é verdade, mas o leitor pode procurar um significado. Uma frase na legenda («a metade de trás está mais clara, só para dar profundidade», +12 palavras) resolve; só vale a pena se a legenda não ficar longa de mais.
- **R5. O título do artigo (repetido, decisão do editor).** «O continente aqueceu» continua a poder ler-se como a Europa; «Portugal continental aqueceu. Mais de dia ou de noite?» evita-o. O subtítulo já diz «Portugal continental». Não é bloqueante.

## 5. Revisão linguística

**Ortografia / AO90:** sem erros. Meses em minúscula também no tooltip («setembro de 2000»).

**Brasileirismos:** nenhum.

**Números e unidades:** vírgula decimal, «°C» com espaço, «1 150 meses» com espaço. A caixa da legenda formata «10, 20 e 30 °C» a partir de dados: coerente.

**Gramática e clareza:**
- Descrição acessível de V2 (página): «De 1931–1960 para 2016–2025. janeiro: máximas…» tem «janeiro» em minúscula depois de ponto. Só lê quem usa leitor de ecrã; capitalizar o primeiro mês (`changeText` em `page.tsx`) ou trocar o ponto por dois pontos.
- «Tabela 4»: ver B1.
- Botão «Inclinar menos» não faz nada na vista de lado (a inclinação já está no limite pelos botões). Aceitável; desativar o botão nessa posição ou dizê-lo na dica seria mais claro (opcional).

## 6. Legibilidade (as mudanças que mais valem)

1. «Valores exatos: ponteiro, tabela 4 ou CSV» → «Valores exatos: ponteiro, separador Dados («Todos os meses desde 1931») ou CSV» (B1).
2. Dica: «Arrasta para rodar. Com o gráfico selecionado, as setas rodam e inclinam.» → «Arrasta para rodar e inclinar; os botões «Inclinar mais» e «Inclinar menos» fazem o mesmo, e as setas também, com o gráfico em foco. Passa o ponteiro ou toca num ponto para ver o mês.» (R1).
3. «De lado, só se lê o valor de janeiro e de julho» → «Na vista inicial, de lado, só se lê o valor de janeiro e de julho» (R2).
4. Descrição acessível: «desenha uma onda que se repete» → «cada volta é um traço que se estende mais para o lado de julho do que para o de janeiro» (R3).

## 7. Texto revisto

Revisão parcial: só as passagens alteradas. O corpo do Essencial, os títulos, o subtítulo, a conclusão, as fontes e o Método ficam como no rascunho v6 (comparei-os com a página renderizada: iguais). Conta de palavras do corpo: **499 / 500**, sem mudança.

**Descrição acessível de V7** (página e rascunho):
«Espiral com uma volta por ano, de janeiro de 1931, em baixo, a outubro de 2026, em cima. Cada volta tem um ponto por mês; a distância ao centro é a temperatura, a partir de 0 °C. Vista de lado, cada volta é um traço que se estende mais para o lado de julho do que para o de janeiro: o verão afasta-se mais do centro do que o inverno, e o padrão repete-se todos os anos. Os valores exatos estão no separador Dados, na tabela «Todos os meses desde 1931», e no CSV. **[EDITOR: B1, R3]**»

**Legenda de V7:**
«O centro da espiral é 0 °C; círculos a 10, 20 e 30 °C; a mesma escala nas três séries. Na vista inicial, de lado, só se lê o valor de janeiro e de julho; abril e outubro ficam sempre no eixo. Valor do continente, calculado pelo IPMA. Provisório desde novembro de 2020; 2026 só até outubro. Valores exatos: ponteiro, separador Dados («Todos os meses desde 1931») ou CSV. Fonte: IPMA, série Portugal Continental e boletins climatológicos. **[EDITOR: B1, R2]**»

**Dica de interação (página):**
«Arrasta para rodar e inclinar; os botões «Inclinar mais» e «Inclinar menos» fazem o mesmo, e as setas também, com o gráfico em foco. Passa o ponteiro ou toca num ponto para ver o mês. **[EDITOR: R1]**»

**Frase depois de V7** (sem alteração): «Cada volta repete a mesma onda. Nesta escala, a subida de 1,9 °C nas máximas pouco se vê.» **[EDITOR: confirmado contra a geometria e a imagem renderizada; manter «pouco se vê» e tirar a nota [EDITOR] do rascunho.]**

**Tabela «Todos os meses desde 1931»:** cabeçalhos («Ano», «janeiro» … «dezembro») e legenda estão corretos; sem alterações. Sugestão de acabamento (opcional): o asterisco dos provisórios é lido como «asterisco»; a legenda explica-o, o que chega.

## Correções ao dossier (para o analista)

Nenhum número está errado. N17 e N50 batem certo com a fonte primária. Duas correções de redação na linha V7 (§7 do dossier):
1. «escala comum 0–35 °C nas três vistas» → «nas três séries» (o resto do artigo e da página chama «séries» aos três modos; «vista» é a câmara).
2. «alternativa em tabela (tabela 4)» → «alternativa em tabela (a tabela «Todos os meses desde 1931», no separador Dados)». Os separadores da página não têm número (B1).

No mapa de números (não é o dossier): acrescentar linhas para os textos da página que o rascunho não fixava (dica de interação, legenda de V7 com a fonte, cabeçalhos e legenda da tabela de todos os meses), e atualizar a linha «Dados, tabela 4» para o nome real do separador.

## 8. Fontes consultadas

Todas a 2026-12-04.
- F1. IPMA, Séries longas, série «Portugal Continental» (PT100), descarregada de novo nesta revisão: https://www.ipma.pt/pt/oclima/series.longas/
- F2. IPMA, Normais 1991-2020, fichas de Bragança e de Faro (conferidas na revisão 4; não reabertas): https://www.ipma.pt/pt/oclima/normais.clima/1991-2020/
- F5. IPMA, lista de boletins climatológicos (reconfirmada na revisão 4; não reaberta): https://www.ipma.pt/pt/publicacoes/boletins.jsp?cmbDep=cli&cmbTema=pcl&idDep=cli&idTema=pcl
- Página local, `http://localhost:3000/publicacoes/temperatura-portugal` (artigo, `/dados` e `/metodo`), renderizada com Playwright (Chromium) a 1100 px e 360 px.
- Código: `apps/web/src/lib/charts/year-spiral.ts`, `create-year-spiral-chart.ts`, `apps/web/src/app/(public)/publicacoes/temperatura-portugal/` (`page.tsx`, `YearSpiralChart.tsx`, `article-data.ts`, `TemperaturaTablesTabs.tsx`, `TemperaturaTables.tsx`, `Temperatura.module.css`).
