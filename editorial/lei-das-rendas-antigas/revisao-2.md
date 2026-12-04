# Revisão 2: lei-das-rendas-antigas (parte 3), rascunho v2

Revisor: editor-economico · data da revisão: 2026-11-30 (data de publicação assumida igual, como na revisão 1) · material: `rascunho.md` (v2), `dossier.md` (corrigido), `mapa-numeros.md` (v2), `revisao-1.md`.

Legenda do tipo de correção: **[D]** erro ou lacuna do dossier · **[N]** número ou facto do rascunho que difere do dossier ou está fora dele · **[L]** língua ou legibilidade.

Método: (a) rascunho contra dossier e mapa, linha a linha; (b) dossier contra fontes primárias. Voltei a abrir: os quatro CSV e `old-rents-data.ts` (todos os valores e percentagens batem); o PDF da PlanAPP (texto extraído localmente das 105 páginas; conferi pp. 8–12, 14–16, 23); a compilação legal do repositório (`data/lei-das-rendas/artigos.json`, arts. 35.º e 36.º do NRAU, todas as versões); a página da AR da PL 103/XVII/1; o Observador/Lusa de 21/11/2023 (F7) e de 27/07/2026 (F14); o Jornal de Negócios de 15/07/2026 (F13); o DN de 27/02/2026 (F6). A revisão 1 não tinha reaberto F7, F13, F14 nem a página da AR.

---

## 1. Veredito

**Publicar com correções.**

Todas as correções da revisão 1 foram aplicadas e estão bem resolvidas; nenhuma ficou por fazer nem foi mal aplicada. Todos os números do texto, dos gráficos e dos palpites batem com o dossier, com os CSV e com as fontes primárias; o mapa de números está completo e sem divergências. As novas afirmações (estimativas do Governo, estado da PL, art. 36.º, atualização pelo coeficiente) estão no dossier corrigido e confirmam-se nas fontes.

O que falta é pouco, mas convém fechar antes de publicar: (1) a frase sobre 2023 no §2 contrasta o comprovativo (só «período de transição») com a proteção por idade (que «desde 2023 já não transita»), quando a lei de 2023 diz o mesmo dos dois casos, e o dossier também omite isso; (2) o leitor lê «baixo rendimento» como pobreza, quando a própria PlanAPP diz que o limiar abrange «a larga maioria» dos agregados portugueses, o que muda como se lê os 17%; (3) o estado da PL 103/XVII («em discussão») diz mais do que a página da AR regista, e a proposta é uma autorização legislativa; (4) pequenas imprecisões de atribuição e de língua. Nenhuma altera o título nem o argumento.

---

## 2. Verificação de factos

Estados: ✅ verificado · ⚠️ impreciso · 🔀 diverge do dossier · 🚩 fora do dossier. Consultas a 2026-11-30.

