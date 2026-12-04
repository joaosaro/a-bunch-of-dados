# Revisão 1: lei-das-rendas-antigas (parte 3), rascunho v1

Revisor: editor-economico · data da revisão: 2026-11-30 · material: `rascunho.md`, `dossier.md` (v1), `mapa-numeros.md`.
Data de publicação não indicada no rascunho; assumi 2026-11-30 («hoje») para avaliar «último dado» e «desatualizado».

Legenda do tipo de correção usada abaixo: **[D]** erro ou lacuna do dossier · **[N]** número ou facto do rascunho que difere do dossier ou está fora dele · **[L]** língua ou legibilidade.

---

## 1. Veredito

**Publicar com correções.**

Os números estão certos. Todos os valores do INE e da PlanAPP que o artigo usa batem com o dossier, com os CSV e com as fontes primárias (verifiquei os dois indicadores do INE na API e o PDF da PlanAPP). O mapa de números está completo e sem divergências de valor, unidade ou período. O título é verdadeiro sozinho e o tratamento do equívoco («a data não é o regime») é honesto e bem calibrado.

O que tem de mudar é a **formulação da «proteção»** (o artigo passa de «pediram o comprovativo» para «têm a proteção documentada» e «único grupo protegido», o que a PlanAPP não permite, e omite que há outra via de proteção, a do artigo 36.º, por idade ou deficiência), a **forma como o ECO é usado como exemplo do equívoco** (o título dele já diz «potencial» e o texto avisa que os Censos não mostram quem transitou), uma **citação do DN cortada** («Existirão»), duas afirmações **fora do dossier** que precisam de confirmação (a atualização anual «desde 2023» e «nenhuma estatística oficial» sobre quantos contratos existem hoje) e a falta de **explicação de três termos** que o leitor não conhece (NRAU, comprovativo de baixo rendimento, período transitório). Nenhuma correção muda o título nem o argumento; a correção da «proteção» reforça-o.

---

## 2. Verificação de factos

Passo (a): artigo contra dossier. Passo (b): dossier contra fonte primária. Consultas a 2026-11-30.

