# Pauta: Chuva em Portugal desde 2000 — em quantos dias chove e quanto chove

**Temas:** nenhum (sem skill de tema para clima; só `analista-dados`)

## Pergunta do leitor
«Chove mesmo menos do que antigamente, e Lisboa é assim tão seca comparada com o resto da Europa?»

## Pedido do editor
2000–2025, ano a ano e por mês: % de dias com chuva e precipitação total. Continente, Lisboa, Porto, Bragança, Coimbra, Beja, Faro. Em 2020–2025, Lisboa contra as principais capitais europeias.

## Ângulos

### A. Chove cada vez menos?
- **Pergunta:** Desde 2000, os anos ficaram mais secos — menos chuva, menos dias de chuva — no continente e nas seis cidades?
- **Equívoco provável:** «Chove cada vez menos.» Em 26 anos, a variação de ano para ano (anos de seca como 2005, 2012, 2022 e anos muito chuvosos) deve ser muito maior do que qualquer tendência; 26 anos é curto para falar de clima.
- **Dados precisos:** precipitação diária ou mensal e número de dias com chuva, 2000–2025, por estação e para o continente. Não há nada no repositório; o artigo da temperatura usou séries e boletins do IPMA (só temperatura).

### B. Lisboa chove mais do que Londres? (recomendado)
- **Pergunta:** Em 2020–2025, em que capital europeia chove mais — em litros por m² e em dias?
- **Equívoco provável:** «Lisboa é seca e soalheira, Londres e Bruxelas são chuvosas.» A expectativa (a confirmar na investigação) é que Lisboa tenha uma quantidade anual igual ou superior à de Londres, Paris, Berlim ou Madrid, mas concentrada em muito menos dias. Quantidade e frequência contam histórias diferentes — exatamente as duas medidas pedidas.
- **Dados precisos:** precipitação diária 2020–2025 de Lisboa e de ~8–10 capitais (Madrid, Paris, Londres, Berlim, Roma, Bruxelas, Amesterdão, Dublin, Viena, Atenas…), com o mesmo limiar de «dia de chuva» (≥ 1 mm, definição da OMM) e a mesma fonte para todos.

### C. O calendário da chuva: norte contra sul
- **Pergunta:** Mês a mês, onde e quando chove em Portugal? Quanto chove mais no Porto do que em Faro, e há mesmo meses sem chuva?
- **Equívoco provável:** «O país é todo igual, só o Algarve é seco.» Bragança, no interior norte, pode ter menos chuva do que o Porto e mais dias secos do que se pensa; o verão é seco em todo o lado.
- **Dados precisos:** os mesmos de A, agregados por mês (média 2000–2025 e cada ano).

## Dados: o que já se sabe (verificação rápida)
- **NOAA GHCN-Daily** (estações): Porto 1940–2024, Bragança 1940–2024, Beja 1940–2025, Lisboa Geofísico 1940–2022, Coimbra 1940–2010 (Cernache 1996–2022), Faro 1973–2023. Útil, mas com fins de série diferentes e provavelmente falhas — não chega sozinho até 2025.
- **IPMA**: boletins climatológicos mensais e anuais (precipitação do continente, % da normal; algumas estações). Fonte oficial para o «país todo»; a confirmar se dão dias de chuva por estação.
- **ECA&D / E-OBS (Copernicus)**: séries diárias de estações europeias e grelha diária baseada em estações — a melhor candidata para comparar capitais com a mesma fonte.
- **ERA5 (reanálise, via Open-Meteo)**: completo e homogéneo para todos os locais, mas é um modelo: tende a contar chuviscos como dias de chuva. Só como último recurso ou verificação.
- **Definições a fixar na investigação:** limiar de dia de chuva (≥ 1 mm vs ≥ 0,1 mm); o que é «o país todo» (média de estações, grelha ou o valor do IPMA); estação de cada cidade.

## Recomendação
**B como gancho, com A e C no corpo.** O palpite «chove mais em Lisboa ou em Londres?» separa logo quantidade de frequência — as duas medidas do pedido — e dá o efeito surpresa; a série 2000–2025 (A) e o calendário mensal (C) respondem ao resto. Se a investigação não confirmar a surpresa de B, o artigo apoia-se em A.

## Categoria
Como na temperatura: nenhuma das seis categorias encaixa; a mais próxima é **Sociedade**. Decisão do editor.

## Escolha do editor
2026-12-08 — Ângulo A (Chove cada vez menos?). Lisboa vs capitais 2020–2025 entra como achado secundário. Categoria: Sociedade.
