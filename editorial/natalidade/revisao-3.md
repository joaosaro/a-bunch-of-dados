# Revisão 3: natalidade (etapa 3, revisão independente, 3.ª volta)

Revisão de 2026-11-30 ao `rascunho.md` v4, ao `dossier.md` (N1–N61, R1–R15), ao `mapa-numeros.md` v4 e à página publicada em `apps/web/src/app/(public)/publicacoes/natalidade/` (`page.tsx`, `article-data.ts`, `natalidade-data.ts`, `*Chart.tsx`, `lib/charts/create-foreign-mothers-chart.ts`, separadores Dados e Método). Base: `revisao-1.md` e `revisao-2.md`. Não editei nenhum ficheiro além deste.

A **origem** de cada correção é: **dossier** (número, conta ou formulação errada na fonte), **rascunho** (facto fora do dossier, ou formulação que o dossier não sustenta), **página** (a implementação não bate com o rascunho ou com o dossier) ou **língua**.

---

## 1. Veredito: Publicar com correções

Os números novos estão certos. Refiz a N60 a partir dos CSV publicados (as 14 linhas batem) e a N61 diretamente na API do Eurostat, com o método do script (batem, 2011 a 2024). A página bate com o rascunho v4 em todos os números e frases que comparei, e o texto de §1 a §5 já não deixa por dizer a quebra de série nem o estado do 1,30 de 2025. Os cortes da v4 não deixaram nenhuma afirmação numérica sem fonte. Deixaram duas ressalvas de método por repor (ponto 8 e ponto 9 abaixo).

O problema está na vista «Comparação» do V5, que traz o risco que o editor pediu para vigiar:

- Os rótulos da relação (1,8× em 2019, 1,4× em 2024) e o ajuste da nota (1,5× em 2019, 1,2× em 2024) põem lado a lado valores de séries de população diferentes. É a comparação que o próprio artigo proíbe para os indicadores por mulher, e que a N60 do dossier diz para não fazer sem ressalva. A «queda» de 1,8× para 1,4× é em boa parte efeito da revisão da população (as estrangeiras passam de 7,9% das mulheres de 15–49 em 2020 para 12,0% em 2022).
- O texto de §5 continua a dizer, logo a seguir ao gráfico, que «os dados oficiais não o dizem» (se as estrangeiras têm mais filhos), e o Método diz que o artigo «não usa» essa comparação. Com o gráfico ao lado, o leitor lê «têm mais bebés do que o seu peso» como «têm mais filhos por mulher», que é exatamente o salto que não deve fazer. A ressalva da idade existe só como nota pequena; as outras ressalvas da N61 (naturalizações, estimativas de população estrangeira) não chegaram à página.
- A N61 está assinalada como «estimativa nossa», como pedido. Falta dizer o que é e onde se vê (Método, Dados).

Nenhuma destas correções muda o título, a tese ou os números do texto corrido. O resto são acertos de rotulagem, de mapa e de língua.

---

## 2. Verificação dos números novos e dos que mudaram

