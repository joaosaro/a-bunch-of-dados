# Revisão 2: natalidade (etapa 3, revisão independente, 2.ª volta)

Revisão de 2026-11-28 ao `rascunho.md` v2, com o `dossier.md` corrigido, o `mapa-numeros.md` v2 e o `revisao-1.md` como base. Não editei nenhum ficheiro além deste.

Em cada correção, a **origem** é: **dossier** (número, conta ou formulação errada na fonte), **rascunho** (facto fora do dossier, ou formulação que o dossier não sustenta) ou **língua**.

---

## 1. Veredito: Publicar com correções

A v2 resolve o problema central da 1.ª volta. O texto já não compara nenhum indicador por mulher entre bases de população diferentes sem o dizer: a comparação principal é 2022→2025 (base nova), as decomposições que atravessam a quebra saíram do texto, o contrafactual de 2019 foi trocado por um dentro da base nova (N47), a taxa bruta é comparada 2022→2025, e as afirmações sobre imigrantes passaram a apoiar-se em N51 e N53, que existem no dossier. Os números do texto batem com os CSV e com o Eurostat. O título é verdadeiro e o texto corrido tem cerca de 1 430 palavras (contagem minha, sem marcadores, até «Em resumo»), dentro do teto da casa.

Sobram seis pontos a corrigir antes de publicar, todos de formulação, nenhum de número:
- a descida do ISF é apresentada como confirmada pela decomposição, que usa o mesmo denominador (circular);
- «a revisão acrescentou sobretudo pessoas em idade de ter filhos» não aguenta a conta (cerca de um terço do acréscimo, contra 21% da população);
- «apagou a recuperação» é forte demais face ao que o próprio gráfico V3 mostra;
- a sala de cem mulheres alinha 2019 com 2022 sem aviso de quebra;
- o título da Renascença é citado sem ter sido lido;
- a explicação por «mais mulheres» é estendida a 2025, onde não há decomposição.

Sobre o ISF de 2025 (1,30): o texto depende dele de forma aceitável, desde que seja atribuído e o ISF de 2024 (1,27, confirmado pelo Eurostat) partilhe o protagonismo. Ver secção 5.

---

## 2. Seguimento das 16 correções da 1.ª volta

| # | Estado | Nota |
|---|---|---|
| 1 | Resolvida | Sem comparações de 2019 com a série nova. O 1,43 aparece uma vez, com ressalva. Reparo de língua (L1): «série anterior» para 2019 e «série antiga» para os valores de 2021–2024 antes da revisão confundem; ver secção 4 |
| 2 | Resolvida | N27 trocado por N47 (89 394, +4 752, +5,6%); confirmado em `contrafactuais-nascimentos.csv`; 4 752/24 = 198 turmas |
| 3 | Parcialmente | Pendentes listados no topo do rascunho, no mapa e no dossier (R4). Abri a PORDATA hoje: lista 1,30 / 1,34 / 1,32 / 1,27 / 1,30 para 2021–2025, «atualizada a 2026-11-26», com a nota da revisão de 22/06/2026. Falta ainda a fonte primária no INE (portal inacessível). Ver secção 5 |
| 4 | Resolvida | Decomposição principal 2022→2024 (N46: +3 565, +2 003, −4 596, +971 batem com o CSV); V2 só com `mesma_serie_populacao = sim`; T1 com N54. Subsiste uma extensão a 2025 sem suporte (correção 7) |
| 5 | Resolvida | Efeito de base na §1: +10,3% desde 2021, +1,4% face a 2019 (87 764/86 579) |
| 6 | Parcialmente | Q1 passou a 2022→2025 e a regra dos 0,03 já não é assimétrica, mas «a prova mais sólida da descida vem da secção 2» é circular (correção 1), e «Desceu» (−0,04 em três anos, menos do que o −0,05 da revisão de 2021) continua a pedir cautela (correção 6) |
| 7 | Resolvida no texto, com problema novo | «Sobretudo imigrantes» saiu. As estrangeiras 15–49 (229 681 → 462 913) e os nascimentos por nacionalidade (−7 170 / +8 141) estão no dossier e batem com os CSV. A frase que a substituiu, «acrescentou sobretudo pessoas em idade de ter filhos», não está bem sustentada (correção 2) |
| 8 | Resolvida em parte | «Abaixo de 2,1 com ou sem imigração» saiu do dossier. A2 já não diz «sobretudo imigrantes», mas diz «sobretudo pessoas em idade fértil» (correção 2) |
| 9 | Resolvida | «No fim de 2023, +565 mil; no fim de 2024, +638 mil» (564 621 e 637 587, arredondados certos) |
| 10 | Resolvida | «Teria» no subtítulo, Q1, Q3 e T1; Resumo com «taxas de fecundidade em cada idade». Os «tinha» que restam não são do ISF |
| 11 | Resolvida | ~2 750 → ~1 430 palavras de texto corrido |
| 12 | Resolvida, com ressalva | O título do DN está completo e confirmado (li a página). A Renascença continua por ler (correção 5) |
| 13 | Resolvida | «provavelmente, outra conta», com R12 |
| 14 | Resolvida | «Sem estado indicado» em V1, V3, T1, Dados e Método |
| 15 | Resolvida | T1 «só um sobe»; V5 «De 2021 a 2024»; V1b «quase 60%» (−59,0% para 2025; o texto diz 60% com 2024, −60,4%); «mais de três vezes» (×3,12); §1 já não fala de revisões antes de as explicar |
| 16 | Resolvida | N35 «confirmado em segunda mão»; N38 sem o rótulo contraditório; N44 e N45 existem (86 579; +1 185, +1,4%) |

