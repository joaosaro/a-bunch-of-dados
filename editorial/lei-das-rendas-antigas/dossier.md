# Dossier: Lei das rendas, parte 3 — as rendas antigas
formato: dossier v1 · área: economia e habitação · preparado em: 2026-11-28 · completado em: 2026-11-30 · revisto em: 2026-11-30 (correções da revisão 1; ver ressalva «Correções da revisão 1») · revisto de novo em: 2026-11-30 (correções da revisão 2: N26, N27, N28 afinados, N30 novo; ver ressalva «Correções da revisão 2») · por: analista-dados-economia (Opus, esforço alto, sub-agente)

Etapa 1 do artigo `lei-das-rendas-antigas`. Substitui o dossier curto feito fora do fluxo em 2026-11-28. O editor pediu
pouco e fiável: poucos números, cada um com fonte primária. Todas as contas estão em
`scripts/build-lei-das-rendas-antigas.py`; os valores derivados ficam no objeto `derived` de `old-rents-data.ts`
(secção 8).

> **Estado dos dados do INE:** em 2026-11-28 o INE não respondia e os números do INE ficaram por obter. Em 2026-11-30 o
> script correu de ponta a ponta (`CONSULTED = 2026-11-30`): todas as verificações passaram, incluindo a soma das épocas
> do 0012508, que dá os mesmos 151 620 do estudo da PlanAPP. N2, N3, N8–N10 e N14–N17 estão preenchidos a partir dos CSV
> e de `old-rents-data.ts` gerados. Os metadados dos dois indicadores e o questionário de 2021 foram lidos no mesmo dia
> (secção 5, «Comparabilidade»).

## 1. Pergunta do leitor
Quantos contratos de arrendamento anteriores a 1990 ainda existem e quanto pagam?

**Resposta curta:** nos Censos 2021 havia 151 620 casas arrendadas de residência habitual com contrato celebrado até
1990: 16,4% das 922 810 casas arrendadas (N1–N3). Em 2011 eram 268 912, 34,5% das arrendadas (N8, N9): em dez anos
desapareceram 117 292 destes contratos (−43,6%), enquanto o total de casas arrendadas cresceu 18,5% (N10, N21). Não há
contagem oficial depois de 2021; em julho de 2026 o Governo deu duas estimativas que se contradizem (cerca de 130 mil;
30 a 50 mil), sem dizer como as fez (N28). Quanto pagam: em 2021, o escalão mediano destes contratos era «De 100 a 149,99 euros»
por mês, contra «De 300 a 399,99 euros» nos contratos de 2017–2021; 78,9% pagavam menos de 200 €, contra 11,0% dos
recentes (N14–N16). São rendas declaradas, em euros de 2021, e a data do contrato não diz se a renda continua fora do NRAU.

Ângulos alternativos (não seguidos): quem são os inquilinos (só há perfil de um subgrupo, A3); quanto custa ao Estado
a compensação aos senhorios (cenários da PlanAPP e pedidos ao IHRU; fora, secção 5).

## 2. Equívocos
| ID | Crença comum | Prova de que é comum | Veredito | Números | Nota |
|---|---|---|---|---|---|
| E1 | Os contratos anteriores a 1990 contados pelos Censos são todos «rendas congeladas», fora do NRAU | Lusa no Observador, 21/11/2023 (F7): «124.083 contratos de arrendamento habitacional anteriores a 1990», num texto sobre as «rendas antigas e que se encontram congeladas» e sobre «os contratos de arrendamento não submetidos ao Novo Regime do Arrendamento Urbano (NRAU)», sem a advertência de que alguns podem já ter transitado. Lusa no Observador, 30/11/2023 (F8): o mesmo número, como contratos «não submetidos ao NRAU», também sem a advertência (não usa «congeladas»). DN, 27/02/2026 (F6): título «Rendas congeladas. Compensação do Estado chega a menos de 5000 senhorios»; legenda em forma de conjetura, «Existirão cerca de 120 mil arrendamentos habitacionais com rendas congeladas»; no texto, o universo «que o citado estudo do IHRU indicava como sendo de 124 mil». A síntese da PlanAPP (F3, p. 25) chama aos 124 083 «número de arrendatários com contratos […] anteriores a 1990», sem repetir a advertência. **O ECO não serve de prova (revisão 1):** «Rendas congeladas. Universo potencial é de 150 mil imóveis» (F9, 23/02/2023) põe a ressalva no título («potencial») e no texto («O Censos, no entanto, não permite identificar o número de contratos até 1990 que poderão ter passado, via negociação entre senhorios e inquilinos, para o novo regime de arrendamento, daí ser possível apenas identificar o número potencial […]»). Só mostra que o número circula, com a ressalva. O corpo dá 151 520 («contas do ECO a partir do Censos»), não 151 620 | **Enganador** | N1, N4, N5, N6, N7, N13, N26, N27, N28, N30 | O número existe, mas conta a **data** do contrato, não o regime. (1) 27 537 dos 151 620 (18,2%) têm senhorio público ou sem fins lucrativos (N4, N6). (2) Um contrato que passou ao NRAU mantém a data antiga; os Censos não distinguem (F3, p. 23: «a transição para o NRAU não se traduz num novo contrato»; p. 11 diz o mesmo em forma verbal, «não se traduzir»; a pergunta de 2021 manda considerar «o contrato em vigor, independentemente das posteriores atualizações do valor da renda», F10). (3) **Corrigido na revisão 1.** O único grupo que se consegue **contar** a partir dos pedidos à AT são os 21 084 inquilinos com senhorio privado que pediram o comprovativo de baixo rendimento (RABC) **pelo menos uma vez entre 2013 e 2022** e estão nos Censos 2021 com contrato anterior a 1990 (N7): no máximo 17,0% dos 124 083 alojamentos (N13). **Não são «os protegidos».** Há uma segunda proteção, a do art. 36.º do NRAU (65 ou mais anos, ou deficiência com incapacidade ≥ 60%), que não passa por este comprovativo e que os dados da AT não contam (N26; F3, p. 8). **Revisão 2:** desde a Lei 56/2023, nos dois casos o contrato «não transita para o NRAU» (art. 35.º, n.º 1, e art. 36.º, n.º 1); até 2023, com o comprovativo, o contrato ficava num período transitório de 5, depois 8, depois 10 anos, findo o qual o senhorio podia promover a transição (N26). O limiar do comprovativo, cinco RMNA, abrange «a larga maioria» dos rendimentos dos agregados portugueses (N30): «baixo rendimento» é o nome legal, não um retrato de pobreza. O comprovativo era para pedir todos os anos, e cumprir a condição num ano «não é garantia de que a mantivesse posteriormente» (F3, pp. 10–12; N23, N24). E o número é cumulativo 2013–2022, não um retrato de 2021 nem de hoje. (4) **Corrigido na revisão 1.** «Congelada» também não é rigoroso, mas não porque a lei «mande» atualizar: desde a Lei 56/2023 o NRAU diz que estas rendas **podem** ser atualizadas pelo coeficiente anual (art. 35.º, n.º 2) ou, no caso do art. 36.º, sem acordo, são atualizadas pelo coeficiente (n.º 6); a iniciativa é do senhorio (N27). Não há número de quantos ficaram fora do NRAU (secção 3); as estimativas do Governo de 2026 não têm método publicado (N28) |

A PlanAPP põe a ressalva no corpo do texto («poderão existir aqueles que já transitaram», p. 11); o ECO põe-na no título
(«universo potencial») e no texto. A crença vive sobretudo nas notícias da Lusa de 2023, que falam de contratos «não
submetidos ao NRAU» sem ressalva, e em legendas e sínteses. A legenda do DN de 2026 é uma conjetura («Existirão»): citá-la
inteira. Como o veredito depende de uma contagem que não existe (quantos
transitaram), o artigo deve tratá-lo como «o número não diz isso», não como «é falso». Os dados do INE de 2026-11-30 não
mudam o veredito: dão o peso destes contratos (16,4% das casas arrendadas, N3) e a renda declarada, não o regime.