| Nº | ID | Afirmação (onde) | Estado | Nota |
|---|---|---|---|---|
| 1 | N58 | «Pelo menos 5 807 bebés tiveram mãe portuguesa nascida fora do país» (§5) | ✅ | 27 951 (demo_facbc, 2024) − 22 144 (demo_faczc) = 5 807, `nascimentos-nacionalidade-mae-2007-2024.csv`. Limite inferior bem expresso («pelo menos») |
| 2 | N60 | % de bebés com mãe estrangeira / % de estrangeiras nas mulheres 15–49 (média de 1/1 de t e t+1): 2011 10,3/6,2 = 1,7×; 2019 12,3/6,9 = 1,8×; 2024 26,2/18,1 = 1,4× (V5, Comparação) | ✅ conta; ⚠️ apresentação | Refeito dos CSV: 2011 1,67; 2019 1,80; 2021 1,47; 2022 1,39; 2024 1,44, iguais a `relacao-maes-estrangeiras-2011-2024.csv`. Rótulos arredondados certos (1,67→1,7; 1,80→1,8; 1,44→1,4). O problema é pôr 2019 ao lado de 2024 (ponto 1) e não dizer que a população é a média do ano (ponto 4) |
| 3 | N61 | Ajuste à idade: 1,5× em 2019 e 1,2× em 2024 («estimativa nossa») | ✅ conta; ⚠️ apresentação | Refeito na API do Eurostat (demo_faczc, migr_pop1ctz), padronização indireta por grupos de 5 anos: 2011 1,473; 2019 1,484; 2021 1,173; 2022 1,125; 2024 1,208. Parte esperada: 2019 8,7% (observada 12,3%); 2024 22,7% (observada 26,2%). Tudo igual ao CSV e ao dossier. «Entre 40% e metade do excesso» (dossier): 2019, 0,80→0,48 = 40%; 2024, 0,44→0,21 = 52% |
| 4 | N51 | Estrangeiras: 10,1% (1/1/2022) → 19,1% (1/1/2025) das mulheres 15–49; portuguesas −87 824 (§5, vista «Percentagem») | ✅ | 2 273 692 → 2 419 100 (+6,4%); estrangeiras 229 681 → 462 913. Na vista «Comparação» a mesma grandeza aparece como 18,1% em 2024 (média de 1/1/2024 e 1/1/2025): são contas diferentes, com o mesmo nome (ponto 4) |
| 5 | R15 | Caixa OWID: valores «diferentes» para Portugal «sobretudo nos anos mais recentes»; estimativas da ONU | ✅ | Descarreguei a série do OWID: 2022 = 1,453 e 2023 = 1,508 contra 1,34 e 1,32 (INE/Eurostat). Em 1960–2020, diferença média face ao Eurostat 0,005, máximo 0,019 (2019), como diz o dossier. Metadados: ONU, WPP 2024, atualização de 22/10/2025, série até 2023. A frase da caixa é verdadeira. Faltam duas informações que mudam a leitura (ponto 6) |
| 6 | N5, N49, N12, N11, N46, N47, N50, N53 | Restantes números de §1 a §5 e Resumo | ✅ | Recalculados dos CSV: 87 764; +4 093 (+4,9%); +10,3% face a 2021; +1,4% face a 2019; −60,4% (1960→2024); mulheres +6,4% (1/1/2022→1/1/2025); 7 170 e 8 141; 13,6%→26,2%; 33,0%; ISF 1,34/1,27/1,30; 1,21 em 2013 |
| 7 | N57 | «A revisão acrescentou pessoas em idade de ter filhos em maior proporção do que no resto da população» (§4) | ⚠️ | É inferência (dossier: «aproximação»), dita como facto (ponto 7) |

**Página contra rascunho.** Conferi título, subtítulo (`natalidadePost.summary`), contador, as cinco secções, as duas perguntas, os títulos e legendas de V1 a V5, a caixa OWID, o Resumo e as fontes. Batem com o v4, sem divergências de valor. Três diferenças menores, todas já conhecidas do rascunho:
- V1 diz «menos 60%» (1960→2024) com o gráfico a acabar em 2025 (−59,0%). Está nos «Pendente» do `estado.md`.
- O contador e o subtítulo juntam 2022→2025 nos nascimentos com 1,34 (2022) e 1,27 (2024) no ISF. Está declarado no texto («1,30 em 2025, segundo o INE, via PORDATA»); aceitável.
- `natalidadePost.date` é «28 de novembro de 2026»; tem de passar à data de publicação.

**Cortes sem ressalva.** Fui ver o que a v4 deixou de dizer:
| Afirmação que ficou | Ressalva que saiu | Estado |
|---|---|---|
| «Desde 2022, anda entre 1,27 e 1,34»; «desceu» | Que a conclusão assenta nas estimativas novas de população, que podem voltar a ser revistas (revisão 2, ponto 1) | Falta (ponto 8) |
| «A revisão acrescentou… em maior proporção» | «Conta aproximada» (revisão 2, ponto 2) | Falta (ponto 7) |
| «O adiamento já não explica a descida» | Que não calculámos ISF ajustado ao calendário | Só no Método; aceitável (a idade ao 1.º filho está estável e a frase diz-o) |
| «Mais mulheres trazem mais bebés, não mais filhos por mulher» | — | Verdadeira, mas ver ponto 2 |
| «Os bebés a mais vêm de haver mais mulheres» (subtítulo, Resumo) | Que a decomposição explica +971 de 2022 a 2024, e o grosso dos +4 093 (+3 122) vem de 2025, sem dados por idade | O texto diz «Para 2025 ainda não há dados por idade» e «Até 2024» no subtítulo; aceitável, ver nota em 4 |
| Contagens por nacionalidade (13,6% → 26,2%) | Efeito das naturalizações | No Método e na legenda do V5; aceitável |

