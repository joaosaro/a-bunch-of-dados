# Revisão 3: lei-das-rendas-despejos (parte 2)

Etapa 3, volta parcial: só o que mudou desde `revisao-2.md`, em `rascunho.md` v3, `dossier.md`, `mapa-numeros.md`, `scripts/build-lei-das-rendas-despejos.py` e `balcao-despejo-duracao.csv`. Data: 2026-11-23. Revisão independente.

Como conferi: (a) rascunho vs dossier; (b) dossier vs CSV, com contas minhas em Python (`procedimento-despejo-fase-judicial-2013-2025.csv`, `balcao-despejo-indicadores-2014-2025.csv`, `balcao-despejo-motivos-2014-2025.csv`, `acoes-despejo-duracao-media-1993-2025.csv`); (c) fontes que reabri nesta volta: DN de 29/09/2026 (lido hoje) e `data/lei-das-rendas/artigos.json` (Código Civil, art. 1083.º; NRAU, arts. 15.º-E, 15.º-EA e 15.º-L, todas as versões); a página da parte 1 (`publicacoes/lei-das-rendas/page.tsx`). O relatório da DGAJ de 2018 (N19, N17) não consegui abrir (PDF binário, sem ferramenta de extração nesta sessão): confio nas voltas anteriores.

## 1. Veredito: **Publicar com correções** (1 bloqueante, 5 recomendações, 1 correção ao dossier)

Todos os números novos batem com os CSV e com o script, e as explicações de «Correções não aplicadas» estão certas. O que falha é a leitura de um deles: as passagens novas do §2 (R1 da revisão 2) escrevem que, em 2014–2017, «os processos que chegavam a tribunal foram 9% a 14% dos pedidos» e que só «com o novo balcão» os casos sem oposição «passam por um juiz». Pelos próprios CSV e pela lei, isso é inexato: no balcão antigo já havia um segundo grupo de processos em tribunal (autorização judicial de entrada, art. 15.º-L), de 16% a 22% dos pedidos. «Minoria» continua verdadeiro, mas o número e a novidade não. A correção é de duas frases (B1).

## 2. Bloqueante

**B1 (rascunho + dossier). «Os processos que chegavam a tribunal foram 9% a 14%» e «com o novo balcão… também os casos sem oposição passam por um juiz».**

Factos (conferidos):
- 9% a 14% são só os processos «BNA: ação especial de despejo (oposições e incidentes)»: 601, 542, 380, 386 sobre 4 166, 4 589, 4 361, 4 051 pedidos = 14,4 · 11,8 · 8,7 · 9,5%. Confere.
- Mas o mesmo CSV tem, para o BNA, a espécie «outros procedimentos (autorização de entrada, diferimento, …)»: 657, 762, 943, 711 processos entrados em 2014–2017 = 15,8 · 16,6 · 21,6 · 17,6% dos pedidos. Somados à ação especial, os processos em tribunal foram 30,2 · 28,4 · 30,3 · 27,1% dos pedidos. Continua a ser uma minoria, mas o dobro ou o triplo de «9% a 14%».
- A lei confirma: o art. 15.º-L do NRAU (versão da Lei 79/2014; `artigos.json`) dizia que, se o inquilino não desocupasse «de livre vontade» e o procedimento não tivesse sido distribuído a juiz, o agente de execução pedia ao tribunal a autorização de entrada imediata no domicílio. A Lei 56/2023 revogou esse artigo e criou o 15.º-EA, em que o processo sem oposição é «imediatamente concluso ao juiz». O que mudou foi que o juiz passou a decidir sempre, não que passou a intervir.
- O CSV de leis do próprio artigo diz o mesmo («a autorização autónoma do 15.º-L é revogada»).

