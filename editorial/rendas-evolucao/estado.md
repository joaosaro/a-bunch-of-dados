# Estado: Rendas e salários

- **Slug:** rendas-evolucao
- **Versão do fluxo:** 5.0
- **Temas:** economia
- **Etapa atual:** 3. Revisão independente
- **Ramo:** joaosaro/rendas-evolucao
- **Atualizado em:** 2026-12-16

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

## Aprovado pelo editor

## Pendente
- Dados de 2025: rendas novas e índice de rendas existem; Quadros de Pessoal acabam em 2024. Estimativa possível do salário de 2025: +5,6% nacional (INE, remuneração bruta total, DMR; indicador 0011137, por confirmar na fonte), assinalada. Renda de todos os contratos por concelho: nada depois de 2021.
- Artigo `casa-em-anos-de-salario`: decidir as três correções uma a uma, no fim da revisão por secções.
- Paragem 2 — perguntar ao editor: (a) 1991 fica só em Dados e Método (só cobre inquilinos que trabalhavam) ou entra num gráfico; (b) corrigir em `casa-em-anos-de-salario` a frase «A série dos contratos novos só começa em 2020», a frase do método sobre o salário mediano por concelho e a caixa «parte 2».
- Na construção: ligar a `casa-em-anos-de-salario`, que promete este tema como «parte 2»; decidir o que fazer a essa caixa.

## Histórico
| Data | Etapa | Modelo / esforço | Nota |
|---|---|---|---|
| 2026-12-15 | 0. Pauta | Opus 5.5 / sessão principal | Pasta criada; dados dos três ângulos confirmados no INE |
| 2026-12-15 | 1. Investigação | Opus / alto (sub-agente) | Dossier com 203 números, script e 10 CSV; sem motivo de paragem |
| 2026-12-15 | 2. Construção | Opus / alto (sub-agente) | Página com V1, V3, V4 e V5; 1013 palavras; 251 testes, lint e typecheck sem erros (repetidos na sessão principal); build por correr |
| 2026-12-15 | 2. Construção, versão 2 | Opus / alto (mesmo sub-agente) | Valores reais por defeito, dados até 2025, gráfico de abertura stock contra fluxo e gráfico do país 2002–2025; 1131 palavras; 257 testes, lint e typecheck sem erros |
| 2026-12-15 | 2. Construção, versão 3 | Opus / alto (mesmo sub-agente) | Stock inferido até 2025 no G1, com intervalo e teste (2011→2021: erro até 7%; 2001→2011: até 20%); G2 fica em 2021; 1154 palavras; 260 testes |
| 2026-12-16 | 2. Construção, versões 4 e 5 | Opus 5.5 / sessão principal | Cortes e gráficos pedidos pelo editor, secção a secção; cerca de 780 palavras; 262 testes, lint e typecheck sem erros |

## Lições sobre gráficos
- 2026-12-16 — Renda contra salário lê-se melhor em % do salário do que em subida percentual: com uma base muito baixa (rendas antigas), a subida assusta e engana.
- 2026-12-16 — Cortar cedo as comparações laterais: um índice que só existe para o país não ajuda a comparar cidades.
- 2026-12-15 — O editor quer valores reais por defeito, com os nominais num botão, e séries até ao último ano completo, mesmo que parte seja estimativa assinalada.

## Verificação final