---

## 3. Verificação de factos

**Pass (a), artigo contra dossier.** Cada número do texto corrido, das perguntas, dos gráficos e da T1 foi cruzado com o mapa e com o dossier. Não há divergências de valor, unidade, período ou base. Três pormenores:
- «Muitas [mães nascidas no estrangeiro] são portuguesas» (§5, via R12) não tem número no dossier, só exemplos. A conta sustenta-a: 27 951 mães nascidas no estrangeiro contra 22 144 de nacionalidade estrangeira em 2024, logo pelo menos 5 807 (21%) das primeiras têm nacionalidade portuguesa. Sugiro acrescentar essa conta ao dossier como N próprio (correção 11).
- «Cerca de 200 turmas de 24 alunos» não tem fonte para o 24; é conversão ilustrativa assumida como tal.
- O mapa não tem linha para a «sala de cem mulheres» com o aviso de série (ver correção 4).

**Pass (b), dossier contra fonte primária.**

| Verificação | Resultado |
|---|---|
| Eurostat (API, hoje): população a 1/1/2021, 2022, 2023, 2025 = 10 394 297 / 10 599 117 / 10 929 704 / 11 387 222, com marca de quebra em 2022; total de `demo_pjan` = `demo_gind` | ✅ Bate com N16 e N52. A discrepância R11 é só da população feminina de `demo_gind`; `demo_pjan` (usado em N50 e N51) está na versão revista (total idêntico) |
| Mulheres 15–49: 2 273 692 (1/1/2022) → 2 419 100 (1/1/2025); estrangeiras 229 681 → 462 913; portuguesas 2 044 011 → 1 956 187 | ✅ CSV; +145 408 (+6,4%); −87 824 nas portuguesas |
| Nascimentos 83 671 (2022), 84 642 (2024), 87 764 (2025), 86 579 (2019), 79 582 (2021) | ✅ CSV e Eurostat (1.ª volta) |
| Decomposição 2022→2024, 2013→2019, 2000→2013, 1960→1990 | ✅ `decomposicao-nascimentos.csv`. 2013→2019 soma +3 793 contra +3 792 (arredondamento) |
| Nascimentos por nacionalidade: 26,2% (2024), 13,6% (2021), 8,4% (2015); 62 498 / 22 144; 33,0% | ✅ CSV; 26,2/13,6 = 1,93; 26,2/8,4 = 3,12; 7 170 e 8 141 somam +971 |
| PT é o 11.º ISF mais baixo da UE27 em 2024 («só dez países com ISF mais baixo») | ✅ `isf-ue-2024.csv` |
| Idade ao 1.º filho 2020–2024: 30,2 / 30,4 / 30,4 / 30,2 / 30,3 | ✅ CSV |
| Sala de cem mulheres: 4,65 (1990), 3,82 (2019), 3,62 (2022), 3,51 (2024) | ✅ conta; ver correção 4 |
| PORDATA: ISF 2021–2025 = 1,30 / 1,34 / 1,32 / 1,27 / 1,30, atualização de 2026-11-26 | ✅ aberta hoje (valores do INE, em segunda mão) |
| DN/Lusa (30/04/2026): título completo; 87 764, +3,7%, INE; não define o critério do «um terço»; não menciona o ISF | ✅ |
| RTP, população residente (lida hoje através de resumo automático): 2024 revisto = 11 387 222; revisão de 2021–2024; fontes administrativas «cruzadas»; refere dados da AIMA sobre processos de regularização | ✅ parcial; ver correção 8 |
| Renascença, 15/01/2026 | ❓ HTTP 403 também hoje; o título continua a vir só do endereço |