| Nº | ID dossier | Afirmação | Estado | Nota | Fonte |
|---|---|---|---|---|---|
| C1 | N1, N2, N3 | 151 620 casas; 922 810; 16,4%; «uma em cada seis» | ✅ | 151 620 / 922 810 = 16,43% (CSV) | INE 0012508 |
| C2 | N8, N9 | 268 912; 778 883; 34,5%; «mais de uma em cada três» | ✅ | 34,53% (CSV) | INE 0006333 |
| C3 | N10, N21 | −117 292 («deixaram de aparecer»); 43,6%; total +18,5%; «menos de metade» | ✅ | 117 292 = 268 912 − 151 620; 16,4 / 34,5 = 0,48 | CSV e `derived` |
| C4 | N16, N22 | 78,9% e 11,0% abaixo de 200 euros; 47,9% e 3,8% abaixo de 100 euros; «quase quatro em cada cinco»; «1 em cada 9» | ✅ | acumulados do CSV: 78,9 / 11,0 / 47,9 / 3,8 (3,83%) | INE 0012508 |
| C5 | N14, N15 | Medianas «100 a 149,99» e «300 a 399,99» | ✅ | acumulados 47,9→66,1 e 30,1→53,7 | CSV |
| C6 | N4, N5, N6, N11 | 27 537 (18,2%); 124 083; 223 185 | ✅ | PlanAPP p. 12 (27 537; 124 083) e p. 102 (223 185) | PlanAPP |
| C7 | N7, N13 | 21 084 inquilinos, «pelo menos uma vez», 2013–2022; «no máximo cerca de 17%» | ✅ (ver L1) | p. 11: «todos os arrendatários que fizeram pedido de RABC, cujo senhorio tem natureza privada e que constam do Censos 2021»; a Tabela 1 distribui os 21 614 pelo último ano com pedido; 21 084/124 083 = 16,99%; a lógica «casas ≤ 21 084» está certa | PlanAPP pp. 11–12 |
| C8 | N19, N20 | 21 614 = 21 084 + 530; 80,9% com mais de 70 anos; 18 462 agregados, 70,5% até 15 992 euros | ✅ | Tabela 6: 9 693 + 6 729 + 1 067 = 17 489 (80,9%); Tabela 4: 70,5% acumulado; a PlanAPP não dá data para a idade (rascunho não a dá) | PlanAPP pp. 15–16 |
| C9 | N18 | Renda média 166,54 euros dos 21 084 | ✅ | p. 13 | PlanAPP |
| C10 | F3 | «não se traduz num novo contrato» (p. 23); «não se pode presumir» (p. 12) | ✅ | literal na p. 23: «a transição para o NRAU não se traduz num novo contrato» | PlanAPP |
| C11 | F7 | Lusa, nov. 2023: «124.083 contratos de arrendamento habitacional anteriores a 1990»; «rendas antigas e que se encontram congeladas»; «não submetidos ao Novo Regime do Arrendamento Urbano (NRAU)» | ✅ | as três citações estão no texto, incluindo o «(NRAU)»; a peça não traz ressalva sobre contratos já transitados | Observador, 21/11/2023 |
| C12 | F6 | DN, fev. 2026: «Existirão cerca de 120 mil arrendamentos habitacionais com rendas congeladas» | ✅ | legenda literal; 27/02/2026 | DN |
| C13 | F9 | ECO 2023, «universo potencial» de 150 mil | ✅ | exemplo de ressalva no título | ECO, 23/02/2023 |
| C14 | N28 | Ministro no Parlamento: «serão cerca de 130 mil» (15/07/2026) | ✅ | audição na Comissão de Infraestruturas, Mobilidade e Habitação, quarta-feira 15/07/2026 | Jornal de Negócios |
| C15 | N28 | «os 30-50 mil contratos», respostas à Lusa; «12 dias depois» | ⚠️ (ver N2) | a Lusa escreve que o Governo considera os 152 mil «desatualizado» e que o universo deve «rondar os 30-50 mil contratos»; os 12 dias são entre as datas de publicação, não das respostas | Observador/Lusa, 27/07/2026 |
| C16 | N29 | PL aprovada na generalidade em setembro; «a 30 de novembro de 2026, em discussão na especialidade» | ⚠️ (ver N1) | a página da AR regista só «Baixa à comissão para especialidade» a 30/09; não regista discussão nem votação posteriores | AR, PL 103/XVII/1 |
| C17 | N26, N27 | «Desde 2012…», «Desde 2023, já não transitam», «desde 2023 a lei diz expressamente que o senhorio pode atualizar…» | ⚠️ (ver D1/N3) | texto de 2023 confirmado na compilação: art. 35.º n.º 2 («A renda pode ser atualizada nos termos do artigo 24.º») e art. 36.º n.º 6; mas o art. 35.º n.º 1 de 2023 também diz «o contrato não transita para o NRAU» | `artigos.json` (NRAU) |
| C18 | N5, E1 | «124 mil», «150 mil», «120 mil» sem aspas no §4 | ✅ | arredondamentos dos três números das peças acima | F7, F9, F6 |
| C19 | fio B | D. Amélia: 1978, Lisboa, março de 2013, 74 anos, nunca transitou | 🚩 aceite | vem da parte 1 e está marcado; o dossier só tem os 3 primeiros | dossier §6 |
| C20 | mapa | Mapa de números v2 | ✅ | todas as linhas batem com o rascunho; únicas lacunas triviais: a linha «100 €» do V3 não existe no rascunho (só a de 200 euros) e as datas 15 e 27 de julho do Método não têm linha própria (estão em N28) | `mapa-numeros.md` |

---

## 3. Verificação das correções da revisão 1