Onde está o problema:
1. §2: «com os incidentes, os processos que chegavam a tribunal foram 9% a 14% dos pedidos, na altura uma minoria. Com o novo balcão, como veremos, também os casos sem oposição passam por um juiz.» (e `page.tsx`, linhas 315–316).
2. §4 (`page.tsx`, linha 464): «Com o BAS, o caso sem oposição passou a ir a um juiz…».
3. Método, «Fase judicial ≠ despejo completo»: «entraram em tribunal processos em número igual a 9% a 14% dos pedidos… Com o BAS, também os casos sem oposição vão a um juiz».
4. Dossier, N10 e ressalva «Fase judicial»: «com o BAS… o caso sem oposição também vai ao juiz».
5. Subtítulo, legenda de V2 e Resumo: «os processos que o balcão envia a tribunal» sem dizer que é só a ação especial.

Texto de substituição:
- §2: «Atenção à escala: em 2014–2017, 7% a 8% dos pedidos tiveram oposição; com os incidentes, os processos de ação especial que o balcão enviava a tribunal foram 9% a 14% dos pedidos, na altura uma minoria. Com o novo balcão, o juiz decide sempre a entrada na casa quando não há oposição; no balcão antigo, só era chamado se o inquilino não saísse de livre vontade.»
- §4: «Com o BAS, o caso sem oposição passou a ir sempre a um juiz (antes, só se o inquilino não saísse de livre vontade), por isso as «desocupações» de agora e os «títulos» de antes podem não medir a mesma coisa.»
- Método: «…com os incidentes, entraram em tribunal processos de ação especial em número igual a 9% a 14% dos pedidos; em 2025, 27% dos pedidos do ano, mas não são a mesma coorte. Fora destes processos, o BNA tinha outros em tribunal, sobretudo autorizações de entrada na casa (16% a 22% dos pedidos em 2014–2017), que não medimos. Com o BAS, todos os casos sem oposição vão a um juiz, que decide a entrada na casa; no BNA, isso só acontecia se o inquilino não saísse de livre vontade.»
- Subtítulo: «Nas oposições e incidentes que o balcão envia a tribunal, na maioria dos anos mais de metade acaba em 3 meses…».
- Legenda de V2 e Resumo: trocar «processos que o balcão manda a tribunal (oposições e incidentes)» por «processos de ação especial (oposições e incidentes) que o balcão manda a tribunal».
- Dossier: ver «Correções ao dossier», ponto 1.

## 3. Recomendações

Categoria entre parênteses. ★ = pequena, convém fazer antes de publicar.

**R1 ★ (rascunho + dossier + script). Os 293 dias: «o levantamento de onde vem cobre desde 2013».** O DN (lido hoje) confirma tudo o que o rascunho diz sobre a definição («a duração média entre a entrada do pedido de despejo no BAS e o Termo de Desocupação do Locado», «ou outro motivo de extinção do procedimento») e que não dá período. Mas o «2013» vem de outra frase do mesmo artigo («38.834 despejos… desde a criação do BNA, em janeiro de 2013, até 17 de julho»); o DN não diz que a média de 293 dias vem desse conjunto. O rascunho escreve-o como facto («o levantamento de onde vem cobre desde 2013»), tal como o CSV («o levantamento do IGFEJ cobre 2013 a 17/07/2026») e o dossier. Proposta para o §1: «O DN, que publicou o número, fala do novo balcão e não diz a que anos se refere a média nem se conta os pedidos recusados; o mesmo artigo conta registos desde 2013, mas não diz que a média os cubra.» No CSV e no script (linha 183), «período»: «não explicitado (o mesmo artigo do DN conta registos de 2013 a 17/07/2026)». No dossier, N32 e fio B: trocar «o levantamento de onde vem cobre» por «o mesmo artigo conta registos de». Nota para o dossier: se a média for só do BAS (desde fevereiro de 2024), só pode contar procedimentos já extintos, o que a puxa para baixo; dizê-lo ao lado de «seriam mais relevantes para quem pede hoje».