## 3. Achados
- **A1 (principal):** Nos Censos 2021 havia 151 620 casas arrendadas de residência habitual com contrato de 1990 ou
  anterior, 16,4% das 922 810 arrendadas. Em 2011 eram 268 912, 34,5% das 778 883 arrendadas. Em dez anos, menos
  117 292 contratos (−43,6%), enquanto o total de casas arrendadas subiu 18,5%: o peso destes contratos caiu para menos
  de metade. É o último retrato completo; não há contagem oficial posterior (as estimativas do Governo de 2026, cerca de
  130 mil e 30 a 50 mil, não dizem como foram feitas; N28). Números: N1, N2, N3, N8, N9, N10, N21, N28.
- **A2 (quanto pagam):** Em 2021, os contratos até 1990 pagavam muito menos do que os recentes. O escalão mediano era
  «De 100 a 149,99 euros» por mês, contra «De 300 a 399,99 euros» nos contratos de 2017–2021. Abaixo de 200 € ficavam
  78,9% dos contratos até 1990 e 11,0% dos de 2017–2021; abaixo de 100 €, 47,9% contra 3,8%. Valores nominais de 2021,
  declarados, em escalões. Números: N14, N15, N16, N17, N22. (A média de 166,54 € do subgrupo da PlanAPP, N18, descreve
  só os 21 084 do A3.)
- **A3:** Desses 151 620, 27 537 têm senhorio público ou sem fins lucrativos; ficam 124 083 com senhorio privado
  (223 185 pessoas). Só 21 084 destes inquilinos pediram às Finanças, pelo menos uma vez entre 2013 e 2022, o comprovativo
  de baixo rendimento (RABC; o limiar, cinco RMNA, abrange segundo a PlanAPP «a larga maioria» dos rendimentos dos
  agregados portugueses, N30): renda média de 166,54 €, 80,9% com mais de 70 anos segundo o estudo (dos 21 614 com qualquer
  senhorio; data de referência da idade não indicada), 70,5% com rendimento declarado até 15 992 € por ano (dos 18 462 com
  IRS de 2020). Dizer «pediram o comprovativo», não «têm a proteção»: há outra proteção, por idade ou deficiência
  (art. 36.º do NRAU), que não passa por este comprovativo (N26), e o pedido era anual (N23, N24). Números: N4–N7, N11,
  N13, N18–N20, N23, N24, N26, N30.
- **O que os dados não permitem dizer:**
  - **Quantos contratos continuam fora do NRAU.** Os Censos registam a data, não o regime; a PlanAPP diz que os
    transitados mantêm a data e que também não se pode presumir que transitaram todos os que não pediram o
    comprovativo (F3, pp. 11–12). Não encontrámos nenhuma contagem oficial.
  - **Quantos inquilinos estão protegidos.** Os 21 084 são quem pediu o comprovativo de RABC pelo menos uma vez em
    2013–2022 (N7). Não contam quem invocou a idade ou a deficiência (art. 36.º, N26), nem dizem quem mantinha a condição
    em 2021 ou hoje (o pedido era anual; F3, p. 12).
  - **Quantos existem hoje.** A última contagem é de 2021. Não há série oficial posterior. O Governo deu em julho de 2026
    duas estimativas que se contradizem (cerca de 130 mil; 30 a 50 mil), sem método publicado, e nenhuma está no texto
    da proposta de lei (N28).
  - **Porque desceram entre 2011 e 2021** (morte, saída para lar, compra da casa, fim do contrato, novo contrato com o
    mesmo senhorio, erro de resposta). O INE não decompõe a variação.
  - **Se as rendas antigas subiram entre 2011 e 2021.** Os escalões são nominais e o grupo mudou de composição (saíram
    43,6% dos contratos, não ao acaso); ver a exclusão do valor de 2011 na secção 5.
  - **Quanto das rendas baixas é renda social.** A distribuição da renda (N14–N17) inclui os 27 537 contratos com senhorio
    público ou sem fins lucrativos (18,2%, N6); o indicador do INE não separa o senhorio. Não se pode dizer que os
    78,9% abaixo de 200 € são todos rendas antigas de senhorios privados.
  - **Quem são todos estes inquilinos.** Idade e rendimento só existem para quem pediu o comprovativo (21 614), um
    grupo selecionado: os senhorios desses inquilinos iniciaram a transição e eles invocaram baixo rendimento.
  - **A renda média dos 151 620.** O INE publica escalões, não médias por época do contrato; uma média pelos pontos
    médios dos escalões depende de um escalão final aberto.

## 4. Números
Consulta: INE (N1–N3, N8–N10, N14–N17, N21, N22) em 2026-11-30; PlanAPP e restantes fontes em 2026-11-28 (ligação da
PlanAPP confirmada em 2026-11-30). Valores em euros são nominais (euros correntes do ano do censo). Nenhum é provisório:
os Censos 2011 e 2021 são resultados definitivos (última atualização dos indicadores: 0006333 em 2012-11-20; 0012508 em
2024-03-19, reedição com NUTS 2024); o estudo da PlanAPP não foi revisto. Valores do INE tirados dos ficheiros gerados:
`contratos-ate-1990-2011-2021.csv` (N1–N3, N8–N10), `renda-contratos-ate-1990-vs-recentes-2021.csv` (N14–N17, N22) e
`derived` em `old-rents-data.ts` (N10, N21). N12 não é usado.