**Plausibilidade do 1,30 de 2025 (conta minha).** Com o ISF calculado de 2024 (1,269), nascimentos +3,7% e mulheres 15–49 a crescer entre 0% e 1% em média anual (1/1/2024 → 1/1/2025: +0,8%), o ISF de 2025 fica entre 1,30 e 1,31. O 1,30 é coerente com os dados de base.

---

## 4. Rigor económico e demográfico

1. **A «prova mais sólida» é circular (correção 1).** A §1 diz «A prova mais sólida da descida vem da secção 2». A decomposição 2022→2024 usa as mesmas mulheres, nos mesmos denominadores que o ISF: o efeito «taxas» de −4 596 é a descida do ISF (1,341 → 1,269) escrita em nascimentos. Mostra de onde vem a diferença, não a confirma. Os dois dependem das estimativas de população novas, de base administrativa, que acabaram de mudar e que o próprio artigo diz poderem voltar a mudar (§3, última frase). Se o crescimento de mulheres em idade fértil estiver sobrestimado (por exemplo, por registos que entram na base com atraso), a descida do ISF está sobrestimada na mesma proporção. Fix: trocar por «A secção 2 mostra de onde vem a diferença», e dizer uma vez, perto da §3, que a conclusão (menos filhos por mulher desde 2022) assenta nas estimativas novas de população.

2. **«Sobretudo pessoas em idade de ter filhos» (correção 2; origem dossier A2 + rascunho §3).** O dossier deduz que o ISF de 2024 desceu 9% (1,40 → 1,27), o que implica cerca de +10% de mulheres em idade fértil (ponderadas pela fecundidade; N57, aproximação). Numa população revista em +638 mil, 10% das mulheres 15–49 (média de 2024: 2 409 534) são cerca de 220 mil, ou seja, cerca de um terço do acréscimo, quando as mulheres de 15–49 são cerca de 21% da população. É um acréscimo desproporcional a essas idades, não «sobretudo». Fix: «A revisão acrescentou pessoas em idade de ter filhos em maior proporção do que no resto da população». Acrescentar que a conta é uma aproximação (o dossier di-lo, o texto não). «Quase o dobro» (10,2/5,9 = 1,7) pode ficar como «bem acima».

3. **«A revisão apaga a recuperação» (subtítulo e §3) (correção 3, origem rascunho).** Na série revista do INE, 2021 = 1,30, 2022 = 1,34, 2023 = 1,32 (V3 mostra-o): o ISF de 2021 a 2023 sobe 0,02, não zero, e de 2021 a 2022 sobe 0,04. O que a revisão faz é reduzir a subida de 2021–2023 de +0,09 para +0,02 e transformar o que se segue a 2022 em descida. «Apagou» é demasiado. O 1,30 de 2021 não é reprodutível (R2), o que torna a afirmação ainda menos firme. Fix: «reduziu a quase nada a recuperação que se lia nos números de 2022 e 2023» (subtítulo) e «A revisão quase apaga a recuperação» (§3).