**R2 (rascunho). «Como contámos na parte 1».** Confirmei a página da parte 1: a âncora `#agora` existe e a secção descreve a PL 103/XVII e o acordo PSD–Chega. Mas a página não cita «rápido e eficaz» (diz só que o PSD promete, nos despejos, «distinguir quem não paga, repetidamente e de propósito, de quem não consegue pagar»; a expressão está no dossier da parte 1, N89, de fontes do Observador/RTP) e não diz em texto que a proposta «volta a simplificar o procedimento» (só a tabela de dados da parte 1 tem «Mantido e simplificado»). Quem seguir a ligação não encontra a citação. Proposta: «o acordo entre o PSD e o Chega fala em despejo «rápido e eficaz» (Observador, 1 de outubro de 2026) e a proposta de lei do Governo que está no Parlamento volta a simplificar o procedimento, como contámos na parte 1». Ou então acrescentar a citação à parte 1. Em qualquer caso, pôr o Observador e a RTP na lista de fontes desta parte (já se diz que se cita a parte 1 «com as fontes de lá»; a citação entre aspas deve ter fonte própria).

**R3 (língua/rascunho). «Mas, comparados com a promessa de uma desocupação «célere», nenhum dos dois é rápido».** Está bem escrita e liga bem à frase anterior. Duas notas. (i) É opinião do autor sobre uma referência sem número («célere»); o §7 marca as opiniões com «a nosso ver», e esta pode levar o mesmo marcador: «Mas, a nosso ver, comparados com…». (ii) Convém que a frase fique claramente do lado dos dois números do §1 (293 dias; 12 meses): a seguir o texto mostra 2,7 a 4,0 meses sem oposição (2014–2017) e 96% das autorizações do BAS em 3 meses ou menos, e o leitor pode achar que se contradiz. Proposta: «Mas, a nosso ver, comparados com a promessa de uma desocupação «célere», nenhum destes dois números é rápido; adiante vemos os troços em que o tempo é bem mais curto.»

**R4 ★ (rascunho). idealista, paráfrase.** A paráfrase é fiel ao excerto (título «Despejos de inquilinos em casas arrendadas disparam mais de 40%»; no CSV, títulos de 2025 +44%). Dois pontos: «Em 2026» vem do excerto, sem a data da página, e «despejos de inquilinos» não diz o que se mede (títulos de desocupação, 1 447 em 2025), pelo que o leitor pode estranhar os «+37,5%» da frase seguinte (desocupações do DN). Proposta: «O idealista noticiou um aumento de mais de 40% nos títulos de desocupação de 2025 face a 2024.» (e manter a nota «citado a partir de excerto»). Se o editor abrir a página e confirmar a data, pode voltar a pôr o ano.

**R5 (rascunho, opcional). §5, atribuição da mudança de motivos.** O texto diz bem que «os dados não permitem dizer» que as leis causaram a mudança. Convém acrescentar que a própria passagem de dois para três meses de mora reduz, por definição, os pedidos que contam como «falta de pagamento», o que só por si desloca a percentagem. Proposta: no fim do segundo parágrafo, «A subida do prazo de mora de dois para três meses, por si só, deixa de fora alguns atrasos que antes davam direito a pedir o despejo.»

## 4. Correções ao dossier

