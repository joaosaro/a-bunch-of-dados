# Revisão 1: lei-das-rendas (parte 1)

- Revisto a 2026-11-21 por: editor-economico
- Ficheiros: `rascunho.md`, `dossier.md` (dossier v1, 2026-11-21) e `mapa-numeros.md`; CSV em
  `apps/web/public/data/lei-das-rendas/`.
- Data de publicação: não indicada no rascunho («(data de publicação)»). **Assumi 21 de novembro de 2026.** Se sair
  mais tarde, é preciso reconfirmar o estado da Proposta de Lei n.º 103/XVII (N65), que é provisório.
- Os marcadores [Vn], [Qn] e [Nn] não são texto do artigo. As personagens são fictícias e assumidas como tal.

**Tipos de correção** (para se saber a quem cabe):
- **(a)** número ou facto errado, ou em falta, no próprio dossier → analista;
- **(b)** número ou facto do rascunho diferente do dossier, ou fora dele → jornalista;
- **(c)** língua, PT-PT e legibilidade → jornalista ou editor;
- **(d)** raciocínio económico ou jurídico → jornalista, e o analista quando a correção depende de dados.

---

## 1. Veredito

**Publicar com correções.**

O que se pode contar está quase todo certo. Recontei nos CSV todas as contagens de artigos, regras, versões e
renda real, e conferi no INE os valores da renda real. A tese aguenta-se. O título, porém, não é verdadeiro lido à
letra: 60 dos 64 artigos continuam em vigor; o que é «quase metade» são os que mantêm o texto de 2012. Há também um
erro que vem do próprio dossier: as rendas não sobem «exatamente 6,7% por ano» de 1978 a 1983, mas de 1979 a 1983.
E o resumo e a síntese final dizem que «caíram os prazos mínimos», quando o que caiu foi o *fim* do prazo mínimo.

Na secção 5 há duas afirmações sobre a proposta que não estão no dossier (o cônjuge com menos de 65 anos e «atualizada
pelo coeficiente»). Outra simplifica de mais: segundo uma fonte do próprio dossier, a proposta não acaba com o limite
de 2% para todos. Antes de publicar, é preciso confirmar estas três afirmações no texto da proposta, ou cortá-las.

### Correções por ordem de prioridade

| # | Tipo | Onde | Correção | Bloqueia? |
|---|---|---|---|---|
| 1 | (d) | Título | «ainda está em vigor» → «mantém o texto de 2012»: 60 dos 64 artigos estão em vigor (só 4 revogados, N10) | sim |
| 2 | (a) + (b) | Legenda V4, Método, ressalva do IPC | «De 1978 a 1983 … 6,7% por ano» → «De 1979 a 1983». Em 1978→1979 a subida é 6,3%, não 6,7% | sim |
| 3 | (d) + (a) | Subtítulo, Em resumo, achado A1 | «caíram os prazos / os prazos mínimos» diz o contrário do que aconteceu: o prazo mínimo voltou. Caiu o *fim* do prazo mínimo | sim |
| 4 | (b) | Secção 5 | «o contrato passa ao regime novo se o cônjuge que fica tiver menos de 65 anos» e «atualizada pelo coeficiente» não estão no dossier | sim |
| 5 | (a) + (b) + (d) | Secção 5 | «acaba com o limite de 2%»: só se aplica a casas arrendadas nos 5 anos anteriores (N70) e, segundo a F18, a proposta mantém exceções (65+ e deficiência, abaixo de 64 400 €) | sim |
| 6 | (a) | Secção 4, V4, Método | «segundo o Banco de Portugal»: o dossier admite que falta a ligação. Sem fonte, a atribuição sai | sim |
| 7 | (b) | Abertura | «letra a letra» → «palavra a palavra» (é o que diz o método, N60) | sim |
| 8 | (b) | Secção 4, texto e V5 | «onze [leis pequenas] entre 2017 e 2023»: dois dos 11 diplomas são retificações (CSV de versões) | sim |
| 9 | (b) | Secção 4 | «só a Lei n.º 46/85 voltou a permitir aumentos anuais»: há coeficientes anuais para a renda condicionada desde 1982 (F12). A Lei n.º 46/85 estendeu-os a todas as rendas de habitação | sim |
| 10 | (c) + (d) | Em resumo | «Dos que mudaram, 18 … e 27» soma 45, mas o leitor acabou de ler que mudaram 33 (64 − 31). Falta dizer «45». E «leis dos governos de António Costa» → «leis dos anos dos governos…» (o corpo do texto diz bem) | sim |
| 11 | (c) | Secção 3 | «alargou o período para 8 anos 8 meses antes…» lê-se como «8 anos e 8 meses». O mesmo em «10 anos 11 meses» | sim |
| 12 | (d) | V6, nota | «Regras supletivas»: a mora, o despejo, a caução e o limite da renda inicial são imperativos (CC, art. 1080.º, para a cessação) | sim |
| 13 | (d) | Secção 1 | «Ficou de pé boa parte do esqueleto» contradiz «O núcleo caiu» e põe entre o que ficou uma regra que o artigo diz ter caído em parte (oposição à renovação, N26) | não |
| 14 | (b) | Contador | «os das rendas antigas mudaram quatro e cinco vezes» → foram dois artigos, o 35.º (5 vezes) e o 36.º (4 vezes) do NRAU (N75) | não |
| 15 | (c) / (d) | Secção 3 | «o rendimento da casa» → «o rendimento do agregado familiar» (RABC) | não |
| 16 | (d) + (a) | Secção 1 e Método | «18 … primeiro pela Lei 79/2014»: 11 desses 18 foram mudados outra vez em 2017–2023, entre eles os arts. 35.º e 36.º. E com o limiar único de 97% passam a 15 (N61). Dizê-lo no Método | não |
| 17 | (d) | Secção 5 | «Quem a proposta apanha são os … com menos de 65 anos»: segundo o CSV, apanha também os inquilinos com 65 anos ou mais sem rendimentos baixos (renda até 1/15 do valor patrimonial) | não |
| 18 | (a) | Dossier, N66 | Acrescentar o que o acórdão diz e o rascunho já usa: 65 anos ou mais, RABC abaixo de 5 RMNA, violação do art. 2.º da Constituição. Verificado na F10 | não |
| 19 | (c) | Abertura | «Seguiram-se oito anos de governos PS» depois de «em 2018» baralha a cronologia (os governos começaram em 2015) | não |
| 20 | (c) | Vários | «teal» → «verde-azulado»; «4 estão…» → «Quatro estão…»; «o PGDL» → «a PGDL»; jargão por explicar (mora, generalidade e especialidade, Mais Habitação, balcão) | não |

**A confirmar na data de publicação:** o estado da PL 103/XVII. A página da AR (F9) não respondeu nas duas tentativas.
A Lusa (F18, 07/10/2026) confirma a votação de 30/09 e diz que um acordo PSD–Chega prevê quatro alterações na
especialidade. É mais uma razão para manter «ainda pode mudar».

---

## 2. Verificação de factos

Estados: ✅ Verificado · 🕒 Desatualizado · ⚠️ Impreciso · ❌ Errado · ❓ Não verificável · 📎 Falta fonte · 🔀 Diverge do
dossier · 🚩 Fora do dossier. A coluna «Tipo» só está preenchida quando há correção.

Fiz a verificação em duas passagens: (a) rascunho contra dossier e CSV, tudo recontado em Python a partir dos ficheiros;
(b) dossier contra a fonte primária, sempre que a fonte abriu. Quando a fonte não abriu, a coluna «Fonte» diz porquê.

### Título, subtítulo, imagem e contador

| Nº | ID | Afirmação | Estado | Valor correto / nota | Fonte | Tipo |
|---|---|---|---|---|---|---|
| C1 | N5, N17, N10 | «Quase metade dos artigos da Lei Cristas ainda está em vigor» | ⚠️ | 60 dos 64 estão em vigor (só 4 revogados). O que dá quase metade (31 = 48,4%) são os que mantêm ≥ 90% do texto de 2012 | `lei-cristas-artigos.csv` (estado: 31 igual, 23 alterado, 6 muito alterado, 4 revogado) | (d) |
| C2 | N27, A1 | «O núcleo caiu» | ⚠️ | Leitura do autor, defensável: 10 de 14 regras, 3 delas só em parte. Contradiz «Ficou de pé boa parte do esqueleto» (secção 1) | `lei-cristas-mecanismos.csv` | (d) |
| C3 | N56 | «Lemos todas as versões de cada artigo da lei das rendas desde 1966» | ⚠️ | Foram descarregados o CC (arts. 1022.º–1120.º), o RAU, o NRAU, a Lei 56/2023 e o DL 157/2006. As leis de 1974 e 1985 não foram lidas (ver Método). E a comparação foi feita por algoritmo | dossier §8 | (d) |
| C4 | N1, N5 | 64 artigos; 31 | ✅ | 21 do CC + 43 do NRAU; 31 «igual» | CSV | |
| C5 | N64 | «oito anos de governos PS» | ✅ | 26/11/2015 a 02/04/2024 | F20 (as duas páginas abertas) | |
| C6 | N25, N26, A1 | «Caíram os prazos, as renovações, a mora de dois meses…» | ⚠️ | Caiu a *regra de 2012*: o fim do prazo mínimo e as renovações sem mínimo. «Caíram os prazos» lê-se ao contrário | CSV (prazo mínimo: 5 anos → nenhum → 1 ano) | (d) |
| C7 | N28 | «volta a mexer em quase tudo o que caiu» | ✅ | 8 de 10 (3 repõe, 4 repõe em parte, 1 vai além) | CSV | |
| C8 | N1, N5, N8, N9, N10 | Texto alternativo: 64 / 31 / 29 / 4 | ✅ | 29 = 23 + 6. «teal» não é PT-PT | CSV | (c) |
| C9 | N5, N60 | Contador: 31 de 64, «90% ou mais» | ✅ | | CSV | |
| C10 | N75 | «os das rendas antigas mudaram quatro e cinco vezes» | 🔀 | São dois artigos: NRAU 35.º (5 vezes) e 36.º (4). Há outros artigos sobre rendas antigas entre os 64 (por ex. 26.º, 28.º, 30.º, 31.º, 50.º, 54.º, 57.º) que mudaram 1 ou 2 vezes | CSV (`alteracoes_desde_2012`) | (b) |

### Abertura e secção 1

