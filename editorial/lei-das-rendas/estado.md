# Estado: Lei das rendas, parte 1 — o que sobrou da Lei Cristas

- **Slug:** lei-das-rendas
- **Etapa atual:** ⏸ Paragem 3 — o editor diz «publica»
- **Ramo:** joaosaro/lei-das-rendas
- **Atualizado em:** 2026-11-21

O artigo foi investigado e implementado antes de existir este fluxo (dados consultados a 14 de novembro de 2026).
As etapas 0–3 estão a ser reconstituídas a partir do que já existe; a página está no commit `035ed35`.

## Decisões do editor
- 2026-11-21 — Ângulo A, «O que sobrou da Lei Cristas?» (confirmado à posteriori). Tribunais e despejos ficam para a parte 2; rendas antigas para a parte 3.
- 2026-11-21 — O artigo é o destaque da primeira página (`highlightPost = rentLawPost`).
- 2026-11-21 — Achados do dossier v1 aprovados (Paragem 2). E2 fica, com a prova fraca assinalada.
- 2026-11-21 — Data de publicação do artigo: 21 de novembro de 2026.
- 2026-11-21 — Renda real com 2000 = 100 (antes 2025 = 100).
- 2026-11-21 — Secção 3 com slider temporal por baixo do gráfico, a dizer o ano e a lei em vigor.
- 2026-11-21 — Renda real só desde 1976: os anos da base de 1948, de cobertura não documentada, saem (N41 e N42 retirados).

## Pendente
- **Decisão do editor por tomar:** se as notas antigas em `docs/lei-das-rendas-investigacao.md` saem do repositório (o dossier substitui-as).
- **Antes de publicar:** reconfirmar o estado da PL 103/XVII (N65) e, no texto da proposta (PDF/DOCX na página da AR), as exceções ao fim do limite de 2% (Lusa vs KPMG/DECO), a regra do cônjuge com menos de 65 anos (N81) e a «mesma renda + coeficiente» (N82).
- **V2 (pêndulo regra a regra):** texto novo por rever (introdução, rótulos Nada/Uma parte/Tudo/Vai além, frases por momento, legenda). A frase da proposta conta as 14 regras (3 repõem 2012, 4 a meio caminho, 3 vão além, 4 não mexem); o dossier só tem N28, que conta as 10 que caíram — falta uma linha nova no dossier ou o ok do editor.
- **Etapa 3:** revisão `editor-economico` em agente separado.
- **Etapa 4:** tirar do JSX os números escritos à mão (`page.tsx` e `metodo/page.tsx`) e pôr o texto revisto.
- **Etapa 5:** verificação completa, incluindo revisão visual a 360 px.

