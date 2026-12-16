# Pauta: rendas e salários

**Temas:** economia

**Pedido do editor (2026-12-15):** algo simples para perceber como têm evoluído as rendas face ao salário mediano e médio em Portugal; idealmente país, Lisboa, Porto, Coimbra, Braga e Faro.

## Pergunta do leitor
As rendas sobem mais depressa do que o meu salário? E na minha cidade?

## Dados confirmados (pesquisa rápida; a investigação refaz tudo)
- **Rendas de contratos novos:** INE, mediana €/m², 12 meses, trimestral, 1.º T 2020 a 2.º T 2026 (Metodologia 2026). Os seis locais existem. Próxima atualização indicada pelo ECO: 8 de janeiro de 2027.
- **Salário mediano por concelho:** INE 0013008 a 0013012 («Ganho mensal por … e Quartis», 2.º quartil, total), 2021–2024. Resolve o que faltava na «parte 2» prometida em `casa-em-anos-de-salario`.
- **Salário médio por concelho:** INE 0012656 (2021–2024) e 0009047 (2011–2022).
- **Rendas de todos os contratos, só país:** IPC das rendas, em `lei-das-rendas/renda-real-1976-2025.csv`. Salário mediano nacional desde 2002 em `salario-minimo-mediana-media`.

Contas preliminares, por verificar: renda dos 12 meses até dezembro; salário bruto de outubro × 14 ÷ 12; concelho = local de trabalho.

| Local | Renda nova 2021→2024 | Salário mediano | Salário médio | 70 m² em % do mediano | 70 m² em % do médio |
|---|---|---|---|---|---|
| Portugal | +34% | +24% | +22% | 39% → 43% | 29% → 32% |
| Lisboa | +44% | +21% | +21% | 52% → 62% | 39% → 46% |
| Porto | +44% | +26% | +24% | 48% → 54% | 35% → 41% |
| Coimbra | +34% | +21% | +21% | 38% → 42% | 30% → 33% |
| Braga | +46% | +26% | +25% | 34% → 40% | 27% → 31% |
| Faro | +33% | +21% | +18% | 42% → 46% | 32% → 36% |

## Inventário de dados históricos (2026-12-15)
| Série | País | Concelho | Fonte |
|---|---|---|---|
| Fluxo: renda mediana €/m², contratos novos | 2017–2026 | 2017–2026 | INE 0009631 (2017–2023) e 0012600 (2020–2024), Metodologia 2021; 0014698 (anual, 2020–2025) e 0014696 (12 meses, até 2.º T 2026), Metodologia 2026 |
| Stock: renda média em euros | 2001, 2011, 2021 | 2001, 2011, 2021 | Censos, INE 0000777, 0006995, 0012522 |
| Stock: casas por escalão de renda e época do contrato | 2001, 2011, 2021 | 2001, 2011, 2021 | Censos, INE 0003888, 0006333, 0012508 |
| Stock: índice de rendas do IPC | 1976–2025 | não existe (só NUTS II: INE 0014667) | INE 0014641 |
| Salário médio | 1988–2024 | 2004–2024 | Quadros de Pessoal; INE 0001982, 0009047, 0012656 |
| Salário mediano | 2002–2024 | 2021–2024 | DGCP; INE 0013008–0013012 |

- O fluxo tem uma quebra de metodologia: em 2020–2024 existem as duas versões, o que permite medir a diferença.
- Stock, Censos e IPC não dizem o mesmo: de 2011 a 2021 a renda média dos Censos subiu 42% e o índice do IPC 23%. A «surpresa» do ângulo B só vale para o IPC.

### Antes de 2011 (pedido do editor, 2026-12-15)
- **Stock por concelho:** Censos 2001 (0000777). Com 2011 e 2021, são três pontos.
- **Fluxo aproximado por concelho:** Censos por época do contrato e escalão de renda (0003888, 0006333, 0012508). Mediana interpolada dentro do escalão, em € por mês, das casas com contrato recente ainda em vigor:

| Local | 2001 (contratos após 1990) | 2011 (2006–2011) | 2021 (2017–2021) |
|---|---|---|---|
| Portugal | 206 | 332 | 384 |
| Lisboa | 234 | 515 | 698 |
| Porto | 201 | 345 | 484 |
| Coimbra | 286 | 355 | 405 |
| Braga | 225 | 275 | 409 |
| Faro | 267 | 379 | 445 |

- **Cuidados:** a janela de 2001 tem cerca de 10 anos, as outras cerca de 5; são rendas por casa, não por m²; só contam contratos ainda em vigor; inclui habitação social.
- **Censos 1981 e 1991:** a bibliografia cita quadros do INE por concelho e escalão de renda (estudo da Univ. do Porto, artigo9431; estudo do INE sobre a AMP, Quadro 6b). Não lidos; a investigação procura os volumes.
- **Salário por concelho antes de 2004:** não encontrado no INE; procurar em PORDATA, DataLABOR e GEP.
- **Estimar os anos entre Censos:** o IPC sozinho não serve (2001→2011: +28%, contra +91% na renda média dos Censos). Só preso aos pontos dos Censos, e assinalado como estimativa. Depois de 2021 não há ponto de apoio para o stock por concelho.

## Ângulos

### A. Rendas novas contra salários, cidade a cidade
- **Pergunta:** desde 2021, quanto subiu a renda de um contrato novo e quanto subiu o salário, em cada cidade?
- **Equívoco provável:** «é um problema de Lisboa e do Porto».
- **Dados precisos:** rendas e salários do INE, 2021–2024 (confirmados).

### B. A + quem já tem contrato
- **Pergunta:** e para quem já arrendava, as rendas também subiram mais do que os salários?
- **Equívoco provável:** «as rendas sobem sempre mais do que os salários». No país, de 2002 a 2024, o índice de rendas do IPC subiu cerca de 74% e o salário mediano cerca de 102%.
- **Dados precisos:** os de A e o IPC das rendas (só país).
- **Cuidado:** `casa-em-anos-de-salario` diz que a renda média dos Censos subiu mais do que o salário de 2001 a 2021. O IPC segue preços, os Censos a média das casas arrendadas; a investigação tem de explicar a diferença.

### C. Quanto do salário leva a renda
- **Pergunta:** que parte do salário leva uma casa de 70 m² em cada cidade?
- **Equívoco provável:** «com o salário médio dá para arrendar sozinho».
- **Dados precisos:** os de A, mais a escolha da área (confirmados).

## Recomendação
B, em três gráficos e com a parte do salário (C) como último gráfico: responde ao pedido e acrescenta a surpresa de quem já tem contrato, sem deixar de ser simples.

## Escolha do editor
2026-12-15 — Stock e fluxo num só artigo, com os seis locais e os dois salários; dados a recuar a 2001 (ou antes, se os Censos de 1991/1981 existirem por concelho). Ver as decisões em `estado.md`. Substitui a recomendação acima.