---

## 3. Correções

Numeradas por ordem de importância. Gravidade: **alta** (corrigir antes de publicar), **média** (corrigir antes de publicar, se houver tempo; não altera conclusões), **baixa**.

1. **V5, vista «Comparação»: valores de séries diferentes lado a lado** (origem: página; o rascunho já tinha o problema; contraria N60 do dossier; gravidade alta).
   Os rótulos «1,7× / 1,8× / 1,4×» (2011, 2019, 2024) e a nota «1,5× em 2019 e 1,2× em 2024» pedem ao leitor que compare 2019 (série definitiva) com 2024 (série nova). A queda de 1,8× para 1,4× é em boa parte da revisão da população: dentro de cada série a relação mal mexe (2011→2019: 1,67→1,80; 2022→2024: 1,39→1,44, e a ajustada sobe de 1,12 para 1,21). Correção: rotular dentro de cada série (2011 e 2019; 2022 e 2024), ou manter só 2011/2019 e 2022/2024 e dizer na nota «entre as duas séries a relação não se compara: a revisão da população mudou a parte das estrangeiras entre as mulheres de 15 a 49 anos». Passa a nota de 2019/2024 do ajuste para 2022/2024 (1,1× e 1,2×) ou para os dois pares. Corrigir também `mothersRelationDescription` (texto alternativo), que hoje lista os três valores seguidos.

2. **Do «têm mais bebés» ao «têm mais filhos»: o texto e o Método contradizem o gráfico** (origem: página; gravidade alta).
   Em §5, depois do gráfico: «Têm as estrangeiras mais filhos? Os dados oficiais não o dizem». O Método: «Nem o INE nem o Eurostat publicam o ISF por nacionalidade… e este artigo não o usa» e, em «O que os dados não permitem dizer»: «quantos filhos têm as mulheres estrangeiras face às portuguesas». Mas o V5 tem agora uma relação ajustada à idade (1,2×), que é uma comparação de fecundidade, ainda que parcial. Correção: (a) em §5, uma frase ponte curta, por exemplo: «A vista «Comparação» mostra que as mães estrangeiras têm mais bebés do que o seu peso entre as mulheres, em parte porque são mais jovens. Isso não é o mesmo que ter mais filhos por mulher: não há ISF oficial por nacionalidade.»; (b) no Método, trocar «este artigo não o usa» por «este artigo não calcula nem usa um ISF por nacionalidade; a vista «Comparação» do último gráfico é outra conta» e tirar a contradição da lista do «não permitem dizer» («quantos filhos têm… ao certo»). A frase final de §5 («Mais mulheres trazem mais bebés, não mais filhos por mulher») fica.

3. **Falta no separador Dados a tabela e o download da relação** (origem: página; gravidade média).
   `relacao-maes-estrangeiras-2011-2024.csv` existe em `public/data/natalidade/`, mas não tem tabela em `NatalidadeTablesTabs.tsx` nem entrada em `natalidadeDownloads`. O gráfico mostra uma estimativa própria e os valores exatos (percentagens, relações, ajuste) não estão em lado nenhum da página (AGENTS.md: tabela ou alternativa de texto quando importam os valores exatos; o rascunho diz «uma por CSV publicado»). Correção: décima tabela «Relação entre bebés e mulheres, por nacionalidade» e décimo download. A legenda dos Dados tem de dizer que `relacao_ajustada_idade` é estimativa nossa e que 2021 mistura bases. Atualizar o texto do rascunho («nove» downloads).

4. **A mesma grandeza com dois valores e sem a definição** (origem: página; gravidade média).
   «Estrangeiras nas mulheres de 15 a 49 anos» é 19,1% em 2025 na vista «Percentagem» (a 1 de janeiro) e 18,1% em 2024 na «Comparação» (média do ano), com o mesmo nome e sem a diferença à vista. A nota da «Comparação» não diz «média de 1 de janeiro desse ano e do seguinte» (só o Método o diz). Correção: nome «Estrangeiras nas mulheres de 15 a 49 anos (média do ano)» na «Comparação» e «(a 1 de janeiro)» na «Percentagem». Acrescentar à nota, em poucas palavras, que a parte dos bebés é calculada sobre todos os nados-vivos com nacionalidade da mãe conhecida. (Observação à parte, sem correção: a decomposição explica +971 de 2022 a 2024, uma fração dos +4 093 do contador; o resto vem de 2025. «Para 2025 ainda não há dados por idade» cobre-o.)

