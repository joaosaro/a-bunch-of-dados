# Pauta: a lei das rendas, parte 2 — os despejos

Segunda parte da série «Lei das rendas» (parte 1: `editorial/lei-das-rendas/`). A parte 1 prometeu, na caixa «Continua
na parte 2»: «Quanto tempo demoram os despejos, de facto? Na parte 2 vamos aos tribunais e ao balcão dos despejos, e
vamos ler acórdãos para ver sobre o que litigam senhorios e inquilinos.» A revisão 4 da parte 1 (R10) tirou «milhares»
dessa promessa: o volume ainda não estava verificado.

O gancho continua vivo: a Proposta de Lei 103/XVII (em especialidade) volta a simplificar o procedimento especial de
despejo (N88 da parte 1), e o acordo PSD–Chega fala em despejo «rápido e eficaz» para o incumprimento «reiterado e
propositado» (N89).

## Pergunta do leitor
Desde 2012 a lei promete despejar sem ir a tribunal. Quanto tempo demora, de facto, despejar um inquilino que não paga —
e quantos despejos há?

## Ângulos

### A. Despejo rápido? Quanto tempo demora (recomendado)
- **Pergunta:** O balcão de despejos (BNA em 2013, BAS desde fev. 2024) despeja mais depressa do que a ação de despejo em
  tribunal? Quanto tempo leva, do pedido à entrega da casa, e mudou com as leis de 2017, 2019 e 2023 e com a pandemia?
- **Equívoco provável:** «o balcão torna o despejo rápido» (a promessa de 2012; a PL volta a prometê-lo) — e, do outro
  lado, «em Portugal é impossível despejar» (Renascença, 2024: «praticamente impossível»). Primeiras pistas: ~293 dias
  do pedido no balcão ao fim do procedimento (IGFEJ via DN); ações de despejo em tribunal com duração média de 11–12
  meses (Ministério da Justiça via CNN, 2026). Se se confirmarem, o balcão ganha pouco ao tribunal.
- **Dados precisos:** tempos do procedimento especial de despejo por ano (IGFEJ/DGAJ: imprensa e, se possível, pedido
  ou relatório oficial); ações de despejo na 1.ª instância — entradas, findas, pendentes, duração média (DGPJ, portal de
  estatísticas, relatórios Power BI sem descarga automática: **talvez seja preciso o editor exportar**); regras do
  procedimento por versão (já no repositório: `artigos.json` e `lei-cristas-mecanismos.csv` da parte 1); suspensões da
  pandemia (Lei 1-A/2020 e seguintes).

### B. Quantos despejos há?
- **Pergunta:** Quantos pedidos de despejo entram por ano, no balcão e nos tribunais, desde 2013 — e quanto é isso face
  ao número de casas arrendadas?
- **Equívoco provável:** «os despejos dispararam» (Idealista: «disparam mais de 40%»; DN: «aumentam 17%») — números de um
  ano contra o anterior, sem a série nem o denominador. Pistas: ~2 500 pedidos/ano no balcão (2 478 em 2024, 2 530 ou
  2 562 em 2025, conforme a fonte), ~2 500 ações em tribunal; DN: «3 mil por ano em média desde 2013»; ~900 mil
  contratos (DN). Fontes divergem entre si.
- **Dados precisos:** série anual de pedidos no BNA/BAS 2013–2025 (IGFEJ); ações de despejo na 1.ª instância (DGPJ);
  alojamentos arrendados (INE, Censos 2021; contratos registados na AT, se houver). Pouco disto está no repositório
  (`casa-em-anos-de-salario` tem rendas de novos contratos, não contratos ativos).

### C. Sobre o que litigam senhorios e inquilinos (acórdãos)
- **Pergunta:** Nos acórdãos dos tribunais da Relação e do Supremo sobre arrendamento, o que está em causa — falta de
  pagamento, oposição à renovação, obras, habitação própria, transmissão por morte? E as regras da Lei Cristas aparecem?
- **Equívoco provável:** que os despejos em tribunal são sobretudo de inquilinos que não pagam (pode ser verdade; é o que
  se verifica). Interessa também ver se as regras mudadas em 2017–2019 (mora, oposição, prazos) geram litígio.
- **Dados precisos:** DGSI (máximo de 1000 resultados por pesquisa: partir por ano e tribunal); classificação dos
  motivos por nós, com amostra e regras escritas. Os acórdãos publicados são uma amostra enviesada (só recursos, só os
  que o tribunal publica): serve para tipos de litígio, não para contar despejos. Trabalho mais pesado e sujeito a erro.

## Recomendação
**A, com o volume de B como contexto numa secção.** Responde diretamente à promessa da parte 1 e ao gancho da PL 103/XVII,
e tem um número simples (dias até ao despejo, balcão contra tribunal). B sozinho é fraco: poucos anos, fontes de imprensa
divergentes. C é o mais original, mas é o mais caro e o que mais se presta a erro; pode entrar como secção curta (uma
amostra de acórdãos recentes) ou ficar para um artigo à parte.

Risco principal: os números oficiais por ano podem não existir em formato descarregável (DGPJ em Power BI; IGFEJ só via
imprensa). Se a investigação não conseguir uma série oficial, a paragem 2 é o sítio para decidir.

## Escolha do editor
2026-11-23 — A + B com foco na distribuição: a quantidade de despejos (balcão e tribunais) e a distribuição do tempo que demoram — média, mediana e, se houver microdados, percentis. C (acórdãos) fica de fora.