| Correção da revisão 1 | Resolvida? | Verificação |
|---|---|---|
| C31 / ponto 3: «proteção» → «pediram o comprovativo pelo menos uma vez entre 2013 e 2022»; art. 36.º; anual e cumulativo; «no máximo 17%» | **Sim**, com uma nota (N3, D1) | Subtítulo, Q2, V2, §2, §4, caixa final, resumo e Método dizem agora «pediram o comprovativo»; nenhuma barra se chama «protegidos» ou «congelada». Nota: a frase sobre 2023 compara mal os dois regimes (N3). |
| C24: ECO deixa de ser prova | **Sim** | A abertura usa a Lusa de 21/11/2023 (F7, sem ressalva); o ECO fica como exemplo de ressalva no título. |
| C25: «Existirão» na citação do DN | **Sim** | Citada inteira e apresentada como conjetura («arriscava»). |
| C27: PL 103/XVII com fonte própria (F11, não F8) | **Sim**, com nota (N1) | Fonte certa e nota [EDITOR] mantida; falta ajustar «em discussão» e dizer que é uma autorização legislativa. |
| C28: «Desde 2023, a lei manda atualizar» | **Sim** | «A lei diz expressamente que o senhorio pode atualizar», conforme art. 35.º n.º 2 e art. 36.º n.º 6 (confirmados no texto legal). |
| C29: D. Amélia, facto da parte 1 | **Sim** | Continua marcado [parte 1] e no mapa. |
| C30: «nenhuma estatística oficial» | **Sim** | Mantido, com as duas estimativas do Governo (130 mil e 30–50 mil), confirmadas em F13 e F14, sem método e fora do texto da PL. Ver N2 e N4 para duas afinações. |
| C32: N19 sem data | **Sim** | «Têm mais de 70 anos, segundo o estudo»; o estudo não dá data (confirmei a p. 16). O estudo vem datado de novembro de 2023 uns parágrafos acima, o que chega. |
| Citação F3 na p. 23 e «deve continuar a responder» | **Sim** | Literal na p. 23; inferência suavizada. |
| Legibilidade 1–2: comprovativo, RABC, período de transição, NRAU | **Sim**, com nota (L2) | NRAU explicado na abertura; novo parágrafo «Terceira pista». Falta a escala do limiar (D2) e uma cláusula sobre o que muda com a transição. |
| Legibilidade 3–5: subtítulo, §1 aliviado, Q1 retirado | **Sim** | Subtítulo com dois números; §1 só com 151 620, 16,4% e 34,5%; Q1 retirado e especificação guardada nas notas. |
| Média contra mediana (166,54 vs «300 a 399,99») | **Sim** | Cortada; o V3 faz a comparação como-com-como. |
| Língua: «euros» por extenso; vírgula antes de «e»; título do §4; «Em relação aos»; «Dos 21 614 inquilinos» | **Sim** | Nenhum «€» no texto corrido (só nos rótulos dentro dos gráficos); nenhum «bilião/bilhão». |
| Dossier 1–7 (E1 (3), ECO, N27, DN, N28, N19, p. 23) | **Sim**, com as lacunas D1 e D2 abaixo | N26, N27, N28, N29 confirmam-se contra o texto legal, F13, F14 e a página da AR. |

---

## 4. Correções

### Correções ao dossier [D]

**D1. [D] N26/N27 omitem o art. 35.º n.º 1 de 2023.** Na redação da Lei n.º 56/2023, o art. 35.º n.º 1 diz: «Caso o arrendatário invoque e comprove que o RABC do seu agregado familiar é inferior a cinco RMNA, o contrato não transita para o NRAU» (versão n.º 7 do art. 35.º na compilação). O dossier só cita o n.º 2 (atualização) e só diz «não transitam» para o art. 36.º. Acrescentar a N26 uma linha com o art. 35.º n.º 1 de 2023 e dizer que, até 2023, o comprovativo dava um prazo de transição de 5, depois 8 e depois 10 anos, ao fim do qual o senhorio podia promover a transição. Para o art. 36.º, registar que já desde 2012 o contrato «só fica submetido ao NRAU mediante acordo entre as partes» (N26 já o diz), de modo que a diferença de 2023 é de redação, não de efeito. Isto é o que sustenta a correção N3 no rascunho.

**D2. [D] Falta o limiar de «baixo rendimento».** A PlanAPP (p. 12) escreve que «o valor de cinco RMNA abrange a larga maioria dos rendimentos dos agregados familiares portugueses» (repete-o no cap. 4). Não está no dossier. Acrescentar como número de contexto (N30), com a página, e, se o editor quiser o valor em euros, a RMNA em vigor no Portal da Habitação (nota 3 da PlanAPP). Sem isto, «comprovativo de baixo rendimento» lê-se como pobreza.