| Nº | ID dossier | Afirmação | Estado | Valor correto / nota | Fonte |
|---|---|---|---|---|---|
| C1 | N1 | 151 620 casas arrendadas com contrato até 1990 (Censos 2021) | ✅ Verificado | 135 102 («Antes de 1987») + 16 518 («Entre 1987 e 1990») = 151 620; coincide com PlanAPP p. 11 | INE, Censos 2021, indicador 0012508 (API, atualização 2024-03-19); PlanAPP p. 11 |
| C2 | N2 | 922 810 casas arrendadas de residência habitual, 2021 | ✅ Verificado | total do indicador = 922 810 | INE 0012508 |
| C3 | N3 | 16,4%; «cerca de uma em cada seis» | ✅ Verificado | 151 620 / 922 810 = 16,43%; 1/6 = 16,7%, aceitável | INE 0012508; cálculo |
| C4 | N8 | 268 912 em 2011 | ✅ Verificado | 153 209 + 88 854 + 26 849 = 268 912 | INE, Censos 2011, indicador 0006333 (API, atualização 2012-11-20) |
| C5 | N9 | 778 883 casas arrendadas em 2011; 34,5%; «mais de uma em cada três» | ✅ Verificado | 268 912 / 778 883 = 34,53% | INE 0006333 |
| C6 | N10 | «Deixaram de aparecer» 117 292 contratos, −43,6% | ✅ Verificado | 151 620 − 268 912 = −117 292; −43,62% | cálculo sobre C1 e C4 |
| C7 | N21 | Total de casas arrendadas +18,5% | ✅ Verificado | 922 810 / 778 883 − 1 = 18,48% | cálculo |
| C8 | N3, N9 (A1) | Peso «menos de metade» do de 2011 | ✅ Verificado | 16,4 / 34,5 = 0,48 | cálculo |
| C9 | N16 | 78,9% dos contratos até 1990 abaixo de 200 €; «quase quatro em cada cinco» | ✅ Verificado | 119 640 / 151 620 = 78,91% | INE 0012508 (CSV conferido com a API) |
| C10 | N16 | 11,0% dos contratos de 2017–2021 abaixo de 200 €; «1 em cada 9» | ✅ Verificado | 46 002 / 417 576 = 11,02%; 1/9 = 11,1% | INE 0012508 |
| C11 | N22 | 47,9% e 3,8% abaixo de 100 € | ✅ Verificado | 72 605 / 151 620 = 47,89%; 16 007 / 417 576 = 3,83% | INE 0012508 |
| C12 | N14, N15 | Mediana em «100 a 149,99 €» (até 1990) e «300 a 399,99 €» (2017–2021) | ✅ Verificado | acumulados 47,9% → 66,1% e 30,1% → 53,7%; a mediana cai nos escalões indicados | INE 0012508 |
| C13 | N4, N6 | 27 537 (18,2%) com senhorio público ou sem fins lucrativos | ✅ Verificado | PlanAPP p. 12: «27 537 são propriedade de uma entidade pública ou de uma organização sem fins lucrativos»; 27 537 / 151 620 = 18,16% | PlanAPP, nov. 2023, p. 12 |
| C14 | N5 | 124 083 com senhorio privado | ✅ Verificado | PlanAPP p. 12 | idem |
| C15 | N11 | 223 185 pessoas nesses 124 083 | ✅ Verificado | PlanAPP, anexo V: «223 185 indivíduos residentes em 124 083 alojamentos» | PlanAPP, anexo V (p. 102 do dossier) |
| C16 | N7 | 21 084 inquilinos que pediram o comprovativo (2013–2022), com senhorio privado e nos Censos 2021 | ✅ Verificado | PlanAPP p. 11: são «todos os arrendatários que fizeram pedido de RABC, cujo senhorio tem natureza privada e que constam do Censos 2021 com um contrato […] anterior a 1990». São pessoas | PlanAPP p. 11 |
| C17 | N13 | «Cerca de 17%», «menos de um em cada cinco» | ✅ Verificado (ver nota no ponto 3) | 21 084 / 124 083 = 16,99% | cálculo |
| C18 | N19 | 21 614 = 21 084 + 530; 80,9% com mais de 70 anos | ✅ Verificado | PlanAPP p. 11 (21 614 e 530); p. 25 (80,9%); Tabela 6. Ver nota sobre a data de referência da idade | PlanAPP pp. 11, 16, 25 |
| C19 | N20 | 18 462 agregados com IRS de 2020; 70,5% até 15 992 € | ✅ Verificado | Tabela 4, escalão «11 285 € a 15 992 €», acumulado 70,5%; rendimento declarado no IRS, não RABC | PlanAPP p. 15 |
| C20 | N18 | Renda média de 166,54 € dos 21 084, estimativa pelos escalões dos Censos | ✅ Verificado | PlanAPP p. 13: «Em média, a renda paga por estes 21 084 arrendatários é de 166,54€»; pontos médios dos escalões (pp. 22 e 104) | PlanAPP p. 13 |
| C21 | F3 | A transição para o NRAU «não se traduz num novo contrato» | ✅ Verificado | citação literal na p. 23; na p. 11 está em forma verbal («não se traduzir»). Citar a p. 23 | PlanAPP pp. 11 e 23 |
| C22 | F3 | A PlanAPP avisa que não se pode presumir que transitaram todos os que não pediram o comprovativo | ✅ Verificado | PlanAPP p. 12 | PlanAPP p. 12 |
| C23 | F10, F4 | Citações das perguntas dos Censos 2021 e 2011 | ✅ Verificado (pass. a) | texto igual ao do dossier; não reabri os PDF dos questionários | dossier, ressalvas |
| C24 | F9 | «Rendas congeladas. Universo potencial é de 150 mil imóveis», ECO, 2023 | ⚠️ Impreciso (uso) | Título e data (23/02/2023) exatos. Mas o título diz «potencial» e o texto avisa que os Censos não permitem saber quantos contratos já passaram ao regime novo; o corpo dá 151 520 (não 151 620). Usá-lo como exemplo de «a ideia fica» é injusto | ECO, 23/02/2023 |
| C25 | F6 | DN, fevereiro de 2026: «cerca de 120 mil arrendamentos habitacionais com rendas congeladas» | ⚠️ Impreciso (citação cortada) | A legenda diz «**Existirão** cerca de 120 mil arrendamentos habitacionais com rendas congeladas». O rascunho omite «Existirão». Data confirmada: 27 fev. 2026, Fernanda Câncio | DN, 27/02/2026 |
| C26 | F8 | O Governo aprovou em 2023 uma compensação aos senhorios de rendas anteriores a 1990 | ✅ Verificado | Observador/Lusa, 30/11/2023; o corte é «antes de 18 de novembro de 1990» | Observador, 30/11/2023 |
| C27 | (parte 1) | «A proposta de lei que está no Parlamento» (PL 103/XVII) | 🚩 Fora do dossier | Pesquisa a 2026-11-30: Público e DN, 13/08/2026, dizem que a proposta «já deu entrada na Assembleia da República» sob a forma de autorização legislativa. Não consegui confirmar o número nem a fase. Manter a marca [EDITOR] e confirmar à data de publicação. A ligação a F8 nessa frase está mal posta (F8 é de 2023) | Público/DN, 13/08/2026 (não primárias) |
| C28 | (parte 1) | «Desde 2023, a lei manda atualizar estas rendas todos os anos pelo coeficiente» | 🚩 Fora do dossier / ⚠️ Impreciso | O dossier só a tem em E1 (4) por remissão ao dossier da parte 1. Fontes secundárias indicam que a atualização anual pelo coeficiente (art. 24.º do NRAU) é uma faculdade do senhorio e que já se aplicava a estas rendas antes de 2023; «manda» e «desde 2023» podem estar errados. Confirmar no texto da lei | Lei n.º 56/2023; art. 24.º NRAU (não li o texto) |
| C29 | (parte 1) | D. Amélia: contrato de 1978, Lisboa, resposta em março de 2013, 74 anos, contrato nunca transitou | 🚩 Fora do dossier (aceite) | Vem da parte 1 e está marcado. «Nunca chegou a passar ao regime novo» não está neste dossier | dossier, secção 6; parte 1 |
| C30 | — | «Quantos contratos destes existem hoje, nenhuma estatística oficial diz» | ❓ Não verificável | Notícias de agosto de 2026 referem uma estimativa do Governo para a proposta de lei (cerca de 130 mil contratos anteriores a 1990, segundo uma síntese do idealista que não consegui abrir). Se existir na exposição de motivos da PL, o «nenhuma estatística oficial» cai. O dossier excluiu estimativas de 30 a 50 mil «sem fonte»; esta é outra | pesquisa web; confirmar na PL |
| C31 | E1 (3) | «O único grupo com prova documental de proteção são os 21 084» | ❌ Errado (dossier) | A PlanAPP (p. 8) descreve também a proteção do art. 36.º (inquilinos com 65 ou mais anos ou deficiência ≥ 60%), que não depende deste comprovativo. Ver pontos 3 e «Correções ao dossier» | PlanAPP pp. 7–9 |
| C32 | N19 | «Tinham mais de 70 anos» | ⚠️ Impreciso | O dossier e o rascunho não sabem a que data se refere a idade (nota 3 do rascunho). «Tinham» sugere 2021 ou o pedido; usar o presente do estudo («têm», segundo o estudo) ou dizer «na altura do estudo» só se a PlanAPP o disser | PlanAPP p. 16 |
| C33 | F3, F6 | Datas, períodos, «2013–2022», «IRS de 2020», art. 228.º da Lei n.º 12/2022, DL 321-B/90 de 15 de outubro | ✅ Verificado | PlanAPP pp. 9, 11, 15 | PlanAPP |

