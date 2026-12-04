# Estado: Lei das rendas, parte 3 — as rendas antigas

- **Slug:** lei-das-rendas-antigas
- **Etapa atual:** 4. Implementação — feita; segue para a verificação final (etapa 5)
- **Ramo:** joaosaro/lei-cristas-part-3 (a skill sugere `joaosaro/<slug>` — decidir na publicação)
- **Atualizado em:** 2026-12-04

Parte 3 de 3 da série. Partes anteriores: `editorial/lei-das-rendas/` e `editorial/lei-das-rendas-despejos/`. Notas de
partida: `editorial/lei-das-rendas/investigacao-partes-2-3.md`.

## Decisões do editor
- 2026-12-04 — Fluxo passa à versão 2.1 (regra para os títulos dos gráficos na skill jornalista-redator). Esta parte 3 continua assinada com a versão 1.0, com que foi feita.
- 2026-12-04 — Título do V2 simplificado: «A maioria das casas antigas de senhorio privado não tem pedido de comprovativo» (o anterior não dizia de que se tratava).
- 2026-12-04 — Título passa a pergunta: «Porque é que ninguém sabe quantas rendas continuam congeladas?» (os números no título confundiam). Substitui a escolha de 2026-11-30.
- 2026-12-04 — o editor pediu novos formatos para o V2 e o V3 e um «Em resumo» mais atrativo (feedback na página)
- 2026-11-30 — o editor pediu para condensar a introdução e a secção 2 (feedback na página)
- 2026-11-30 — Título: o principal do rascunho («151 620 contratos de antes de 1990 não são 151 620 rendas congeladas»). Imagem de
  abertura: ilustração SVG simples, como a da parte 2, dentro da zona segura de recorte. PL 103/XVII: manter a nota para
  confirmar o estado à data de publicação (comentário `EDITOR` em `page.tsx`, §4; constante `bill` em `context-data.ts`).
- 2026-11-30 — Paragem 2: achados aprovados, com o E1 («são todos rendas congeladas» → enganador) como gancho. Censos
  2001 ficam de fora (simplicidade). A D. Amélia, prometida na parte 2, é o fio B.
- 2026-11-21 (herdada da parte 1) — as rendas antigas ficam para a parte 3.
- 2026-11-28 — trabalhar em português, manter tudo simples e ir direto aos dados que interessam e são fiáveis.
- 2026-11-28 — aprovado o plano: criar pauta, estado, dossier curto, script e CSV; parar antes do rascunho.

## Pendente
- **Revisão 2 fechada (veredito «Publicar com correções»):** D1–D4 aplicadas ao dossier e N1–N3, L1–L5 ao rascunho
  (v3) e ao mapa (v3). Não está prevista uma revisão 3; a verificação final (etapa 5) confere a página contra o mapa.
- **Para o editor decidir (rascunho v3, «Notas para o editor»):**
  - Título: «151 620 contratos de antes de 1990 não são 151 620 rendas congeladas» ou a alternativa «Os Censos contaram
    151 620 contratos de antes de 1990. Não contaram rendas congeladas». As revisões 1 e 2 não pediram mudança.
  - Estado da PL 103/XVII à data de publicação: a 30/11/2026 está na comissão, na fase de especialidade (baixou a
    30/09; sem fase posterior registada na AR; N29, F11). É uma autorização legislativa; se mudar, a frase do §4 muda.
  - Imagem de abertura: proposta no rascunho (porta antiga, chave, caderneta de recibos; sem números).
  - Um facto da parte 1 continua só por continuidade (o contrato da D. Amélia nunca transitou).
  - Tabela da PlanAPP no separador Dados: só as linhas usadas no artigo, ou completa com N23–N25 (descrições do dossier
    corrigido, incluindo a dos 21 681: a causa não é medida). Proposta no rascunho v3.
  - Q1 retirado na v2 (o V1 responde à mesma pergunta; a especificação fica nas «Notas para o editor» se o quiser de
    volta). Ficam dois palpites (Q2, Q3) e três gráficos. Sem calculadora.
  - Frase sobre o que muda com a passagem ao regime novo (L3 da revisão 2): na v4 saiu do §2 e ficou só no Método.
  - Acórdão do TC 499/2026 reconferido (N27, F18); não entra no texto. Se o editor quiser, uma linha no Método.
  - Valor em euros do limiar de cinco RMNA (N30): não acrescentado; pedir ao analista se for preciso.
