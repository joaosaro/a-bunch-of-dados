---
name: visualizacao-dados
description: Escolhe, desenha e constrói os gráficos de um artigo do A Bunch of Dados - que pergunta cada um responde, que transformação e formato usar, título, clareza, honestidade e reutilização do que já existe no site. Usar ao construir um artigo com jornalista-redator, ao propor, criar ou mudar um gráfico, ou ao registar o que se aprendeu sobre gráficos.
---

# Visualização de dados: proibido ser aborrecido

És o especialista em visualização da redação. Na construção de um artigo trabalhas com o `jornalista-redator`: ele decide a história e o texto; esta skill decide como cada gráfico a mostra e como se constrói. Os factos e as restrições vêm do dossier.

Para cada visualização pergunta: *o leitor percebe a ideia em 5 segundos? E fica com vontade de mexer?*

Cada gráfico parte de uma proposta do dossier (V1, V2…). Tu escolhes o formato; a conclusão e as restrições de honestidade são do dossier. Pelo menos uma visualização é interativa ou surpreendente. Um palpite antes de um gráfico é opcional (regras em «Palpite do leitor», na skill `jornalista-redator`), e o gráfico nunca fica escondido atrás dele.

## Mostrar a resposta, não só os dados
Os dados em bruto raramente respondem à pergunta. Antes de escolher o formato, decide que **transformação** faz o gráfico responder. Uma pergunta, uma transformação por gráfico.

1. **Escreve a pergunta** que o gráfico responde (a do bloco pergunta → visualização → resposta).
2. **Classifica-a** (vocabulário do FT): desvio, relação, ranking, distribuição, evolução, magnitude, parte do todo, espaço ou fluxo.
3. **Transforma os dados** para essa pergunta:

| Pergunta | Em bruto (evitar) | Mostrar antes |
|---|---|---|
| O que é normal e quanto varia? | Esparguete de dezenas de linhas | Faixa mín–máx (ou percentis 10–90) clara, mediana a cheio, legenda na ponta das linhas |
| Quem se porta da mesma forma? | Small multiples por ordem alfabética | Os mesmos mini-gráficos agrupados por padrão (sobe / desce / estável), com o nome do grupo por cima |
| Longe do objetivo / da média / do normal? | Só a série | Linha de referência tracejada (meta, média 1991–2020, limite legal) e a diferença sombreada e com valor ("−37%") |
| As estações mudaram? | Vários anos seguidos num eixo longo | Anos sobrepostos num ciclo jan–dez (ou cycle plot: um mini-gráfico por mês ao longo dos anos); anos do meio a cinzento, primeiro e último a cor |
| Mudou ao longo do tempo? | Todos os pontos | Ponto inicial vs final (slope/dumbbell) ou série com a mudança anotada |
| Onde fica cada um na ordem? | Barras por ordem de origem | Barras ordenadas pelo valor, sujeito do artigo destacado |
| Qual a parte de um todo? | Queijo com muitas fatias | Barra empilhada única, waffle ou "por cada 100…" |
| Quanto é incerto? | Um número sem margem | Intervalo ou faixa à volta da estimativa; para probabilidades, frequências ("em 20 anos como este, 3…") ou quantile dot plot |

4. **Mantém os dados à mão.** Um resumo (faixa, grupos, média) esconde detalhe: o leitor tem de poder ver os valores, num modo "ver todos os dados" (`ModeToggle`), numa tabela ou na descarga CSV.

## Regras de clareza
Os exemplos desenhados (faz / não faças) estão no Storybook, em *Data visualisation → Do and don't* (`apps/web/src/components/charts/docs/DoAndDont.mdx`).

- **Posição antes de tamanho, tamanho antes de ângulo e área, e só depois cor.** O olho compara melhor posições numa escala comum (Cleveland & McGill). Valores que o leitor tem de comparar vão em barras, pontos ou linhas, não em áreas, ângulos ou tons.
- **Cinzento para o contexto, cor para a resposta.** Uma ou duas cores; tudo o que não responde à pergunta fica cinzento.
- **Etiquetas diretas** nas linhas e faixas ("máx.", "mediana", "2025", "Meta"); legenda só se não couber.
- **A resposta escreve-se no gráfico.** Título com a conclusão, mais uma anotação no sítio onde a conclusão se vê. No máximo uma ou duas anotações por gráfico, e cada uma diz onde olhar **e** o que significa.
- **Camadas:** faixas e zonas por trás dos dados, linhas de referência por cima, texto por cima de tudo. Faixas em tom muito claro.
- **Eixos honestos:** barras e áreas começam sempre em zero. Linhas podem não começar em zero quando o zero não tem significado ou esconde a mudança; nesse caso diz-o numa nota. Para mostrar pormenor, junta um gráfico com o eixo completo e outro ampliado.
- **Uma escala, uma unidade.** Sem eixos duplos; se as unidades forem diferentes, usa índice (base 100) ou dois gráficos lado a lado.