Resumo do mapa de números: sem divergências. Linhas do CSV da PlanAPP sem ID (166 837, 43 295, 21 681) estão na PlanAPP p. 11 e batem com o PDF. A descrição «morte, lar, mudança, fim do contrato» da linha dos 21 681 é da própria PlanAPP (p. 11), por isso não contradiz o dossier, mas é uma interpretação do estudo, não uma medição.

---

## 3. Rigor económico

- **«Proteção documentada» é mais do que os dados dizem.** O subtítulo («o comprovativo de baixo rendimento que os protege»), o palpite Q2, o título do V2 («só 21 084 inquilinos têm a proteção documentada») e a barra «sem prova nos dados» sugerem que os outros 103 mil inquilinos privados não estão protegidos. Três razões para recuar: (1) a PlanAPP (p. 8) descreve uma segunda proteção, a do art. 36.º (65 ou mais anos, ou deficiência), que não passa por este comprovativo, e o rascunho já diz que 80,9% de quem o pediu tem mais de 70 anos, ou seja, os grupos sobrepõem-se; (2) o comprovativo tem de ser pedido todos os anos e a PlanAPP avisa que cumprir a condição num ano «não é garantia de que a mantivesse posteriormente», e que pode ter havido transição mesmo nos contratos com comprovativo (p. 12); (3) o dado é cumulativo 2013–2022, não um retrato de 2021 ou de hoje. Correção: dizer o que se contou («pediram às Finanças o comprovativo, entre 2013 e 2022») e não «têm a proteção».
- **Efeito de unidades em Q2/V2.** Misturar pessoas (21 084) com casas (124 083) está bem avisado. Há um reforço honesto possível: como cada casa tem pelo menos um inquilino, o número de casas com pedido é igual ou inferior a 21 084, logo a parte das casas é «no máximo cerca de 17%». «Menos de um em cada cinco» fica assim robusto, e não apenas «aproximado». Opcional.
- **O ECO como exemplo do equívoco.** O título do ECO já tem a ressalva («potencial») e o corpo avisa que os Censos não mostram quantos contratos já transitaram. O rascunho diz que as notícias põem a ressalva «no corpo do texto» e «nos títulos… fica a ideia»; para o ECO isso não é exato. Manter o ECO só com essa nuance, ou trocar por um exemplo sem ressalva.
- **Citação do DN cortada.** «Existirão cerca de 120 mil…» é uma conjetura do jornal; sem «Existirão» o texto parece uma afirmação. Citar inteira.
- **«Nem “congelada” é a palavra certa: desde 2023, a lei manda…».** Afirmação sem sustentação neste dossier (C28). Se a atualização pelo coeficiente é uma faculdade do senhorio e já existia antes de 2023, «desde 2023» e «manda» estão errados. O argumento («congelada» é simplificação) mantém-se; a frase tem de ser confirmada na lei ou reformulada («a lei prevê a atualização anual das rendas pelo coeficiente publicado pelo INE»).
- **«Nenhuma estatística oficial».** Frase repetida em vários sítios (gancho, §1, §4, caixa final) e peça central do argumento. Antes de publicar, ver se a exposição de motivos da proposta de lei traz um número oficial (C30). Se trouxer, escrever «não há contagem do INE depois de 2021; a proposta de lei do Governo avança uma estimativa de X, sem explicar como» e citar.
- **«Um inquilino cujo contrato já transitou continua a responder aos Censos com a data antiga».** É uma inferência razoável (a PlanAPP diz que os transitados «mantêm a data»), mas o comportamento do respondente não está medido. Suavizar: «deve responder» / «pela regra do questionário».
- **Média contra mediana (D. Amélia, 166,54 € contra «300 a 399,99 €»).** O rascunho avisa que não são a mesma medida, e faz bem. Mas é a única comparação do artigo que mistura média de um subgrupo com escalão da mediana de outro grupo, e o leitor reterá «166 contra 300». Alternativa: dizer só que a média de quem pediu o comprovativo é 166,54 € e remeter para o gráfico V3 para a comparação como-com-como.
- **Escala.** Bem dada: pesos em % do total de casas arrendadas, 1 em cada 6, 35 em cada 100. Falta, se couber, um termo de comparação para os 151 620 (por exemplo, a que parte do parque habitacional corresponde); não essencial.
- **Causalidade.** Bem evitada: «Porquê, os dados não dizem». Manter.
- **Opinião como facto.** Não há. A última frase do §4 («parte de um número que não encontrámos publicado…») é claramente da redação; está bem.