| Nº | ID | Afirmação | Estado | Valor correto / nota | Fonte | Tipo |
|---|---|---|---|---|---|---|
| C11 | N76 | Cristas, governo de Passos Coelho, troika | ✅ | «Assunção Cristas era a ministra do governo de coligação com a pasta do arrendamento»; «Estabelecidas as imposições da troika, o Governo de Passos Coelho alterou o NRAU» | F16, aberta a 21/11 | |
| C12 | N63 | 2018, Costa, «calamidade social» | ✅ | Confirmado pelo título da notícia. A página dá 403, também a mim | F17 (título) | |
| C13 | E1 | Citação do Observador | ✅ / (c) | Original: «tendo muito dos seus preceitos sido revogado ao longo dos Governos socialistas» (F16, 19/02/2024). O rascunho junta dois excertos com «foi» fora das aspas e fica com uma concordância estranha atribuída ao jornal | F16 | (c) |
| C14 | N60 | «comparámos … letra a letra» | 🔀 | O método é «palavra a palavra» (V1, Método, N60) | dossier §8 | (b) |
| C15 | N65 | Proposta levada ao Parlamento «em agosto de 2026» | ✅ | 12/08/2026 | F18; Lexpoint (título e data da PL 103/XVII/1) | |
| C16 | N2 | 19 artigos do novo procedimento de despejo | ✅ | NRAU 15.º-A a 15.º-S | CSV | |
| C17 | N3 | «revogou 15» | ✅ | CC 1104.º; NRAU 38.º–49.º, 55.º, 56.º. O PDF do DR (F6) está cifrado e não o consegui reler; conferido pelo CSV | `lei-cristas-revogacoes.csv` | |
| C18 | N18–N20 | «terceira maior mexida no regime desde 1990» | ✅ / (d) | 258 (2006), 158 (1990), 79 (2012). É uma medida por número de versões de artigos, a mesma contagem que o artigo critica a seguir. Dizê-lo | `versoes-de-artigos-por-diploma.csv` | (d) |
| C19 | N5–N7 | Q1: 31 = 19 nunca mudados + 12 com menos de 10% | ✅ | | CSV | |
| C20 | N73, N31 | V1: art. 1083.º mantém 93%; mora de 2 para 3 meses | ✅ | 0,93, estado «igual» | CSV | |
| C21 | N11, N12, N67 | 45 mudados; 18 primeiro pela Lei 79/2014, proposta do mesmo Governo, publicada em dezembro de 2014 | ✅ / (d) | Proposta aprovada em Conselho de Ministros a 02/10/2014, ministro Jorge Moreira da Silva (F19). Mas **11 desses 18** foram mudados outra vez por leis de 2017–2023, entre eles os arts. 35.º e 36.º. Só 7 ficaram com a versão de 2014. Este número não está no dossier | F19, aberta; CSV (`ultima_alteracao`) | (d) + (a) |
| C22 | N13–N16 | 27; Mais Habitação 14, «quase todos do procedimento de despejo»; 13/2019 em 9; 43/2017 em 4 | ✅ | 12 dos 14 são 15.º-x | CSV | |
| C23 | N24, N33 | «boa parte do esqueleto»: purga, atrasos repetidos, «prazos de aviso para não renovar» | ⚠️ | A oposição à renovação está entre as que «caíram em parte» (N26). Falta a quarta regra que ficou: a denúncia para habitação própria (N24) | CSV | (d) |
| C24 | N10, N13 | Despejo «sem passar pelo tribunal» continua; Mais Habitação reescreveu-o e revogou 4 artigos | ✅ / ⚠️ | Os números batem certo (15.º-L, N, O e P; os três primeiros confirmados na F2). O rótulo «sem passar pelo tribunal» é de 2012. A F18 diz que a proposta «elimina essa etapa, passando a ser suficiente o parecer inicial de um juiz», o que sugere que hoje há intervenção judicial. Confirmar o rótulo | F2 (parcial), F18 | (d) + (a) |
| C25 | N4 | Nenhum dos 14 artigos de 2006 sobre rendas antigas voltou | ✅ | | CSV de revogações | |

### Secções 2 e 3

| Nº | ID | Afirmação | Estado | Valor correto / nota | Fonte | Tipo |
|---|---|---|---|---|---|---|
| C26 | N23–N26 | 14 regras; 4 / 7 / 3 | ✅ | | CSV | |
| C27 | N29 | Prazo mínimo: nenhum → 1 ano em 2019, não os 5 de 2006 | ✅ | | CSV; F1 | |
| C28 | N30 | Renovações voltam a ter mínimo de 3 anos | ✅ | | CSV | |
| C29 | N33 | Avisos curtos de 2012 + regra dos 3 anos desde 2019 | ✅ | | CSV; F18 confirma que a proposta acaba com a regra | |
| C30 | N31 | Mora: 2 meses em 2012, 3 meses em 2017 | ✅ | Em 2006 era «mais de 3 meses»; «voltou» é aceitável | CSV | |
| C31 | N34 | Lei Cristas: renda nova e, ao fim de 5 anos, regime novo | ✅ | | dossier; F10 | |
| C32 | fio B, N34 | Março de 2013; «rendimento da casa» abaixo de 5 salários mínimos anuais | ✅ / (c) | O critério é o rendimento anual bruto corrigido **do agregado familiar** (RABC). «Da casa» pode ler-se como o rendimento do imóvel | F10 (RABC, RMNA) | (c) |
| C33 | N40 | V3: três leis adiaram, a quarta acabou | ✅ | | dossier; F10 | |
| C34 | N35, N37 | 8 anos; 8 meses antes do fim | ✅ / (c) | 14/06/2017 → 01/03/2018 ≈ 8,5 meses. Escrito «8 anos 8 meses antes» | dossier | (c) |
| C35 | N36, N38 | 10 anos; 11 meses antes | ✅ / (c) | 31/03/2020 → 01/03/2021 | dossier; F10 descreve a passagem de 8 para 10 anos em 2020 | (c) |
| C36 | N39 | Suspensão em 2022, 8 meses antes do fim dos 10 | ✅ | O art. 228.º da Lei 12/2022 está transcrito na F10 («são suspensos no ano de 2022 ou, se posterior, após publicação…») | F10 | |
| C37 | N40 | Mais Habitação, outubro de 2023: estes contratos não transitam | ✅ | Lei 56/2023, de 6/10 | dossier | |
| C38 | N25 | 65+: com a Lei Cristas, só com acordo; desde 2023, só o coeficiente | ✅ | | CSV (linha do art. 36.º) | |
| C39 | N66, N35 | TC, maio de 2026: inconstitucional uma leitura que permitia aumentar a renda de inquilinos com 65+ e rendimentos baixos antes dos 10 anos prometidos em 2017, «por violar a confiança na lei» | 🚩 → ✅ | «65+», «rendimentos baixos» e «confiança» não estão no dossier, mas confirmei-os: decisão de 27/05/2026, arts. 228.º, n.os 1 e 4, da Lei 12/2022 e 36.º e 53.º, al. c), da Lei 56/2023 julgados inconstitucionais «com fundamento na violação do artigo 2.º» da CRP, «quando interpretadas no sentido de permitirem a atualização da renda … [de] arrendatários com 65 anos ou mais … e o RABC … inferior a cinco RMNA antes do decurso do prazo de 10 anos». A fundamentação assenta na proteção da confiança | F10, aberta (decisão e data) | (a) |
| C40 | N66 | «Vale para aquele processo e não para todos» | ✅ | Fiscalização concreta; «Negar provimento ao recurso» | F10 | |

### Secção 4

| Nº | ID | Afirmação | Estado | Valor correto / nota | Fonte | Tipo |
|---|---|---|---|---|---|---|
| C41 | fio B | Contrato de 1978, «em pleno congelamento» | ✅ | 1974–1985 | dossier | |
| C42 | E2, F21 | «Há quem atribua a Salazar o congelamento» | ✅ | Prova fraca, bem assinalada. A F21 dá 403 | F21 (não aberta) | |
| C43 | N72 | 1.ª República: congelou e só deixou subir de dez em dez anos | ❓ (não reaberta) | O dossier dá F14, p. 657. Só tive acesso ao resumo do artigo. Risco baixo | F14 | |
| C44 | E2 | Lei 2030, 1948: descongelou fora de Lisboa e do Porto | ❓ (não reaberta) | A F13 é um PDF digitalizado e não se lê automaticamente. Coerente com o CSV da linha do tempo | F13, F14 | |
| C45 | E2 | DL 445/74, setembro de 1974, estende o congelamento a todo o país | ❓ (não reaberta) | Idem. DL de 12/09/1974 no CSV | F13, F15 | |
| C46 | — | «só a Lei n.º 46/85 voltou a permitir aumentos anuais» | 🚩 / ⚠️ | Não está no dossier (a E2 não o diz). A F12 tem coeficientes anuais para a renda condicionada desde 1982 (1,15; 1,17; 1,17; 1,18). O CSV da linha do tempo diz que a Lei 46/85 trouxe a «atualização anual de **todas** as rendas de habitação» | F12, aberta; `diplomas-1948-2026.csv` | (b) + (a) |
| C47 | N68 | 120 dias para arrendar casas vazias | ❓ (não reaberta) | A F15 e a F13 não se leem automaticamente | F15, F13 | |
| C48 | N69 | Arrendamento forçado revogado em julho de 2024 pelo DL 43/2024; sem número oficial de casos | ✅ | Art. 3.º: «É revogado o artigo 108.º-C do Decreto-Lei n.º 555/99». DR n.º 126/2024, de 02/07 | F8, aberta | |
| C49 | N45, N51 | Q2: 1976–1985, −62%; inflação acima de 20% em seis anos | ✅ | −62,2%; 1977, 1978, 1979, 1982, 1983 e 1984 (1976: 19,9%) | INE 0014641 (API, valores T e 04.1 de 1976, 1977, 1985 conferidos) | |
| C50 | N49, N77 | Q2: +11% de 2012 a 2019; 2008–2014 não caiu | ✅ | +11,1%; +6,5% | INE (2012 e 2019 conferidos) | |
| C51 | N42, N44, N45, N50 | V4: 1973 = 155; 1985 = 53; −62% face a 1976; 2025 = 100 | ✅ | 154,8 / 53,4 / 141,3 | INE (1973, 1976, 1985, 2025 conferidos) | |
| C52 | ressalva do IPC | «De 1978 a 1983 as rendas sobem exatamente 6,7% por ano» | ❌ | IPC das rendas (PT): 1977 → 1978 +7,2%; 1978 → 1979 **+6,3%**; 1979 → 1980, 1980 → 1981, 1981 → 1982 e 1982 → 1983 +6,7% (6,73 / 6,73 / 6,73 / 6,72). Fica certo «de 1979 a 1983» (quatro subidas iguais, de 1980 a 1983) | INE 0014641 (1978: 5,870; 1979: 6,238; 1980: 6,658; 1983: 8,094) | (a) + (b) |
| C53 | ressalva do IPC | «Antes de 1976 … segundo o Banco de Portugal, ainda não representava o continente» | 📎 | O dossier admite que falta a ligação (ressalva e checklist). O ficheiro do INE traz séries «Continente» e «Portugal» desde 1948 e não documenta a cobertura. Procurei a fonte do BdP sem resultado: as *Séries Longas* (2020) são uma pista, não uma confirmação | INE 0014641; pesquisa sem fonte | (a) |
| C54 | N42–N44 | «a queda é clara mesmo só com o índice do continente: de 141 para 53» | ⚠️ (redação) | Os valores usados são os da série «Portugal» do INE. A série «Continente» dá quase o mesmo (1976: 141,1; 1985: 53,2). A frase quer dizer «contando só a partir de 1976» | INE 0014641 | (c) |
| C55 | N78 | Recuperação até meados dos anos 90 | ✅ | 1995: 86,3; 2000–2013 entre 83,8 e 88,0 | CSV | |
| C56 | N47–N50 | 84 em 2006; 86 em 2011; +11% em 2012–2019; 100 em 2025, abaixo de 1976 | ✅ | 2006 conferido no INE (83,84) | INE; CSV | |
| C57 | N21 | V5: 25 diplomas, 657 versões, 1990–2023 | ✅ / (c) | Inclui quatro retificações ou declarações (30/11/1990, Rect. 24/2006, Ret. 7/2019, Ret. 11/2019) | CSV de versões | (c) |
| C58 | N18 | Lei Cristas, 79 versões, «a maior revisão desde então» | ✅ | A seguinte depois de 2006 é a Lei 56/2023, com 23 | CSV | |
| C59 | N22 | «uma chuva de leis pequenas, onze entre 2017 e 2023; só 2021 sem nenhuma» | ⚠️ | 11 **diplomas**, dos quais 2 são retificações (7/2019 e 11/2019): 9 leis. 2021 = 0 ✅ | CSV de versões | (b) + (a) |