4. **Sala de cem mulheres (correção 4, origem rascunho).** «Em 1990 … 4,7; em 2019, 3,8. Na série atual, 3,6 em 2022 e 3,5 em 2024» põe numa sequência única quatro valores de um indicador por mulher e atravessa a quebra entre 2019 e 2022. A expressão «na série atual» avisa que 2022 e 2024 são da base nova, mas não diz que as duas primeiras são da base anterior, e o leitor lê 4,7 → 3,8 → 3,6 → 3,5 como queda contínua. Além disso, 2019 não é necessário ao argumento. Fix: retirar 2019 («Em 1990 nasceram … 4,7 bebés num ano; com as estimativas atuais, 3,6 em 2022 e 3,5 em 2024») ou acrescentar «(estimativas anteriores à revisão)».

5. **Explicação por «mais mulheres» estendida a 2025 (correção 7, origem rascunho).** O subtítulo («A diferença está em haver mais mulheres em idade de ter filhos») e o Resumo falam de 2022→2025. A decomposição acaba em 2024 (+971 nascimentos); o salto de 2025 (+3 122) não está decomposto, porque não há dados por idade. O que cobre 2025 é só a aritmética (mulheres +6,4% a 1 de janeiro contra nascimentos +4,9%). Fix: dizê-lo na §2 numa frase («para 2025 ainda não há idades; a conta, mais simples, aponta no mesmo sentido: …») e escrever «a 1 de janeiro» ao lado das mulheres 15–49.

6. **Os 0,03 e os 0,04 (correção 6, origem rascunho).** «Desceu» descreve 1,34 → 1,30 (−0,04 em três anos) ao mesmo tempo que +0,03 em 2025 «não chega para falar de viragem». O 1,34 → 1,27 de 2022 a 2024 (−0,07, confirmado pelo Eurostat) é a descida firme; o 1,30 de 2025 é um dado só do INE, sem estado indicado. Fix: subtítulo, contador e Q1 podem citar os três pontos (1,34 em 2022, 1,27 em 2024, 1,30 em 2025), o que a Q1 já faz. O subtítulo ficaria: «desceu de 1,34 em 2022 para 1,27 em 2024, e recuperou ligeiramente em 2025 (1,30)». O título continua certo.

7. **«Uma revisão que apagou a recuperação» e a informação sobre imigrantes (nota para o jornalista, sem correção obrigatória).** A RTP liga a revisão a dados da AIMA sobre processos de regularização. O texto faz bem em dizer «os dados não dizem de que nacionalidade são»: o dossier não tem a decomposição, e o resumo que li da RTP é de segunda mão. Mas, como o leitor pensará em imigrantes, convém que o texto assuma que é uma pergunta aberta (já assume).

8. **O que está bem:** a regra de séries aplicada de ponta a ponta; N47 no lugar de N27; o aviso do efeito de base; «é uma conta, não uma explicação»; nacionalidade vs naturalidade e partos vs nados-vivos; nenhuma causa afirmada; nenhuma afirmação sobre fecundidade das estrangeiras; N56 fora da página.

---

## 5. O ISF de 2025 (1,30) e a dependência do texto

**Onde o texto depende dele:** subtítulo, contador, Q1, §1, V1, V1b, V3, T1, Resumo e a frase «longe dos 2,1». **Onde não depende:** o título (verdadeiro só com 2022 e 2024), a decomposição, a §3 (série revista de 2021 a 2024), os nascimentos e a §5.

**Avaliação.** A dependência é aceitável, por quatro razões: (1) o valor é coerente com o Eurostat de 2022–2024 (1,34 / 1,32 / 1,27, que a PORDATA repete) e com a conta de plausibilidade acima (1,30–1,31); (2) a PORDATA republica o INE e eu confirmei hoje o valor na página, com atualização de 2026-11-26; (3) se falhasse, o fallback do rascunho (usar 1,27 em 2024) mudaria uma frase, o contador e a T1, sem tocar na tese; (4) a diferença 1,27 → 1,30 não tem peso no argumento, porque o texto não a usa como tendência. Não encontrei o 1,30 em nenhuma página do INE (as Estatísticas Vitais 2025, na versão do DN, não mencionam o ISF) e o portal continua inacessível, por isso a fonte é «INE, via PORDATA».