1. **N10 e ressalva «Fase judicial».** (a) Corrigir «o caso sem oposição também vai ao juiz» e «“minoria dos pedidos” só vale para o BNA» (ver B1): o BNA tinha também «outros procedimentos» em tribunal (autorização de entrada, diferimento…), 657 · 762 · 943 · 711 = 15,8 · 16,6 · 21,6 · 17,6% dos pedidos em 2014–2017; com a ação especial, 30,2 · 28,4 · 30,3 · 27,1%. (b) Os 86,1% (2 179 ÷ 2 530) conferem, mas não são comparáveis com os 14,4–8,7% de 2014–2017: incluem 972 autorizações (IGFEJ; a DGPJ conta 769 entradas), 507 remessas para distribuição e outros 700 encaminhamentos por identificar, e em 2024 a mesma conta dá 34,5% (854 ÷ 2 478), pelo que o salto de 2025 também reflete o primeiro ano completo do BAS. Pôr «não comparável com os rácios de 2014–2017» ao lado do 86,1%. A comparação honesta é ação especial mais autorizações: cerca de 30% em 2014–2017 contra cerca de 58% a 63% em 2025 (688 + 769 [+ 134 «outros» do BNA] sobre 2 530), conta minha, a confirmar antes de usar.
2. **N32 e fio B.** Ver R1: o «2013 a julho de 2026» é do artigo do DN, não do levantamento da média; acrescentar o efeito de só contar procedimentos extintos.
3. Sem outras correções: N27 (178 em 2021; 353 em 2022), N17/N18 (mudança de dois para três meses; categorias n.º 3 e n.º 4 já em 2014), N55 («optam» vs «obrigado») e N19 estão certos.

## 5. Verificação de factos (só o que mudou)

Legenda: ✅ verificado nesta volta; ✅c confere com CSV/script/dossier, fonte primária não reaberta; ⚠️ impreciso.

| Nº | ID | Afirmação | Estado | Nota |
|---|---|---|---|---|
| C1 | N10 | Ação especial: 14,4 · 11,8 · 8,7 · 9,5% dos pedidos, 2014–2017; «9% a 14%» | ✅c (⚠️ leitura) | 601/4 166; 542/4 589; 380/4 361; 386/4 051; `derived.pedCourtActionEntriesShareOfRequests2014to2017` idêntico. 8,7 → 9 e 14,4 → 14 corretos. «Os processos que chegavam a tribunal» é inexato: B1 |
| C2 | N10 | Oposições 7% a 8%; 11,1–12,9% dos não recusados | ✅c | 7,0–7,8; 306/(4 166−1 407) = 11,1; 323/(4 589−2 082) = 12,9 |
| C3 | N10, N14 | 2 179 encaminhamentos, 86,1% dos pedidos (só dossier) | ✅c (⚠️ comparação) | 2 179/2 530 = 86,13; `derived.counterSentToCourt2025ShareOfRequests` = 86,1. Não comparável com C1; 2024 = 34,5%. Ver «Correções ao dossier» 1 |
| C4 | N27 | 178 entradas em 2021; 353 em 2022 (e 130 em 2020; 289 em 2019) | ✅ | CSV `procedimento-despejo-fase-judicial`, `bna_acao` |
| C5 | N32 | 293 dias; «do pedido no BAS ao Termo de Desocupação ou outro motivo de extinção do procedimento»; sem período; sem exemplos do outro motivo | ✅ | DN 29/09/2026, lido hoje. O «2013» é do artigo, não da média: R1 |
| C6 | A1, fio B | Baseados em N32; «não é previsão para o caso do Joaquim» | ✅ | Coerentes com C5 depois de R1 |
| C7 | — | CSV `balcao-despejo-duracao.csv`: período «não explicitado (…)», desde «no BAS», até «do procedimento» | ✅ | Igual ao script (linha 183) e a `evictions-data.ts`; só a parte entre parênteses precisa de R1 |
| C8 | N19 | 72,5–77,5% dos pedidos sobre habitação; «cerca de um quarto» | ✅c | Agora exportado: `COUNTER_HOUSING_SHARE_2014_2017` (script, linha 175) e `derived.counterHousingShareRange2014to2017`. O valor é uma constante do script (DGAJ, p. 14), não uma conta; fonte não reaberta |
| C9 | N17, N18, A3 | 94,1 · 93,0 · 92,9 · 90,5% (2014–2017); 65,4 e 64,2% (2024, 2025); 1,7 e 26,3% (oposição à renovação); mora de dois meses (Lei 31/2012) e três (Lei 43/2017) | ✅ | CSV de motivos; `artigos.json`: v. 2012 «igual ou superior a dois meses», v. 2017 e 2019 «três meses». «Mais de um em cada quatro» (26,3) e «menos de dois em cada três» (64,2 e 65,4) certos |
| C10 | N55 | Associações: senhorios «optam» por ir diretamente a tribunal | ✅c | DN 13/11/2024 (lido na volta 2); «preferem» já não aparece |
| C11 | N48 | «Em 2017, a lei voltou a exigir três meses» | ✅ | Lei 43/2017, de 14/06/2017 |
| C12 | E1 | Frase nova do §1 («nenhum dos dois é rápido») | ✅ como opinião | R3 |
| C13 | E3 | idealista, paráfrase | ✅c | R4 |
| C14 | N49, E1 | «Como contámos na parte 1» | ⚠️ | R2 |
| C15 | N34, N36 | PORDATA 10 a 17; DGAJ 7 a 10 | ✅ | CSV: 17 · 17 · 12 · 10; 9,98 · 8,37 · 7,23 · 8,36 |