### Secção 5

| Nº | ID | Afirmação | Estado | Valor correto / nota | Fonte | Tipo |
|---|---|---|---|---|---|---|
| C60 | N65 | 12/08/2026; autorização para mudar o NRAU, o CC e o CPC por decreto-lei | ✅ (secundária) / 🚩 CPC | O dossier não menciona o Código de Processo Civil. Fontes secundárias confirmam: autorização legislativa para o NRAU, o CC, o CPC e o regime de obras, por 180 dias. A F9 não abriu | pesquisa (KPMG, Lexpoint); F9 sem resposta | (a) |
| C61 | N65 | Aprovada na generalidade a 30/09; votos por partido; especialidade | ✅ | Confirmado. A F18 refere ainda um acordo PSD–Chega para quatro alterações na especialidade. **Reconfirmar o estado na data de publicação** | F18, aberta | |
| C62 | N27, N28 | Das 10, a proposta mexe em 8 | ✅ | | CSV | |
| C63 | N31, N30, N33 | Repõe a mora de 2 meses, as renovações sem mínimo e a recusa sem a regra dos 3 anos | ✅ | A F18 confirma a mora («igual ou superior a dois meses») e a recusa «sem limite de tempo» | CSV; F18 | |
| C64 | N32 | «Encurta o aviso para terminar um contrato sem prazo para 3 anos» | ✅ / (c) | De 5 para 3 anos, para o **senhorio** pôr fim ao contrato **sem motivo** | CSV | (c) |
| C65 | N70 | «acaba com o limite de 2% nas rendas dos novos contratos» | ⚠️ | (1) Hoje o limite só se aplica a casas arrendadas nos 5 anos anteriores (N70), não a todos os novos contratos. (2) Segundo a F18, a proposta mantém exceções: inquilinos com 65 anos ou mais e pessoas com deficiência ≥ 60%, com rendimento anual abaixo de 64 400 €. O dossier (A4, N70, CSV da linha do tempo) não as refere | F18, aberta | (b) + (a) + (d) |
| C66 | N71 | Acaba com os limites à caução; são posteriores à Lei Cristas | ✅ | Caução sem limite; rendas antecipadas de 2 para 3 (F18). Limites da Lei 24-D/2022 (CSV) | F18; CSV | |
| C67 | fio B, N28 | D. Amélia, 74 anos; 65+ não passa sem acordo; com rendimentos baixos, só o coeficiente | ✅ | Linha do art. 36.º no CSV | CSV | |
| C68 | N28 | Menos de 65 anos e rendimentos baixos: contrato de cinco anos, mesma renda, «atualizada pelo coeficiente» | ✅ / 🚩 | O CSV diz «prazo de 5 anos e a mesma renda». «Atualizada pelo coeficiente» não está no dossier. A F18 cita o ministério: «cinco anos de estabilidade e previsibilidade» | CSV; F18 | (b) |
| C69 | N28 | «Quem a proposta apanha são» os de menos de 65 anos com rendimentos baixos | ⚠️ | Segundo o CSV, a proposta também permite subir a renda dos inquilinos com 65+ **sem** rendimentos baixos, até 1/15 do valor patrimonial | CSV (linha do art. 36.º, coluna da proposta) | (d) |
| C70 | N28 | «quando um inquilino antigo morre, o contrato passa ao regime novo se o cônjuge que fica tiver menos de 65 anos» | 🚩 | Não está no dossier: a linha «morte» do CSV é sobre o art. 1106.º. O DN (13/08/2026, citando o *Público*) noticia a «possibilidade de atualizar o valor de rendas antigas em caso de morte do titular do contrato», mas não fala dos 65 anos. Confirmar no texto da PL e acrescentar ao dossier, ou cortar | DN (secundária) | (b) + (a) |

### Secção 6, Em resumo, Dados e Método

| Nº | ID | Afirmação | Estado | Valor correto / nota | Fonte | Tipo |
|---|---|---|---|---|---|---|
| C71 | N74 | V6: 7 regras; 7 / 7 / 3 / 6 diferentes | ✅ | Recontado à mão a partir do CSV de regras | CSV | |
| C72 | — | V6: «Regras supletivas» | ⚠️ | A mora e o fim do contrato são imperativos (CC, art. 1080.º); o limite da caução (1076.º) e o da renda inicial (Lei 56/2023, art. 34.º) também. Só algumas, como a renovação, são supletivas | dossier; CSV | (d) |
| C73 | N11, N12, N16 | Em resumo: «Dos que mudaram, 18 … e 27 por leis dos governos de António Costa» | ⚠️ | 18 + 27 = 45, não 33. O dossier diz «leis dos anos dos governos» (A2). Não verifica quem propôs as Leis 43/2017 e 13/2019 | dossier A2 | (c) + (b) |
| C74 | N27, N40 | Em resumo: «caíram … prazos mínimos, renovações, mora…» | ⚠️ | Ver C6 | CSV | (d) |
| C75 | N56, N62 | Método: 11 versões do RAU; 437 artigos | ✅ | 101 + 128 + 93 + 60 + 55 = 437 | dossier | |
| C76 | N58 | 21 sem versão de 2012, 16 do despejo; art. 21.º atribuído por engano | ✅ | Os 21 são todos do NRAU | CSV | |
| C77 | N57, N59 | 43 artigos; 93,5% a 100%, mediana de 100% | ✅ | | dossier | |
| C78 | N79 | Declaração de Retificação n.º 59-A/2012, de outubro de 2012 | ❓ (não reaberta) | A página do DR veio vazia (só mostra o texto com JavaScript) | F22 | |
| C79 | N61 | Com o limiar único de 97%, 31 de 64; «o resultado quase não muda» | ✅ / (d) | Os 31 não mudam nada. Muda a atribuição: 79/2014 passa de 18 para 15, 2017–2023 de 27 para 28 (65%). Como os 18 estão no texto, convém dizê-lo | dossier N61 | (d) |
| C80 | — | «O INE liga várias bases (1948, 1976, 1983, 1991, 1997, 2002, 2008, 2012 e 2025)» | 🚩 | A lista de bases não está no dossier, que só diz que antes de 1976 a base é 1948 = 100 | — | (b) + (a) |
| C81 | — | «A suspensão de 2022 … dependia da publicação de um relatório» | 🚩 | Não está no dossier. A F10 transcreve o art. 228.º («…ou, se posterior, após publicação…»): acrescentar ao dossier com a citação | F10 | (a) |
| C82 | N34–N36 | Prazos de 5, 8 e 10 anos nas versões do art. 35.º | ✅ | | dossier; F10 | |
| C83 | `CONSULTED` | Leis e dados consultados a 14/11/2026; fontes reconferidas a 21/11/2026 | ✅ | Última atualização do INE 0014641: 2026-02-11 (sem release mais recente) | INE (API) | |

---

## Correções ao dossier

Para o analista (tipo **a**). Nenhuma muda o achado principal.

1. **Ressalva do IPC e Método (§5 e §8):** «De 1978 a 1983 as rendas sobem exatamente 6,7% por ano» → **«De 1979 a 1983»**.
   Pelo INE 0014641 (série Portugal, 04.1): 1978 = 5,870 e 1979 = 6,238 (+6,3%); de 1979 a 1983, +6,73%, +6,73%,
   +6,73% e +6,72%. O 1977→1978 é +7,2%. Convém pôr o cálculo em código, como se fez para N51.
2. **Achado A1 e nota de E1:** «10 caíram no todo ou em parte: os prazos mínimos, as renovações…» → «o fim do prazo
   mínimo, as renovações sem mínimo, a mora de dois meses…». Escrito como está, diz o contrário do CSV.
3. **Banco de Portugal sobre o IPC de 1976:** falta a ligação (o próprio dossier o diz). Sem ela, o rascunho não pode
   atribuir a frase ao BdP. Pista não confirmada: Banco de Portugal/INE, *Séries Longas para a Economia Portuguesa*
   (2020), capítulo dos preços no consumidor. O PDF não se lê automaticamente. Se não houver fonte, ver a alternativa no
   texto revisto.
4. **N70, A4 e linha de 2026 no CSV da linha do tempo:** a F18 (Lusa, 07/10/2026), que é fonte do próprio dossier, diz
   que os inquilinos com 65 anos ou mais e as pessoas com deficiência ≥ 60%, com rendimento abaixo de 64 400 €, ficam
   **excluídos do fim do limite de 2%**. Confirmar no texto da PL 103/XVII e acrescentar a exceção a N70 e N28.
5. **N28, regra «morte» e contratos antigos:** o rascunho usa «o contrato passa ao regime novo se o cônjuge que fica
   tiver menos de 65 anos» e «a mesma renda, atualizada pelo coeficiente». Nenhuma das duas está no dossier. Se estiverem
   no anteprojeto, acrescentar com o artigo; se não, o jornalista corta-as.
6. **N66 / A3:** acrescentar o que o acórdão diz e o rascunho já usa (verificado a 21/11): arrendatários com 65 anos ou
   mais e RABC abaixo de 5 RMNA; prazo de 10 anos do art. 36.º, n.º 7, al. b), e n.º 9, na redação da Lei 43/2017;
   fundamento: violação do art. 2.º da CRP (proteção da confiança); normas em causa: arts. 228.º, n.os 1 e 4, da Lei
   12/2022 e 36.º e 53.º, al. c), da Lei 56/2023. Acrescentar também a transcrição do art. 228.º (para C81).