**Recomendação.**
1. Publicar com o 1,30, atribuído no texto: «1,30 em 2025, segundo o INE (via PORDATA)». Hoje o texto só diz «Fonte: Eurostat e INE (via PORDATA)» no contador.
2. Pôr o ISF de 2024 (1,27, Eurostat e INE) ao lado do de 2025 no subtítulo e no contador («1,34 em 2022. 1,27 em 2024. 1,30 em 2025»), para a tese não depender de um ano com fonte única.
3. Antes de publicar, tentar o indicador 0001293 do INE. Se não abrir, publicar com a nota «valor do INE transcrito da PORDATA» na lista de Fontes e no Método (hoje o Método já o diz) e manter o fallback.
4. Se o INE ou o Eurostat vierem a dar outro valor para 2025, só mudam o contador, V1, V1b, V3 e T1 (o mapa já lista as ocorrências).

---

## 6. Revisão linguística (PT-PT)

**Ortografia/AO90.** Sem erros.

**Brasileirismos.** Nenhum. Sem gerúndios progressivos.

**Números e unidades.** Espaço de milhares e vírgula decimal consistentes; datas com meses em minúscula; sem «bilião». O 565 mil/638 mil está arredondado certo. Sem erros.

**Gramática e estilo.**
- L1. «O 1,43 de 2019 é da série anterior» (§3) e «série antiga» para 2021–2024 antes da revisão: usar um só termo e dizê-lo pelo que é: «vem das estimativas definitivas, que a revisão não tocou».
- L2. Resumo, 1.º ponto: «nasceram mais 4,9% de bebés» → «nasceram 4,9% mais bebés».
- L3. §1: «subiram 10,3%; mas, face a 2019» → «subiram 10,3%, mas, face a 2019,».
- L4. T1, linha 4, coluna 2022: «entre 30,2 e 30,4 desde 2020» não é o valor de 2022 (30,4). Pôr 30,4 em 2022 e 30,3 em 2024, e deixar «estável desde 2020» na nota.
- L5. A T1 mistura «2025» e «2024» na coluna «Último ano»; a nota diz-o. Sugiro «Mais recente» como cabeçalho.
- L6. «INE» sem expansão na primeira ocorrência do corpo do texto (§3 ou abertura): «Instituto Nacional de Estatística (INE)». Conferir com o componente do site.
- L7. Registo misto («imagina», «ouvires»; «vamos ver», «não estimámos»): aceitável na casa, só confirmar com os artigos mais recentes.

---

## 7. Legibilidade

Estrutura e comprimento estão bem. Três ajustes:
1. **§3, parágrafo da revisão** (4 números e 3 percentagens): «No fim de 2023, o país tinha mais 565 mil residentes do que se pensava; no fim de 2024, mais 638 mil (+5,9%)» pode ficar, mas a frase seguinte («com os mesmos nascimentos, o ISF de 2024 baixou 9%, o que corresponde a cerca de 10% mais mulheres em idade fértil, quase o dobro da revisão da população total») é a mais pesada do artigo. Partir em duas e reformular a ideia (correção 2).
2. **Sala de cem mulheres:** manter, mas com a correção 4.
3. **Subtítulo:** com as correções 3, 5 e 6 fica mais comprido; separar em duas frases curtas.

---

## 8. Texto revisto: passagens a substituir

