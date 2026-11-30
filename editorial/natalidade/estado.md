# Estado: Natalidade em Portugal

- **Slug:** natalidade
- **Versão do fluxo:** 1.0
- **Etapa atual:** publicado (PR aberto a 2026-11-30: https://github.com/joaosaro/a-bunch-of-dados/pull/27)
- **Ramo:** joaosaro/natalidade
- **Atualizado em:** 2026-11-28

## Decisões do editor
- 2026-11-28 — Ângulo A: nascimentos (número absoluto) vs índice sintético de fecundidade, com uma pequena secção sobre mães estrangeiras (do ângulo C). Série desde 1990, se possível.
- 2026-11-30 — Paragem 3: o editor disse «publica». Data do artigo: 30 de novembro de 2026. Imagem placeholder e destaque automático na homepage ficam como estão.
- 2026-11-30 — O editor aprovou a página (texto v4, caixa OWID, V5 com «Comparação»). Segue revisão 3, verificação final e build antes da paragem 3.
- 2026-11-30 — V5: a vista «Percentagem» volta à versão original (linhas). As barras 100% e a vista «Mulheres 15–49» saem. A vista «Mães 15–49» é substituída por «Comparação»: % de bebés com mãe estrangeira vs % de estrangeiras nas mulheres 15–49, 2011–2024, com a relação (N60) e o ajuste à idade na nota (N61, estimativa nossa). O editor pediu explicitamente esta relação.
- 2026-11-30 — O editor pede para pôr o v4 diretamente na página para rever lá; a revisão (etapa 3) do v4 fica para depois da leitura do editor, antes da publicação. Subtítulo encurtado para uma frase (proposta da sessão principal; o editor pode mudar ao rever).
- 2026-11-30 — Paragem 3: o editor acha o artigo confuso. Pede uma secção separada para o número absoluto de nascimentos («nominal») e outra para o «por mulher» (ISF); texto mais curto; cada secção com uma só ideia, curta e objetiva. Sem números novos.
- 2026-11-28 — Paragem 2: achados do dossier aprovados. Secção de mães estrangeiras curta: dois grupos de nascimentos e a nota nacionalidade vs naturalidade; sem afirmar quem tem mais filhos por mulher.
- 2026-11-28 — 1990 é o mínimo: se houver dados fáceis de obter mais antigos (ex.: Eurostat desde 1960), incluir. O ângulo B (geração vs período) não é pedido; pode entrar só como nota se ajudar a explicar o ISF.

- 2026-11-30 — Merge do `main` (fluxo 2.0): a assinatura indica a versão do fluxo, não o modelo. Este artigo fica com a 1.0, com que foi feito. Substitui a assinatura «Claude Code».

## Pendente
- As frases novas da v5 (correções da revisão 3) não passaram por nova revisão independente.
- ISF do INE (todos os anos, sobretudo 1,30 em 2021 e 2025) confirmado só via PORDATA; o 1,30 de 2021 não é reproduzível com dados do Eurostat (dossier R2, R4). Valores antes da revisão 1,44 (2023) e 1,40 (2024) confirmados no INE via Wayback Machine.
- Confirmar no portal do INE (indicadores 0001293 e 0008274) os ISF anteriores à revisão (sobretudo 1,43 em 2022); o portal não respondeu durante a investigação e os valores vêm da PORDATA ou de citações em segunda mão.
- Imagem placeholder `bercos.svg` (o editor pode substituí-la depois).

## Histórico
| Data | Etapa | Modelo / esforço | Nota |
|---|---|---|---|
| 2026-11-28 | 0. Pauta | Opus / médio | Pasta criada, pauta com 3 ângulos; editor escolheu A + secção de C |
| 2026-11-28 | 1. Investigação | Opus / alto (sub-agente) | Dossier N1–N43, script, 7 CSV, `natalidade-data.ts`; script corre sem erros |
| 2026-11-30 | 7. Arquivo | Opus (sessão principal) | Estado «publicado», linha no `editorial/README.md` |
| 2026-11-30 | 6. Publicação | Opus (sessão principal) | Data 30/11/2026; commit no ramo `joaosaro/natalidade`; `npm run build` passou num worktree temporário do commit (sem parar os next dev); 6 rotas do artigo geradas, sem avisos. Push e PR #27 com autorização do editor |
| 2026-11-30 | 5. Verificação final (2.ª) | Sonnet / médio (sub-agente) | Tudo ✅ menos build (dois next dev ativos) e data do post (etapa 6). 12/12 correções da revisão 3 na página (12 parcial: data). Legenda do V5 passou a citar também a tabela «Bebés e mulheres por nacionalidade» (sessão principal) |
| 2026-11-30 | 4. Implementação v5 | Sonnet / alto (sub-agente) | 9 pontos da v5 na página; tabela e download da relação (10 downloads); 150 testes, lint, typecheck a passar |
| 2026-11-30 | 2. Rascunho v5 (correções da revisão 3) | Opus / alto (sub-agente, `jornalista-redator`) | Pontos 1, 2, 4–11 aplicados; ~1 090 palavras; mapa com N58–N61, R15 |
| 2026-11-30 | 3. Revisão (3.ª volta, v4) | Sonnet / alto (sub-agente novo, `editor-economico`) | `revisao-3.md`: Publicar com correções. Números todos certos (N60, N61 refeitos de forma independente). 12 correções: 2 altas (rótulos do V5 comparam séries diferentes; frase ponte «mais bebés» ≠ «mais filhos» e Método desatualizado). Texto → redator; página → implementação |
| 2026-11-30 | 1+4. V5 vista «Comparação» | Opus / alto (analista, N60–N61) + Sonnet / alto (implementação) | Relação % bebés / % mulheres 15–49 (1,67 / 1,80 / 1,39 / 1,44) e ajustada à idade (1,47 / 1,48 / 1,12 / 1,21, estimativa própria); substitui «Mães 15–49»; 150 testes, lint, typecheck a passar |
| 2026-11-30 | 1+4. V5 vista «Mães 15–49» | Opus / alto (analista, N59) + Sonnet / alto (implementação) | Vista Percentagem reposta à versão de linhas; nova vista com bebés de mães 15–49 por nacionalidade (N59), título «…duplicaram» (×2,05, testado); 150 testes, lint, typecheck a passar |
| 2026-11-30 | 4. V5 vista Percentagem refeita | Sonnet / alto (sub-agente) | Saiu «Mulheres 15–49»; barras 100% lado a lado (mulheres 15–49 vs bebés) 2011/2016/2021/2024; 8 valores testados contra os CSV; 150 testes, lint, typecheck a passar. Interrompido uma vez pelo limite de uso |
| 2026-11-30 | 4. V5 terceira vista | Sonnet / alto (sub-agente) | «Mulheres 15–49» no ModeToggle, quebra 2021/2022, rótulos testados contra o CSV; V1 ganhou eixo de anos; 150 testes, lint e typecheck a passar |
| 2026-11-30 | 2+4. Caixa «Outras fontes, outros números» | Opus (sessão principal) | Pedido do editor: caixa curta na secção 2 a dizer que o Our World in Data usa as estimativas da ONU (método diferente) e serve para comparar países. Dossier R15, rascunho, page.tsx, fonte `owid`; test, lint, typecheck a passar. Entra na revisão do v4 |
| 2026-11-30 | 4. Implementação v4 | Sonnet / alto (sub-agente) | page.tsx com o v4; V1 e V2 separados (BirthsChart, TfrChart); curvas por idade só nos Dados; 149 testes, lint e typecheck a passar; build por correr |
| 2026-11-30 | 2. Rascunho v4 (reestruturação) | Opus / alto (sub-agente, `jornalista-redator`) | 5 secções, uma pergunta cada (nascimentos / ISF / porque divergem / revisão / mães); ~830 palavras + resumo; saíram T1, V4 curvas, «que número usar?», 28,8% de 2025 |
| 2026-11-29 | 5. Verificação final | Sonnet / médio (sub-agente) | Tudo ✅ exceto build (por correr, next dev ativo); 3 observações menores |
| 2026-11-29 | 4. Implementação | Sonnet / alto (sub-agente) | Página, Dados, Método, OG, 5 gráficos Plot, `lib/natalidade` + testes (150 a passar), lint e typecheck a passar; build por correr (next dev ativo). Categoria Sociedade; imagem placeholder `bercos.svg`. Frase do Método mudada (0,01 → «até 0,02»): verificada pela sessão principal contra o CSV (máximo 0,02 fora de 2021, em 1960–1970); a confirmar na etapa 5. Script: campo `beforeAlt` (1,42) acrescentado ao mapa. Duas interrupções (limite semanal, timeout da API) |
| 2026-11-28 | 1+2. Correções da revisão 2 | Opus / alto (sub-agentes `analista-dados-economia` e `jornalista-redator`) | Dossier: A2, R1, A3, R4, N58 (5 807). Rascunho v3 (~1 570 palavras): 1,27 de 2024 como protagonista, 1,30 de 2025 atribuído ao INE via PORDATA. IDs alinhados pela sessão principal (N58; N30 com 2022). Revisão fechada: sem 3.ª volta |
| 2026-11-28 | 3. Revisão (2.ª volta) | Sonnet / alto (sub-agente novo, `editor-economico`) | `revisao-2.md`: Publicar com correções; 13/16 da 1.ª volta resolvidas; 10 correções médias/baixas; dependência do ISF 2025 via PORDATA aceitável com atribuição e 1,27 (2024) como protagonista. Correções enviadas ao analista e ao redator |
| 2026-11-28 | 2. Rascunho (correções da revisão 1) | Opus / alto (sub-agente, `jornalista-redator`) | Rascunho v2: comparação 2022→2025, ~1 480 palavras, título mantido, subtítulo novo; N56 fora |
| 2026-11-28 | 1. Investigação (correções da revisão 1) | Opus / alto (sub-agente, `analista-dados-economia`) | Séries separadas por base de população (até 2020 / 2021 / 2022+); comparação principal 2022→2025 (N46, N47, N49, N50); N27 retirado; N44–N57 novos; ISF estimado por nacionalidade (N56) fica fora da página por decisão anterior do editor |
| 2026-11-28 | 3. Revisão (1.ª volta) | Sonnet / alto (sub-agente, `editor-economico`) | `revisao-1.md`: Publicar com correções; 16 correções (3 altas: quebra de série 2019 vs revista, contrafactual com bases misturadas, ISF do INE só via PORDATA). Correções do dossier devolvidas à etapa 1, depois rascunho à etapa 2 |
| 2026-11-28 | 2. Rascunho | Opus / alto (sub-agente, `jornalista-redator`) | `rascunho.md` e `mapa-numeros.md`; 7 secções, V1–V5, T1, 4 GuessQuiz |

## Verificação final
2026-11-30, versão v5 (Sonnet / médio, sub-agente), a versão atual:
- ✅ Testes (150/150), lint, typecheck. Páginas a 1280 e 360 px sem scroll horizontal nem erros de consola.
- ✅ V1, V2, V3 (revisão), V5 com três vistas, caixa OWID, 10 tabelas nos Dados; 2 GuessQuiz (o relatório disse 3; contagem corrigida em `page.tsx`).
- ✅ Números da página = rascunho = mapa = CSV; 12 correções da revisão 3 aplicadas (a data foi acertada na etapa 6).
- ✅ Requisitos de publicação (1960–2025, Sociedade, 16 fontes) e ModeToggle por teclado.
- Depois dela: legenda do V5, data, assinatura e idades a partir de `figures.ages`.

A entrada de 29/11 abaixo é da versão anterior.

2026-11-30: `npm run build` ✅ (num worktree temporário do commit), 0 avisos/erros; rotas `/publicacoes/natalidade`, `/dados`, `/metodo` e imagens de partilha geradas.

2026-11-29 (Sonnet / médio, sub-agente):
- ✅ Testes (150/150), lint, typecheck. ⏳ `npm run build` por correr (next dev na porta 3107).
- ✅ `/publicacoes/natalidade`, `/dados`, `/metodo`: 200, sem erros de consola, sem scroll horizontal a 360 px; 5 gráficos, T1, HeroCounter, 3 GuessQuiz.
- ✅ Números da página = mapa = CSV (lista completa no relatório da etapa 5); frase do Método «até 0,02» confirmada.
- ✅ Sem números à mão no JSX (só «15 aos 49» em `page.tsx:133,165`, descritivo; podia vir de `f.ages`).
- ✅ Requisitos de publicação (título, resumo, conclusão, 1960–2025, Sociedade, V1, 16 fontes).
- ✅ Acessibilidade: aria-label e texto alternativo em cada gráfico; ModeToggle com aria-pressed. Observação: `aria-description` não chega ao DOM (texto visível cobre).
- «Quase 60%» no título de V1b está certo para 1960→2025 (−59%); o texto corrido usa 2024 (−60%).