7. **N22 e N21:** dos 11 diplomas de 2017–2023, dois são retificações (Ret. 7/2019 e Ret. 11/2019). Dos 25 de
   1990–2023, quatro são retificações ou declarações. Dizê-lo no «O que mede».
8. **Lei n.º 46/85:** não tem ID. Criar um N com o que o CSV da linha do tempo diz (atualização anual de todas as rendas
   de habitação; correção extraordinária das anteriores a 1980; F13, pp. 48, 54 e 100). Juntar o facto da F12: a renda
   condicionada já tinha coeficientes anuais desde 1982 (Portarias n.º 63/82 e seguintes).
9. **Primeira alteração vs alterações seguintes (A2):** dos 18 artigos mudados primeiro pela Lei 79/2014, 11 voltaram a
   ser mudados por leis de 2017–2023, entre eles os arts. 35.º e 36.º. Só 7 ficaram com a versão de 2014
   (`lei-cristas-artigos.csv`, coluna `ultima_alteracao`). Sugiro um N, para o jornalista poder qualificar o «18».
10. **Código de Processo Civil (N65):** o rascunho diz que a PL pede autorização para mudar também o CPC. Fontes
    secundárias confirmam (e acrescentam o regime de obras). Pôr no dossier com a F9.
11. **Lista de bases do IPC (1948 … 2025)** usada no Método: acrescentar com fonte (metainformação do INE) ou o
    jornalista corta-a.
12. **Despejo «sem tribunal» (N24):** confirmar se o rótulo ainda descreve o procedimento depois da Lei 56/2023. A F18
    diz que a proposta «elimina essa etapa, passando a ser suficiente o parecer inicial de um juiz», o que sugere que
    hoje há intervenção judicial.
13. **Coluna `ipc_do_continente` (CSV da renda real):** os valores são os da série «Portugal» do INE (que tem também uma
    série «Continente»). A coluna marca a base representativa, não a geografia. Mudar o nome (por ex.
    `base_representativa_continente`) ou explicá-lo na fonte.
14. **Pormenor:** a secção 4 do dossier diz «F1…F21», mas há F22.

---

## 3. Rigor económico e jurídico

- **(d) O título tem de ser verdadeiro sozinho.** «Ainda está em vigor» sugere que a outra metade foi revogada, e só 4
  dos 64 artigos o foram. Proposta: «Quase metade dos artigos da Lei Cristas mantém o texto de 2012. O núcleo caiu.»
- **(d) «O núcleo caiu» vs «Ficou de pé boa parte do esqueleto».** As duas imagens chocam a dois parágrafos de
  distância. Mantive o título do autor e mudei o corpo para «Ficaram de pé algumas peças importantes». Na mesma lista, a
  «recusa da renovação com avisos curtos» é uma regra que o artigo classifica como «caiu em parte». Troquei-a pela
  quarta regra que ficou de facto (o senhorio pedir a casa para si ou para os filhos, N24).
- **(d) «Caíram os prazos / prazos mínimos».** Inverte o sentido: a Lei Cristas *acabou* com o prazo mínimo e foi isso
  que caiu, porque o mínimo voltou em 2019. O mesmo com «as renovações»: caiu a renovação *sem mínimo*.
- **(d) Atribuição política.** O corpo do texto diz bem («leis dos anos dos governos de António Costa»). O «Em resumo»
  encurta para «leis dos governos de António Costa», o que dá a entender que foram propostas do Governo. O dossier não o
  verifica para as Leis 43/2017 e 13/2019. E a contagem pela *primeira* alteração favorece a Lei 79/2014: 11 dos seus
  18 artigos voltaram a ser mudados em 2017–2023, entre eles os dois das rendas antigas. Sugiro qualificar, depois de o
  analista acrescentar o número (Correções ao dossier, 9).
- **(d) Sensibilidade.** «O resultado quase não muda» é verdade para os 31, que não mudam nada, mas não para a
  atribuição: com o limiar único de 97%, a Lei 79/2014 fica com 15 e as leis de 2017–2023 com 28 (N61). Como o 18 está
  no texto e no resumo, o Método deve dizê-lo.
- **(d) Contar versões para ordenar leis.** O artigo diz, com razão, que contar artigos dá o mesmo peso a uma regra de
  formulários e a uma que decide quem fica em casa. Depois usa a mesma contagem para dizer que a Lei Cristas foi a
  «terceira maior mexida». Basta dizer «medida pelo número de artigos que mexeu».
- **(d) Renda real e causalidade.** O dossier diz expressamente que o índice não isola o efeito das leis. «Com a Lei
  Cristas, mais 11%» e a opção do quiz «Com a Lei Cristas (2012–2019)» são marcadores de período, mas convidam a uma
  leitura causal. Acrescentei uma frase («o índice não mostra se foi por causa das leis»), que vem do próprio dossier.
- **(d) Comparação 1976 vs 2025.** Está bem explicada: preço relativo das rendas já arrendadas face ao IPC, não a renda
  de quem procura casa. Nada a mudar.
- **(d) «Regras supletivas» (V6).** É juridicamente errado para a maioria das sete regras: a mora e o fim do contrato
  são imperativos (CC, art. 1080.º), o limite da caução e o da renda inicial também. Redação proposta no texto revisto.
- **(d) Limite de 2%.** Hoje vale só para casas arrendadas nos 5 anos anteriores, não para todos os novos contratos
  (N70). Segundo a F18, a proposta mantém exceções. Sem confirmar no texto da PL, escrever «acaba, com exceções, com…».
- **(d) Quem a proposta apanha.** Pelo CSV, apanha também os inquilinos com 65 anos ou mais sem rendimentos baixos, cuja
  renda pode subir até 1/15 do valor patrimonial. «Quem a proposta apanha são…» deve passar a «Quem a proposta mais
  apanha…», ou acrescentar esse grupo.
- **(d) Despejo «sem passar pelo tribunal».** Era o desenho de 2012. Depois de 2023 o procedimento foi muito reescrito e
  a F18 sugere que há hoje uma etapa judicial. Usei «o procedimento especial de despejo, criado para despejar sem uma
  ação em tribunal», que é verdade para 2012, enquanto o analista confirma.
- **(d) Lei n.º 46/85.** «Só a Lei n.º 46/85 voltou a permitir aumentos anuais» ignora os coeficientes anuais da renda
  condicionada desde 1982 (F12). A versão correta é que a Lei 46/85 generalizou a atualização anual a todas as rendas de
  habitação.
- **(d) Opcional: «Então a frase do Observador está certa? Está, mas incompleta.»** Lido à letra, «revogado» aplica-se
  só a 4 dos 64 artigos (N10); os outros foram reescritos. A resposta é generosa para com o Observador. Fica ao critério
  do autor.
- **Bem feito:** o caso fictício está assumido e as datas batem certo; o TC é apresentado como fiscalização concreta; a
  proposta aparece sempre como não estando em vigor; o equívoco E2 está formulado com a prudência que a prova permite
  («Há quem atribua»); o −62% conta-se desde 1976 e não desde o pico de 1973, que tem outra base.

---

## 4. Revisão linguística

**Ortografia / AO90**
- Sem erros de AO90 («efetivamente», «atualizar», «direção» estão certos; «facto», «económico», «contacto» seguem o
  PT-PT).

**Brasileirismos e anglicismos**
- «teal» (texto alternativo e legenda da imagem) → «verde-azulado».

**Números e unidades**
- Frases começadas por algarismo: «4 estão como em 2012… 7 caíram… 3 caíram em parte» → «Quatro… Sete… três…».
- «8 anos 8 meses antes» e «10 anos 11 meses antes» → «para 8 anos, quando faltavam 8 meses para…».
- «Em 1973, arrendar valia 155» → «a renda real estava em 155».
- Decimais com vírgula (93,5%; 6,7%): certos. Datas em minúsculas: certas.
- V5 escreve «Lei 79/2014» sem «n.º»; no resto do texto é «Lei n.º 79/2014». Uniformizar nos rótulos.

**Gramática**
- Citação do Observador: o rascunho junta «muito dos seus preceitos» + *foi* + «revogado», e a concordância estranha do
  original fica a parecer nossa. Citar só a parte final e parafrasear o resto.
- «o primeiro a fazê-lo em 18 não foi um governo PS: foi a Lei n.º 79/2014»: o sujeito passa de lei para governo e
  volta a lei. → «a primeira lei a fazê-lo não veio de um governo PS».
- «o PGDL» → «a PGDL» (a Procuradoria-Geral Distrital de Lisboa), e introduzir a sigla na primeira menção do Método.
- «Classificámos cada regra como … «caiu em parte» (3), quando a regra de hoje fica entre…»: a oração «quando…» parece
  aplicar-se às três classes. Pôr a definição junto de «caiu em parte».
- «Seguiram-se oito anos de governos PS», depois de «em 2018», baralha a ordem dos acontecimentos → «Entre 2015 e 2024
  houve oito anos de governos PS».
- «a ideia … foi revogada» → «a norma foi revogada».
- «o desenho mostra» → «o gráfico mostra».

---

## 5. Legibilidade

1. **Dizer ao leitor o total antes da divisão (Em resumo).**
   - Antes: «Dos que mudaram, 18 foram mexidos primeiro por uma lei do mesmo Governo PSD/CDS, em 2014, e 27 por leis dos
     governos de António Costa.»
   - Depois: «Alguma lei voltou a mudar 45 deles: em 18, a primeira foi uma lei do mesmo Governo PSD/CDS, em 2014; em 27,
     leis dos anos dos governos de António Costa.»
2. **Datas que não se leem como durações (secção 3).**
   - Antes: «a Lei n.º 43/2017 alargou o período para 8 anos 8 meses antes de os 5 acabarem».
   - Depois: «a Lei n.º 43/2017 alargou o período para 8 anos, quando faltavam 8 meses para os 5 acabarem».
3. **Jargão explicado na primeira vez.**
   - «mora» → «as rendas em atraso que permitem pôr fim ao contrato» no subtítulo; «mora» a partir daí.
   - «aprovada na generalidade» → «aprovada na generalidade (a primeira votação)»; «especialidade» → «na especialidade,
     artigo a artigo».
   - «o Mais Habitação» → «o Mais Habitação (Lei n.º 56/2023)»; «no balcão» → «no Balcão Nacional do Arrendamento».
4. **Menos números por frase (secção 1).** A frase «Nos outros 27 … o Mais Habitação em 14 …, a Lei n.º 13/2019 em 9 e a
   Lei n.º 43/2017 em 4» tem quatro números e vem logo a seguir a outra com três. Parti em duas e passei a pôr
   ponto e vírgula entre os itens. Se o V1 puder mostrar a lei da primeira alteração ao passar o rato, o texto pode
   ficar só com o 18 e o 27.
