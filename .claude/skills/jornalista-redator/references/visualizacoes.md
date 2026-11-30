# Visualizações — proibido ser aborrecido

Para cada visualização pergunta: *o leitor percebe a ideia em 5 segundos? E fica com vontade de mexer?*

Cada gráfico parte de uma proposta do dossier (V1, V2…). Tu escolhes o formato; a conclusão e as restrições de honestidade são do dossier. Pelo menos uma visualização é interativa ou surpreendente, e pelo menos uma obriga o leitor a adivinhar antes de ver.

### Formatos que funcionam (e quando usar)
| Formato | Ideal para | Toque divertido |
|---|---|---|
| **"Desenha tu a linha"** (you-draw-it) | Séries que surpreendem (dívida, inflação, emigração) | O leitor tenta adivinhar a curva antes de ver a real — a melhor forma de expor um equívoco |
| **Adivinha primeiro** (escolha múltipla / slider) | Qualquer número que contraria a intuição | O leitor compromete-se com uma resposta antes de ver o valor real |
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

Evitar: gráficos de queijo com mais de 3 fatias, 3D, eixos duplos, mais de 5 cores numa linha.

### Ferramentas
Quem implementa segue o `AGENTS.md`: Observable Plot para gráficos padrão e D3 para formatos à medida (you-draw-it, beeswarm, sankey), sem outras bibliotecas de gráficos. Antes de propor um formato novo, vê o que já existe em `apps/web/src/lib/charts/` e `apps/web/src/components/article/`.

Inspiração: The Pudding, FT Visual Vocabulary, NYT The Upshot, Público/Expresso dados, Our World in Data.

### Estilo visual
- Uma cor forte para Portugal (ou para o sujeito do artigo), cinzentos para o resto. As cores vêm do tema partilhado (`lib/charts/theme.ts`) e nada se distingue só pela cor.
- Títulos de gráfico que dizem a conclusão ("Os salários reais só recuperaram em 2023"), não a variável. O texto já fez a pergunta; o título do gráfico é a resposta, e tem de bater com a conclusão da proposta do dossier.
- Anotações diretamente no gráfico (setas, etiquetas), em vez de legendas afastadas.
- Mobile-first: tudo legível a 360 px de largura.
- Fonte e data por baixo de cada gráfico.