5. **A nota do ajuste à idade não diz o que o ajuste faz nem o que fica de fora** (origem: página/rascunho; o dossier N61 tem as ressalvas; gravidade média).
   «Comparando mulheres da mesma idade, a diferença é menor: 1,5× … 1,2× (estimativa nossa)» é verdadeira mas opaca. Falta: «se as estrangeiras tivessem as taxas de fecundidade por idade das portuguesas, teriam tido 1,2 vezes menos bebés do que tiveram» — melhor, a leitura do dossier: «em 2024, as mães estrangeiras tiveram cerca de 21% mais bebés do que teriam com as taxas por idade das portuguesas». E as ressalvas do dossier: o resto pode vir de naturalizações (uma mulher naturalizada passa a contar como portuguesa) e das estimativas de população estrangeira, que são as novas e mudaram muito. Correção: duas frases na nota (ou na legenda) e a descrição do cálculo no Método (padronização indireta, grupos de 5 anos, mesmas fontes do ponto 3). A estimativa fica claramente assinalada («estimativa nossa»), como o AGENTS.md e o editor pedem; falta dizer onde se vê o método.

6. **Caixa «Outras fontes, outros números»: faltam duas informações que mudam a leitura** (origem: rascunho; gravidade baixa a média).
   Correta, mas incompleta num ponto sensível para este artigo. A série do OWID acaba em 2023 e as estimativas da ONU (WPP 2024) são anteriores à revisão do INE de junho de 2026: o leitor que abra o OWID vê 1,51 em 2023 e pode concluir que «o INE errou». Correção: acrescentar «As estimativas da ONU acabam em 2023 e são anteriores à revisão do INE». Língua: «estimativas da ONU, que refaz as contas» tem o «que» ambíguo (as estimativas ou a ONU?): «A ONU refaz as contas com um modelo próprio, igual para todos os países».

7. **§4: «em maior proporção» é uma inferência dita como facto** (origem: rascunho; N57 do dossier é «aproximação»; gravidade média a baixa).
   A frase vem de N57 (ISF de 2024 desceu 9% com os mesmos nascimentos, logo ~10% mais mulheres, ponderadas pela fecundidade, contra +5,9% na população). A revisão 2 pediu que o texto dissesse que é conta aproximada; a v4 deixou cair. Correção: «A conta aponta para que a revisão tenha acrescentado pessoas em idade de ter filhos em maior proporção do que no resto da população».

8. **Repor uma frase: tudo o que é «por mulher» assenta nas estimativas novas** (origem: rascunho; gravidade média).
   A revisão 2 (ponto 1) pediu que o texto dissesse que a descida do ISF e a decomposição usam o mesmo denominador e que ambos dependem das estimativas novas de população, que o artigo mostra terem mudado em 2026. A v4 cortou essa frase. O artigo conta a revisão (V4) e depois conclui «cada mulher teria menos filhos» sem dizer que a conclusão pode mexer outra vez. Uma frase na §4, depois do gráfico V4: «A descida do ISF desde 2022 assenta nestas estimativas novas; se o INE as voltar a rever, o valor muda.»

9. **V1: título e percentagem** (origem: página; gravidade baixa a média).
   «Nascem menos 60% de bebés do que em 1960, mas mais do que em 2021» compara 1960 com 2024 mas o gráfico acaba em 2025 (−59,0%). Está nos «Pendente» do `estado.md`. Língua: «Nascem 60% menos bebés do que em 1960» (e «cerca de 60%», ou usar 2025 e dizer «59%»). A mesma coerência no texto («Em 2024, 84 642: menos 60%») está certa.

10. **Língua** (origem: língua; gravidade baixa).
    - §4: «não se compara a direito» → «não se compara diretamente».
    - V1: «menos 60% de bebés» → «60% menos bebés».
    - Resumo, ponto 3: «o número certo é o ISF» é opinião da casa e a frase é boa; manter, mas «comparado dentro da mesma série» aponta para a mesma ressalva do ponto 8 (cabe lá).
    - AO90, brasileirismos, números e unidades: sem erros. Datas em minúscula, vírgula decimal e espaço de milhares coerentes.

11. **Mapa de números: faltam linhas** (origem: processo; gravidade média). Ver secção 4.