---

## 4. Revisão linguística

**Ortografia / AO90**
- Sem erros. «actualizações» nas citações da pergunta de 2011 é grafia do original, aceitável entre aspas.

**Brasileirismos**
- Nenhum. O tratamento por «tu» («tenta tu», «lembra-te») é coerente com as partes 1 e 2.

**Números e unidades**
- Formato certo: vírgula decimal, espaço nos milhares (151 620), «p.p.» não usado, nenhuma ocorrência de «bilião/bilhão».
- O símbolo «€» aparece no corpo do texto («200 €», «166,54 €», «15 992 €»). A regra do projeto é «euros» por extenso no texto corrido e «€» só em tabelas e gráficos. Confirmar a norma da casa nas partes 1 e 2 e uniformizar.
- «−43,6%» no Em resumo: preferir «43,6% a menos» ou manter «−43,6%» só entre parênteses (já está assim); sinal de menos tipográfico (−) correto.
- «16,4%» e «cerca de uma em cada seis»: bem; «35 em cada 100» (V1) e «34,5%» coexistem, aceitável porque o título do gráfico arredonda.

**Gramática e pontuação**
- §1, parágrafo da D. Amélia: «…a dizer que o rendimento do agregado era baixo, e o contrato dela nunca chegou…» tem vírgula antes de «e» com sujeitos diferentes; trocar por ponto e vírgula ou frase nova.
- «E isto mexe contigo porquê?» (título do §4): ordem pouco natural em PT-PT; alternativa «E porque é que isto te interessa?».
- «Postos ao lado dos 124 083 contratos…, são cerca de 17%»: «Postos ao lado» é cru; «Em relação aos 124 083…».
- «Dos 21 614 que pediram o comprovativo (os 21 084 e mais 530 com senhorio público)»: acrescentar «inquilinos» («Dos 21 614 inquilinos que pediram…») para ficar claro que são pessoas.
- Maiúsculas: «Censos» com maiúscula (como no INE) está coerente. «D. Amélia» e «Sónia» corretos.
- «Número-gancho»: «tinham, nos Censos 2021, um contrato celebrado em 1990 ou antes. Quantas têm a renda «congelada», nenhum número oficial diz.» Bom, mas «Quantas têm» refere-se a «casas» a duas frases de distância; ok.

---

## 5. Legibilidade

Cinco mudanças, por ordem de valor.

1. **Explicar o comprovativo antes de o usar.** O leitor não sabe o que é «o comprovativo de baixo rendimento» nem porque protege. Uma frase no §2, antes do Q2:
   - Antes: «…pediram às Finanças o comprovativo de baixo rendimento, o documento que os protege no regime de transição».
   - Depois: «Quando o senhorio quer passar o contrato para o regime novo, o inquilino pode pedir às Finanças um comprovativo de que o rendimento do agregado é baixo (menos de cinco retribuições mínimas anuais). Com ele, durante um período de transição, o contrato não pode terminar e a renda só pode subir até um limite.»