5. **Parágrafos de uma ideia (secção 4).** O parágrafo do arrendamento forçado tem uma frase de mais de 40 palavras.
   Parti em duas.

Nota fora do âmbito editorial, mas ligada ao `AGENTS.md`: a legenda do V1 diz «Passa o rato ou o dedo por um
quadrado». Se os quadrados não forem acessíveis por teclado, a tabela do separador Dados é a alternativa. Vale a pena
dizê-lo na legenda.

---

## 6. Texto revisto

Apliquei as correções de língua sem as assinalar e retirei os marcadores [corr. n] e [nota] da versão anterior, já
incorporados. Mantive os [Nn] para o mapa e os blocos [Vn] e [Qn]. As alterações de facto, número ou sentido estão
marcadas com **[EDITOR: …]**.

---

### Título
Quase metade dos artigos da Lei Cristas mantém o texto de 2012. O núcleo caiu. **[EDITOR: era «ainda está em vigor»:
60 dos 64 artigos estão em vigor (só 4 revogados, N10); quase metade são os que mantêm o texto de 2012.]**

### Subtítulo (resumo)
Fomos buscar todas as versões dos artigos da lei das rendas no Código Civil, no RAU e no NRAU, desde 1966. Dos 64
artigos que a Lei Cristas escreveu em 2012, 31 mantêm quase todo o texto, depois de oito anos de governos PS. Mas caíram
o fim do prazo mínimo, as renovações sem mínimo, o despejo com dois meses de rendas em atraso e a passagem das rendas
antigas ao regime novo. A proposta do Governo que está no Parlamento volta a mexer em quase tudo o que caiu.
**[EDITOR: «Lemos … desde 1966» dizia mais do que o método: as leis de 1974 e 1985 não foram lidas. «Caíram os prazos,
as renovações» lia-se ao contrário: o que caiu foram as regras de 2012 (sem prazo mínimo, renovações sem mínimo).]**

- Categoria: Economia · Período dos dados: 1948–2026 · Data: (data de publicação)
- Assinatura: Claude Code, com o modelo Opus 5.5 · edição de João Saro

### Imagem de abertura
- Texto alternativo: Ilustração de uma página de lei com 64 parágrafos: 31 continuam a verde-azulado, 29 foram
  reescritos (a coral) e 4 revogados (a cinzento).
- Legenda: Ilustração: os 64 artigos que a Lei Cristas escreveu em 2012. Os que continuam iguais ou quase estão a
  verde-azulado; os outros foram reescritos ou revogados depois.

### Número-gancho (contador)
**31 de 64**
artigos a que a Lei Cristas deu texto em 2012 mantêm hoje 90% ou mais desse texto. Os outros foram reescritos ou
revogados; os dois que mais mudaram, ambos das rendas antigas (arts. 35.º e 36.º do NRAU), mudaram cinco e quatro vezes.
**[EDITOR: «os das rendas antigas mudaram quatro e cinco vezes» generalizava: são só dois artigos (N75).]**
Fonte: Lei n.º 31/2012 no Diário da República e versões atuais do Código Civil e do NRAU (PGDL). Cálculos nossos.

### Índice
1. O que sobrou da Lei Cristas?
2. O que caiu, regra a regra
3. O prazo que nunca chegou
4. E antes de 2012?
5. O que está no Parlamento
6. E isto mexe contigo porquê?

---

A lei das rendas de 2012 tem nome de ministra. Assunção Cristas preparou-a no governo de Passos Coelho, no tempo da
troika, e durante anos foi a culpada de serviço: em 2018, António Costa acusou-a de ter causado uma «calamidade social»
[N63, N76]. Entre 2015 e 2024 houve oito anos de governos PS [N64] e uma série de leis sobre arrendamento. A ideia que
ficou está num explicador do Observador, de 2024, segundo o qual muitos dos preceitos da Lei Cristas foram revogados
«ao longo dos Governos socialistas» [E1].

Revogados, quantos? Fomos buscar todas as versões de cada artigo da lei das rendas no Código Civil, no RAU e no NRAU,
do Código Civil de 1966 à proposta que o Governo levou ao Parlamento em agosto de 2026 [N65]. Depois comparámos o texto
de 2012 com o de hoje, palavra a palavra. A resposta tem duas partes. Uma surpreende. A outra explica porque é que a
primeira não muda tanto como parece. **[EDITOR: era «letra a letra»; o método compara palavra a palavra (N60).]**

Para não nos perdermos nos artigos, vamos acompanhar três pessoas. São inventadas, mas as regras que lhes aplicamos são
as da lei de cada momento:

- **D. Amélia.** Arrenda a mesma casa em Lisboa desde 1978. Em 2012 tinha 60 anos e uma reforma baixa.
- **Sónia.** Herdou o prédio onde vive a D. Amélia. É senhoria sem o ter escolhido.
- **Tiago.** Vai assinar o primeiro contrato de arrendamento. Ainda não sabe em que ano.

## 1. O que sobrou da Lei Cristas?

A Lei n.º 31/2012 deu texto novo a 64 artigos do Código Civil e do Novo Regime do Arrendamento Urbano (NRAU) [N1]:
reescreveu uns e acrescentou outros, como os 19 do novo procedimento de despejo [N2]. E revogou 15 [N3]. Medida pelo
número de artigos que mexeu, foi a terceira maior revisão do regime desde 1990, só atrás das duas leis que o
reescreveram de raiz [N18, N19, N20]. Catorze anos depois, quanto desse texto ainda está em vigor?

[Q1: GuessQuiz — escolha múltipla (10 / 20 / 30 / 40). Pergunta: «Dos 64 artigos que a Lei Cristas escreveu, quantos
mantêm hoje 90% ou mais do texto de 2012?» Resposta: «São 31: 19 nunca foram mudados por outra lei e 12 mudaram menos de
10% do texto.» [N5, N6, N7]]

[V1: CristasSurvivalChart — gráfico de unidades, 64 quadrados, um por artigo, agrupados pelo estado de hoje. Pergunta:
quanto do texto de 2012 sobrevive? Título: «31 dos 64 artigos da Lei Cristas mantêm pelo menos 90% do texto de 2012».
Descrição: «Dos 64 artigos que a Lei Cristas escreveu, 19 nunca voltaram a ser mudados e 12 mudaram menos de 10%.»
Legenda: «Cada quadrado é um artigo do Código Civil ou do NRAU a que a Lei n.º 31/2012 deu texto novo (não contam as 15
revogações). Comparámos, palavra a palavra, o texto de 2012 publicado no Diário da República com o que está em vigor
hoje. Na primeira linha, o tom cheio marca os artigos que nenhuma lei voltou a mudar e o tom claro os que mudaram menos
de 10%. Uma diferença pequena no texto pode mudar muito uma regra: o art. 1083.º mantém 93% do texto, mas as rendas em
atraso que permitem pôr fim ao contrato passaram de 2 para 3 meses. Por isso o artigo compara também regra a regra.
Passa o rato ou o dedo por um quadrado para ver o artigo; a lista completa está no separador Dados.» [N3, N73, N31]
Fontes: Lei n.º 31/2012, Diário da República, 1.ª série, n.º 157, anexos I e II; texto atual na Procuradoria-Geral
Distrital de Lisboa; cálculos nossos.]

Quase metade [N17]. E quem mexeu no resto? Alguma lei voltou a mudar 45 dos 64 artigos [N11]. Em 18 deles [N12], a
primeira lei a fazê-lo não veio de um governo PS: foi a Lei n.º 79/2014, proposta pelo mesmo Governo PSD/CDS que fizera
a Lei Cristas e publicada em dezembro de 2014 [N67]. **[EDITOR: se o analista acrescentar o número (Correções ao
dossier, 9), juntar: «Onze desses 18, entre eles os das rendas antigas, voltaram a ser mudados depois, por leis de 2017
a 2023.»]** Nos outros 27 [N16], foram leis dos anos dos governos de António Costa. O Mais Habitação (Lei n.º 56/2023)
foi a primeira em 14 [N13], quase todos do procedimento de despejo; a Lei n.º 13/2019 em 9 [N14]; e a Lei n.º 43/2017
em 4 [N15].

Ficaram de pé algumas peças importantes: a regra de que o inquilino só trava um despejo pagando o que deve uma vez em
cada contrato, e no prazo de um mês; o despejo por atrasos repetidos; e as condições para o senhorio pedir a casa para
si ou para os filhos [N24]. **[EDITOR: era «boa parte do esqueleto», o que chocava com o título «O núcleo caiu». E «os
prazos de aviso para não renovar» saiu: o artigo classifica essa regra como «caiu em parte» (N26). Entrou a quarta regra
que ficou (N24).]** O procedimento especial de despejo, que a Lei Cristas criou para despejar sem uma ação em tribunal,
no Balcão Nacional do Arrendamento, também continua, embora o Mais Habitação tenha reescrito boa parte dele em 2023 e
revogado quatro dos seus artigos [N10]. **[EDITOR: era «o despejo sem passar pelo tribunal»; o analista deve confirmar
se o rótulo ainda serve depois de 2023 (Correções ao dossier, 12).]** E ficou o que a Lei Cristas apagou: nenhum dos 14
artigos do regime de 2006 para atualizar as rendas antigas, que ela revogou, voltou [N4].

Então a frase do Observador está certa? Está, mas incompleta [E1]. Contar artigos dá a mesma importância a uma regra de
formulários e a uma regra que decide se alguém fica em casa. Por isso fizemos a segunda conta: regra a regra.

## 2. O que caiu, regra a regra

Escolhemos as 14 regras da Lei Cristas que, a nosso ver, mais mudam a vida de quem arrenda e de quem põe uma casa a
arrendar [N23]. Quatro estão como em 2012 [N24]. Sete caíram [N25] e três caíram em parte [N26]. Antes de veres a lista,
pensa na Sónia: com a Lei Cristas, que regras mudavam para ela e para a D. Amélia? **[EDITOR: acrescentado «a nosso
ver»: a escolha é nossa (dossier, «O que os dados não permitem dizer»).]**

[V2: MechanismCards — cartões filtráveis, um por regra (Todas / Ficou como em 2012 / Caiu / A proposta volta a mexer),
com contagem «n de 14 regras». Pergunta: o que caiu, regra a regra? Título: «A Lei Cristas, regra a regra». Introdução:
«O que dizia a lei antes (NRAU de 2006), o que a Lei Cristas mudou em 2012, o que lhe aconteceu depois e o que faria a
proposta do Governo que está no Parlamento.» Cada cartão: antes (2006), Lei Cristas (2012), depois, proposta do Governo
(com o que faz: repõe a regra de 2012 / volta a mexer, a meio caminho / não mexe / vai além de 2012), artigo. Estado
sempre escrito, não só pela cor. Dados: `lei-cristas-mecanismos.csv`. [N23–N33, N28]]