- **Subtítulo.** «…desceu de 1,34 para 1,30. A diferença está em haver mais mulheres em idade de ter filhos. E numa revisão do INE que, em junho de 2026, apagou a «recuperação» que se lia nos números de 2022 e 2023.» → «…desceu de 1,34 em 2022 para 1,27 em 2024, e ficou em 1,30 em 2025. Os bebés a mais vêm de haver mais mulheres em idade de ter filhos. E uma revisão do INE, em junho de 2026, reduziu a quase nada a «recuperação» que se lia nos números de 2022 e 2023.»
- **Contador, 2.ª linha.** «E filhos por mulher? 1,34 em 2022. 1,30 em 2025.» → «E filhos por mulher? 1,34 em 2022. 1,27 em 2024. 1,30 em 2025 (INE, via PORDATA).»
- **Abertura, Renascença.** Se a página não for lida: «Em janeiro, a Renascença noticiava «muito mais bebés nascidos em 2025» [EDITOR: título lido só no endereço; confirmar a grafia ou parafrasear: «noticiava um aumento de nascimentos em 2025»].»
- **§1.** «A prova mais sólida da descida vem da secção 2.» → «A secção 2 mostra de onde vem a diferença. Esta e a descida do ISF assentam nas estimativas de população novas, de que se fala na secção 3.»
- **§1, sala.** Retirar «em 2019, 3,8» (ou acrescentar «estimativas anteriores à revisão»).
- **§2.** Acrescentar depois do primeiro parágrafo da decomposição: «Para 2025 ainda não há população por idade, por isso a divisão acaba em 2024; as mulheres de 15 a 49 anos, a 1 de janeiro, cresceram 6,4% de 2022 a 2025, mais do que os nascimentos (4,9%).»
- **§3.** «A revisão acrescentou sobretudo pessoas em idade de ter filhos» → «A revisão acrescentou pessoas em idade de ter filhos em maior proporção do que no resto da população: com os mesmos nascimentos, o ISF de 2024 baixou 9%, o que corresponde a cerca de 10% mais mulheres em idade fértil (conta aproximada), contra +5,9% na população total.»
- **§3.** «A revisão apaga a recuperação.» → «A revisão quase apaga a recuperação.» «feitas totalmente a partir de registos administrativos» → «feitas a partir de dados administrativos cruzados» [EDITOR: «totalmente» só se o INE o disser; a RTP diz «dados administrativos cruzados»].
- **§3.** «O 1,43 de 2019 é da série anterior, que a revisão não tocou» → «O 1,43 de 2019 vem das estimativas definitivas, que a revisão não tocou».
- **§5.** «entre as quais há muitas portuguesas» pode ficar se o dossier ganhar a conta (27 951 − 22 144 = 5 807).
- **T1, linha 4.** 2022: 30,4; 2024: 30,3; nota «estável desde 2020 (30,2 a 30,4)».
- **Resumo, 1.º ponto.** «nasceram mais 4,9% de bebés» → «nasceram 4,9% mais bebés». Resumo, 3.º ponto: manter.

---

## 9. Correções ao dossier

D1. **A2: «A revisão acrescentou, portanto, sobretudo pessoas em idade fértil».** A conta dá cerca de um terço do acréscimo (220 mil de 638 mil), contra 21% da população. Trocar por «acrescentou pessoas em idade fértil em maior proporção do que no resto da população». Acrescentar a N57 o cálculo em pessoas (cerca de 220 mil) e dizer que depende da aproximação. Gravidade: média.

D2. **R1: «primeiras de base totalmente administrativa».** A RTP diz «dados administrativos cruzados». Retirar «totalmente» ou citar o INE. Acrescentar a N41/R1 que a RTP liga a revisão a dados da AIMA (processos de regularização em curso) e que dá +824 914 pessoas de 2021 a 2025 (resumo da página; confirmar na leitura direta). Gravidade: baixa.

D3. **R12 e §5: «muitas portuguesas».** Acrescentar o número (27 951 − 22 144 = 5 807, pelo menos 21% dos nascimentos de mães nascidas no estrangeiro em 2024 têm mãe portuguesa), com ID. Gravidade: baixa.

D4. **A3: «O ISF passou de 3,16 para 1,27».** Compara 1960 (base definitiva, Eurostat) com 2024 (base nova). Acrescentar «com ressalva» ou citar 3,14 → 1,21 (2013, mesma base). Não chega ao texto. Gravidade: baixa.

D5. **A1 e E1: «ISF desceu 1,34 → 1,30».** Acrescentar que o 1,27 de 2024 é a descida confirmada pelo Eurostat e o 1,30 de 2025 é só INE/PORDATA. Gravidade: baixa.

D6. **N14: «1,43 (ou 1,42)».** Uma pesquisa de hoje encontrou o INE (Atualidade 73) a dar 1,42 em 2022; o dossier já refere esta dúvida, mas convém registar a ligação como fonte da alternativa. Gravidade: baixa.