| ID | Valor | Unidade | O que mede | Período | Base | Fonte | Consulta | Estado |
|---|---|---|---|---|---|---|---|---|
| N1 | 151 620 | alojamentos | Alojamentos familiares clássicos de residência habitual arrendados com contrato celebrado até 1990 | Censos 2021 (19/04/2021) | soma das épocas «Antes de 1987» (135 102) e «Entre 1987 e 1990» (16 518) | F1 (INE 0012508); coincide com F3, p. 11 (o script confere) | 2026-11-30 | definitivo |
| N2 | 922 810 | alojamentos | Total de alojamentos familiares clássicos arrendados de residência habitual | Censos 2021 | — | F1 | 2026-11-30 | definitivo |
| N3 | 16,4% | % de N2 | Peso dos contratos até 1990 nas casas arrendadas. N3 = N1 / N2 | 2021 | — | F1; cálculo nosso (`derived.upTo1990Share2021`) | 2026-11-30 | definitivo |
| N4 | 27 537 | alojamentos | Dos 151 620, propriedade de entidade pública ou instituição sem fins lucrativos | 2021 | — | F3, p. 12 e pp. 22–23 (microdados do INE) | 2026-11-28 | definitivo |
| N5 | 124 083 | alojamentos | Restantes (senhorio privado): «potencialmente […] suscetíveis de ser abrangidos pelo período transitório». N5 = N1 − N4 (confere no script) | 2021 | — | F3, p. 12, pp. 22–23 e p. 102 | 2026-11-28 | definitivo |
| N6 | 18,2% e 81,8% | % de N1 | Peso de N4 e de N5 em N1 | 2021 | — | F3; cálculo nosso (`derived.privateLandlordUpTo1990Share2021` = 81,8) | 2026-11-28 | definitivo |
| N7 | 21 084 | pessoas | Inquilinos com senhorio privado, nos Censos 2021 com contrato anterior a 1990, que pediram à AT o comprovativo de RABC pelo menos uma vez entre 2013 e 2022 («todos os arrendatários que fizeram pedido de RABC, cujo senhorio tem natureza privada e que constam do Censos 2021 com um contrato de arrendamento anterior a 1990», p. 11). **Cumulativo, não retrato (revisão 1):** o comprovativo «deve ser anualmente solicitado» (p. 11; art. 35.º, n.º 5, do NRAU até à Lei 56/2023), «é de admitir que alguns senhorios não exijam todos os anos a prova» (p. 10) e cumprir a condição no ano t «não é garantia de que a mantivesse posteriormente» (p. 12). A Tabela 1 (p. 11) distribui os 21 614 pelo último ano com pedido: a maioria teve o último pedido antes de 2022. **Não é o total de inquilinos protegidos:** ver N26 | 2013–2022 × 2021 | pessoas, não alojamentos; cumulativo | F3, pp. 10–12 | 2026-11-28 (relido a 2026-11-30) | definitivo |
| N8 | 268 912 | alojamentos | Contratos celebrados até 1990: épocas «Antes de 1975» (153 209), «1975 - 1986» (88 854) e «1987 - 1990» (26 849) | Censos 2011 (21/03/2011) | soma das três épocas | F2 (INE 0006333) | 2026-11-30 | definitivo |
| N9 | 778 883 e 34,5% | alojamentos e % | Total de alojamentos familiares clássicos arrendados de residência habitual em 2011; e peso de N8 nesse total (N8 / N9) | Censos 2011 | — | F2; cálculo nosso (`derived.upTo1990Share2011`) | 2026-11-30 | definitivo |
| N10 | −117 292 e −43,6% | alojamentos e % | Variação dos contratos até 1990 entre os censos. N10 = N1 − N8 e N1 / N8 − 1 | 2011–2021 | variação entre censos (10 anos) | F1, F2; cálculo nosso (`derived.upTo1990Change2011to2021`, `…Pct`) | 2026-11-30 | definitivo |
| N11 | 223 185 | pessoas | Residentes nos 124 083 alojamentos (N5) | 2021 | — | F3, p. 102 (notas do INE, anexo V) | 2026-11-28 | definitivo |
| N13 | 17,0% | % de N5 | Peso dos 21 084 (N7) nos 124 083 (N5). Mistura pessoas e alojamentos: um alojamento pode ter mais de um inquilino (F3, p. 12). Como cada um dos 21 084 vive num dos 124 083 alojamentos, os alojamentos com pedido são no máximo 21 084: a parte dos alojamentos é **no máximo** 17,0% («menos de um em cada cinco» é seguro) | 2021 | — | F3; cálculo nosso (`derived.rabcPrivateShareOfPrivateUpTo1990`) | 2026-11-28 | definitivo |
| N14 | «De 100 a 149,99 euros» | escalão (€/mês) | Escalão onde cai a mediana da renda dos contratos até 1990 (acumulado: 47,9% até 99,99 €; 66,1% até 149,99 €) | 2021 | nominal | F1; cálculo nosso (`derived.upTo1990MedianBand2021`) | 2026-11-30 | definitivo |
| N15 | «De 300 a 399,99 euros» | escalão (€/mês) | Escalão onde cai a mediana da renda dos contratos de 2017–2021 (acumulado: 30,1% até 299,99 €; 53,7% até 399,99 €) | 2021 | nominal | F1; cálculo nosso (`derived.latestMedianBand2021`) | 2026-11-30 | definitivo |
| N16 | 78,9% e 11,0% | % de cada grupo | Contratos com renda abaixo de 200 € por mês: até 1990 (119 640 de 151 620) e de 2017–2021 (de 417 576) | 2021 | nominal | F1; cálculo nosso (`derived.upTo1990ShareBelow200_2021`, `latestShareBelow200_2021`) | 2026-11-30 | definitivo |
| N17 | 12 escalões | alojamentos e % por escalão | Distribuição completa da renda dos contratos até 1990 e dos de 2017–2021 (12 escalões do INE, de «Menos de 20 euros» a «1000 euros ou mais») | 2021 | nominal | F1; CSV `renda-contratos-ate-1990-vs-recentes-2021.csv` | 2026-11-30 | definitivo |
| N18 | 166,54 | € por mês | Renda média dos 21 084 (N7) | 2021 | nominal; média pelos pontos médios dos escalões dos Censos (F3, pp. 22 e 104) | F3, p. 13 | 2026-11-28 | definitivo (estimativa do estudo) |
| N19 | 80,9% | % de 21 614 | Com mais de 70 anos: 17 489 de 21 614 (os 21 084 mais 530 com senhorio público). Recalculado da Tabela 6. **Data de referência da idade (revisão 1): a PlanAPP não a indica.** A Tabela 6 diz só «Fonte: INE»; o texto (p. 16, «cerca de 81% dos 21 614 arrendatários tem mais de 70 anos») e as notas do INE no anexo V (pp. 102–104) não dão data. Pode ser a data dos Censos 2021 ou a da extração do cruzamento com a AT; não se sabe. Escrever «têm mais de 70 anos, segundo o estudo (novembro de 2023)», não «tinham em 2021» | não indicada (estudo de nov. 2023; cruzamento Censos 2021 × AT 2013–2022) | — | F3, p. 16 e p. 25 | 2026-11-28 (relido a 2026-11-30) | definitivo |
| N20 | 70,5% | % de 18 462 | Rendimento global declarado no IRS de 2020 até 15 992 € por ano: 13 017 de 18 462 agregados (dos 21 614). Não é o RABC | 2020 | nominal | F3, p. 15 (Tabela 4) | 2026-11-28 | definitivo |
| N21 | +18,5% | % | Variação do total de casas arrendadas de residência habitual entre os censos. N21 = N2 / N9 (778 883) − 1. Acrescentado em 2026-11-30 | 2011–2021 | variação entre censos (10 anos) | F1, F2; cálculo nosso (`derived.rentedChange2011to2021Pct`) | 2026-11-30 | definitivo |
| N22 | 47,9% e 3,8% | % de cada grupo | Contratos com renda abaixo de 100 € por mês: até 1990 e de 2017–2021 (coluna `peso_acumulado_pct` no escalão «De 75 a 99,99 euros»). Acrescentado em 2026-11-30 | 2021 | nominal | F1; CSV `renda-contratos-ate-1990-vs-recentes-2021.csv` | 2026-11-30 | definitivo |
| N23 | 166 837 | pedidos | Pedidos do comprovativo de RABC à AT, todos os anos somados (a mesma pessoa pode ter vários: o comprovativo «deve ser anualmente solicitado»). Acrescentado na revisão 1 (linha do CSV sem ID) | 2013–2022 | pedidos, não pessoas | F3, p. 11; CSV `planapp-contratos-anteriores-1990.csv` | 2026-11-30 | definitivo |
| N24 | 43 295 | pessoas | Pessoas singulares distintas que fizeram esses pedidos. N24 − N25 = 21 614 (os 21 084 de N7 mais 530 com senhorio público; o script confere). Acrescentado na revisão 1 | 2013–2022 | — | F3, p. 11; CSV | 2026-11-30 | definitivo |
| N25 | 21 681 | pessoas | Das 43 295, as que o cruzamento não encontrou nos Censos 2021 com contrato anterior a 1990. A PlanAPP atribui-as a «situações de falecimento, de institucionalização em lares, de mudança para a casa de familiares ou outras que hajam determinado o fim do contrato» (p. 11): é a leitura do estudo, **não uma medição das causas**. Não usar como contagem de mortes ou saídas. Descrição do CSV corrigida na revisão 1 | 2013–2022 × 2021 | — | F3, p. 11; CSV | 2026-11-30 | definitivo (a causa não é medida) |
| N26 | 65 anos; 60% | regra | **Segunda proteção, independente do comprovativo de RABC (revisão 1).** NRAU, art. 36.º: se o inquilino «invoque e comprove» que tem 65 ou mais anos ou deficiência com incapacidade superior a 60% (igual ou superior desde a Lei 79/2014), o contrato «só fica submetido ao NRAU mediante acordo entre as partes» (Lei 31/2012); desde a Lei 56/2023, «Os contratos de arrendamento não transitam para o NRAU» (n.º 1). Desde a Lei 13/2019 abrange também quem vive há mais de 5 anos com cônjuge, unido de facto ou parente no 1.º grau nessas condições, com RABC < 5 RMNA (n.º 1, al. b)). Antes de 2023 a renda podia subir (valor negociado ou até 1/15 do valor do locado); o comprovativo de RABC só entrava no n.º 7 (renda fixa durante 5, depois 10 anos). A PlanAPP descreve esta proteção (p. 8) e trata o n.º 7 como subconjunto do art. 35.º (p. 9), mas **não conta** quem invocou a idade ou a deficiência: os dados da AT só têm os pedidos de RABC. Quantos são, não se sabe. **Comprovativo de RABC, art. 35.º (acrescentado na revisão 2):** (i) **até 2023**, se o inquilino «invoque e comprove que o RABC do seu agregado familiar é inferior a cinco RMNA, o contrato só fica submetido ao NRAU mediante acordo entre as partes ou, na falta deste, no prazo de» **cinco anos** (Lei 31/2012 e Lei 79/2014), **oito anos** (Lei 43/2017, mantido pela Lei 13/2019) e **10 anos** (Lei 2/2020), contados da resposta do inquilino; nesse período a renda podia ser atualizada, com limites (1/15 do valor do locado e uma percentagem do RABC, n.º 2), e ficava no «valor da primeira renda devida» (n.º 4); findo o prazo, «o senhorio pode promover a transição do contrato para o NRAU» (n.º 6), e o inquilino já não podia invocar as circunstâncias do art. 31.º, n.º 4, entre elas o baixo rendimento (n.º 6, al. a)). Os prazos do art. 35.º, n.º 1, e do art. 36.º, n.º 7, foram suspensos pelo art. 228.º da Lei 12/2022 até ao relatório pedido ao IHRU (F3, p. 9). (ii) **Desde a Lei 56/2023**, art. 35.º, n.º 1: «Caso o arrendatário invoque e comprove que o RABC do seu agregado familiar é inferior a cinco RMNA, o contrato não transita para o NRAU» (versão n.º 7 do art. 35.º na compilação); os n.ºs 3 a 6 foram revogados. A PlanAPP resume: o art. 35.º da Lei 56/2023 «determina que os contratos abrangidos pelos artigos 35.º e 36.º do NRAU não transitarão para o novo regime» (F3, p. 22). **Consequência:** desde 2023, a lei diz o mesmo dos dois casos (comprovativo de RABC e idade ou deficiência): o contrato não transita. No art. 36.º a diferença de 2023 é de redação, não de efeito, porque já desde 2012 o contrato «só fica submetido ao NRAU mediante acordo entre as partes»; no art. 35.º a diferença é de efeito (acabou o prazo ao fim do qual o senhorio podia promover a transição). **O que muda com a transição (para L3; F3, p. 7, regime da Lei 31/2012, arts. 30.º a 33.º):** o senhorio propõe um valor de renda e o tipo e a duração do contrato; se houver acordo sobre a renda, o contrato fica no NRAU e, na falta de acordo quanto ao tipo e à duração, «considera-se celebrado por prazo certo de cinco anos»; se o senhorio não aceitar a contraproposta do inquilino, pode denunciar o contrato, pagando uma indemnização equivalente a cinco anos de renda (valor médio das duas propostas), ou atualizar a renda pelo valor patrimonial tributário, ficando o contrato com prazo certo de cinco anos. Em resumo, no regime novo o contrato pode passar a ter prazo e a renda a ser renegociada; é o que as duas proteções evitam. (Arts. 31.º e 33.º não estão na compilação F16; a descrição é a da PlanAPP, novembro de 2023, não reconferida nas versões posteriores) | 2012–2026 | — | F3, pp. 7–9 e 22; F16 (NRAU art. 35.º, versões da Lei 31/2012, 79/2014, 43/2017, 13/2019, 2/2020 e 56/2023; art. 36.º, versões da Lei 31/2012, 79/2014, 13/2019 e 56/2023) | 2026-11-30 | definitivo |
| N27 | «pode» | regra | **Atualização anual pelo coeficiente: faculdade do senhorio, não obrigação (revisão 1).** Texto em vigor, dado pela Lei 56/2023 (publicada a 6/10/2023, em vigor no dia seguinte, art. 55.º; os novos arts. 35.º e 36.º do NRAU não ficaram sujeitos ao adiamento de 120 dias, art. 54.º, n.º 1, al. a)): NRAU art. 35.º, n.º 2, «A renda pode ser atualizada nos termos do artigo 24.º» (inquilino com RABC < 5 RMNA); art. 36.º, n.º 6, «Se o senhorio não aceitar o valor da renda proposto pelo arrendatário, a atualização da renda é apurada nos termos do artigo 24.º» (65+ ou deficiência). O art. 24.º só define o coeficiente (variação do IPC sem habitação; aviso no Diário da República até 30 de outubro). A regra geral (Código Civil, art. 1077.º, n.º 2, desde a Lei 6/2006) também diz que a renda «pode ser actualizada anualmente» e que é o senhorio quem comunica, por escrito e com 30 dias, o coeficiente e a nova renda. **O que é de 2023** é a remissão expressa destes dois artigos para o coeficiente; nas versões de 2012 a 2020 do art. 35.º, depois da atualização inicial, a renda ficava no «valor da primeira renda devida» durante o período transitório (n.º 4). A atualização anual por coeficiente das rendas de habitação existe desde 1985 (Lei 46/85; parte 1, N80); não verificámos como se aplicou a estes contratos entre 1985 e 2012. Ressalva (parte 1, N66; **reconferida na revisão 2** no texto do acórdão, F18): o Acórdão do TC n.º 499/2026 (3.ª Secção, proc. 464/2025, 27/05/2026), em **fiscalização concreta** (vale para aquele processo, sem força obrigatória geral), decidiu «Julgar inconstitucionais, com fundamento na violação do artigo 2.º da Constituição da República Portuguesa, as normas dos artigos 228.º, n.os 1 e 4, da Lei n.º 12/2022, de 27 de junho, 36.º e 53.º, alínea c), ambas da Lei n.º 56/2023, de 6 de outubro, quando interpretadas no sentido de permitirem a atualização da renda dos contratos de arrendamento habitacionais anteriores ao RAU respeitantes a arrendatários com 65 anos ou mais de idade e o RABC do seu agregado ser inferior a cinco RMNA antes do decurso do prazo de 10 anos previsto na alínea b) do n.º 7 e no n.º 9 ambos do art.º 36.º do NRAU na redação dada pela Lei n.º 43/2017» (texto da decisão já com a retificação do Acórdão n.º 593/2026, de 15/06/2026, que só corrige a identificação do diploma). O caso era um contrato de 1979. Não muda a frase «a lei diz que o senhorio pode atualizar»: é o que a lei diz; o acórdão limita a aplicação a um grupo (65+ com RABC < 5 RMNA, ainda dentro dos 10 anos da Lei 43/2017) num processo concreto | 1985–2026 | — | F16 (NRAU arts. 24.º, 35.º, 36.º; CC art. 1077.º; Lei 56/2023, arts. 35.º, 53.º, 54.º, 55.º); F17; F18 | 2026-11-30 | definitivo |
| N28 | cerca de 130 mil; 30 a 50 mil | contratos | **Estimativas do Governo em 2026, não contagens (revisão 1).** (a) O ministro das Infraestruturas e Habitação, Miguel Pinto Luz, no Parlamento (audição na Comissão de Infraestruturas, Mobilidade e Habitação, quarta-feira 15/07/2026): os contratos anteriores a 1990 «serão cerca de 130 mil», «de acordo com as estimativas do Governo, que admite que “não há números cabais”» (Jornal de Negócios, 15/07/2026, F13; as aspas interiores são do jornal). (b) **O Governo** (atribuição corrigida na revisão 2), numa peça da Lusa feita a partir de respostas do Ministério das Infraestruturas e Habitação a «um conjunto de questões da Lusa» (Observador, 27/07/2026, F14; reaberta a 2026-11-30): «A partir dos dados dos Censos de 2021, que indicavam cerca de 152 mil contratos de arrendamento habitacional anteriores a 1990, o Governo refere que o número está já desatualizado e estima que o universo de contratos antigos “ronde os 30-50 mil contratos, a vasta maioria destes com rendas inferiores a 200 euros (e muitos destes com rendas inferiores a 100 euros)”». Só o que está entre as aspas interiores é do Governo; o resto é da Lusa. Nenhuma diz como foi feita nem de que dados parte; a (a) não diz se reutiliza os Censos 2021, a (b) diz que parte deles e os dá por desatualizados. Contradizem-se. **Datas (revisão 2):** 15/07/2026 é a data da audição e da notícia; 27/07/2026 é a data de **publicação** da peça da Lusa (a data das respostas do Ministério não é dada). Os «12 dias» são entre datas de publicação, não entre declarações: no texto, datar cada uma («a 15 de julho», «a 27 de julho») em vez de dizer «12 dias depois». **Não estão no texto da PL 103/XVII:** a exposição de motivos e o anteprojeto (75 pp., F12, lidos por OCR a 2026-11-30) não dão nenhum número de contratos anteriores a 1990; o único dado dos Censos 2021 citado é o dos alojamentos vagos (p. 1). O Público de 13/08/2026 (F15, parte aberta) também não dá número. A síntese do idealista referida na revisão (cerca de 130 mil) vem do Jornal de Negócios | 2026 | estimativas sem método publicado | F13, F14, F12, F15 | 2026-11-30 | estimativa (não oficial; sem método) |
| N29 | 12/08 · 01/09 · 30/09/2026 | datas | **Estado da PL 103/XVII/1 a 2026-11-30 (revisão 1).** Proposta de lei do Governo, de autorização legislativa («Autoriza o Governo a alterar o Novo Regime do Arrendamento Urbano…»): entrada a 12/08/2026; admissão e baixa à Comissão de Infraestruturas, Mobilidade e Habitação a 01/09; aprovada na generalidade a 30/09 (a favor PSD, IL, CDS-PP; contra PS, L, PCP, BE, PAN, JPP; abstenção CH; DAR I série n.º 7, 01/10/2026) e baixa à comissão para especialidade no mesmo dia. A página da AR, consultada a 2026-11-30, não regista nenhuma fase posterior (sem votação na especialidade, votação final global, decreto ou publicação), e não encontrámos notícia de votação final global. Ou seja: **em especialidade, na comissão**. Fonte certa para a frase do rascunho: F11 (não F8, que é de 2023) | 2026 | — | F11 (parte 1: N65, F9) | 2026-11-30 | provisório (em especialidade; confirmar à data de publicação) |
| N30 | «a larga maioria» | qualificação (sem valor numérico) | **Escala do limiar de «baixo rendimento» (acrescentado na revisão 2).** O comprovativo de RABC exige rendimento do agregado inferior a cinco RMNA (retribuição mínima nacional anual). A PlanAPP: «o valor de cinco RMNA abranja a larga maioria dos rendimentos dos agregados familiares portugueses» (p. 12, nota 3 remete para o Portal da Habitação); e de novo no cap. 4: «o valor de cinco RMNA inclui a larga maioria dos rendimentos dos agregados familiares portugueses» (p. 22). Citação literal: a revisão 2 transcreveu «abrange», o texto da p. 12 diz «abranja» (conjuntivo, dentro de «muito embora…»); para citar, usar a p. 22 («inclui») ou parafrasear. **Leitura:** «baixo rendimento» é o nome legal do comprovativo, não um retrato de pobreza; os 17% (N13) não dizem que 83% dos inquilinos não cumpririam o limiar. A PlanAPP não dá percentagem nem fonte para «a larga maioria». Valor em euros: não acrescentado (a RMNA muda todos os anos e o RABC é um rendimento corrigido, não diretamente comparável a um salário); se o editor o quiser, pedir e conferir no Portal da Habitação | 2023 (estudo) | — | F3, pp. 12 e 22 | 2026-11-30 | definitivo (qualificação do estudo) |