2. **Explicar «NRAU» e «período de transição» na primeira vez.** Antes: «fora do regime novo, o NRAU». Depois: «fora do regime novo, o Novo Regime do Arrendamento Urbano (NRAU), de 2006». O ano de 2006 vem da Lei n.º 6/2006 citada na PlanAPP; confirmar. Explicar também «RABC» uma vez no Método (já está no §4 do Método; cabe numa frase no corpo).
3. **Aliviar o parágrafo dos números no §1.** Antes: «Nos Censos 2021 havia 922 810 casas arrendadas que eram a residência habitual de quem lá vivia, e 151 620 tinham contrato de 1990 ou anterior: 16,4% [N1, N2, N3]. Dez anos antes, nos Censos 2011, eram 268 912 em 778 883, ou 34,5%.» Depois: deixar só 151 620 e 16,4% no texto, e 2011 (34,5%) com uma frase; as contagens completas já estão no V1 e no separador Dados.
4. **Subtítulo mais curto.** Hoje tem seis números e três ideias. Proposta: «Nos Censos 2021, 151 620 casas arrendadas tinham contrato de 1990 ou anterior: 16,4% do total, menos de metade do peso de 2011. Mas os Censos contam a data do contrato, não o regime da renda.» Os 78,9% e os 21 084 vêm no corpo.
5. **Reduzir os palpites.** Três palpites (Q1, Q2, Q3) e três gráficos no mesmo artigo cansam. Concordo com a nota 4 do rascunho: Q1 pode sair, porque V1 responde à mesma pergunta; ficam Q2 (que contraria o equívoco) e Q3.

---

## 6. Texto revisto

Texto corrido do artigo, com as correções de facto marcadas **[EDITOR: …]** e as de língua aplicadas sem aviso. Especificações de gráficos e palpites (V1, V2, V3, Q1–Q3): ficam como no rascunho, exceto onde indicado. Os marcadores [Nn], [Fn] etc. foram retirados do texto corrido (continuam no mapa).

**Título.** 151 620 contratos de antes de 1990 não são 151 620 rendas congeladas

**Subtítulo.** Nos Censos 2021, 151 620 casas arrendadas tinham contrato de 1990 ou anterior: 16,4% do total, menos de metade do peso de 2011. Mas os Censos contam a data do contrato, não o regime da renda, e só 21 084 inquilinos pediram às Finanças o comprovativo de baixo rendimento. **[EDITOR: «que os protege» retirado; ver ponto 3. Se o editor preferir o subtítulo mais curto da secção 5, os 21 084 passam para o corpo.]**

**Número-gancho.** 151 620 casas arrendadas tinham, nos Censos 2021, um contrato celebrado em 1990 ou antes. Quantas têm a renda «congelada», nenhum número oficial diz. **[EDITOR: manter só se C30 confirmar que não há contagem oficial; ver ponto 3.]**

**Abertura.**

«Rendas congeladas. Universo potencial é de 150 mil imóveis», titulava o ECO em 2023, com a ressalva no «potencial». Em fevereiro de 2026, uma legenda do DN dizia: «Existirão cerca de 120 mil arrendamentos habitacionais com rendas congeladas». Os números mudam, a ideia fica: os contratos de arrendamento anteriores a 1990 seriam as rendas congeladas, presas a valores antigos e fora do regime novo, o Novo Regime do Arrendamento Urbano (NRAU). **[EDITOR: (1) «Existirão» reposto na citação do DN (C25); (2) o ECO fica com a ressalva do próprio título (C24); (3) «são» passou a «seriam» porque nenhuma das duas peças afirma sem reservas; se o editor preferir manter «são», trocar o ECO por um exemplo sem ressalva.]**

O número de partida existe e é oficial. Mas não conta o que parece. Os Censos perguntam, em cada casa arrendada, em que época foi celebrado o contrato, e pedem que se considere «o contrato em vigor, independentemente das posteriores atualizações do valor da renda». Contam datas, não regimes. Algumas notícias põem a ressalva no corpo do texto; nos títulos e nas legendas, tende a ficar a ideia.

[HeroCounter: 151 620.]

Para não nos perdermos, voltamos à D. Amélia, das partes anteriores. É inventada, mas a história dela segue a lei. Arrenda a mesma casa em Lisboa desde 1978. Em março de 2013, respondeu à carta da senhoria, a Sónia, a dizer que o rendimento do agregado era baixo; o contrato dela nunca chegou a passar ao regime novo. Hoje tem 74 anos. Nos Censos 2021, a casa dela conta-se na época «Antes de 1987». Quantas casas estão como a dela?

**1. Quantos são?**

Antes de veres a resposta, tenta tu. [Q1 pode sair, ver secção 5.]

Cerca de uma em cada seis. Nos Censos 2021, 151 620 das 922 810 casas arrendadas (as que são a residência habitual de quem lá vive) tinham contrato de 1990 ou anterior: 16,4%. Dez anos antes, nos Censos 2011, eram 268 912, ou 34,5%.