As nuances estão nos números. O prazo mínimo dos contratos, que a Lei Cristas eliminou, voltou em 2019, mas com 1 ano e
não com os 5 de 2006 [N29]. As renovações voltaram a ter um mínimo de 3 anos [N30]. O senhorio continua a poder recusar a
renovação com os avisos curtos de 2012, mas desde 2019 a primeira recusa só produz efeitos ao fim de 3 anos de contrato
[N33]. A mora, ou seja, as rendas em atraso que permitem pôr fim ao contrato, desceu para 2 meses em 2012 e voltou aos
3 meses em 2017 [N31].

Para a Sónia, a diferença maior está numa linha: a dos contratos anteriores a 1990. A Lei Cristas deu-lhe a
possibilidade de propor à D. Amélia uma renda nova e, ao fim de cinco anos, levar o contrato para o regime novo [N34].
Esse ponto de chegada nunca chegou.

## 3. O prazo que nunca chegou

Em março de 2013, a D. Amélia respondeu à carta da Sónia a dizer que o rendimento do seu agregado familiar estava abaixo
de cinco salários mínimos anuais. Com isso, segundo a Lei Cristas, ficava cinco anos com a renda limitada e só depois o
contrato passava ao regime novo [N34]. Quando é que isso aconteceu?

[V3: TransitionDeadlineChart — linha do tempo, um diploma por linha, com a data da lei e a barra até ao fim do prazo.
Pergunta: quando é que o contrato da D. Amélia passou ao regime novo? Título: «O prazo que nunca chegou: três leis
adiaram a passagem das rendas antigas ao regime novo e a quarta acabou com ela». Descrição: «Cada vez que o prazo se
aproximava, saía uma lei que o empurrava. A última acabou com ele.» Legenda: «Exemplo de uma inquilina fictícia (a D.
Amélia) com contrato anterior a 1990 e rendimentos abaixo de cinco salários mínimos anuais, que respondeu à carta da
senhoria em março de 2013. Ponto preto: data da lei. Barra: até quando ia o período de transição com essa lei. Círculo
vazio: o prazo que estava em vigor quando a lei saiu.» Fontes: NRAU, art. 35.º, nas versões das Leis n.º 31/2012,
43/2017 e 2/2020; Lei n.º 12/2022, art. 228.º; Lei n.º 56/2023, art. 36.º (normas citadas no Acórdão do Tribunal
Constitucional n.º 499/2026). [N34–N40]]

Nunca. No caso dela, a Lei n.º 43/2017 alargou o período para 8 anos, quando faltavam 8 meses para os 5 acabarem
[N35, N37]. A Lei do Orçamento para 2020 alargou-o para 10 anos, quando faltavam 11 meses para os 8 acabarem [N36, N38].
O Orçamento para 2022 suspendeu a contagem quando faltavam 8 meses para o fim dos 10 [N39]. E o Mais Habitação, em
outubro de 2023, decidiu que estes contratos não transitam [N40]. Para inquilinos com 65 anos ou mais, a Lei Cristas já
só permitia a passagem com acordo; em 2023, a renda deles passou também a só subir com o coeficiente anual de
atualização das rendas [N25].

A história ainda não acabou nos tribunais. Em maio de 2026, o Tribunal Constitucional julgou inconstitucional uma leitura
destas normas que permitia aumentar a renda de inquilinos com 65 anos ou mais e rendimentos baixos antes dos 10 anos
prometidos em 2017, por violar a confiança na lei [N66, N35]. Vale para aquele processo e não para todos, mas mostra o
custo de mudar o prazo a meio. Voltamos aos tribunais na parte 2. **[EDITOR: verificado no acórdão (decisão de
27/05/2026; art. 2.º da Constituição, proteção da confiança). «65 anos», «rendimentos baixos» e «confiança» têm de
entrar no dossier, em N66.]**

## 4. E antes de 2012?

A D. Amélia assinou o contrato em 1978, em pleno congelamento. Há quem atribua a Salazar o congelamento das rendas
[E2]. A história é mais comprida. A 1.ª República congelou-as e deixou-as subir só de dez em dez anos [N72]. A Lei n.º
2030, de 1948, já no Estado Novo, descongelou-as no resto do país e manteve-as presas só em Lisboa e no Porto. Foi o
Decreto-Lei n.º 445/74, de setembro de 1974, que estendeu o congelamento a todo o país, e só a Lei n.º 46/85 passou a
atualizar todos os anos todas as rendas de habitação [E2]. **[EDITOR: era «só a Lei n.º 46/85 voltou a permitir aumentos
anuais»; a renda condicionada já tinha coeficientes anuais desde 1982 (F12). A Lei n.º 46/85 precisa de um ID no
dossier.]**

O mesmo decreto de 1974 obrigava os donos de casas vazias a arrendá-las no prazo de 120 dias [N68]. A ideia regressou em
2023, no Mais Habitação, como arrendamento forçado de casas devolutas. A norma foi revogada em julho de 2024 pelo
Decreto-Lei n.º 43/2024, e não encontrámos um número oficial de casos em que tenha sido aplicada [N69].

[Q2: GuessQuiz — escolha múltipla. Pergunta: «Descontada a inflação, em que período caíram mais as rendas pagas pelos
inquilinos?» Opções: «Depois do 25 de Abril (1976–1985)» / «Na crise e na troika (2008–2014)» / «Com a Lei Cristas
(2012–2019)». Resposta: «Foi a seguir ao 25 de Abril. Entre 1976 e 1985, com as rendas antigas congeladas e a inflação
acima de 20% em seis desses anos, as rendas das casas arrendadas caíram 62% em termos reais. Entre 2012 e 2019, com a
Lei Cristas em vigor, subiram 11%.» [N45, N51, N49, N77]]

[V4: RealRentChart — linha da renda real 1948–2025, com as leis marcadas e a linha a tracejado antes de 1976. Pergunta:
como andaram as rendas, descontada a inflação? Título: «Entre 1976 e 1985, as rendas perderam 62% do valor real. Em 2025
ainda estavam abaixo do nível de 1976». Descrição: «Em 1973, a renda real estava em 155 (2025 = 100). Em 1985, em 53:
menos 62% do que em 1976. Em 2025, em 100.» Legenda: «Renda real = índice de preços das rendas efetivamente pagas pela
habitação ÷ índice de preços no consumidor total, 2025 = 100. Mede quanto subiu o preço de arrendar as casas já
arrendadas (contratos antigos e novos) face aos outros preços; não é a renda de quem procura casa hoje. Antes de 1976, o
INE usa outra base, que segundo o Banco de Portugal ainda não era representativa do continente: a linha fica a tracejado.
De 1979 a 1983 as rendas sobem exatamente 6,7% por ano, o que sugere valores estimados.» Fonte: INE, IPC base 2025
(indicador 0014641). [N41–N50] **[EDITOR: (1) era «De 1978 a 1983»: de 1978 para 1979 a subida é 6,3% (INE). (2)
«Segundo o Banco de Portugal» só fica se o dossier tiver a ligação. Se não tiver: «Antes de 1976, o INE usa outra base,
de cobertura que não documenta: a linha fica a tracejado.»]**]

A linha mede a renda das casas já arrendadas, contratos antigos incluídos, comparada com os outros preços. Antes de
1976, o índice tem uma base mais antiga, que segundo o Banco de Portugal ainda não representava o continente **[EDITOR:
mesma condição do V4]**. Por isso tratamo-la como tendência: mostra rendas a subirem mais do que os preços até ao pico
de 1973, ano em que a renda real estava em 155 (2025 = 100) [N42]. Depois do congelamento, a queda é clara mesmo
contando só a partir de 1976: de 141 em 1976 para 53 em 1985 [N43, N44].

Com a Lei n.º 46/85 e o Regime do Arrendamento Urbano de 1990 (RAU), as rendas recuperaram até meados dos anos 90 [N78].
Depois andaram devagar: com o NRAU, de 84 em 2006 para 86 em 2011 [N47, N48]; com a Lei Cristas em vigor, mais 11% entre
2012 e 2019 [N49]. O índice não mostra se foi por causa das leis. Em 2025 estavam em 100, abaixo do nível de 1976 [N50,
N43]. Quem procura casa hoje enfrenta outra realidade, a das rendas dos contratos novos, que já mostrámos noutro artigo.
**[EDITOR: acrescentada a frase sobre a causalidade, que vem do dossier («O que os dados não permitem dizer»).]**

Entre leis grandes e pequenas, o regime mudou muitas vezes desde que a D. Amélia assinou o contrato.

[V5: LawChurnChart — barras por ano com as versões de artigos escritas por cada diploma, de 1990 a 2023, com etiquetas no
RAU, no NRAU, na Lei Cristas, na Lei n.º 79/2014 e no Mais Habitação. Pergunta: quantas vezes mudou a lei? Título:
«Duas leis reescreveram o regime de raiz. A Lei Cristas foi a maior revisão desde então». Descrição: «De 1990 a 2023, 25
diplomas, retificações incluídas, escreveram 657 versões de artigos. A Lei Cristas foi a terceira maior mexida.» Legenda:
«Versões de artigos escritas por cada diploma no Código Civil (arts. 1022.º a 1120.º), no RAU e no NRAU: textos novos,
reescritos e revogados. Diplomas do mesmo ano empilhados. O texto original do Código Civil de 1966 é o ponto de partida e
não conta. Antes de 1990, as grandes leis das rendas eram diplomas avulsos, fora destes três textos, por isso a contagem
começa no RAU.» Fonte: versões dos artigos na Procuradoria-Geral Distrital de Lisboa; cálculos nossos. [N18–N21]]

O RAU, em 1990, e o NRAU, em 2006, reescreveram o regime de raiz [N19, N20]. A Lei Cristas, com 79 versões de artigos
[N18], foi a maior revisão desde então. Mas o gráfico mostra outra coisa: entre as leis grandes há uma chuva de mudanças
pequenas, onze diplomas entre 2017 e 2023 (dois deles retificações), e só 2021 ficou sem nenhum [N22]. **[EDITOR: era
«leis pequenas, onze»: dois dos onze são retificações, não leis.]**

## 5. O que está no Parlamento

A 12 de agosto de 2026, o Governo de Luís Montenegro entregou na Assembleia da República a Proposta de Lei n.º 103/XVII,
que pede autorização para o Governo mudar o NRAU, o Código Civil e o Código de Processo Civil por decreto-lei. Foi
aprovada na generalidade, a primeira votação, a 30 de setembro, com os votos a favor do PSD, da IL e do CDS-PP, a
abstenção do Chega e os votos contra do PS, do Livre, do PCP, do BE, do PAN e do JPP [N65]. Está agora em discussão na
especialidade, artigo a artigo, e ainda pode mudar. Nada disto está em vigor. **[EDITOR: o Código de Processo Civil tem
de entrar no dossier (N65). Reconfirmar o estado da proposta na data de publicação.]**