Conferido à mão a partir de `rendas-por-epoca-do-contrato-2011-2021.csv` (2026-11-30): em cada ano, os 12 escalões somam
o total de cada época e as épocas somam o total geral (778 883 em 2011; 922 810 em 2021); 135 102 + 16 518 = 151 620;
153 209 + 88 854 + 26 849 = 268 912; 151 620 / 922 810 = 16,43%; 268 912 / 778 883 = 34,53%; 151 620 / 268 912 − 1 =
−43,62%; 922 810 / 778 883 − 1 = 18,48%; abaixo de 200 € em 2021, 14 005 + 23 642 + 19 585 + 15 373 + 27 677 + 19 358 =
119 640, 78,91% de 151 620. Tudo bate com os CSV e com `derived`.

## 5. Ressalvas
- **Data do contrato, não regime legal.** Pergunta dos Censos 2011: «Em que época foi celebrado o contrato de
  arrendamento deste alojamento? Indique a data do contrato em vigor. Deve ser indicada a data inicial
  independentemente das posteriores actualizações do valor da renda» (F4, questão 15; manual do recenseador, F5, p. 99).
  Pergunta dos Censos 2021: «Em que época foi celebrado o contrato de arrendamento deste alojamento? Considere o
  contrato em vigor, independentemente das posteriores atualizações do valor da renda» (F10). A PlanAPP avisa que a
  transição para o NRAU «não se traduz num novo contrato», pelo que os transitados mantêm a data (citação literal: F3,
  p. 23; na p. 11 a frase está em forma verbal, «não se traduzir num novo contrato»; ver também p. 12).
