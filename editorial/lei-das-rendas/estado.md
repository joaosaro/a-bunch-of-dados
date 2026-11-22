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
- 2026-11-21 — Contagem da proposta nas 14 regras (V2: 3 / 4 / 3 / 4) passa ao dossier como N88 (provisório); o «simplificado» do despejo no balcão fica para confirmar no texto da PL.
- 2026-11-21 — Parâmetros legais no texto (prazos de 1, 3, 5, 8 e 10 anos, mora de 2 e 3 meses, 120 dias, idades, 60%, 1/15) ficam escritos no JSX, com ID no mapa: são regras de leis publicadas e não mudam com os dados. Exceção à regra dos números aceite pelo editor.
- 2026-11-21 — O artigo menciona na secção 5 o acordo escrito PSD–Chega (N89), numa frase.
- 2026-11-21 — Atrasos repetidos passam a «caiu em parte» (aviso obrigatório da Lei 13/2019): 3 / 4 / 7 hoje, 11 de 14 caíram no todo ou em parte, a proposta mexe em 9 dessas 11.
- 2026-11-21 — Notas antigas em `docs/lei-das-rendas-investigacao.md` ficam, com aviso no topo (parte 1 no dossier; o resto serve as partes 2 e 3) e as correções do dossier assinaladas.

## Pendente
- **F27 e F28 (acordo PSD–Chega):** só houve leitura automática; ler as duas notícias diretamente (ou o texto do acordo) antes de publicar (revisão 3, correções ao dossier, 8).
- **Etapa 5:** repetir a verificação depois das mudanças de V2, V3 e V4: `npm run build` (com o `next dev` parado), números da página contra o mapa, e artigo, Dados e Método a 360 px.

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
| 2026-11-21 | ⏸ Paragem 3 | Decisões do editor: N88 (contagem da proposta nas 14 regras), parâmetros legais ficam no JSX, notas antigas ficam com aviso. Testes 107/107, lint e typecheck ok |
| 2026-11-21 | 1. Investigação | PL 103/XVII relida (página da AR e PDF do texto, 75 pp., extraído com PDFKit): ainda em especialidade, sem votação final global; N81, N82, N87, N88 e o fim do limite de 2% sem exceções conferidos no texto, com páginas; o «simplificado» do despejo detalhado em N88. Novo: N89 (acordo escrito PSD–Chega, 30/09), F27, F28 |
| 2026-11-21 | 3. Revisão | `revisao-3.md` (volta parcial, agente separado, só o que mudou desde `1744b38`): **Publicar com correções**, 3 bloqueantes. Bloqueantes 2 e 3 eram só do rascunho (a página já não contava meses na suspensão e o download já dizia 1976–2025). Bloqueante 1 confirmado nas versões do art. 1083.º (n.º 6 da Lei 13/2019) |
| 2026-11-21 | 1–4. Correções | Script: atrasos repetidos «revertido em parte»; dados gerados de novo (só muda essa linha; INE da cache de 21/11). Dossier: N24 = 3, N26 = 4, N27 = 11, N28 = 9 de 11, E1, A1, A4, N88 (artigos que a PL não mexe, com páginas), N43, ressalvas, restrição do V3. Página: V2 sem «Sem mudança neste passo», legenda e introdução revistas; V3 com frases do prazo («passaria», «vale o prazo da», «faltam», suspensão sem contagem), rótulo «prazo da…», sem o círculo pequeno; V4 com descrição sem 62/62%; texto da renda real; acordo PSD–Chega (quatro compromissos); F27 e F28; tabela 5 dos Dados; Método com as quatro posições (N88) e a contagem dos meses. Rascunho v4 e mapa v4 (coluna «Na página» refeita). Testes 107/107, lint e typecheck ok |
| 2026-11-22 | 4. Implementação | Pedido do editor: espaçamentos do V2 em telemóvel com uma regra aberta. A ≤ 640 px, a parte aberta tem um filete por cima e 14 px de margem (antes colava-se ao texto de hoje) e 12 px entre versões; o fundo de hover só com rato (`@media (hover: hover)`), para não ficar preso na linha tocada. Visto a 360 px com toque emulado (Playwright) |