12. **Contagem de palavras** (origem: processo; gravidade baixa). O cabeçalho do rascunho diz «cerca de 1 000 palavras» e o pedido fala em ~830. A minha contagem do texto corrido (abertura, cinco secções, caixa OWID, Resumo; sem marcadores nem blocos de gráfico) dá cerca de 1 010. Dentro do teto da casa (800–1 500), mas o número do cabeçalho do rascunho deve ser o certo.

**Correções ao dossier.** Nenhum número errado. Duas notas: (a) N59 (mães de 15 a 49 anos por nacionalidade) existe no dossier e nos CSV e a página não o usa: pode ficar como dado de apoio ao N60/N61; (b) acrescentar à N61 que o ajuste não separa fecundidade de naturalizações nem de erros na estimativa da população estrangeira (já está em «Sensível a naturalizações e às estimativas…»), para a nota da página (ponto 5) poder citá-lo.

---

## 4. Mapa de números: o que falta

O `mapa-numeros.md` v4 cobre N58 (secção 5, linha «pelo menos 5 807») mas **não tem** nenhuma das linhas novas. Faltam:

| Falta | Onde na página | ID | Base | Dados |
|---|---|---|---|---|
| V5 «Comparação»: duas linhas 2011–2024 (parte dos bebés e parte de estrangeiras, 14 pontos de cada) | V5, vista «Comparação» | N60 | até 2020 definitiva; 2021 transição; desde 2022 nova | `foreignMothersRelation` (`birthsShare`, `womenShare`); `relacao-maes-estrangeiras-2011-2024.csv` |
| Rótulos «1,7×» (2011), «1,8×» (2019), «1,4×» (2024) | V5, «Comparação» e texto alternativo | N60 | 2011 e 2019 definitiva; 2024 nova | `foreignMothersRelation[].ratio` via `figures.relation` |
| Ajuste à idade: «1,5× em 2019 e 1,2× em 2024» (estimativa nossa) | V5, nota da «Comparação» | N61 | como N60; **estimativa própria** | `foreignMothersRelation[].ageAdjustedRatio` |
| Título «As mães estrangeiras têm mais bebés do que o seu peso entre as mulheres» | V5, «Comparação» | N60, N61 | | |
| Definição: média de 1/1 de t e t+1; nados-vivos de todas as idades | V5 (a acrescentar, ponto 4) | N60 | | |
| Caixa «Outras fontes, outros números» (OWID/ONU, 2022 = 1,453, 2023 = 1,508 contra 1,34 e 1,32) | §2, caixa | R15 | n/a (outra fonte) | `natalidadeSources.owid`; os valores do OWID não estão em nenhum módulo (só na frase «valores diferentes») |
| Fonte OWID na lista de fontes | Fontes | R15 | | `natalidadeSources.owid` (consulta a 30/11, não 28/11, como os restantes dados) |
| 18,1% (2024, média do ano) vs 19,1% (1/1/2025) | V5, vistas «Comparação» e «Percentagem» | N60 vs N51 | | `foreignMothersRelation.womenShare` vs `womenByCitizenship.foreignShare` |
| N59 (se for usado no futuro) | — | N59 | | `foreignMothers[].motherPortuguese15to49` |

Notas ao cabeçalho do mapa: atualizar «Saíram face à v3» e «N58 substitui…» com a entrada de N60, N61 e R15; no «Pendentes» acrescentar que N61 é estimativa própria e que o OWID só serve de contexto.

---

## 5. Rigor económico e demográfico

1. **A relação não ajustada (N60) é aritmética, não fecundidade.** Mães estrangeiras são mais jovens do que as portuguesas e a idade explica 40% a 52% do excesso (N61). O resto (1,2× em 2024) pode vir de fecundidade mais alta, mas também de naturalizações (uma estrangeira que se naturaliza deixa de contar como estrangeira, e as suas filhas passam a «mães portuguesas»), de subestimação da população estrangeira na série nova ou de entradas durante o ano. Por isso a leitura «têm mais bebés do que o seu peso» está certa e «têm mais filhos» não está sustentada (pontos 2 e 5).
2. **Quebra de série (ponto 1).** Nenhum dos pares que cruzam 2020–2022 deve ser lido como tendência. Dentro de cada série, a relação é estável.
3. **O resto do texto mantém a disciplina da revisão 2.** O ISF só se compara dentro de 2022–2025; 2021 é ano de transição; o 1,30 de 2025 vem sempre atribuído; os nascimentos comparam-se em qualquer ano. Não há causas afirmadas para a descida das taxas.
4. **Escala.** 87 764 e 4 093 têm contexto (+4,9%, só +1,4% face a 2019). Os 5 807 («pelo menos») têm a razão (21% das mães nascidas no estrangeiro, no dossier; a página não o diz e não precisa).