## Histórico
| Data | Etapa | Nota |
|---|---|---|
| 2026-11-14 | 1. Investigação | Notas de investigação, scripts e dados (antes do fluxo) |
| 2026-11-14 | 4. Implementação | Página, separadores Dados e Método, gráficos, testes (antes do fluxo) |
| 2026-11-21 | — | Commit `035ed35`, rebase sobre `main` (traz `editorial/` e a skill). Testes 96/96, lint e typecheck ok |
| 2026-11-21 | 0. Pauta | Pasta criada; pauta reconstituída; ângulo e destaque confirmados pelo editor |
| 2026-11-21 | 1. Investigação | Dossier v1 escrito. Verificados: Observador 2024, votação da PL (Lusa), Costa 2018 (título e excerto da Renascença), Observador 2014, Pereira Coelho (pp. 48, 54, 62, 100), art. 13.º da Lei 31/2012, governos PS |
| 2026-11-21 | 1. Investigação | Script: fonte própria em cada linha de `diplomas-1948-2026.csv`; retirado «quase sem uso»; novo `lei-cristas-revogacoes.csv`; `cristasRevocations` e `cristasMethod` exportados (437 artigos, PDF vs PGDL, limiares, sensibilidade). Testes 96/96, lint e typecheck ok |
| 2026-11-21 | 1. Investigação | A sensibilidade das notas antigas (30 de 64; 14/15/12/2) não se reproduz; substituída por N61 (31 de 64; 15/14/12/2) |
| 2026-11-21 | ⏸ Paragem 2 | Achados aprovados pelo editor |
| 2026-11-21 | 3. Revisão | `revisao-1.md`: **Publicar com correções** (20 correções; 14 ao dossier) |
| 2026-11-21 | 1. Investigação | Correções do tipo (a): 6,7% passa a 1979–1983 e fica em código (`rentFlatRun`); sai a atribuição ao Banco de Portugal; coluna `base_desde_1976`; A1 corrigido; N65, N66, N21, N22 completados; N80–N86 novos (Lei 46/85, cônjuge, mesma renda + coeficiente, art. 228.º, 11 dos 18, corrida de 6,7%, despejo); ressalva do limite de 2%. O texto da PL não abriu (PDF da AR «não encontrado») |
| 2026-11-21 | 2. Rascunho | Versão 2 a partir do texto revisto do editor, com cada [EDITOR] resolvido; mapa de números v2 |
| 2026-11-21 | 3. Revisão | `revisao-2.md`: **Publicar com correções** (4 bloqueantes, 8 recomendações). A revisão parou no limite de utilização com o relatório quase completo (veredito, verificação e correções escritos); não foi retomada |
| 2026-11-21 | 1–2. Correções | Dossier: N70 (janela out. 2018–out. 2023), N81/N82 com Imojuris (F23), ressalva dos 2% com F23–F26 e a explicação dos 64 400 € = 5 RMNA, N83 citado por inteiro, N86 com 15.º-H, N87 novo (1/15 anual), resíduos do BdP limpos, «a PGDL». Script: rótulo «Despejo no balcão, sem ação em tribunal», alcance do limite de 2% na linha do tempo. Rascunho v3 e mapa v3 |
| 2026-11-21 | 3. Revisão | Fechada ao fim de 2 voltas com «Publicar com correções», correções aplicadas |
| 2026-11-21 | 4. Implementação | Página, Método, Dados e gráficos com o texto do rascunho v3. Contagens a partir dos dados (`article-data.ts`, `lib/rentlaw`: `isEvictionProcedure`, `changedAgainAfter`, `mostChanged`, `diplomasBetween`, `rankByVersions`, `yearsWithGrowthAbove`, `deadlineChanges`; `formatCountWord`/`formatOrdinalWord` em `lib/charts/format`). `continentFrom` → `comparableFrom`. Dados: tabela «Revogados em 2012», coluna «Fonte» na linha do tempo, legendas calculadas, download novo. Fontes F19–F26 na página |
| 2026-11-21 | 5. Verificação | Ver secção abaixo |
| 2026-11-21 | 1 e 4 | Pedido do editor: renda real passa a 2000 = 100 (`REAL_BASE_YEAR` no script, `realRentBase` exportado; coluna `renda_real_2000_100`). Variações, pico, mínimo e comparação com 1976 iguais; níveis novos: 1973 = 179, 1976 = 164, 1985 = 62, 1995 = 100, 2025 = 116. Eixo do gráfico calculado a partir do máximo; etiquetas das leis sem colisão a 360 px. Dossier, rascunho e mapa atualizados |
| 2026-11-21 | 4. Implementação | Pedido do editor: V3 passa a slider temporal por baixo do gráfico (ano, mês e lei em vigor; botões lei anterior/seguinte; frase por mês em `aria-live`). Lógica em `lib/rentlaw` (`transitionStateAt`, `describeTransitionAt`, `monthEndAfter`) com testes; criador do gráfico com `asOf`. Sem factos novos (N34–N40); rascunho e mapa atualizados. Pré-visualização em SVG a 720 e 360 px |
| 2026-11-21 | 1 e 4 | Pedido do editor: renda real só desde 1976. Script: `SERIES_FROM = 1976`, sem `comparable` nem coluna `base_desde_1976`; CSV passa a `renda-real-1976-2025.csv`; `comparableFrom` → `realRentFrom`. Valores de 1976–2025 e restantes CSV iguais aos anteriores (conferido). V4 sem tracejado nem leis anteriores a 1976 (sai Lei 2030, Código Civil, DL 445/74); etiqueta «Nível de 2000» à direita. Texto, legenda, descrição, Método e Dados sem o pico de 1973 (N42). Seis anos com inflação acima de 20% mantém-se (1976: 19,9%). Testes 107/107, lint e typecheck ok; visto a 1280 e 360 px |
| 2026-11-21 | 4. Implementação | Pedido do editor: V3 com cronologia automática. Botão «Ver a cronologia» (pausa / ver outra vez) ao lado da data; corre sozinha uma vez quando o slider aparece inteiro no ecrã, exceto com movimento reduzido; qualquer gesto a para. Um mês a cada 60 ms, pausa de 2,2 s em cada lei; a frase não é anunciada enquanto corre. Legenda: «Carrega em «Ver a cronologia», arrasta a data ou salta de lei em lei.» Corrigido em `describeTransitionAt`: «a D. Amélia responde à carta» só em março de 2013 (antes repetia-se até 2017), com teste. Margem esquerda do gráfico a 360 px: os nomes das leis já não ficam cortados. Testes 107/107, lint e typecheck ok; visto a 1280 e 360 px |
| 2026-11-21 | 4. Implementação | Pedido do editor: V2 deixa os cartões filtráveis e passa a pêndulo regra a regra (`RuleSwingChart`): quatro momentos, trilho Nada/Uma parte/Tudo/Vai além a partir de `status` e `pl103Status`, ponto e círculo do passo anterior, linhas que se abrem com as quatro versões. Lógica em `lib/rentlaw` (`ruleAtStage`, `describeStage`) com testes. Testes 107/107, lint e typecheck ok. Vista a 1280 e 360 px no `next dev`. Rascunho e mapa atualizados |
| 2026-11-21 | 2. Rascunho | `rascunho.md` reconstituído a partir da página, com 12 correções (secção 5 do dossier) e notas; `mapa-numeros.md` com cada número → ID e o que ainda está escrito à mão no JSX. Dossier: N40 corrigido; N73–N79 e F22 acrescentados (1083.º, regras do Tiago, artigos mais mudados, Cristas/troika, renda 2008–2014 e 1995, retificação 59-A/2012) |

