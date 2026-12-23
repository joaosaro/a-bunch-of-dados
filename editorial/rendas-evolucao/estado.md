# Estado: Rendas e salários

- **Slug:** rendas-evolucao
- **Versão do fluxo:** 5.0
- **Temas:** economia
- **Etapa atual:** publicado (PR aberto a 2026-12-16: https://github.com/joaosaro/a-bunch-of-dados/pull/37; o merge é do editor)
- **Ramo:** joaosaro/rendas-evolucao
- **Atualizado em:** 2026-12-23

## Decisões do editor
- 2026-12-15 — Assunto: evolução das rendas face ao salário mediano e médio; simples; país, Lisboa, Porto, Coimbra, Braga e Faro.
- 2026-12-15 — Duas versões do mesmo retrato: stock (todos os contratos) e fluxo (contratos novos). Pediu o inventário dos dados históricos, país e concelhos, antes de fechar.
- 2026-12-15 — Os dados têm de recuar a antes de 2011, mesmo que só com Censos, para estimar a evolução.
- 2026-12-15 — **Paragem 1 fechada.** Um só artigo: primeiro o stock (Censos 2001, 2011, 2021), depois o fluxo (contratos recentes nos Censos e, em gráfico separado, a série do INE 2017–2026), com salário médio e mediano sempre ao lado.
- 2026-12-15 — Anos entre Censos: estimativa presa aos pontos dos Censos, com a forma do IPC das rendas; tracejado no gráfico. Sem projeção do stock por concelho depois de 2021; antes de 2001 só com os Censos de 1991 ou 1981.
- 2026-12-15 — (paragem 2) Título: «Quanto subiram as rendas e os salários, de Braga a Faro?».
- 2026-12-15 — (paragem 2) Achados e gráficos ainda **não** aprovados: rever secção a secção. O editor quer dados até 2025.
- 2026-12-15 — (paragem 2) Atualizar os gráficos: valores **reais** primeiro (nominais como alternativa), dados até **2025**, e stock contra fluxo. Fluxo = contratos novos assinados, nunca rendas anunciadas.
- 2026-12-15 — Escolhas do coordenador para cumprir o pedido, reversíveis: novo gráfico de abertura com stock e fluxo em euros de 2025; novo gráfico do país com índice de rendas e os dois salários, 2002–2025; salário de 2025 estimado e a tracejado; subida do fluxo 2017–2025 encadeada às claras em 2020.
- 2026-12-15 — (paragem 2, secção 1) O stock pode ser **inferido** de 2021 a 2025, deixando-o claro no gráfico. Substitui a decisão de não projetar o stock por concelho depois de 2021. Interpretação do coordenador: inferir nos seis locais com dados de cada concelho, com intervalo e teste do método.
- 2026-12-15 — (paragem 2) **Secção 1 aprovada** (stock contra fluxo, com a inferência até 2025); no telemóvel, só o rótulo de 2025.
- 2026-12-15 — (paragem 2) Saem as secções 3 (contratos recentes nos Censos, V3) e 4 (contratos novos contra salário, G4). Escolha do coordenador: as tabelas ficam em Dados e a subida 2017–2025 (70% contra 22%) passa a uma frase na secção do peso no salário.
- 2026-12-15 — (paragem 2, secção 2) No G2, o separador «Nominais» passa a «Valores» (euros de 2025). Salário repartido por 12 meses, como no G5.
- 2026-12-15 — (paragem 2, secção 2) O G2 abre na renda média em % do salário médio. Escolha do coordenador: «Valores (€)» e «Subida (%)» ficam como alternativas.
- 2026-12-15 — (paragem 2, secção 3) Dois gráficos separados para os contratos novos: um com a % do salário ao longo do tempo (G4 novo, salário médio, 2017–2025), outro a complementar com o que já havia (G5, barras com o mediano e o médio).
- 2026-12-16 — (paragem 2) **Secções 2 e 3 aprovadas.** O G2 fica só com a % do salário, sem botões; o G3 complementa, com o título «Em casas comparáveis, a renda subiu menos do que os salários desde 2002».
- 2026-12-16 — (paragem 2) Sai o índice de rendas do INE como comparação (gráfico do país, texto, conclusão): «irrelevante para a comparação». Só fica como método das estimativas entre Censos. Substitui a decisão anterior sobre o G3.
- 2026-12-16 — (paragem 2) Secção 2: um só gráfico com três separadores, «Todos os contratos» (abre), «Contratos novos» e «Valores (€)» com várias linhas. O gráfico dos contratos novos sai da secção 3, que fica com as barras do salário mediano.
- 2026-12-16 — **Paragem 2 fechada: artigo aprovado**, com três gráficos (G1 stock contra fluxo; G2 com três separadores; G5 barras com o salário mediano e o médio), título, achados e conclusão.
- 2026-12-16 — Corrigir no mesmo PR, em `casa-em-anos-de-salario`, a frase «A série dos contratos novos só começa em 2020». Feito. Também a frase do método sobre o salário mediano por concelho, com ligação para este artigo. Falta decidir a caixa «parte 2».
- 2026-12-16 — Aceites a R1 da revisão 1 (nova resposta da secção 4) e a troca da caixa «Continua na parte 2» de `casa-em-anos-de-salario` por «E quem arrenda?», com ligação para este artigo. As três correções a esse artigo ficam feitas.
- 2026-12-16 — **Publica** (paragem 3), com autorização para push e PR. `casa-em-anos-de-salario` fica sem nota de atualização: os números dele não mudaram.
- 2026-12-16 — Capa: fotografia de Jakub Żerdzicki (Unsplash, RVk8EwpRwNs), em vez da ilustração da balança.
- 2026-12-16 — O artigo é o destaque da primeira página.
- 2026-12-16 — Depois do merge do PR #37: dizer «bruto» na secção 2 e no resumo. PR próprio.
- 2026-12-17 — O editor pede mediana com mediana no G1. A renda de todos os contratos passa a mediana (calculada com os escalões dos Censos), com inferência até 2025 a tracejado e faixa de desvio. O editor soube que o primeiro teste falhou em Lisboa e no Porto e escolheu seguir com o segundo, com os dois no Método. A secção 2 fica com a renda média. Revisão 3 feita: B1, B2 e R1–R7 aplicadas, menos a etiqueta de 2021 a 360 px (R4), que não cabe ao lado da inferência; B3 (título «Desde 2021, …») aplicada, mostrada ao editor, que mandou fazer o commit.
- 2026-12-23 — O editor pede para corrigir três problemas encontrados num teste do revisor: a comparação «o peso é maior», 2017 e 2025 em métodos diferentes e a frase «na mesma proporção» no Método.
- 2026-12-23 — Nota de atualização no fim do artigo, junto das fontes, porque mudou um número publicado (23% → 24%).

## Aprovado pelo editor
- Paragem 2, 2026-12-16: título, achados, conclusão e gráficos G1, G2 (três separadores) e G5. Commit local `0fb01e6`.
- Paragem 3, 2026-12-16: «publica».

## Pendente
- Revisão 4, ponto 3: dizer na chave do gráfico «Contratos novos» que a linha fina é o método antigo do INE.
- Ficam comentários de código «PARTE 2» em `casa-em-anos-de-salario/page.tsx`, invisíveis e em parte desatualizados.
- Coimbra igual ao país em 2021 (6,31) e 2024 (8,47): confirmado no INE 0014698 a 2026-12-15 pela sessão principal; é coincidência.

## Histórico
| Data | Etapa | Modelo / esforço | Nota |
|---|---|---|---|
| 2026-12-15 | 0. Pauta | Opus 5.5 / sessão principal | Pasta criada; dados dos três ângulos confirmados no INE |
| 2026-12-15 | 1. Investigação | Opus / alto (sub-agente) | Dossier com 203 números, script e 10 CSV; sem motivo de paragem |
| 2026-12-15 | 2. Construção | Opus / alto (sub-agente) | Página com V1, V3, V4 e V5; 1013 palavras; 251 testes, lint e typecheck sem erros (repetidos na sessão principal); build por correr |
| 2026-12-15 | 2. Construção, versão 2 | Opus / alto (mesmo sub-agente) | Valores reais por defeito, dados até 2025, gráfico de abertura stock contra fluxo e gráfico do país 2002–2025; 1131 palavras; 257 testes, lint e typecheck sem erros |
| 2026-12-15 | 2. Construção, versão 3 | Opus / alto (mesmo sub-agente) | Stock inferido até 2025 no G1, com intervalo e teste (2011→2021: erro até 7%; 2001→2011: até 20%); G2 fica em 2021; 1154 palavras; 260 testes |
| 2026-12-16 | 2. Construção, versões 4 e 5 | Opus 5.5 / sessão principal | Cortes e gráficos pedidos pelo editor, secção a secção; cerca de 780 palavras; 262 testes, lint e typecheck sem erros |
| 2026-12-16 | 3. Revisão 1 | Sonnet / alto (agente revisor) | Publicar com correções: 2 bloqueantes (B1, B2), aplicadas, com R2, R3, R4, R7, R12, R13, L8 e língua; 828 palavras; 262 testes |
| 2026-12-16 | 3. Revisão 2 (parcial) | Sonnet / alto (agente revisor) | Publicar com correções menores, 0 bloqueantes; R1–R5 aplicadas, só de redação e registo. INE sem resposta; o 1 696 € de 2025 (0011137) e a renda por m² (0014698) tinham sido lidos no INE a 2026-12-15 |
| 2026-12-16 | 4. Fecho | Opus 5.5 / sessão principal | Verificação final, push e PR (https://github.com/joaosaro/a-bunch-of-dados/pull/37) |
| 2026-12-17 | 2. Mudança no G1 (mediana) | Opus 5.5 / sessão principal | Dados, gráfico, texto, Método e Dados |
| 2026-12-17 | 3. Revisão 3 (parcial) | Sonnet / alto (agente revisor) | Publicar com correções: 3 bloqueantes (B1–B3), de redação; contas confirmadas |
| 2026-12-23 | 2. Correções na secção 2 e no Método | Opus 5.6 / sessão principal | Sai «o peso é maior»; peso de 2017 no método atual (N383, N384); frase da inflação corrigida |
| 2026-12-23 | 3. Revisão 4 (parcial) | Sonnet / alto (sub-agente com a skill revisor-dados) | Pronto a publicar, 0 bloqueantes; aplicadas 1, 2, 4, 5, 6 e a parte de N383–N384 da 7; 3 por decidir pelo editor |

## Lições sobre gráficos
- 2026-12-17 — Comparar a mesma medida dos dois lados (mediana com mediana), e dizer a medida na legenda.
- 2026-12-17 — Uma inferência tem de se ver no desenho: tracejado, faixa de desvio e a palavra na etiqueta.
- 2026-12-17 — A verificação de um título deve cobrir todos os anos que o gráfico desenha, não só os das pontas.
- 2026-12-16 — Renda contra salário lê-se melhor em % do salário do que em subida percentual: com uma base muito baixa (rendas antigas), a subida assusta e engana.
- 2026-12-16 — Cortar cedo as comparações laterais: um índice que só existe para o país não ajuda a comparar cidades.
- 2026-12-15 — O editor quer valores reais por defeito, com os nominais num botão, e séries até ao último ano completo, mesmo que parte seja estimativa assinalada.

## Verificação final
2026-12-16, na sessão principal (Opus 5.5; a tabela do fluxo recomenda Sonnet / médio):
- 262 testes, lint, typecheck e build sem erros.
- Artigo, Dados e Método abrem a 1280 e a 360 px, sem deslocamento lateral nem erros na consola; os três gráficos aparecem com nome acessível e os três separadores do G2 funcionam com o teclado.
- O texto da página é igual ao do `rascunho.md`; 821 palavras; os 16 CSV descarregam.
- Requisitos de publicação cumpridos: título, resumo, conclusão, período, categoria única (Habitação), visualização principal e fontes.
- Data do artigo: 16 de dezembro de 2026 (acertar se for publicado noutro dia).

2026-12-17, mudança do G1 para a mediana (Opus 5.5, sessão principal): 298 testes, lint, typecheck e build sem erros; G1 visto a 1280 e a 360 px, em valores reais; 902 palavras.