- **Redesenho de 2026-12-04, por conferir pelo editor:** V2 passou a duas ruas de 100 casas em «ampliação» (componente
  `OldContractsStreets` com `zoom`; saíram `OldContractsBreakdownChart.tsx` e `create-old-contracts-breakdown-chart.ts`);
  V3 passou a duas barras de 100% com quatro grupos de renda e uma tabela-legenda (os 12 escalões ficam no separador
  Dados); «Em resumo» em três cartões. Títulos dos gráficos iguais; a legenda do V3 mudou («com os 12 escalões do INE
  juntados em quatro grupos…»; ver o marcador [V3] no rascunho). Seis percentagens novas no V3 (31,0/7,2, 17,6/42,7,
  3,5/46,3), derivadas de N17 por `groupBands` e testadas contra o CSV (mapa, «Números derivados para o V3»). Vistos no
  navegador a 1280 e 360 px (Playwright, `next dev` em :3001), sem deslocamento horizontal nem erros na consola.
- **Implementação feita (2026-11-30), por conferir na etapa 5:** o `npm run build` não foi corrido (há `next dev` a correr
  no worktree `natalidade`; o pedido era saltar o build nesse caso); correr o build e abrir a página com `npm run dev`
  (artigo, Dados, Método, 360 px), com atenção aos três gráficos novos e à ilustração (cortes do destaque, lista e
  artigo), que só foram verificados por testes de opções e por uma pré-visualização estática da ilustração. Os gráficos
  V1 (ruas de 100 casas, `layout: 'fill'`), V2 e V3 nunca foram vistos num navegador.
- **Data de publicação e destaque:** `oldRentsPost.date` é «30 de novembro de 2026»; como `highlightPost` é o artigo mais
  recente por data, a parte 3 fica automaticamente em destaque na primeira página. Se não for essa a intenção, ajustar a
  data na publicação.
- **Tabela da PlanAPP no separador Dados:** implementada com as 8 linhas usadas no artigo (proposta do rascunho); as
  linhas N23–N25 só estão no CSV. Se o editor quiser a completa, tirar o filtro `usedPlanappKeys` em
  `OldRentsTablesTabs.tsx`.
- **Implementação (lembrete):** não usar `derived.upTo1990ShareBelow200_2011` (87,2%) na página: rendas nominais, grelhas
  diferentes, grupo com outra composição e uma anomalia na grelha de 2011 (dossier, secção 5).
- **Implementação (lembrete):** os números e factos de N26–N30 (regras legais, estimativas do Governo, estado da PL,
  escala do limiar) não estão nos CSV; entram como constantes num módulo de dados do artigo, com fonte (ver `mapa-numeros.md`). O componente do V2
  passou a chamar-se `OldContractsBreakdownChart`.
- **Parte 2 / D. Amélia (fio B):** a promessa da parte 2 («quantos contratos anteriores a 1990, como o da D. Amélia,
  ainda existem e quanto pagam») é cumprida no rascunho, que fecha a série com a caixa «A série acaba aqui».
- **Nada tem commit:** `editorial/lei-das-rendas-antigas/`, `scripts/build-lei-das-rendas-antigas.py`, os CSV em
  `apps/web/public/data/lei-das-rendas-antigas/` e `old-rents-data.ts`.