## Verificação final
2026-11-21:
1. `npm run test` 103/103 · `npm run lint` sem erros · `npm run typecheck` sem erros · `npm run build` ok (sem `next dev` a correr); as 6 rotas do artigo geram-se.
2. **Revisão visual e 360 px: não feita** — esta sessão não tem browser. Falta abrir o artigo, Dados e Método com `npm run dev` e ver os gráficos a 360 px.
3. Números: 45 frases com números conferidas no HTML gerado contra o rascunho v3 e o mapa (página, Método, Dados); todas batem. Sem resíduos («teal», «1978 a 1983», «Banco de Portugal», «quatro leis adiaram», «letra a letra», «do prédio», «supletivas»).
4. Requisitos de publicação: título, resumo, conclusão («Em resumo»), período dos dados (1948–2026), uma categoria (Economia), visualização principal (V1) e fontes — ok.
5. Acessibilidade: cada gráfico tem `aria-label`, descrição e legenda; tabelas no separador Dados (sete, com a nova); estados escritos, não só pela cor.

**Decisões para o editor na Paragem 3:**
- Parâmetros legais no texto (prazos de 1, 3 e 5 anos, mora de 2 e 3 meses, 120 dias, idades) ficaram escritos no JSX, com ID no mapa (N29–N33, N68, N81, N82, N87). As contagens e séries vêm todas dos dados. Se quiseres a regra dos números também para os parâmetros legais, é preciso uma tabela estruturada no script.
- ~~`date` do artigo~~ — feito: 21 de novembro de 2026 (decisão do editor, 2026-11-21).
- Reconfirmar antes de publicar: estado da PL 103/XVII (N65) e, se o texto da proposta abrir na AR, N81, N82 e a ausência de exceções ao fim do limite de 2%.
- Notas antigas em `docs/lei-das-rendas-investigacao.md`: manter ou apagar.