**D3. [D, menor] N28 (b).** A Lusa atribui os 30–50 mil a «o Governo», numa peça com base em respostas do Ministério das Infraestruturas e Habitação a questões da Lusa; os «12 dias de intervalo» são entre datas de publicação, não entre as declarações. Acertar a redação da linha.

**D4. [D, opcional] N27, Acórdão do TC 499/2026.** Marcado no dossier como «não reconferido». Não afeta a frase do rascunho (fala do que a lei diz), mas convém reconferir antes de publicar, porque limita a atualização para inquilinos de 65+ com RABC < 5 RMNA.

### Rascunho: número ou facto que difere do dossier ou está fora dele [N]

**N1. §4, estado da PL 103/XVII.** «Aprovada na generalidade em setembro e, a 30 de novembro de 2026, em discussão na especialidade no Parlamento» diz mais do que a AR regista: a iniciativa baixou à comissão para especialidade a 30/09 e a página não regista nenhuma discussão ou votação posterior (N29). Além disso, a proposta é de autorização legislativa («Autoriza o Governo a alterar o Novo Regime do Arrendamento Urbano»), e o texto diz «proposta de lei do Governo para alterar o NRAU». Proposta: «E volta agora com a proposta de lei em que o Governo pede ao Parlamento autorização para alterar o NRAU: foi aprovada na generalidade a 30 de setembro e, a 30 de novembro de 2026, está na comissão, na fase de especialidade.» Manter a nota [EDITOR] de confirmar à data de publicação.

**N2. §1 e Método, atribuição das estimativas.** «E, 12 dias depois, “os 30-50 mil contratos”, em respostas do Ministério à Lusa» mistura datas e emissor. Proposta: «e, a 27 de julho, o Governo, em respostas à Lusa, deu outra: o universo deve rondar «os 30-50 mil contratos»». O fragmento citado é literal.

**N3. §2, «Terceira pista» e parágrafo seguinte.** Fica implícito que o comprovativo só dava um período de transição e que só a proteção por idade «desde 2023 já não transita». Pela lei de 2023 (art. 35.º n.º 1 e art. 36.º n.º 1) o contrato não transita nos dois casos, e antes de 2023 o art. 36.º já exigia acordo. Isto muda o sentido da frase «Desde 2023, os contratos destes inquilinos já não transitam». Proposta: «Até 2023, com o comprovativo, o contrato ficava num período de transição de cinco a dez anos, em que, depois de uma primeira atualização, a renda ficava nesse valor. Desde a Lei n.º 56/2023, a lei diz que estes contratos não transitam para o NRAU. O mesmo vale para os inquilinos com 65 ou mais anos ou com deficiência (incapacidade de 60% ou mais), que já antes só passavam ao regime novo com o seu acordo, e que invocam essa condição sem o comprovativo. Quantos a invocaram, os dados das Finanças não contam.» A frase «cinco a dez anos» está no dossier (versões de 2012 a 2020 do art. 35.º, N27 e N26); se o editor preferir poupar o leitor, basta «um período de transição».

### Língua e legibilidade [L]

**L1. «No máximo cerca de 17%».** «No máximo» e «cerca de» contradizem-se (Q2, §2, V2). Dizer «no máximo 17%» (N13: 16,99%). No Método já está «no máximo 17%».

**L2. «Cinco salários mínimos anuais».** A RMNA é a retribuição mínima nacional anual; «cinco salários mínimos anuais» pode ler-se como cinco ordenados mensais. Proposta: «abaixo de cinco vezes o salário mínimo anual». Juntar a escala (D2): «um limiar que, segundo a PlanAPP, abrange a larga maioria dos agregados portugueses». Assim o leitor percebe que os 17% não dizem que 83% estão desprotegidos e que «baixo rendimento» é o nome legal, não um retrato de pobreza. Conta também para a palavra «só» no título do V2 («só 21 084 inquilinos pediram»): é avaliativa e o dado é cumulativo de dez anos; considerar «Contratos até 1990: 27 537 são de senhorios públicos ou sem fins lucrativos, e 21 084 inquilinos pediram o comprovativo».

**L3. O que muda com a transição.** O texto diz «fora do regime novo» e «presas a valores antigos», mas nunca diz o que o regime novo muda para o inquilino. Uma frase chega, usando só factos do dossier (N27): sob o regime novo, a renda é atualizada pelo coeficiente e deixam de valer as proteções transitórias. Se o editor não quiser acrescentar, aceitar que a explicação fica no Método.