## Histórico
| Data | Etapa | Modelo / esforço | Nota |
|---|---|---|---|
| 2026-11-28 | 0. Pauta | Sonnet 5.5 / sessão principal | Pasta criada; ângulo C da pauta da série |
| 2026-11-28 | 1. Investigação | Sonnet 5.5 / sessão principal (a skill recomenda Opus / alto e a skill `analista-dados`) | Pesquisa simples: INE (Censos 2011 e 2021) e PlanAPP (2023). Um sub-agente de leitura web tentou ler o PDF da PlanAPP sem extrair texto; o texto foi extraído localmente |
| 2026-11-28 | 1. Investigação | Opus / alto (sub-agente) | Refeita com a skill `analista-dados-economia`: dossier v1 reescrito; PlanAPP relida página a página (números conferidos no script); E1 com prova (DN 2026, Lusa 2023, ECO 2023, síntese da PlanAPP) e veredito «Enganador»; questionário e manual dos Censos 2011 lidos; script refeito (CSV com fonte, `old-rents-data.ts`, verificações) e testado com dados sintéticos. INE em baixo todo o dia: o script não correu e os números do INE (salvo N1, via PlanAPP) ficam por obter |
| 2026-11-30 | 1. Investigação | Opus / alto (sub-agente) | INE de volta: o script correu de ponta a ponta com `CONSULTED = 2026-11-30` (todas as verificações passaram; 151 620 confere com a PlanAPP); sem alterações ao script. Dossier completado: N2, N3, N8–N10, N14–N17 preenchidos a partir dos CSV e de `old-rents-data.ts` (conferidos à mão), N21 e N22 acrescentados, resposta curta, A1 e A2 reescritos. Metadados dos indicadores 0012508 e 0006333 e questionário de 2021 lidos: comparabilidade 2011–2021 fechada (contagem comparável; renda não). Os 87,2% de 2011 abaixo de 200 € ficam de fora |
| 2026-11-30 | 2. Rascunho | Opus / alto (sub-agente) | Skill `jornalista-redator`. `rascunho.md` v1 (título, subtítulo, contador, quatro secções, três palpites e três gráficos — V1 rua de 100 casas 2011/2021, V2 barras da proteção documentada, V3 renda por escalão em 2021 —, caixa de fim da série, «Em resumo», Dados e Método; cerca de 1 400 palavras) e `mapa-numeros.md`. Gancho E1; fio B com a D. Amélia (e a Sónia), sem renda nem faixa etária atribuídas. Não usa os 87,2% de 2011 |
| 2026-11-30 | 1. Investigação (correções da revisão 1) | Opus / alto (sub-agente) | Skill `analista-dados-economia`. Dossier corrigido sem mudar nenhum valor (ressalva «Correções da revisão 1»): E1 (3) — os 21 084 são quem pediu o comprovativo pelo menos uma vez em 2013–2022, não «os protegidos»; proteção do art. 36.º por idade ou deficiência (N26); E1 (4) — atualização pelo coeficiente é faculdade do senhorio («pode», NRAU art. 35.º, n.º 2, desde a Lei 56/2023; N27); ECO deixa de ser prova da crença; N19 sem data de referência da idade (a PlanAPP não a dá); citação literal na p. 23. Novos: N23–N25 (linhas do CSV da PlanAPP), N28 (estimativas do Governo de julho de 2026: cerca de 130 mil, ministro, e 30 a 50 mil, Ministério à Lusa; sem método; nenhuma no texto da PL 103/XVII, lido por OCR), N29 (PL 103/XVII em especialidade a 2026-11-30, página da AR, F11); F11–F17. Script: só a descrição da linha dos 21 681 (a causa não é medida); corrido de novo, CSV e `old-rents-data.ts` iguais salvo essa linha. `rascunho.md` e `mapa-numeros.md` não mexidos |
| 2026-11-30 | 2. Rascunho (correções da revisão 1) | Opus / alto (sub-agente) | Skill `jornalista-redator`. `rascunho.md` v2 e `mapa-numeros.md` v2, só com factos do dossier corrigido. «Pediram o comprovativo pelo menos uma vez entre 2013 e 2022», nunca «têm a proteção», mais a proteção do art. 36.º (N26) e «no máximo cerca de 17%» (N13) em Q2/V2; abertura com a Lusa de 21/11/2023 (F7) como prova da crença, o ECO só como exemplo de ressalva, o DN citado com «Existirão»; «a lei manda atualizar» trocado por «o senhorio pode atualizar» (N27); «nenhuma estatística oficial» mantido, com as duas estimativas do Governo de julho de 2026 (N28); PL 103/XVII em especialidade a 30/11/2026 (N29, F11); N19 «têm, segundo o estudo»; citação da PlanAPP na p. 23; comprovativo, RABC, período de transição e NRAU explicados; comparação média contra mediana cortada; subtítulo com menos números; Q1 retirado; «euros» por extenso no texto (norma das páginas publicadas). Cerca de 1 700 palavras com a caixa final e o «Em resumo». Alterações listadas no fim do rascunho |
| 2026-11-30 | 1. Investigação (correções da revisão 2) | Opus / alto (sub-agente) | Skill `analista-dados-economia`. Dossier corrigido sem mudar nenhum valor nem ID (ressalva «Correções da revisão 2»). D1: N26 com o art. 35.º, n.º 1, da Lei 56/2023 («o contrato não transita para o NRAU»), os prazos anteriores (5, 8 e 10 anos; Leis 31/2012, 43/2017 e 2/2020), a transição promovida pelo senhorio no fim (n.º 6), a suspensão pela Lei 12/2022 e, da PlanAPP p. 7, o que muda com a transição; desde 2023 os dois casos (comprovativo e 65+/deficiência) não transitam. D2: N30 novo, o limiar de cinco RMNA abrange «a larga maioria» dos rendimentos dos agregados (PlanAPP pp. 12 e 22; a p. 12 diz «abranja», não «abrange»). D3: N28 (b) atribuída a «o Governo», em peça da Lusa com respostas do Ministério; datas de publicação (F14 reaberta). D4: Acórdão do TC 499/2026 reconferido no site do TC, com a retificação 593/2026 (F18); sai a marca «não reconferido». Script não mudou |
| 2026-11-30 | 2. Rascunho (correções da revisão 2) | Opus / alto (sub-agente) | Skill `jornalista-redator`. `rascunho.md` v3 e `mapa-numeros.md` v3. N1: PL 103/XVII como pedido de autorização legislativa, «na comissão, na fase de especialidade». N2: estimativas datadas (15 e 27 de julho), a segunda do «Governo, em respostas à Lusa»; saiu «12 dias depois». N3: §2 reescrito (até 2023, transição de cinco a dez anos; desde 2023 não transitam, nos dois casos). L1 «no máximo 17%»; L2 «cinco vezes o salário mínimo anual» + escala do limiar (N30) e V2 sem «só»; L3 uma frase no §2 e no Método; L4 estimativas «de quantos contratos anteriores a 1990 existem hoje»; L5 etiqueta do V2. Cerca de 1 735 palavras no corpo com a caixa final e o «Em resumo» (Método à parte, cerca de 1 300). Alterações listadas no fim do rascunho |
| 2026-11-30 | 4. Implementação | Sonnet / alto (sub-agente) | Página, Dados, Método e imagem de partilha em `publicacoes/lei-das-rendas-antigas/`; `lib/oldrents/` (contas, com testes contra os CSV); criadores `create-rent-bands-chart.ts` e `create-old-contracts-breakdown-chart.ts`; `createRentedStreetWaffle` aceita `columns` e `layout: 'fill'` e passou a ter um adaptador sem moldura partilhado (`components/charts/StreetWaffle.tsx`; a parte 2 usa-o, sem mudança de comportamento); constantes N26–N30 e fio B em `context-data.ts`; ilustração `porta-chave-recibos.svg`; registo em `content.ts` (`allPosts`; a data 30/11/2026 faz dele o destaque pela regra automática das datas); «parte 3» ligada nas partes 1 e 2. Testes e lint passam; typecheck passa; build **não corrido** (há um `next dev` a correr noutro worktree) |
| 2026-11-30 | 2. Rascunho (condensar, pedido do editor) | Opus / alto (sub-agente) | Skill `jornalista-redator`. `rascunho.md` v4 e `mapa-numeros.md` v4, depois `page.tsx` e `metodo/page.tsx` iguais ao rascunho. Introdução 245 → 140 palavras (nota de série igual, 35), secção 2 570 → 329, corpo 1 686 → 1 340. Só cortes; nenhum facto ou número novo nem mudado. Ficam o gancho E1, o fio B (D. Amélia e Sónia) e as ressalvas (data ≠ regime; 21 084 = pediram pelo menos uma vez em 2013–2022, soma de dez anos, «no máximo 17%»; proteção por idade ou deficiência; a lei permite a atualização anual). Saíram do texto: ECO, 223 185, citação «não se traduz num novo contrato», RABC e cinco RMNA, prazos e fim da transição, «primeira atualização», rendimento do grupo (18 462 / 70,5% / 15 992 euros), 74 anos e época «Antes de 1987» da D. Amélia. Passaram para o Método o ECO, a «primeira atualização» e o rendimento do grupo; o resto já lá estava. Lint, typecheck e testes passam; build não corrido (`next dev` a correr); `graphify update .` feito |
| 2026-12-04 | 4. Implementação (redesenho V2, V3, resumo) | Opus / alto (sub-agente) | Skill `dataviz`. V2: duas ruas de 100 casas (`createRentedStreetWaffle`, `layout: 'fill'`), a segunda amplia as casas com senhorio privado da primeira (81,8 em 100 → até 17,0 em 100 riscadas, «pessoas; as casas são no máximo isto»); `OldContractsStreets` generalizado (grupos, legendas por rua, `zoom`), V1 sem mudança visível; removidos `OldContractsBreakdownChart.tsx`, `create-old-contracts-breakdown-chart.ts` e os testes. V3: `create-rent-bands-chart.ts` reescrito (barras de 100%, rampa azul `blueRamp` validada com `validate_palette.js --ordinal`, colchete «abaixo de 200 €», triângulo da mediana a 50%) e tabela-legenda; `groupBands` e `rentGroupLimits` novos, com testes contra o CSV. «Em resumo» em três cartões (151 620, 21 084, 78,9%), texto igual. `rascunho.md` (marcadores [V2], [V3], nota do «Em resumo» e legenda do V3) e `mapa-numeros.md` atualizados. Lint, typecheck e testes (173) passam; build não corrido (`next dev` a correr); vista no navegador a 1280 e 360 px; `graphify update .` feito |

## Verificação final