[V1: sem alterações de números.]

Em dez anos, deixaram de aparecer nos Censos 117 292 destes contratos, menos 43,6%. No mesmo tempo, o total de casas arrendadas cresceu 18,5%. Por isso o peso dos contratos antigos caiu para menos de metade.

Porquê, os dados não dizem. O INE não separa quem morreu, quem foi para um lar, quem comprou a casa, quem acabou o contrato ou quem fez um contrato novo com o mesmo senhorio. As duas contagens são comparáveis: a mesma pergunta, as mesmas definições e o mesmo corte em 1990 (pormenores no Método). Mas 2021 é a última. Quantos contratos destes existem hoje, nenhuma estatística do INE diz. **[EDITOR: «oficial» passou a «do INE» até C30 estar fechado.]**

Na nossa história, a D. Amélia ficou. Em 2021, seria uma das 151 620.

**2. São todos rendas congeladas?**

Primeira pista: nem todos têm um senhorio como a Sónia. Um estudo da PlanAPP, de novembro de 2023, feito com o INE e a Autoridade Tributária (AT), separou estas casas pelo dono. Das 151 620, 27 537 (18,2%) são de entidades públicas ou de instituições sem fins lucrativos. Ficam 124 083 com senhorio privado, onde viviam 223 185 pessoas.

Segunda pista: um contrato que passou ao regime novo não muda de data. A PlanAPP avisa que a transição para o NRAU «não se traduz num novo contrato». Pela regra do questionário, um inquilino cujo contrato já transitou deve continuar a responder aos Censos com a data antiga. Quantos estão nesse caso, nenhum número oficial diz. **[EDITOR: «continua a responder» suavizado para «deve continuar» (ponto 3).]**

Então, de quantos se sabe que pediram a proteção das Finanças?

**[EDITOR: acrescentar, antes do Q2, uma explicação do comprovativo e do período de transição, com base na PlanAPP, pp. 7–9 (a incluir no dossier como número de contexto, porque hoje só está no PDF):]** Quando o senhorio quer passar o contrato para o regime novo, o inquilino pode pedir às Finanças um comprovativo de que o rendimento do agregado é baixo (inferior a cinco retribuições mínimas anuais). Com ele, durante um período de transição, o contrato não pode terminar e a renda só pode subir até um limite. Há ainda uma proteção à parte para inquilinos com 65 ou mais anos ou com deficiência, que não passa por este comprovativo.

[Q2: pergunta reformulada: «Dos 124 083 contratos até 1990 com senhorio privado, que parte tem inquilinos que pediram às Finanças o comprovativo de baixo rendimento?» Resposta: «Menos de um em cada cinco: 21 084 inquilinos pediram o comprovativo entre 2013 e 2022, cerca de 17% dos 124 083. É uma conta aproximada: uns são pessoas, os outros casas.»]

[V2: título trocado para «Contratos até 1990: só 21 084 inquilinos pediram o comprovativo de baixo rendimento»; rótulo da barra: «pediram o comprovativo de baixo rendimento (2013–2022)» e «sem pedido registado: transitaram ou não, não se sabe». **[EDITOR: «proteção documentada» retirado do título e do rótulo; ver ponto 3.]**]

Menos de um em cada cinco. São 21 084 inquilinos com senhorio privado, ainda nos Censos 2021 com contrato anterior a 1990, que entre 2013 e 2022 pediram às Finanças o comprovativo de baixo rendimento. Em relação aos 124 083 contratos com senhorio privado, são cerca de 17%. A conta é aproximada: os 21 084 são pessoas, os 124 083 são casas, e uma casa pode ter mais de um inquilino. **[EDITOR: opcional, acrescentar «Como cada casa tem pelo menos um inquilino, a parte das casas não passa dos 17%».]**

Quer isto dizer que os outros já pagam renda de mercado? Também não. A PlanAPP avisa que não se pode presumir que transitaram todos os que não pediram o comprovativo. Avisa também que quem o pediu num ano pode já não cumprir a condição noutro. E nem «congelada» é a palavra certa: a lei prevê a atualização anual destas rendas pelo coeficiente de atualização das rendas. **[EDITOR: «desde 2023, a lei manda» retirado: confirmar no art. 24.º do NRAU e na Lei n.º 56/2023 se a atualização anual é obrigação ou faculdade do senhorio e desde quando se aplica a estes contratos (C28). Se não houver confirmação, cortar a frase depois de «a palavra certa».]**

A D. Amélia tem o perfil dos 21 084: senhorio privado, contrato de 1978 e uma resposta à senhoria, em 2013, a invocar baixo rendimento. E o grupo dela tem um retrato. Dos 21 614 inquilinos que pediram o comprovativo (os 21 084 e mais 530 com senhorio público), 80,9% têm mais de 70 anos, segundo o estudo. Dos 18 462 agregados com IRS de 2020, 70,5% declaravam até 15 992 euros por ano. É o retrato de quem pediu o comprovativo, não de todos os inquilinos de contratos antigos. **[EDITOR: «tinham» passou a «têm, segundo o estudo» porque a data de referência da idade não é conhecida (C32).]**