Das 10 regras da Lei Cristas que caíram, no todo ou em parte [N27], a proposta volta a mexer em 8 [N28]. Repõe a mora de
2 meses, as renovações sem mínimo e a recusa da renovação sem a regra dos 3 anos. Encurta de 5 para 3 anos o aviso com
que o senhorio pode pôr fim, sem motivo, a um contrato sem prazo [N31, N30, N33, N32]. E acaba com os limites à caução e,
com exceções, com o limite de 2% à renda inicial das casas que estiveram arrendadas nos cinco anos anteriores, duas regras
posteriores à Lei Cristas [N70, N71]. **[EDITOR: era «acaba com o limite de 2% nas rendas dos novos contratos». O limite
só vale para casas já arrendadas nos 5 anos anteriores (N70) e, segundo a Lusa (F18), a proposta mantém exceções para
inquilinos com 65 anos ou mais e com deficiência. O analista confirma no texto da PL; se não houver exceções, tira-se
«com exceções».]**

E a D. Amélia? Hoje tem 74 anos. Segundo o texto da proposta, um inquilino de um contrato anterior a 1990 com 65 anos ou
mais continua a não passar ao regime novo sem dar o seu acordo, e com rendimentos baixos a renda continua a só subir com
o coeficiente anual [N28]. Para ela, quase nada muda. Quem a proposta mais apanha são os inquilinos de contratos antigos
com menos de 65 anos e rendimentos baixos: passam ao regime novo com um contrato de cinco anos e a mesma renda [N28].
**[EDITOR: (1) saiu «atualizada pelo coeficiente», que não está no dossier; volta se o analista o confirmar. (2) «Quem a
proposta apanha» → «Quem a proposta mais apanha»: segundo o CSV, os inquilinos com 65 anos ou mais sem rendimentos baixos
também podem ver a renda subir até 1/15 do valor patrimonial. Se o autor quiser dizê-lo: «E os inquilinos com 65 anos ou
mais sem rendimentos baixos podem ver a renda subir até 1/15 do valor patrimonial».]** E, quando um inquilino antigo
morre, o contrato passa ao regime novo se o cônjuge que fica tiver menos de 65 anos [N28]. **[EDITOR: fora do dossier.
A linha «morte» do CSV é sobre o art. 1106.º. Só fica se o analista a confirmar no texto da PL; caso contrário, cortar a
frase.]**

## 6. E isto mexe contigo porquê?

Porque as regras de um contrato dependem do dia em que é assinado. O Tiago ainda não escolheu o ano. Escolhe tu e vê o
que muda.

[V6: NewContractRules — seletor de data (Em 2006 / Em 2013 / Em 2019 / Hoje / Com a proposta do Governo) e 7 regras, com
as diferentes de hoje marcadas por texto («diferente de hoje»). Pergunta: «Se assinasses hoje o contrato do Tiago, que
regras terias? E noutros anos?» Resumo dinâmico: «n das 7 regras eram (seriam) diferentes das de hoje» (7 / 7 / 3 / 6)
[N74]. Nota: «Regras para um contrato novo de habitação permanente com prazo, no momento em que é assinado. Algumas a lei
impõe (as rendas em atraso que permitem pôr fim ao contrato, o despejo, a caução, o limite à renda inicial); outras só se
aplicam quando o contrato não diz outra coisa (a renovação, por exemplo). Contratos antigos e mudanças a meio do contrato
seguem regras de transição próprias. A proposta do Governo ainda pode mudar no Parlamento.» Fontes: Código Civil, arts.
1076.º, 1083.º, 1095.º a 1097.º, nas versões de cada data; NRAU, arts. 15.º e seguintes; Lei n.º 56/2023, art. 34.º;
Proposta de Lei n.º 103/XVII. **[EDITOR: era «Regras supletivas»: a mora, o despejo, a caução e o limite da renda inicial
são imperativos.]**]

### Continua na parte 2
A lei promete despejos rápidos desde 2012. Quanto tempo demoram, de facto? Na parte 2 vamos aos tribunais e ao balcão
dos despejos, e vamos ler milhares de acórdãos para ver sobre o que litigam senhorios e inquilinos. Na parte 3, as
rendas antigas: quantos contratos como o da D. Amélia ainda existem e quanto pagam.

### Em resumo
- Dos 64 artigos que a Lei Cristas escreveu em 2012, 31 mantêm 90% ou mais do texto [N1, N5]. Alguma lei voltou a mudar
  45 deles: em 18, a primeira foi uma lei do mesmo Governo PSD/CDS, em 2014; em 27, leis dos anos dos governos de António
  Costa [N11, N12, N16, N67]. **[EDITOR: faltava o 45 (18 + 27 não cabia nos 33 que sobram dos 31), e «leis dos governos»
  dizia mais do que o dossier.]**
- Ficou o procedimento especial de despejo e caíram, no todo ou em parte, 10 das 14 regras que mais pesam: o fim do
  prazo mínimo, as renovações sem mínimo, a mora de dois meses e a passagem das rendas antigas ao regime novo, adiada três
  vezes e abandonada em 2023 [N27, N23, N40]. **[EDITOR: era «caíram … prazos mínimos, renovações»: o prazo mínimo
  voltou; o que caiu foi o fim dele.]**
- A proposta do Governo que está no Parlamento volta a mexer em 8 dessas 10 regras. Não está em vigor e ainda pode mudar
  [N28, N65].

Nota para o separador Método: «Como comparámos o texto de cada versão dos artigos, que regras escolhemos e porquê, e os
limites do índice das rendas.»

### Fontes
A lista da secção 9 do dossier (F1–F22). Face à página atual, acrescentar: F19 (Observador, 2014: proposta do Governo
PSD/CDS), F20 (posse dos XXI e XXIV Governos: oito anos de governos PS), F21 (Sarsfield Cabral, Renascença, 2016: quem
atribui o congelamento a Salazar) e F22 (Declaração de Retificação n.º 59-A/2012). **[EDITOR: acrescentar a fonte do
Banco de Portugal, se for encontrada, e o texto da PL usado para as regras da secção 5.]**

Nota final: «Leis e dados consultados a 14 de novembro de 2026; fontes reconferidas a 21 de novembro de 2026.»
(Atualizar se a publicação for mais tarde e reconfirmar o estado da PL 103/XVII.) Segue-se o parágrafo sobre a autoria
por IA e a revisão do editor, como na página.

---

## Separador Dados

Tabelas com separadores (sete; a sétima é nova):
1. **Artigos da Lei Cristas** — «Os 64 artigos do Código Civil e do NRAU a que a Lei n.º 31/2012 deu texto novo:
   semelhança, palavra a palavra, entre o texto de 2012 (Diário da República) e o de hoje, e as leis que o mudaram depois.»
2. **Regras, 2006–2026** — «As 14 regras da Lei Cristas: antes (NRAU de 2006), em 2012, depois, hoje e na Proposta de Lei
   n.º 103/XVII (em discussão).»
3. **Linha do tempo** — «Os diplomas da linha do tempo, de 1948 a 2026.» (Com a coluna «Fonte», própria de cada linha.)
4. **Versões por diploma** — «Versões de artigos escritas por cada diploma no Código Civil (arts. 1022.º–1120.º), no RAU
   e no NRAU, desde 1990, retificações incluídas.»
5. **Renda real** — «IPC total, IPC das rendas efetivamente pagas pela habitação e renda real (rendas ÷ total), 2025 =
   100. Antes de 1976, uma base anterior, que ainda não era representativa do continente.» **[EDITOR: mesma condição
   do V4 quanto à fonte.]**
6. **Coeficientes** — «Coeficientes anuais de atualização das rendas e diploma que os fixou. Até 1991, valores separados
   para renda condicionada e não habitacional e, a partir de 1986, também para renda livre.» **[EDITOR: o CSV só tem renda
   livre a partir de 1986.]**
7. **Revogados em 2012 (nova)** — «Os 15 artigos inteiros que a Lei n.º 31/2012 revogou (art. 13.º) e se uma lei
   posterior os repôs.» [N3, N4]

Downloads (sete; o último é novo): Lei Cristas: os 64 artigos e o estado de cada um hoje · Lei Cristas: 14 regras, de
2006 à proposta de 2026 · Versões de artigos escritas por cada diploma, 1990–2023 · Renda real (IPC das rendas e IPC
total), 1948–2025 · Coeficientes de atualização das rendas, 1982–2027 · Diplomas da linha do tempo, 1948–2026 · **Lei
Cristas: os 15 artigos revogados em 2012 (`lei-cristas-revogacoes.csv`)**.

Texto: «Cada linha dos CSV tem a fonte indicada. O texto de todas as versões de todos os artigos está no repositório do
site, em data/lei-das-rendas/artigos.json. Leis e dados consultados a 14 de novembro de 2026.»

---

## Separador Método — «Como fizemos isto»

- **Todas as versões de cada artigo.** A Procuradoria-Geral Distrital de Lisboa (PGDL) publica o texto consolidado de
  cada lei e, para cada artigo, a lista dos diplomas que o alteraram e o texto de cada versão anterior. Descarregámos
  assim os artigos 1022.º a 1120.º do Código Civil (locação e arrendamento urbano), as 11 versões do Regime do
  Arrendamento Urbano de 1990 (RAU), o Novo Regime do Arrendamento Urbano (NRAU, Lei n.º 6/2006), a Lei n.º 56/2023
  (Mais Habitação) e o regime das obras em prédios arrendados (Decreto-Lei n.º 157/2006). Ao todo, 437 artigos e todas
  as suas versões [N56, N62]. O script está no repositório do site (scripts/fetch-legislacao-arrendamento.py) e o texto
  completo em data/lei-das-rendas/artigos.json.
- **Não é o Diário da República.** O site do Diário da República só mostra os textos com JavaScript, o que impede uma
  descarga automática do texto consolidado. Para a Lei n.º 31/2012 fomos ao PDF oficial e verificámos que a PGDL não
  guarda a versão de 2012 de 21 dos artigos que ela escreveu, 16 deles do procedimento de despejo [N58], e lhe atribui
  um artigo que ela não alterou (o art. 21.º do NRAU). Para os outros diplomas, usamos a PGDL tal como está; conferimos as
  normas centrais do artigo com o texto da Proposta de Lei n.º 103/XVII publicado pela Assembleia da República e com as
  normas citadas pelo Tribunal Constitucional no Acórdão n.º 499/2026.