D7. **R4:** passar a registar que a PORDATA foi aberta em 2026-11-28 (ISF 2021–2025 confirmado em segunda mão, atualização de 2026-11-26) e que continua a faltar a fonte primária no INE. Gravidade: baixa.

---

## 10. Lista curta de correções (por ordem de gravidade)

1. **Média, rascunho.** §1 «a prova mais sólida da descida vem da secção 2» é circular (o mesmo denominador); dizer que a conclusão assenta nas estimativas novas.
2. **Média, dossier + rascunho.** «A revisão acrescentou sobretudo pessoas em idade fértil» (A2, §3): ~1/3 do acréscimo contra 21% da população; reformular, e juntar o aviso de aproximação.
3. **Média, rascunho.** «A revisão apaga a recuperação» (subtítulo, §3): o INE revisto ainda dá 1,30 → 1,34 → 1,32; usar «quase apaga».
4. **Média, rascunho.** Sala de cem mulheres: retirar 2019 ou avisar que é da série anterior.
5. **Média, rascunho.** Título da Renascença citado a partir do endereço da página (HTTP 403 também hoje); ler a página ou parafrasear.
6. **Média, rascunho.** Dar o 1,27 de 2024 como protagonista ao lado do 1,30 de 2025 (subtítulo, contador); atribuir o 1,30 ao INE via PORDATA no texto; tentar o INE (0001293) antes de publicar.
7. **Média-baixa, rascunho.** Subtítulo e Resumo estendem a explicação por «mais mulheres» a 2025, onde a decomposição não existe; dizê-lo na §2 e acrescentar «a 1 de janeiro».
8. **Baixa, dossier + rascunho.** «Totalmente a partir de registos administrativos»: a RTP diz «dados administrativos cruzados».
9. **Baixa, dossier.** Acrescentar a conta das mães portuguesas nascidas no estrangeiro (5 807); A3 compara 1960 com 2024 sem ressalva; registar a PORDATA aberta hoje (R4, D5–D7).
10. **Baixa, língua.** «mais 4,9% de bebés» → «4,9% mais bebés»; vírgula antes de «mas»; T1 linha 4 (30,4 em 2022); «série anterior» vs «série antiga»; expandir «INE» na primeira ocorrência.

Nenhuma correção muda o título nem a conclusão. As correções 1, 2, 3 e 5 alteram frases do texto corrido; as restantes são do subtítulo, do contador, de legendas e de língua.

---

## 11. Fontes consultadas (acesso a 2026-11-28)

- CSV de `apps/web/public/data/natalidade/` e `scripts/build-natalidade.py` (contas refeitas).
- Eurostat, API de disseminação, `demo_pjan` e `demo_gind` (população total e feminina a 1 de janeiro de 2021, 2022, 2023 e 2025): https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/
- PORDATA, Índice sintético de fecundidade (ISF 2021–2025; atualização de 2026-11-26): https://www.pordata.pt/pt/estatisticas/populacao/nascimentos-e-fecundidade/indice-sintetico-de-fecundidade
- DN/Lusa, 30/04/2026 (título completo, 87 764, +3,7%, sem critério do «um terço», sem ISF): https://www.dn.pt/sociedade/nascimentos-aumentaram-em-portugal-um-tero-dos-bebs-so-de-mes-estrangeiras
- RTP, «População residente em Portugal atinge 11,4 milhões. 14% são estrangeiros» (lida através de resumo automático; dados administrativos cruzados, 2024 revisto = 11 387 222, referência à AIMA): https://www.rtp.pt/noticias/pais/populacao-residente-em-portugal-atinge-114-milhoes-14-sao-estrangeiros_n1748664
- Pesquisa web por «ISF 2025» do INE: sem página do INE com o valor; INE, Península Ibérica em Números 2025 (ISF 2024 = 1,40, série antiga): https://www.ine.pt/ine_novidades/PIN2025/27/ ; INE, Atualidade 73 (ISF 2023 = 1,44, 2022 = 1,42): https://alea-estp.ine.pt/images/factos_e_numeros/atualidades/atualidade_73/actualidade_73.pdf
- Não consegui abrir: Renascença (rr.pt, HTTP 403); portal do INE (ISF 2025 e série revista).