## 6. «Correções não aplicadas»: concordo com as três justificações

1. **R10 («o que não pode acontecer na realidade»).** Concordo. Uma mediana acima da média é possível; com 96% dos casos até 3 meses é só pouco provável. «Ficou muito acima da média oficial (0,9), sinal de que os processos se concentram no início do escalão» é o que se pode dizer.
2. **R3, título de V6 «de 1 em 20 para 1 em 4».** Concordo. A oposição à renovação foi de 1,7% (2014) a 5,4% (2017), ou seja, de 1 em 59 a pouco mais de 1 em 20; «de 2% a 5%» é o intervalo certo e «1 em cada 4» cobre 25,2% e 26,3%. Os restantes números do título (9 em 10: 90,5–94,1; menos de 2 em 3: 64,2–65,4) conferem.
3. **Legibilidade 3 («cerca de 8 a 10 meses» → «7 a 10»).** Concordo. A medida da DGAJ dá 9,98; 8,37; 7,23; 8,36, e 7,23 arredonda para 7.

## 7. Revisão linguística e legibilidade (só o novo)

- **Língua.** Sem erros de AO90, brasileirismos ou unidades nas passagens novas. Vírgula decimal e «a nosso ver» corretos. As passagens novas mantêm a segunda pessoa («achas», «veres») do resto do texto.
- **Legibilidade.** O parágrafo do §2 sobre a escala ficou mais claro com a ordem «7% a 8% → 9% a 14% → minoria». Com B1 ganha uma frase; vale a pena cortar «Atenção à escala:» se a frase seguinte já diz «na altura uma minoria».
- Frase nova do §1 («Os dois números não se somam… Mas, comparados com…»): lê-se bem; ver R3 para o marcador de opinião.

## 8. Fontes consultadas (acesso em 2026-11-23)

- DN, «Balcão do arrendamento regista 3 mil despejos por ano, em média, desde 2013» (29/09/2026): https://dn.pt/economia/balco-do-arrendamento-regista-3-mil-despejos-por-ano-em-mdia-desde-2013 (293 dias; 38 834 despejos de janeiro de 2013 a 17 de julho de 2026; 114 desistências em 2025).
- Código Civil, art. 1083.º; NRAU, arts. 15.º-E, 15.º-EA e 15.º-L (PGDL, via `data/lei-das-rendas/artigos.json`).
- Parte 1, `apps/web/src/app/(public)/publicacoes/lei-das-rendas/page.tsx` (secção `#agora`) e `editorial/lei-das-rendas/dossier.md` (N88, N89).
- Repositório: CSV em `apps/web/public/data/lei-das-rendas-despejos/`, `scripts/build-lei-das-rendas-despejos.py`, `evictions-data.ts`. Contas minhas em Python (rácios de ação especial e de «outros procedimentos» sobre os pedidos; 2 179/2 530; 854/2 478).
- Não reabertos: DGAJ, «Relatório 2018 – BNA» (PDF sem extração possível nesta sessão); idealista (403 nas voltas anteriores); Observador e RTP (citados pelo dossier da parte 1).