- **Comparabilidade 2011–2021 — veredito fechado em 2026-11-30: comparável à escala nacional para a contagem «até
  1990»; não comparável para a renda.** Provas:
  1. **Mesmo indicador e mesmos conceitos.** Os metadados (pindicaMeta.jsp e minfo.jsp, F1, F2) dão o mesmo nome
     («Alojamentos familiares clássicos arrendados de residência habitual (N.º) por […] Escalão do valor mensal da
     renda e Época de celebração do contrato de arrendamento»), a mesma unidade (número, contagem) e as mesmas
     definições de «Renda para habitação» («Quantitativo devido mensalmente ao senhorio pela utilização do
     alojamento/fogo para fins habitacionais»), «Contrato de arrendamento urbano» e «Alojamento familiar clássico».
     A ficha de 2021 acrescenta as definições de residência habitual; não há notas de quebra de série em nenhuma.
  2. **Mesmo corte em 1990.** Épocas nos metadados: 2011 «Antes de 1975», «1975 - 1986», «1987 - 1990», «1991 - 2000»,
     «2001 - 2005», «2006 - 2011»; 2021 «Antes de 1987», «Entre 1987 e 1990», «Entre 1991 e 2005», «Entre 2006 e 2011»,
     «Entre 2012 e 2016», «Entre 2017 e 2021». Nenhuma época atravessa 1990 (o script verifica).
  3. **Mesma pergunta e mesmo universo.** As duas perguntas mandam declarar a data do contrato em vigor,
     independentemente das atualizações da renda (citações acima). O universo inclui o subarrendamento nos dois anos
     (2011, questão 14, F4; 2021, condição «Arrendamento ou subarrendamento», F10) e a renda social ou apoiada (2011,
     questão 14; 2021, pergunta «Recebe algum tipo de apoio ao arrendamento?», com a opção «Sim, renda social ou renda
     apoiada», no mesmo bloco da renda, F10). Fecha a ressalva (c) do dossier de 2026-11-28.
  4. **Coerência interna.** Escalões e épocas somam os totais do INE nos dois anos (conferido à mão, secção 4).

  Diferenças que não mudam o veredito: a pergunta de 2011 diz «data inicial», a de 2021 só «contrato em vigor» (o
  sentido é o mesmo, mas quem fez um contrato novo com o mesmo senhorio declara a data nova nos dois anos); a geografia
  difere (2011 vs NUTS 2024), irrelevante para o total de Portugal. Ressalvas que ficam: (a) a descida 2011–2021 mede
  contratos que deixaram de ser declarados, não contratos extintos por uma causa conhecida; (b) respostas declaradas.