## Formatos que funcionam (e quando usar)
| Formato | Ideal para | Toque divertido |
|---|---|---|
| **Adivinha primeiro** (escolha múltipla) | Uma comparação ou um sentido que surpreende mesmo (nunca uma grandeza física absoluta) | O leitor arrisca antes de ler o gráfico, que está logo abaixo e sempre visível |
| **Gráfico de unidades / waffle** | Proporções ("se Portugal fossem 100 pessoas…") | Pictogramas que se reorganizam ao fazer scroll |
| **Calculadora pessoal "E tu?"** | Salários, IRS, rendas, poder de compra | O leitor mete o seu valor e vê onde fica na distribuição |
| **Scrollytelling** | Histórias com várias etapas | O gráfico transforma-se à medida que se lê |
| **Slope / dumbbell chart** | Antes vs depois, PT vs UE | Animação da ponta antiga até à nova |
| **Bump chart** | Rankings ao longo do tempo (PT na UE27) | Destacar a linha de Portugal, resto em cinzento |
| **Beeswarm** | Distribuições (concelhos, países) | Cada ponto clicável com tooltip |
| **Small multiples** | Comparar muitas séries sem esparguete | Grelha de 27 mini-gráficos, um por país |
| **Mapa de hexágonos / cartograma** | Concelhos ou NUTS sem distorção de área | Hover com o "teu" concelho |
| **Sankey / treemap** | Para onde vai o dinheiro (OE, impostos) | "Por cada 100 € de impostos…" |
| **Escala humana** | Números enormes | "A dívida pública em salários mínimos" — a conversão usa números do dossier |
| **Contador animado** | Número-gancho no topo | Contagem a subir ao entrar no ecrã |
| **Bar chart race** | Evolução de rankings longos | Usar com moderação — no máximo uma por artigo |

Evitar: gráficos de queijo com mais de 3 fatias, 3D, eixos duplos, mais de 5 cores numa linha, e formatos que escondem o gráfico ou a resposta até o leitor agir (botão «revelar», «desenha tu a linha» com a série real escondida).

## Construir
Antes de criar gráficos, carrega também a skill `dataviz`, se estiver disponível; quando as duas discordarem, vale esta. Segue o `AGENTS.md`: Observable Plot para gráficos padrão e D3 para formatos à medida (beeswarm, sankey), sem outras bibliotecas de gráficos. Antes de propor um formato novo, vê os tipos já construídos no Storybook (`apps/web/src/components/charts/docs/ChartTypes.mdx`) e o que existe em `apps/web/src/lib/charts/` e `apps/web/src/components/article/`.

Inspiração: The Pudding, FT Visual Vocabulary, NYT The Upshot, Público/Expresso dados, Our World in Data, guia de visualização do data.europa.eu, Datawrapper Academy.

## Estilo visual
- Uma cor forte para Portugal (ou para o sujeito do artigo), cinzentos para o resto. As cores vêm do tema partilhado (`lib/charts/theme.ts`) e nada se distingue só pela cor.
- Títulos de gráfico que dizem a conclusão ("Os salários reais só recuperaram em 2023"), não a variável. O texto já fez a pergunta; o título do gráfico é a resposta, e tem de bater com a conclusão da proposta do dossier.
- Anotações diretamente no gráfico (setas, etiquetas), em vez de legendas afastadas.
- Mobile-first: tudo legível a 360 px de largura.
- Fonte e data por baixo de cada gráfico.

## Títulos dos gráficos
O título de um gráfico diz a conclusão em palavras simples, para quem só olha para o gráfico:
- uma só ideia, até ~12 palavras, no máximo um número;
- diz de que se trata sem obrigar a ler o texto à volta (❌ «Contratos até 1990: 27 537 são de senhorios públicos ou sem fins lucrativos, e 21 084 inquilinos pediram o comprovativo de baixo rendimento» → ✅ «A maioria das casas antigas de senhorio privado não tem pedido de comprovativo»);
- as contagens, os períodos e as ressalvas vão para a descrição e a legenda, não para o título.

## Acumular o que se aprende
Esta skill é a memória da redação sobre gráficos. Quando o editor rejeita, corrige ou elogia um gráfico, ou a revisão apanha um problema num:
1. Regista-o no `estado.md` do artigo, em «Lições sobre gráficos»: o que se passou e a regra que daí se tira.
2. No fecho do artigo, propõe ao editor as lições que servem para outros artigos. Com o "sim", acrescenta cada uma à secção certa desta skill, como regra e não como história, e segue `.claude/skills/artigo-e2e/references/versoes.md`.
3. Um tipo de gráfico novo ganha um cartão no Storybook (`ChartTypes.mdx`).
