# Implementação e verificação final

## 4. Implementação
Segue o `AGENTS.md` e os artigos existentes como modelo (o mais completo é `casa-em-anos-de-salario`). Em resumo:
- `article-data.ts` com o objeto do artigo: `category`, `title`, `summary`, `date`, `dataPeriod`, `byline` (`{ workflow: '<versão registada no estado>', editor: 'João Saro' }`, ver [versoes.md](versoes.md)), `image`, `slug`, `tabs: ['dados', 'metodo']` (com Artigo completo, também `'completo'`), fontes e downloads;
- lógica de domínio em `lib/<domínio>/`, com testes que batem com os CSV publicados;
- gráficos em `lib/charts/create-*.ts` (Observable Plot; D3 só para formatos à medida), com adaptadores React finos;
- `page.tsx` com o texto do Essencial aprovado. Se houver Artigo completo: `completo/page.tsx` com esse texto, separadores «Essencial» e «Artigo completo» visíveis no topo e uma ligação no fim do Essencial que diga o que o completo acrescenta. As duas páginas usam os mesmos módulos de dados. Se o separador `completo` ainda não existir nos componentes do site, acrescenta-o; `dados/page.tsx` com tabelas e `DownloadList`; `metodo/page.tsx` com a caixa "Como fizemos isto"; `opengraph-image.tsx`;
- regista o artigo em `content.ts` (`allPosts`, `recentPosts`; `highlightPost` só se o editor pedir).

**Regra dos números:** os números da página vêm dos dados (`article-data.ts` e funções de `lib/`), nunca escritos à mão no JSX. Assim, se os dados mudarem, a página muda com eles.

O texto da página é o do rascunho aprovado. Se precisares de mudar uma frase durante a implementação, muda primeiro o `rascunho.md`; se a mudança tocar num número ou num facto, volta à etapa 3.

## 5. Verificação final
Nada passa à publicação sem isto, e o resultado fica no estado:
1. `npm run test --workspace @a-bunch-of-dados/web`, `npm run lint`, `npm run typecheck`, `npm run build` — todos sem erros. Antes do build, confirma que não há um `next dev` a correr (`pgrep -fl "next dev"`): o build escreve por cima de `.next` e as páginas em desenvolvimento ficam sem CSS.
2. Abre a página com `npm run dev`: o artigo e todos os separadores (Artigo completo, se houver, Dados e Método) carregam, todos os gráficos aparecem, e funciona em largura de telemóvel (360 px).
3. Compara a página com o `rascunho.md` e o `mapa-numeros.md`: cada número visível bate com o dossier. Corre `python3 -I scripts/count-words.py editorial/<slug>/rascunho.md`: tem de passar.
4. Requisitos de publicação (`docs/editorial/publication-gate.md`): título, resumo, conclusão, período dos dados, uma categoria, visualização principal e pelo menos uma fonte.
5. Cada gráfico tem nome acessível e uma tabela ou texto alternativo; nada depende só da cor.
