# Construção da página e verificação final

## Construção da página (etapa 2)
Parte do `rascunho.md`, do `mapa-numeros.md` e dos gráficos já escolhidos com `visualizacao-dados`. Segue o `AGENTS.md` e os artigos existentes como modelo (o mais completo é `casa-em-anos-de-salario`). Em resumo:
- `article-data.ts` com o objeto do artigo: `category`, `title`, `summary`, `date`, `dataPeriod`, `byline` (`{ workflow: '<versão registada no estado>', editor: 'João Saro' }`, ver [versoes.md](versoes.md)), `image`, `slug`, `tabs: ['dados', 'metodo']`, fontes e downloads;
- lógica de domínio em `lib/<domínio>/`, com testes que batem com os CSV publicados;
- gráficos em `lib/charts/create-*.ts` (Observable Plot; D3 só para formatos à medida), com adaptadores React finos;
- `page.tsx` com o texto do `rascunho.md`, uma só página; `dados/page.tsx` com tabelas e `DownloadList`; `metodo/page.tsx` com a caixa "Como fizemos isto"; `opengraph-image.tsx`. Os gráficos são o centro da página: cada um vem logo abaixo da pergunta que o introduz, sempre visível, e o texto à volta só o explica. Nenhum gráfico nem a sua resposta ficam escondidos atrás de um palpite (`GuessQuiz`) ou de um botão «revelar»;
- regista o artigo em `content.ts` (`allPosts`, `recentPosts`; `highlightPost` só se o editor pedir).

O separador `completo` é só dos artigos publicados com a versão 3.0; um artigo novo não o usa.

**Regra dos números:** os números da página vêm dos dados (`article-data.ts` e funções de `lib/`), nunca escritos à mão no JSX. Assim, se os dados mudarem, a página muda com eles.

O texto da página é o do `rascunho.md`. Para mudar uma frase, muda primeiro o rascunho, e o `mapa-numeros.md` se a frase tiver números. Depois da revisão independente, uma mudança num número, num facto ou num gráfico pede uma revisão parcial.

**Antes de mostrar ao editor (paragem 2):** testes, lint e typecheck sem erros; a página e os separadores abrem com `npm run dev`; todos os gráficos aparecem e leem-se a 360 px. Olha para cada gráfico desenhado, não só para o código. O build e a lista completa ficam para a verificação final.

## Verificação final (etapa 4)
Nada passa à publicação sem isto, e o resultado fica no estado:
1. `npm run test --workspace @a-bunch-of-dados/web`, `npm run lint`, `npm run typecheck`, `npm run build` — todos sem erros. Antes do build, confirma que não há um `next dev` a correr (`pgrep -fl "next dev"`): o build escreve por cima de `.next` e as páginas em desenvolvimento ficam sem CSS.
2. Abre a página com `npm run dev`: o artigo e os separadores Dados e Método carregam, todos os gráficos aparecem sem ser preciso responder a um palpite, e funciona em largura de telemóvel (360 px).
3. Compara a página com o `rascunho.md` e o `mapa-numeros.md`: cada número visível bate com o dossier. Corre `python3 -I scripts/count-words.py editorial/<slug>/rascunho.md`: tem de passar.
4. Requisitos de publicação (`docs/editorial/publication-gate.md`): título, resumo, conclusão, período dos dados, uma categoria, visualização principal e pelo menos uma fonte.
5. Cada gráfico tem nome acessível e uma tabela ou texto alternativo; nada depende só da cor.