- **Renda 2011 vs 2021: o valor de 2011 fica de fora.** O script calcula que 87,2% dos contratos até 1990 pagavam menos
  de 200 € em 2011 (`derived.upTo1990ShareBelow200_2011`). Não o usamos, e não deve aparecer na página nem ao lado dos
  78,9% de 2021 (N16), por três razões: (1) **nominal** — 200 € de 2011 não valem 200 € de 2021; com a inflação
  acumulada entre os censos, o limiar equivalente fica abaixo de 200 €, dentro do escalão «150 - 199,99 euros», que não
  se pode partir; (2) **composição** — 43,6% dos contratos saíram
  entre os censos (N10), não ao acaso, por isso a descida da percentagem não diz que as rendas de quem ficou subiram;
  (3) **anomalia na grelha de 2011** — na época «Antes de 1975» há 9 270 contratos no escalão «300 - 399,99 euros»,
  o dobro dos 4 443 de «200 - 299,99 euros» e cerca de 34 vezes os 274 de «400 - 499,99 euros»; o padrão não existe em 2021
  (5 692 contra 16 372) e não encontrámos explicação nos metadados. As grelhas também não são iguais (abaixo). A
  distribuição de 2011 fica só no CSV `rendas-por-epoca-do-contrato-2011-2021.csv`, sem achado.
- **«Até 1990» não é «antes do RAU».** O RAU (DL 321-B/90, de 15 de outubro) só se aplica aos contratos celebrados
  depois de entrar em vigor; a compensação aos senhorios fala em contratos anteriores a 18 de novembro de 1990 (Lusa,
  F8). A classe «Entre 1987 e 1990» inclui os contratos de novembro e dezembro de 1990, já no RAU. Sobrestima pouco,
  mas sobrestima.
- **Só residência habitual.** Ficam de fora casas arrendadas que não são residência habitual e arrendamentos não
  habitacionais.
- **Respostas declaradas.** A época e a renda são o que o agregado responde; não há verificação administrativa. Em 2021
  pede-se ainda que a renda não mensal seja convertida em mensal (F10).
- **Escalões nominais e diferentes.** Os escalões de renda são em euros correntes de cada censo e não são iguais
  (metadados, F1, F2). 2011: «Menos de 20», «20 - 34,99», «35 - 49,99», «50 - 74,99», «75 - 99,99», «100 - 149,99»,
  «150 - 199,99», «200 - 299,99», «300 - 399,99», «400 - 499,99», «500 - 649,99», «650 euros ou mais». 2021: «Menos de
  20», «De 20 a 49,99», «De 50 a 74,99», «De 75 a 99,99», «De 100 a 149,99», «De 150 a 199,99», «De 200 a 299,99», «De
  300 a 399,99», «De 400 a 499,99», «De 500 a 649,99», «De 650 a 999,99», «1000 euros ou mais». Os cortes em 100 € e
  200 € existem nos dois, mas ver a exclusão acima. Dentro de 2021, comparar contratos antigos e recentes é legítimo
  (mesma grelha, mesmo ano).
- **Renda inclui senhorios públicos.** A distribuição de 2021 (N14–N17, N22) é de todos os 151 620, incluindo os 27 537
  de senhorio público ou sem fins lucrativos (N4); o 0012508 não cruza com o senhorio.
- **PlanAPP, pessoas e alojamentos.** Os 21 084 e os 21 614 são pessoas (NIF de quem pediu o comprovativo); os 151 620
  e os 124 083 são alojamentos. A síntese (p. 25) chama «arrendatários» aos 124 083; o corpo (p. 12, pp. 22–23) e o
  anexo V (p. 102: «223 185 indivíduos residentes em 124 083 alojamentos») mostram que são alojamentos.
- **PlanAPP, subgrupo selecionado.** Idade, rendimento e renda média só descrevem quem pediu o comprovativo (F3,
  pp. 13–16). Não extrapolar para os 151 620.
- **PlanAPP, contradição interna (não usada):** o texto da p. 12 diz que «quase um terço» dos 21 084 está na Área
  Metropolitana de Lisboa; a Tabela 2 (p. 13) e a síntese (p. 25) dão 66,2%. Não usamos a distribuição geográfica.
- **Data de consulta da PlanAPP no CSV.** O script usa uma só constante `CONSULTED`, por isso o CSV da PlanAPP diz
  «Consulta: 2026-11-30». Os números foram lidos em 2026-11-28; em 2026-11-30 confirmámos que o PDF continua no mesmo
  endereço. Não é erro de valor. Na revisão 1 o script só mudou na descrição da linha dos 21 681 (N25).
- **Correções da revisão 1 (2026-11-30).** Nenhum valor que já estava no dossier mudou. Mudou a leitura: E1, ponto (3)
  (os 21 084 são quem se consegue contar pelos pedidos à AT, não «o único grupo com prova de proteção»; há a proteção do
  art. 36.º por idade ou deficiência, N26; o pedido era anual e o número é cumulativo 2013–2022), A3 e V1 («pediram o
  comprovativo», não «têm a proteção»), N7 (cumulativo), N13 («no máximo» 17,0%); E1, ponto (4) (a lei **permite** a
  atualização pelo coeficiente, a iniciativa é do senhorio; a remissão para o coeficiente nos arts. 35.º e 36.º é de
  2023, mas «manda» estava errado; N27); prova de E1 (o ECO já tem a ressalva no título e no texto e deixa de servir de
  prova da crença; a frase «rendas antigas e que se encontram congeladas» é só da Lusa de 21/11/2023, F7; a legenda do
  DN é conjetural); N19 (a PlanAPP não indica a data de referência da idade); citação «não se traduz num novo contrato»
  (literal na p. 23). Novos: N23–N25 (as três linhas do CSV da PlanAPP sem ID), N26 (art. 36.º), N27 (atualização pelo
  coeficiente), N28 (estimativas do Governo de 2026, cerca de 130 mil e 30 a 50 mil, sem método, fora do texto da PL),
  N29 (estado da PL 103/XVII: em especialidade a 2026-11-30); F11–F17. No script: só a descrição da linha
  `arrendatarios_rabc_fora_dos_censos` (21 681), que passou a dizer que a causa não é medida; script corrido de novo a
  2026-11-30 (`--cache` com as respostas do INE do mesmo dia): todos os CSV e `old-rents-data.ts` iguais, salvo essa
  descrição.
- **Correções da revisão 2 (2026-11-30).** Nenhum valor mudou; nenhum ID mudou de sentido; o script não mudou (não
  produz nenhum dos números tocados). (D1) **N26:** acrescentado o art. 35.º, n.º 1, na redação da Lei 56/2023 («o
  contrato não transita para o NRAU»), lido na compilação (F16, versão n.º 7); os prazos de transição anteriores (5 anos,
  Lei 31/2012; 8 anos, Lei 43/2017; 10 anos, Lei 2/2020), a renda fixa nesse período, a transição promovida pelo senhorio
  no fim (n.º 6) e a suspensão dos prazos pela Lei 12/2022 (F3, p. 9). Conclusão: desde 2023 a lei diz o mesmo do
  comprovativo e da idade ou deficiência (não transitam); no art. 36.º a mudança de 2023 é de redação (já exigia
  acordo desde 2012), no art. 35.º é de efeito. Acrescentado também, da PlanAPP (p. 7), o que muda para o inquilino com a
  transição (renda renegociada; contrato com prazo certo de cinco anos, ou denúncia com indemnização), para a frase L3
  da revisão. E1, ponto (3), anotado. (D2) **N30 novo:** o limiar de cinco RMNA abrange, segundo a PlanAPP, «a larga
  maioria» dos rendimentos dos agregados portugueses (pp. 12 e 22). Nota de citação: na p. 12 a forma é «abranja»
  (a revisão escreveu «abrange»); a p. 22 diz «inclui». Sem valor em euros. A3 e E1 remetem para N30. (D3) **N28 (b):**
  atribuição a «o Governo» (a Lusa escreve «o Governo refere… e estima»), numa peça feita com respostas do Ministério
  das Infraestruturas e Habitação a questões da Lusa; só o trecho entre aspas interiores é citação; as duas datas são de
  publicação (15/07 e 27/07/2026), e os «12 dias» deixam de ser intervalo entre declarações. F14 reaberta a 2026-11-30.
  (D4) **N27, Acórdão do TC 499/2026:** reconferido no texto do Tribunal Constitucional (F18), com a retificação do
  Acórdão 593/2026 (só a identificação do diploma). A decisão é a que o dossier descrevia; cai a marca «não
  reconferida».