- **O que sobrou da Lei Cristas.** A Lei n.º 31/2012 lista nos seus artigos 2.º, 4.º e 5.º os artigos do Código Civil e
  do NRAU que alterou ou acrescentou (64) e republica em anexo os dois textos na redação de 2012 [N1]. Extraímos o PDF do
  Diário da República coluna a coluna (scripts/pdf-columns.swift) e comparámos o texto de 2012 de cada artigo com o que
  está em vigor hoje, palavra a palavra, sem pontuação nem hifenização, com o algoritmo de semelhança de sequências da
  biblioteca padrão do Python (difflib). «Igual ou quase»: 90% ou mais em comum. «Alterado»: 50% a 90%. «Muito
  alterado»: menos de 50% [N60]. Nos 43 artigos em que a PGDL guarda a versão de 2012, comparamos esse texto com as
  versões seguintes e qualquer diferença conta como alteração; o PDF e a PGDL coincidem nesses artigos entre 93,5% e 100%
  (mediana de 100%) [N57, N59], diferenças que atribuímos à composição do texto e à retificação de outubro de 2012
  (Declaração de Retificação n.º 59-A/2012) [N79]. Nos outros 21, só temos o PDF, e por isso uma versão posterior só
  conta como alteração se ficar abaixo de 97% de semelhança [N58, N60]. Com esse limiar de 97% para todos os artigos,
  os 31 de 64 iguais ou quase não mudam; muda a lei a que atribuímos a primeira alteração: a Lei n.º 79/2014 passa de 18
  para 15 artigos e as leis de 2017 a 2023 passam de 27 para 28 [N61]. **[EDITOR: era «o resultado quase não muda»; o 18
  do texto é sensível ao limiar e o leitor deve sabê-lo.]** A medida é mecânica e tem um limite que convém repetir:
  trocar «dois» por «três» meses quase não muda o texto e muda muito a regra. Por isso o artigo não se fica por aqui.
- **Regra a regra.** Escolhemos 14 regras da Lei Cristas que decidem quanto tempo dura um contrato, como acaba, quando há
  despejo, o que acontece às rendas antigas e a quem passa a casa quando o inquilino morre [N23]. A escolha é nossa: a
  tabela completa, com o artigo de cada regra e o texto antes e depois, está no separador «Dados» e no CSV. Classificámos
  cada regra como «ficou como em 2012» (4), «caiu» (7) ou «caiu em parte» (3) [N24, N25, N26]. «Caiu em parte» quer
  dizer que a regra de hoje fica entre a de 2006 e a de 2012, ou que só mudou um dos seus elementos. Para a proposta do
  Governo, usámos o texto da autorização legislativa e o anteprojeto de decreto-lei que a acompanha, entregues no
  Parlamento a 12 de agosto de 2026 [N65]. O texto final pode ser diferente.
- **Quantas vezes mudou a lei.** Contámos as versões de artigos escritas por cada diploma no Código Civil, no RAU e no
  NRAU desde 1990: textos novos, reescritos e revogados, incluindo retificações. O Código Civil de 1966 é o ponto de
  partida e não conta. Antes de 1990, as grandes leis das rendas (1974, 1985) eram diplomas avulsos que não estão nestes
  três textos, por isso não as comparamos com as outras. A revogação do RAU inteiro em 2006 conta como uma versão por
  artigo. Para a Lei n.º 31/2012, corrigimos as falhas da PGDL com o texto oficial: as versões que a PGDL atribui à Lei
  n.º 79/2014 mas que são iguais ao texto de 2012 contam para a Lei Cristas.
- **Renda real.** Dividimos o índice de preços das «rendas efetivamente pagas pela habitação» pelo índice de preços no
  consumidor total, os dois do INE em base 2025 (indicador 0014641), e pusemos 2025 = 100. O índice das rendas acompanha
  o preço das casas já arrendadas, com contratos antigos e novos; não é a renda de quem procura casa. O INE liga várias
  bases (1948, 1976, 1983, 1991, 1997, 2002, 2008, 2012 e 2025). **[EDITOR: lista de bases fora do dossier; o analista
  acrescenta-a com fonte, ou corta-se a frase.]** Antes de 1976, a base é outra: o Banco de Portugal situa em 1976 o
  primeiro índice representativo do continente **[EDITOR: só com a ligação no dossier; se não houver: «o ficheiro do INE
  não documenta a cobertura dessa base»]**. Por isso tratamos os anos anteriores como tendência e calculamos as quedas a
  partir de 1976. De 1979 a 1983, o índice das rendas sobe exatamente 6,7% por ano, o que sugere valores estimados pelo
  INE. **[EDITOR: era «De 1978 a 1983»; de 1978 para 1979 a subida é 6,3%.]**
- **O prazo da D. Amélia.** A D. Amélia é inventada. Supusemos que respondeu à carta da senhoria em março de 2013 e que
  invocou rendimentos do agregado abaixo de cinco retribuições mínimas anuais, com menos de 65 anos (NRAU, art. 35.º). Os
  prazos seguem as versões do art. 35.º das Leis n.º 31/2012 (5 anos), 43/2017 (8 anos) e 2/2020 (10 anos) [N34–N36]. A
  suspensão de 2022 (Lei n.º 12/2022, art. 228.º) dependia da publicação de um relatório, por isso não a convertemos numa
  data. **[EDITOR: «dependia da publicação de um relatório» não está no dossier; o analista acrescenta-o a partir da
  transcrição do art. 228.º no Acórdão n.º 499/2026.]** Para quem respondeu noutra data, as datas mudam, mas a sequência
  de leis é a mesma.
- **Antes de 1990.** Para 1910–1985 usámos fontes académicas e institucionais que citam os artigos: o manual de
  Francisco Pereira Coelho, o artigo de Carlos Nunes Silva na Análise Social e um relatório do Provedor de Justiça. Não
  lemos esses diplomas no Diário da República.
- **O que fica para as próximas partes.** A duração dos despejos nos tribunais e no balcão, e o mapa da jurisprudência
  (parte 2); quantos contratos anteriores a 1990 existem e quanto pagam (parte 3). Este artigo não é aconselhamento
  jurídico: as regras de transição entre leis e a aplicação a contratos em curso têm muitas exceções.

---

## 7. Fontes consultadas

Consultadas a 21 de novembro de 2026.

**Abertas e usadas na verificação**
- F10 — Tribunal Constitucional, Acórdão n.º 499/2026 (3.ª Secção, proc. 464/2025): decisão e data («Lisboa, 27 de maio
  de 2026»). https://www.tribunalconstitucional.pt/tc/acordaos/20260499.html
- F11 — INE, IPC base 2025, anual, indicador 0014641, séries T e 04.1 (Portugal e Continente), pela API JSON
  (`pindica.jsp?op=2&varcd=0014641`). Valores conferidos de 1973, 1976–1980, 1983, 1985, 2006, 2012, 2019 e 2025.
  Última atualização do indicador: 2026-02-11. https://www.ine.pt/xurl/indx/0014641/PT
- F12 — Portal da Habitação (IHRU), Coeficientes de atualização de rendas (1982–1986; 2023, 2024, 2026, 2027).
  https://www.portaldahabitacao.pt/coeficientes-de-atualizacao-de-rendas
- F16 — Observador, «Como Cavaco, Costa e Cristas foram moldando a lei das rendas…» (19/02/2024, data nos metadados).
  https://observador.pt/especiais/como-cavaco-costa-e-cristas-foram-moldando-a-lei-das-rendas-ate-se-chegar-ao-mais-habitacao/
- F18 — Lisboa para Pessoas (com Lusa), «Nova lei do arrendamento: o que pode mudar?» (07/10/2026).
  https://lisboaparapessoas.pt/2026/10/07/nova-lei-arrendamento-habitacao/
- F19 — Observador, «O que muda na lei das rendas» (02/10/2014). https://observador.pt/2014/10/02/o-que-muda-na-lei-das-rendas/
- F20 — Governo: posse do XXI Governo (26/11/2015) e do XXIV Governo (02/04/2024).
  https://portugal.gov.pt/gc21/comunicacao/intervencoes/20151126-pm-posse ·
  https://portugal.gov.pt/en/gc24/communication/news/luis-montenegros-government-took-office
- F8 — Decreto-Lei n.º 43/2024, de 2 de julho, art. 3.º (norma revogatória do art. 108.º-C do RJUE).
  https://info.portaldasfinancas.gov.pt/pt/informacao_fiscal/legislacao/diplomas_legislativos/Documents/Decreto_Lei_43_2024.pdf
- F2 — PGDL, NRAU (lido em parte: 15.º-L, 15.º-N e 15.º-O revogados; lista de diplomas que alteraram o NRAU).
  https://www.pgdlisboa.pt/leis/lei_mostra_articulado.php?nid=691&tabela=leis

**Secundárias (só como indício; não substituem a F9)**
- Diário de Notícias, «Proposta de lei prevê atualização de rendas antigas em caso de morte do titular do contrato»
  (13/08/2026). https://www.dn.pt/política/proposta-de-lei-prev-atualizao-de-rendas-antigas-em-caso-de-morte-do-titular-do-contrato
- Lexpoint, «Proposta de Lei 103/XVII/1 [Governo], de 12.08.2026» (só título e data; conteúdo pago).
  https://lexpoint.pt/conteudos/1210/147990/outros-documentos/proposta-de-lei-103xvii1-governo-de-12082026
- Resultados de pesquisa (KPMG, Lexpoint): autorização legislativa para o NRAU, o CC, o CPC e o regime de obras.
  https://kpmg.com/pt/pt/insights/law-updates/alteracoes-propostas-ao-regime-do-arrendamento-urbano.html

**Tentadas sem sucesso**
- F9 — Assembleia da República, PL 103/XVII: a página não respondeu em duas tentativas (timeout).
  https://www.parlamento.pt/ActividadeParlamentar/Paginas/DetalheIniciativa.aspx?BID=377135
- F6 — Lei n.º 31/2012 (PDF do DR): PDF cifrado, não se lê automaticamente. Contagens conferidas pelos CSV.
- F13 — Pereira Coelho (PDF digitalizado, sem texto); F14 — Nunes Silva (só o resumo; PDF em
  https://revistas.rcaap.pt/analisesocial/article/view/40404/27952); F15 — Provedor de Justiça (PDF ilegível
  automaticamente).
- F17 e F21 — Renascença: HTTP 403.
- F22 — Diário da República: página vazia sem JavaScript.
- Banco de Portugal, sobre o IPC de 1976: pesquisa sem resultado conclusivo. As *Séries Longas para a Economia
  Portuguesa* (2020) são uma pista: https://bpstat.bportugal.pt/api/media/files/conteudo/1498/SLEP2020.pdf

**Dados do repositório recontados**
`lei-cristas-artigos.csv`, `lei-cristas-revogacoes.csv`, `lei-cristas-mecanismos.csv`,
`versoes-de-artigos-por-diploma.csv`, `renda-real-1948-2025.csv`, `coeficientes-atualizacao-rendas-1982-2027.csv` e
`diplomas-1948-2026.csv`, em `apps/web/public/data/lei-das-rendas/`.