---

## 6. Legibilidade

O texto de 1 010 palavras lê-se bem: uma pergunta por secção, ISF explicado na primeira ocorrência, sigla INE expandida. Dois ajustes:
1. **§5, último parágrafo** passa a levar a frase ponte do ponto 2. É o sítio onde o leitor chega com a dúvida «e as estrangeiras?» e com o gráfico «Comparação» aberto.
2. **Nota do V5 «Comparação»** passa de três ideias numa frase («Relação… Comparando… Até 2020 e desde 2022…») a duas frases curtas: o que é a relação e o que muda entre séries; o ajuste vai para uma segunda frase com «estimativa nossa».

Antes: «Comparando mulheres da mesma idade, a diferença é menor: 1,5× em 2019 e 1,2× em 2024 (estimativa nossa).»
Depois: «Se as estrangeiras tivessem as taxas por idade das portuguesas, teriam tido menos bebés: em 2024 tiveram 1,2 vezes mais do que isso (estimativa nossa). Não é o mesmo que ter mais filhos por mulher.»

---

## 7. Fontes consultadas (2026-11-30)

- CSV do repositório: `nascimentos-isf-1960-2025.csv`, `nascimentos-nacionalidade-mae-2007-2024.csv`, `mulheres-15-49-nacionalidade-2011-2025.csv`, `relacao-maes-estrangeiras-2011-2024.csv`.
- Eurostat, API de disseminação: `demo_faczc` (nados-vivos por idade e nacionalidade da mãe, PT) e `migr_pop1ctz` (mulheres por grupo etário e nacionalidade, PT), https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/ (usei as funções do `scripts/build-natalidade.py`; cálculo de N61 refeito de forma independente, 2011, 2019, 2021, 2022 e 2024).
- Our World in Data, «Fertility rate: births per woman» (`children-born-per-woman`; CSV e metadados filtrados para Portugal, atualização 22/10/2025, série até 2023; ONU, WPP 2024), https://ourworldindata.org/grapher/children-born-per-woman
- Dossier R15, N58–N61; revisões 1 e 2.

Não voltei a abrir as fontes do INE, da PORDATA nem da imprensa: não mudaram desde a revisão 2 e o 1,30 de 2025 continua «INE, via PORDATA».

---

## 8. Lista curta de correções

| # | Correção | Origem | Gravidade |
|---|---|---|---|
| 1 | V5 «Comparação»: rotular e comparar dentro de cada série (2011/2019; 2022/2024); dizer que entre séries não se compara; corrigir o texto alternativo | página | alta |
| 2 | Frase ponte em §5 («têm mais bebés» ≠ «têm mais filhos») e emendar o Método («não usa», «não permitem dizer») | página | alta |
| 3 | Tabela e download de `relacao-maes-estrangeiras-2011-2024.csv` no separador Dados | página | média |
| 4 | Nomes «(média do ano)» e «(a 1 de janeiro)» nas duas vistas do V5; definição da relação | página | média |
| 5 | Nota do ajuste à idade: dizer o que é, as ressalvas (naturalizações, população estrangeira) e o método no Método; «estimativa nossa» mantém-se | página/rascunho | média |
| 6 | Caixa OWID: «acabam em 2023 e são anteriores à revisão do INE»; reescrever «que refaz» | rascunho/língua | baixa a média |
| 7 | §4: «a conta aponta para que…» (N57 é aproximação) | rascunho | média a baixa |
| 8 | Repor frase: a descida do ISF assenta nas estimativas novas, que podem voltar a mudar | rascunho | média |
| 9 | V1: «60%» (2024) com gráfico até 2025 (−59%) e «60% menos bebés» | página/língua | baixa a média |
| 10 | «a direito» → «diretamente» | língua | baixa |
| 11 | Mapa: acrescentar N60, N61, R15 e as linhas da secção 4 deste relatório | processo | média |
| 12 | Cabeçalho do rascunho: ~1 000 palavras (contagem minha: 1 010); `natalidadePost.date` à data de publicação | processo | baixa |