- **Fora do dossier, e porquê:**
  - 87,2% abaixo de 200 € em 2011: ver acima.
  - Renda média de 137 € para os contratos até 1990 (imprensa, 2023): o INE não publica médias por época do contrato;
    não conseguimos reproduzir o número sem escolher um valor para o escalão aberto. Usar escalões (N14–N17).
  - «Cerca de 120 mil arrendamentos habitacionais com rendas congeladas» (legenda do DN, 27/02/2026, F6): sem fonte; é
    o próprio equívoco E1.
  - Estimativa de 30 a 50 mil contratos hoje (no dossier anterior, «sem fonte identificada»): **fonte encontrada na
    revisão 1** — é do Governo, em respostas à Lusa (27/07/2026), sem método. Entra como N28, com a de cerca de 130 mil
    do ministro (15/07/2026), só como estimativas do Governo, nunca como contagem.
  - Pedidos de compensação ao IHRU (DN, F6: «pelo menos 4963 requerimentos, dos quais 4721 foram deferidos», segundo a
    Secretaria de Estado da Habitação; outras contagens antigas na imprensa): medem senhorios que pediram compensação,
    não contratos; chegam pela imprensa.
  - Custos da compensação no estudo PlanAPP (26,6 a 653 M€ por ano, pp. 23–26): cenários, com limitações de cobertura
    declaradas (cobertura média de 41%, p. 24).
  - Censos 2001 (INE 0003888, a mesma tabela): daria um terceiro ponto, mas o editor pediu simplicidade. Fica como
    extensão possível (decisão da Paragem 2).

## 6. Material para o fio B
- **D. Amélia** (fictícia, das partes 1 e 2: contrato de 1978 em Lisboa, respondeu em março de 2013 à carta da senhoria
  a invocar baixo rendimento; hoje com 74 anos). Cai na época «Antes de 1987» dos Censos 2021 (N1) e é, pelo perfil, uma
  dos 21 084 que pediram o comprovativo (N7): grupo com renda média de 166,54 € (N18), em que 9 693 dos 21 614 têm entre
  71 e 80 anos e 80,9% mais de 70 (N19). Fictício: sim. Não lhe atribuir uma renda concreta: N18 é uma média de grupo.
  Para a comparar com um contrato recente, usar escalões de 2021: a mediana dos contratos de 2017–2021 cai em «De 300 a
  399,99 euros» (N15).
- **A rua de 100 casas arrendadas** (escala, como o waffle da parte 2): em 2021, 16 em cada 100 tinham contrato até 1990
  (N3: 16,4%); em 2011, cerca de 35 (N9: 34,5%). Fictício: não (proporções dos Censos). Números: N3, N9.

## 7. Propostas de visualização
| ID | Conclusão que o gráfico mostra | Dados | Restrições de honestidade | Bom para «adivinha primeiro»? |
|---|---|---|---|---|
| V1 | Dos 151 620 contratos antigos, 27 537 são de senhorios públicos ou sem fins lucrativos, e só 21 084 inquilinos com senhorio privado pediram o comprovativo de baixo rendimento entre 2013 e 2022 (revisão 1: «proteção» retirada) | `planapp-contratos-anteriores-1990.csv` (N1, N4, N5, N7) | Barras aninhadas com área proporcional; dizer que N7 são pessoas e N5 alojamentos; não chamar «congeladas» a nenhuma barra; não chamar «protegidos» aos 21 084 nem «sem proteção» ao resto (N26: a proteção por idade ou deficiência não aparece nestes dados); rótulo do resto: «sem pedido registado» | sim — «dos 124 083 contratos com senhorio privado, que parte tem inquilinos que pediram o comprovativo?» (contraria E1) |
| V2 | A renda dos contratos até 1990 concentra-se nos escalões baixos; a dos contratos de 2017–2021, não | `renda-contratos-ate-1990-vs-recentes-2021.csv` (N14–N17, N22) | Só 2021 (não juntar 2011); escalões do INE com larguras desiguais: barras por escalão com o rótulo do escalão, sem eixo contínuo de euros; % de cada grupo, não contagens; nominal de 2021; nota de que inclui senhorios públicos | sim — «que parte paga menos de 200 €?» (N16: 78,9% contra 11,0%) |
| V3 | Os contratos até 1990 diminuíram entre 2011 e 2021, enquanto o arrendamento cresceu | `contratos-ate-1990-2011-2021.csv` (N1, N2, N8, N9, N10, N21) | Barras em zero; só dois pontos, sem linha entre eles; mostrar o peso (34,5% → 16,4%) ou a contagem ao lado do total, não só a contagem; nota de que a descida não tem causa medida | sim — «que parte das casas arrendadas tinha contrato até 1990 em 2021?» (16,4%) |

## 8. Metodologia
Contámos as casas arrendadas de residência habitual com contrato celebrado até 1990 nos Censos 2011 e 2021 do INE,
somando as épocas do contrato que acabam em 1990 (em 2011, «Antes de 1975», «1975 - 1986» e «1987 - 1990»; em 2021,
«Antes de 1987» e «Entre 1987 e 1990»). O script confere que escalões e épocas somam os totais do INE, que nenhuma época
atravessa 1990 e que o total de 2021 coincide com o do estudo da PlanAPP (151 620); correu de ponta a ponta em
2026-11-30. Os dois indicadores têm o mesmo nome, as mesmas definições e a mesma pergunta nos questionários, por isso a
contagem é comparável entre censos. A renda vem em escalões nominais; mostramos a distribuição e o escalão mediano de
2021, não uma média, e não comparamos rendas de 2011 e 2021 (euros de anos diferentes, grelhas diferentes e um grupo que
perdeu 43,6% dos contratos). Do estudo da PlanAPP (novembro de 2023, feito com o INE e a AT) tirámos a parte com senhorio
público ou sem fins lucrativos e o perfil de quem pediu o comprovativo de baixo rendimento entre 2013 e 2022. Limitação
principal: os Censos registam a data do contrato, não o regime legal; um contrato que passou ao NRAU mantém a data.
Os 21 084 contam quem pediu o comprovativo pelo menos uma vez entre 2013 e 2022; não contam quem está protegido por idade
ou deficiência (art. 36.º do NRAU). As regras legais (proteções e atualização pelo coeficiente) foram lidas no texto dos
artigos e das suas versões (NRAU, Código Civil e Lei 56/2023, compilação da PGDL usada na parte 1).

Dados e código:
- Script: `scripts/build-lei-das-rendas-antigas.py` (só biblioteca padrão; `--cache DIR`; `CONSULTED = 2026-11-30`).
  Corre com `python3 -I scripts/build-lei-das-rendas-antigas.py --cache <pasta temporária>`.