**3. Quanto pagam?**

As rendas antigas têm fama de baixas. Quão baixas? Antes do gráfico, mais um palpite.

[Q3 e V3: sem alterações.]

Quase quatro em cada cinco: 78,9% dos contratos até 1990 pagavam menos de 200 euros por mês; nos contratos de 2017 a 2021, 11,0%. Abaixo de 100 euros, ficava quase metade dos antigos (47,9%) e menos de 4 em cada 100 dos recentes (3,8%). O contrato do meio, a mediana, pagava entre 100 e 149,99 euros nos antigos e entre 300 e 399,99 euros nos recentes.

Três cuidados. São rendas declaradas por quem respondeu aos Censos, em euros de 2021, e o INE só publica escalões, por isso não há uma renda média publicada para todos estes contratos. As rendas baixas incluem as casas de senhorios públicos ou sem fins lucrativos, e não se pode dizer quanto delas é renda social. E não dá para saber se estas rendas subiram desde 2011: os euros de 2011 não são os de 2021, e em dez anos saíram 43,6% dos contratos, não ao acaso.

E a D. Amélia? Não lhe damos uma renda: é inventada, e para o grupo dela só há uma média. Os 21 084 que pediram o comprovativo pagavam, em média, 166,54 euros por mês, numa estimativa da PlanAPP feita a partir dos escalões dos Censos. **[EDITOR: retirei a comparação com os «300 a 399,99 €» (média contra escalão da mediana); o V3 já mostra a distância como-com-como. Repor só se o editor a quiser.]**

**4. E porque é que isto te interessa?**

Porque o número volta sempre que se discutem as rendas antigas: quando o Governo aprovou, em 2023, uma compensação aos senhorios de rendas anteriores a 1990, e agora com a proposta de lei que está no Parlamento. **[EDITOR: confirmar o estado da Proposta de Lei n.º 103/XVII à data de publicação (C27); a nota de fonte deve ser a da parte 1, não F8.]**

Quando leres «150 mil rendas congeladas» ou «120 mil», lembra-te do que esse número conta: casas com contrato celebrado até 1990, em 2021. Lá dentro há casas de senhorios públicos, contratos que já podem ter passado ao regime novo e 21 084 inquilinos que pediram o comprovativo de baixo rendimento. Qualquer política para estes contratos, para inquilinos como a D. Amélia ou para senhorias como a Sónia, parte de um número que não encontrámos publicado em lado nenhum: quantos continuam, de facto, fora do regime novo. **[EDITOR: «150 mil rendas congeladas» e «120 mil» não são citações literais; ou tirar as aspas ou citar os títulos completos como na abertura.]**

**A série acaba aqui.** Este foi o último de três artigos sobre a lei das rendas. Na parte 1 vimos o que sobrou da Lei Cristas; na parte 2, quantos despejos há e quanto demoram; aqui, quantos contratos como o da D. Amélia ainda existiam e quanto pagavam. A história dela acaba onde acabam os dados: em 2021, seria um dos 151 620 contratos antigos e uma das 21 084 pessoas que pediram o comprovativo de baixo rendimento. Depois disso, nenhuma estatística do INE a acompanha.

**Em resumo**
- Nos Censos 2021, 151 620 casas arrendadas tinham contrato celebrado até 1990: 16,4% das casas arrendadas, contra 34,5% em 2011. Em dez anos, deixaram de ser declarados 117 292 destes contratos (43,6% a menos), e não há contagem do INE mais recente.
- Os Censos contam a data do contrato, não o regime. 27 537 destas casas são de senhorios públicos ou sem fins lucrativos, e só 21 084 inquilinos com senhorio privado pediram às Finanças o comprovativo de baixo rendimento. Quantos continuam fora do regime novo, nenhum número oficial diz.
- Em 2021, 78,9% dos contratos até 1990 pagavam menos de 200 euros por mês, contra 11,0% dos contratos de 2017–2021; o contrato do meio pagava entre 100 e 149,99 euros, contra 300 a 399,99 euros.

**Método.** Sem alterações de números. Mudanças: (1) na lista de ressalvas, acrescentar «A proteção do artigo 36.º do NRAU (65 ou mais anos, deficiência) não passa pelo comprovativo; por isso os 21 084 não são o total de inquilinos protegidos»; (2) acrescentar que o pedido do comprovativo é anual e cumulativo 2013–2022; (3) onde diz «não encontrámos nenhuma contagem oficial», alinhar com o resultado de C30.

---

## Correções ao dossier