**L4. §4, última frase e caixa final: estimativas do Governo.** As estimativas de 2026 são de quantos contratos anteriores a 1990 existem hoje (como o §1 diz bem). No §4 aparecem a seguir a «quantos continuam, de facto, fora do regime novo», o que sugere que estimam o regime. Um contrato que transitou mantém a data, logo uma contagem de contratos «anteriores a 1990» não responde à pergunta do regime. Proposta: separar: «as estimativas do Governo, de quantos contratos anteriores a 1990 existem hoje, não dizem como foram feitas».

**L5. Pequenas notas.** (a) «Em dez anos, deixaram de aparecer nos Censos 117 292 destes contratos» está bem (o texto avisa que a causa não é medida). (b) «Porquê, os dados não dizem»: aceitável como voz da casa. (c) V2: o segmento de 21 084 «pessoas» dentro de uma barra de 124 083 «casas» mistura unidades; a legenda avisa e o padrão distingue, mas considerar a etiqueta «até 21 084 (pessoas; as casas são no máximo isto)». (d) Citação de 2011 com «actualizações» preserva a grafia original, correto.

Sem outros problemas de AO90, brasileirismos, formato de números ou datas.

---

## 5. Rigor económico

- **Causalidade e base de comparação:** bem tratadas. A queda de 43,6% não tem causa atribuída, a variação do total (+18,5%) está presente e a comparação 2011–2021 só é feita na contagem.
- **Nominal vs real, escalões:** bem tratados (só 2021, mesma grelha, mediana por escalão, sem média).
- **Pessoas vs casas:** corretamente avisado; a lógica de «no máximo» está certa (cada um dos 21 084 vive num dos 124 083 alojamentos).
- **Limiar do comprovativo:** ver D2/L2. É a única falta de escala relevante: o artigo dá muita atenção ao «baixo rendimento» e não diz que o limiar é largo.
- **Atualização anual:** a frase cinge-se ao que a lei diz e à iniciativa do senhorio, como pedia a revisão 1.
- **Estimativas do Governo:** tratadas como estimativas sem método, sem as arbitrar. Acrescentar que são de existência de contratos, não de regime (L4).
- **Opinião:** a frase final do §4 e a nota da série são da redação e estão marcadas como tal pelo registo. Sem problemas.

---

## 6. Texto revisto (só as frases a alterar)

As restantes frases do rascunho ficam como estão. As propostas estão em N1, N2, N3, L1, L2 e L4 acima.

---

## 7. Fontes consultadas (acesso a 2026-11-30)

- INE, Censos 2021 e 2011, indicadores 0012508 e 0006333: confirmados nos CSV e em `old-rents-data.ts` (os CSV foram gerados do INE pelo script do dossier e conferidos nesta revisão com as somas e percentagens).
- PlanAPP, «Contratos de arrendamento anteriores ao Regime de Arrendamento Urbano», novembro de 2023, https://www.planapp.gov.pt/wp-content/uploads/2024/10/PLANAPP-Estudo-ContratrosArrendamento.pdf (texto extraído localmente: pp. 8–12, 13–16, 23, 102).
- NRAU (Lei n.º 6/2006), arts. 35.º e 36.º, todas as versões, na compilação do repositório (`data/lei-das-rendas/artigos.json`, de fonte PGDL).
- Assembleia da República, PL 103/XVII/1: https://www.parlamento.pt/ActividadeParlamentar/Paginas/DetalheIniciativa.aspx?BID=377135
- Lusa/Observador, 21/11/2023: https://observador.pt/2023/11/21/apoiar-descongelamento-das-rendas-antigas-para-precos-de-mercado-custaria-653-me-por-ano/
- Lusa/Observador, 27/07/2026: https://observador.pt/2026/07/27/fundo-de-emergencia-habitacional-vai-apoiar-familias-com-rendas-descongeladas/
- Jornal de Negócios, 15/07/2026: https://www.jornaldenegocios.pt/economia/habitacao/detalhe/vamos-resolver-metade-das-rendas-antigas-garante-pinto-luz
- DN, 27/02/2026: https://www.dn.pt/sociedade/rendas-congeladas-compensao-do-estado-chega-a-menos-de-5000-senhorios

Não reabri: ECO (F9), Observador de 30/11/2023 (F8), questionários dos Censos (F4, F5, F10) e o texto da PL em PDF (F12, digitalizado). Verificados só contra o dossier.