- CSV: `apps/web/public/data/lei-das-rendas-antigas/` — `contratos-ate-1990-2011-2021.csv`,
  `rendas-por-epoca-do-contrato-2011-2021.csv`, `renda-contratos-ate-1990-vs-recentes-2021.csv`,
  `planapp-contratos-anteriores-1990.csv`. Cada linha tem a fonte.
- Dados da página: `apps/web/src/app/(public)/publicacoes/lei-das-rendas-antigas/old-rents-data.ts` (gerado; inclui
  `derived`). Não usar `derived.upTo1990ShareBelow200_2011` (secção 5).
- Os valores da PlanAPP estão transcritos no script como constantes, com a página; o script confere as somas
  (151 620 − 27 537 = 124 083; 21 614 − 530 = 21 084; 43 295 − 21 681 = 21 614; Tabelas 1 e 6 somam 21 614; 80,9% e
  70,5% recalculados).

## 9. Fontes
Consulta: INE (F1, F2, F10) em 2026-11-30; restantes em 2026-11-28.
- **F1:** INE, Censos 2021, indicador 0012508 — alojamentos familiares clássicos arrendados de residência habitual por
  escalão do valor mensal da renda e época de celebração do contrato de arrendamento (NUTS 2024). Última atualização:
  2024-03-19. https://www.ine.pt/xurl/indx/0012508 · API: https://www.ine.pt/ine/json_indicador/pindica.jsp?op=2&varcd=0012508&Dim2=PT&lang=PT
  · Metadados: https://www.ine.pt/ine/json_indicador/pindicaMeta.jsp?varcd=0012508&lang=PT e
  https://www.ine.pt/bddXplorer/htdocs/minfo.jsp?var_cd=0012508&lingua=PT
- **F2:** INE, Censos 2011, indicador 0006333 — o mesmo cruzamento, geografia de 2011. Última atualização: 2012-11-20.
  https://www.ine.pt/xurl/indx/0006333 · API: https://www.ine.pt/ine/json_indicador/pindica.jsp?op=2&varcd=0006333&Dim2=PT&lang=PT
  · Metadados: https://www.ine.pt/ine/json_indicador/pindicaMeta.jsp?varcd=0006333&lang=PT e
  https://www.ine.pt/bddXplorer/htdocs/minfo.jsp?var_cd=0006333&lingua=PT
- **F3:** PlanAPP, «Contratos de arrendamento anteriores ao Regime de Arrendamento Urbano: estudo de quantificação e
  caracterização», novembro de 2023 (feito com o INE e a AT, ao abrigo do art. 228.º da Lei 12/2022). Lido em
  2026-11-28; ligação confirmada em 2026-11-30.
  https://www.planapp.gov.pt/wp-content/uploads/2024/10/PLANAPP-Estudo-ContratrosArrendamento.pdf
- **F4:** INE, Censos 2011, questionário de alojamento familiar (cópia no arquivo de questionários da Divisão de
  Estatística da ONU). https://unstats.un.org/unsd/Demographic/sources/census/quest/PRT2011prLivingQuarterForm.pdf
- **F5:** INE, Censos 2011, Manual do Recenseador, pp. 98–99 (cópia no IPUMS International).
  https://international.ipums.org/international/resources/enum_materials_pdf/enum_instruct_pt2011a.pdf
- **F6:** Fernanda Câncio, «Rendas congeladas. Compensação do Estado chega a menos de 5000 senhorios», DN, 27/02/2026.
  https://www.dn.pt/sociedade/rendas-congeladas-compensao-do-estado-chega-a-menos-de-5000-senhorios
- **F7:** Lusa, «Apoiar descongelamento das rendas antigas para preços de mercado custaria 653 milhões de euros por
  ano», Observador, 21/11/2023.
  https://observador.pt/2023/11/21/apoiar-descongelamento-das-rendas-antigas-para-precos-de-mercado-custaria-653-me-por-ano/
- **F8:** Lusa, «Governo aprova compensação aos senhorios de rendas anteriores a 1990», Observador, 30/11/2023.
  https://observador.pt/2023/11/30/governo-aprova-compensacao-aos-senhorios-de-rendas-anteriores-a-1990/
- **F9:** António Costa, «Rendas congeladas. Universo potencial é de 150 mil imóveis», ECO, 23/02/2023.
  https://eco.sapo.pt/2023/02/23/rendas-congeladas-universo-potencial-e-de-150-mil-imoveis/
- **F10:** INE, Censos 2021, questionário do agregado doméstico privado e alojamento (cópia para informação), perguntas
  sobre a condição de ocupação, a época do contrato, o escalão da renda e o apoio ao arrendamento. Texto extraído
  localmente do PDF. https://censos.ine.pt/scripts/censos_css_js/quest/PT_ma_Q_AgrDomesticoAlojamento_Censos2021_INE.pdf

Acrescentadas na revisão 1 (consulta: 2026-11-30):
- **F11:** Assembleia da República, Proposta de Lei 103/XVII/1 (Governo), página da iniciativa: fases, votação na
  generalidade e documentos. https://www.parlamento.pt/ActividadeParlamentar/Paginas/DetalheIniciativa.aspx?BID=377135
  · Votação na generalidade: DAR I série n.º 7, 01/10/2026, p. 126,
  https://debates.parlamento.pt/catalogo/r3/dar/01/17/02/007/2026-10-01/126?pgs=126&org=PLC
- **F12:** Texto da Proposta de Lei 103/XVII (PDF da AR, 75 pp., digitalizado: exposição de motivos, autorização e
  anteprojeto de decreto-lei), ligado na página F11 («Texto»). Lido por OCR local (Vision, macOS); procurámos números de
  contratos anteriores a 1990 e não há nenhum.
- **F13:** Filomena Lança, «“Vamos resolver metade das rendas antigas”, garante Pinto Luz», Jornal de Negócios,
  15/07/2026. https://www.jornaldenegocios.pt/economia/habitacao/detalhe/vamos-resolver-metade-das-rendas-antigas-garante-pinto-luz
- **F14:** Lusa, «Fundo de Emergência Habitacional vai apoiar famílias com rendas descongeladas», Observador, 27/07/2026
  (a mesma peça na RTP). https://observador.pt/2026/07/27/fundo-de-emergencia-habitacional-vai-apoiar-familias-com-rendas-descongeladas/
- **F15:** Rosa Soares, «Morte de titular do contrato abre a porta a actualização de rendas antigas», Público, 13/08/2026
  (parte aberta; o resto é para assinantes). https://www.publico.pt/n2184872
- **F16:** PGDL, Legislação (textos consolidados e versões anteriores), compilados em `data/lei-das-rendas/artigos.json`
  (consulta da compilação: 2026-11-14; lidos a 2026-11-30): NRAU (Lei 6/2006) arts. 24.º, 26.º–28.º, 30.º, 35.º e 36.º,
  todas as versões; Código Civil art. 1077.º; Lei 56/2023 arts. 35.º, 36.º, 53.º, 54.º e 55.º.
  https://www.pgdlisboa.pt/leis/lei_mostra_articulado.php?nid=3709&tabela=leis (Lei 56/2023)
- **F17:** Diário da República, Lei n.º 56/2023, de 6 de outubro (Mais Habitação). Referência oficial do diploma; o site
  só mostra o texto com JavaScript, por isso o texto foi lido na F16.
  https://diariodarepublica.pt/dr/detalhe/lei/56-2023-222477692

Acrescentada na revisão 2 (consulta: 2026-11-30):
- **F18:** Tribunal Constitucional, Acórdão n.º 499/2026 (3.ª Secção, proc. 464/2025, 27/05/2026), retificado pelo
  Acórdão n.º 593/2026 (15/06/2026). https://www.tribunalconstitucional.pt/tc/acordaos/20260499.html ·
  https://www.tribunalconstitucional.pt/tc/acordaos/20260593.html (é a F10 da parte 1)
- F3 relida a 2026-11-30 (pp. 7–9, 12 e 22) e F14 reaberta a 2026-11-30.
