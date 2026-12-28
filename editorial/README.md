# Redação

Trabalho editorial dos artigos do A Bunch of Dados: pautas, dossiers, rascunhos e revisões. Nada desta pasta é publicado no site.

O fluxo completo, da pauta ao PR, está na skill `.claude/skills/artigo-e2e/SKILL.md`. Para começar, pede ao Claude Code um artigo novo ("quero um artigo sobre…") ou para continuar um artigo em curso. Há um guia visual do fluxo, com a skill, o agente e o modelo de cada etapa, em [`docs/editorial/article-workflow.md`](../docs/editorial/article-workflow.md).

## Uma pasta por artigo

```
editorial/<slug>/
  estado.md          ← em que etapa está, decisões, pendentes
  pauta.md           ← pergunta do leitor e ângulos
  dossier.md         ← investigação (formato dossier v1)
  rascunho.md        ← texto do artigo; qualquer mudança faz-se primeiro aqui e depois na página
  mapa-numeros.md    ← cada número do texto → ID do dossier
  revisao-1.md       ← relatório do revisor, o agente (revisao-2.md, se houver segunda volta)
```

Os dados e o código não ficam aqui: o script vai para `scripts/build-<slug>.py` e os CSV para `apps/web/public/data/<slug>/`. O dossier aponta para eles.

Os modelos estão em `_modelo/`.

## Artigos

Artigos feitos com este fluxo. Os anteriores a 21 de novembro de 2026 não têm pasta aqui, exceto o texto original de dois deles (`salario-minimo-mediana-media/artigo-original.md` e `percentis-salarios-rendimento/artigo-original.md`), mudado de `docs/` para junto do resto do trabalho editorial.

| Slug | Publicado | Fontes principais | Próxima atualização dos dados |
|---|---|---|---|
| [lei-das-rendas](lei-das-rendas/estado.md) (parte 1 de 3) | PR aberto a 22/11/2026 ([PR](https://github.com/joaosaro/a-bunch-of-dados/pull/14)) | PGDL (versões dos artigos), Diário da República (Lei 31/2012), INE (IPC, 0014641), Portal da Habitação, Assembleia da República (PL 103/XVII) | INE, IPC: média anual de 2026 prevista para janeiro de 2027; PL 103/XVII: votação final global por marcar |
| [lei-das-rendas-despejos](lei-das-rendas-despejos/estado.md) (parte 2 de 3) | PR aberto a 24/11/2026 ([PR](https://github.com/joaosaro/a-bunch-of-dados/pull/21)) | DGPJ (dados abertos, processos cíveis findos), DGAJ (Relatório 2018 do BNA), IGFEJ e Ministério da Justiça via imprensa, PORDATA, INE (Censos 2021) | DGPJ: dados de 2026 ao longo de 2027 (trimestrais); pedidos à DGPJ e à DGAJ por enviar (mediana e série oficial do balcão) |
| [natalidade](natalidade/estado.md) | PR aberto a 30/11/2026 ([PR](https://github.com/joaosaro/a-bunch-of-dados/pull/27)) | Eurostat (demo_gind, demo_find, demo_fordagec, demo_pjan, demo_faczc, demo_facbc, migr_pop1ctz), INE via PORDATA (ISF), INE (revisão das estimativas de população, 22/06/2026) | Eurostat/INE: nascimentos e ISF de 2025 por idade ao longo de 2026–2027; INE, Estatísticas Vitais 2026 previstas para abril de 2027; confirmar no portal do INE o ISF de 2025 e o de 2022 antes da revisão |
| [temperatura-portugal](temperatura-portugal/estado.md) | PR aberto a 04/12/2026 ([PR](https://github.com/joaosaro/a-bunch-of-dados/pull/31)) | IPMA (série Portugal Continental 1931–10/2020, boletins climatológicos mensais e anuais, normais 1991–2020) | IPMA: boletim mensal de novembro de 2026 e boletim anual de 2026 (início de 2027) |
| [rendas-evolucao](rendas-evolucao/estado.md) | PR aberto a 16/12/2026 ([PR](https://github.com/joaosaro/a-bunch-of-dados/pull/37)) | INE (Censos 2001, 2011 e 2021; rendas de novos contratos, Metodologias 2021 e 2026; IPC; 0011137), Quadros de Pessoal (INE e PORDATA) | INE, rendas do 3.º trimestre de 2026: 8 de janeiro de 2027, segundo o ECO; Quadros de Pessoal de 2025: por confirmar, provavelmente na primavera de 2027 (os de 2024 saíram em março e abril de 2026). Ao sair, trocar o salário estimado de 2025 pelo observado |
| [campeonatos-nacionais](campeonatos-nacionais/estado.md) | PR aberto a 16/12/2026 ([PR](https://github.com/joaosaro/a-bunch-of-dados/pull/39)) | RSSSF (campeões e tabelas cruzadas), football-data.co.uk (resultados desde 1994/95), zerozero e A Bola (confirmação da lista) | Campeão de 2026/27: no fim da época, em maio de 2027; rever então o período sem dono e a conta de Ruben Amorim |
| [ligas-europeias](ligas-europeias/estado.md) | PR aberto a 28/12/2026 ([PR](https://github.com/joaosaro/a-bunch-of-dados/pull/45)) | RSSSF (clubes e formatos até 2025/26), regulamentos e sites das ligas, football-data.co.uk, Eurostat (tps00001), ONS, Natural Earth | Formatos de 2027/28: verão de 2027 (Sérvia e Albânia já aprovaram 12 clubes); confirmar antes o Kosovo e as nove ligas sem regulamento de 2026/27. População a 1 de janeiro de 2027: Eurostat, data por confirmar |