1. **E1, ponto (3), «O único grupo com prova documental de proteção são os 21 084 que pediram o comprovativo».** Errado por omissão: a PlanAPP (pp. 7–9) descreve também a proteção do art. 36.º do NRAU (65 ou mais anos, ou deficiência), independente do comprovativo de baixo rendimento. Reescrever como «o único grupo que se consegue contar a partir dos pedidos à AT entre 2013 e 2022». Acrescentar ao dossier um número ou nota de contexto com os dois regimes (art. 35.º e art. 36.º) e com a regra de que o pedido é anual e de que cumprir a condição num ano não garante que se cumpra noutro (PlanAPP p. 12).
2. **Texto sob a tabela de equívocos: «O ECO e a PlanAPP põem a ressalva no corpo do texto».** Impreciso para o ECO: a ressalva está já no título («universo potencial») e o texto diz expressamente que os Censos não mostram quantos contratos transitaram. O corpo do ECO dá 151 520 (não 151 620), e o ECO não atribui o número a uma fonte do INE; é cálculo do jornal.
3. **E1, ponto (4): «desde a Lei 56/2023 estas rendas sobem pelo coeficiente anual (art. 24.º do NRAU; dossier da parte 1)».** Sem remissão primária neste dossier. Fontes secundárias sugerem que a atualização pelo coeficiente é uma faculdade do senhorio e que já existia antes de 2023. Pedir ao analista o texto da lei e a data certa.
4. **Citação do DN (F6, secção 2).** O dossier transcreve a legenda com «Existirão»; o rascunho perdeu a palavra. Não é erro do dossier, mas a nota de E1 deve lembrar que a legenda é conjetural.
5. **Secção 5, «Fora do dossier»: «Estimativa de 30 a 50 mil contratos hoje: sem fonte identificada».** Acrescentar ao dossier a verificação da exposição de motivos da proposta de lei (agosto de 2026): há notícias que referem uma estimativa do Governo de cerca de 130 mil contratos anteriores a 1990. Se existir, entra como número oficial (de origem governamental, não do INE) e muda a redação de «nenhuma estatística oficial».
6. **Anotação menor, N19.** Registar a data de referência da idade da Tabela 6 (a nota 3 do rascunho já a pede) ou indicar que a PlanAPP não a dá.
7. **Anotação menor, F3.** A citação «não se traduz num novo contrato» está na p. 23 em forma indicativa; na p. 11 aparece em forma verbal («não se traduzir»). Citar a p. 23 para a aspa literal.

---

## 7. Fontes consultadas (acesso a 2026-11-30)

- INE, Censos 2021, indicador 0012508, API: https://www.ine.pt/ine/json_indicador/pindica.jsp?op=2&varcd=0012508&Dim2=PT&lang=PT (extração de 2026-11-30; atualização 2024-03-19). Totais por época e por escalão recalculados; 151 620, 922 810, 135 102, 16 518, 417 576 e as distribuições de renda conferem com os CSV.
- INE, Censos 2011, indicador 0006333, API: https://www.ine.pt/ine/json_indicador/pindica.jsp?op=2&varcd=0006333&Dim2=PT&lang=PT (atualização 2012-11-20). 778 883, 153 209, 88 854, 26 849 e 268 912 conferem.
- PlanAPP, «Contratos de arrendamento anteriores ao Regime de Arrendamento Urbano», novembro de 2023: https://www.planapp.gov.pt/wp-content/uploads/2024/10/PLANAPP-Estudo-ContratrosArrendamento.pdf (PDF de 105 páginas lido; pp. 7–13, 15–16, 23, 25 e anexo V conferidos).
- ECO, António Costa, 23/02/2023: https://eco.sapo.pt/2023/02/23/rendas-congeladas-universo-potencial-e-de-150-mil-imoveis/
- DN, Fernanda Câncio, 27/02/2026: https://www.dn.pt/sociedade/rendas-congeladas-compensao-do-estado-chega-a-menos-de-5000-senhorios
- Observador/Lusa, 30/11/2023: https://observador.pt/2023/11/30/governo-aprova-compensacao-aos-senhorios-de-rendas-anteriores-a-1990/
- Para a proposta de lei (C27, C30): Público e DN, 13/08/2026 (https://www.publico.pt/n2184872 e DN, «Proposta de lei prevê atualização de rendas antigas em caso de morte do titular do contrato»). Fontes jornalísticas, não primárias; o número da proposta e a estimativa de 130 mil não foram confirmados. Verificar no site da Assembleia da República.
- Para a atualização anual (C28), pesquisa em fontes secundárias (CMS, DECO PROteste, idealista); não li o texto da Lei n.º 56/2023 nem do art. 24.º do NRAU. Por confirmar: https://diariodarepublica.pt/dr/detalhe/lei/56-2023-222477692

Não reabri: questionários dos Censos 2011 e 2021 (F4, F5, F10), Observador 21/11/2023 (F7), manual do recenseador. As citações dessas fontes estão verificadas apenas contra o dossier.
