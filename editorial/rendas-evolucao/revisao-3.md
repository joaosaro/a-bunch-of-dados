# Revisão 3 (parcial): rendas-evolucao, gráfico 1 com a mediana

Revisor independente, 2026-12-17. Artigo já publicado e agora alterado (alterações sem commit, `git diff HEAD`).

## 1. Veredito

**Publicar com correções.** 3 bloqueantes, 7 recomendações.

As contas estão certas: recalculei de forma independente as 18 medianas dos Censos, as seis medianas de 2025, os 12 testes, as margens e os intervalos, e bate tudo com os CSV, o dossier (N347 a N382) e a página. O raciocínio da estimativa de 2025 sustenta-se, com a ressalva de que o teste é otimista (já dito no Método, mas dito de forma incompleta). O problema está nas frases: uma que, lida normalmente, é falsa (B1), uma que conta só metade do resultado do teste que o editor rejeitou (B2) e um título que o próprio gráfico desmente em Braga em 2017 (B3). Os três corrigem-se com uma frase cada.

**O que vi.** Revi só o que mudou desde a revisão 2 (os 5 pontos do pedido), mais a coerência com o resto do artigo. Vi os gráficos desenhados (Chrome, a 1400 px e a 360 px): gráfico 1 em reais a 1400 px e a 360 px, em nominais a 1400 px, e o separador «Valores (€)» do gráfico 2 a 1400 px. Li o texto renderizado de `/dados` e `/metodo`. Corri `rents.test.ts` (22 testes, todos passam) e `tsc --noEmit` (sem erros). 887 palavras (limite 1800).

**O que ficou de fora.** Secções 2 a 4 e gráfico 5 (não mudaram), o gráfico 1 em nominais a 360 px, o separador «Valores (€)» a 360 px, o resto do separador Dados. Não voltei a abrir as tabelas do INE na fonte: usei as respostas guardadas (`--cache`) e os CSV do repositório; a passagem «dossier vs fonte primária» é, por isso, contra o que o INE devolveu ao gerador, não contra uma nova consulta.

Nota: `prettier --check` assinala `rents-wages-data.ts` (gerado). Já falhava em `HEAD`, não é desta alteração.

## 2. Correções bloqueantes

### B1. «A distância é uma ordem de grandeza» é falso na leitura normal
- **Onde:** `page.tsx`, parágrafo a seguir ao gráfico; legenda do gráfico 1 (`chart-text.ts`, `caption`); rascunho.
- **Problema:** em 2021 a distância é de 350 para 521 euros no país (×1,5) e de 480 para 936 em Lisboa (×2). «A distância é uma ordem de grandeza» lê-se como «dez vezes mais». A versão anterior dizia «É uma ordem de grandeza: uma medida é a média por casa…», que queria dizer «só se comparam por aproximação». A frase nova mudou o sentido: o sujeito passou a ser a distância.
- **Correção (texto):** «Os dois valores só se comparam por aproximação. A mediana de todos os contratos é por casa, e fomos nós que a calculámos, porque os Censos só perguntam o escalão da renda. A dos novos é a mediana por m², multiplicada por 70.»
- **Correção (legenda):** «Comparação aproximada: a renda de todos os contratos é por casa; a de um contrato novo é por m², vezes 70.»

### B2. O Método só conta o resultado do teste rejeitado onde ele falha
- **Onde:** `metodo/page.tsx`, ponto «A renda mediana em 2025 (inferência nossa)».
- **Problema:** diz que o teste «com a parte da década anterior» «falha em 2011: de −45% a −1%». Omite o outro decénio. Em 2011→2021 esse teste erra menos do que o escolhido: de −6,6% a +6,6% (Lisboa −6,6%, Porto −3,8%, país +4,7%), contra +4,6% a +21,5% do teste escolhido (Porto +21,5%, Lisboa +9,0%, país +8,8%). Está em `stock-2025-mediana-teste-da-inferencia.csv` (colunas `erro_com_a_parte_nova_da_decada_anterior` e `erro`) e na tabela do separador Dados. A margem de 2025 vem justamente do pior erro do teste escolhido em 2021 (Porto), por isso a omissão pesa: o leitor fica com a ideia de que o teste escolhido é sempre melhor.
- **Porquê é bloqueante:** o editor pediu que o Método dissesse que o primeiro teste falhou e porque se seguiu com o segundo. A razão é boa (para 2025 há contagem de contratos novos), mas só fica honesta se se disserem os dois decénios.
- **Correção:** «Com a parte da década anterior, como se não soubéssemos quantos contratos novos havia, o erro é de −45% a −1% em 2011 (falha em Lisboa e no Porto) e de −7% a +7% em 2021. Este foi o primeiro teste que fizemos. Escolhemos o outro para o desvio porque, para 2025, temos o número de contratos novos do INE. Esse dá erros maiores em 2021, e é deles que vem a margem.»

### B3. O título do gráfico 1 não vale para todos os anos mostrados
- **Título:** «Um contrato novo custa mais do que a renda mediana de todos os contratos».
- **Problema:** é verdadeiro em 2021 e em 2025, os anos com as duas medianas, e em 2025 mesmo contra o limite de cima do desvio nos seis locais (país 650 contra 480; Lisboa 1 182 contra 810; Porto 989 contra 580; Coimbra 643 contra 510; Braga 587 contra 510; Faro 677 contra 520). Mas o gráfico desenha também 2017–2020, e aí a linha da mediana é só a recta entre Censos. Em Braga, 2017, o contrato novo (321 €) fica abaixo dessa linha (338 €), e vê-se no painel (a linha fina começa por baixo). Em Faro, 2017, a diferença é de 12 euros. O guarda de `article-data.ts` (`claims`) só confere 2021 e 2025, por isso não apanhou isto.
- **Correção (a decidir pelo editor):** juntar o período ao título, que continua verdadeiro e dentro das 12 palavras: «Desde 2021, um contrato novo custa mais do que a renda mediana de todos os contratos». Em alternativa, manter o título e dizer na legenda que, antes de 2021, a linha da mediana é só a recta entre Censos e não permite comparar. Em qualquer caso, estender o guarda a todos os anos com as duas medidas (ou assumir que só vale desde 2021).

## 3. Recomendações

### R1. Um nome só para o tracejado com faixa
O mesmo desenho tem três nomes: «estimativa nossa e desvio» no gráfico 1 (legenda, descrição, legenda inferior), «inferência nossa» no gráfico 2 (separador «Valores (€)»), no Método e no Dados, e «Estimamos» no texto. No gráfico 2 «estimativa» é o tracejado sem faixa (anos entre Censos da média), por isso a mesma palavra quer dizer duas coisas em dois gráficos seguidos. O editor escolheu «inferência» («tracejado + desvio»). Proposta: «inferência nossa» e «desvio» em todo o lado, incluindo o texto («Inferimos que a mediana ande pelos 430 euros…»), e o Método a explicar «desvio» uma vez («o erro que o método teve nos testes; não é uma margem estatística»). Hoje o Método usa «desvio» e «margem» como se fossem coisas diferentes, e o texto usa «entre 360 e 480» sem nome.

### R2. Método da mediana: o teste é mais otimista do que o texto diz
O ponto já diz «é um teste otimista: nos Censos essa parte é conhecida». Falta dizer duas coisas, que o ponto da média já diz e que aqui se perderam:
- No teste 2011→2021, as saídas de contratos medem-se no próprio decénio testado (as proporções que ficaram vêm do Censo de 2021, que é o valor a prever). No teste 2001→2011 usam-se as saídas de 2011–2021, que na altura não se conheciam. Em 2025 as saídas são extrapoladas (0,42 da taxa do decénio). Nenhum teste imita esta incerteza.
- No decénio mais recente os seis erros têm o mesmo sinal (+4,6% a +21,5%: o método previu acima do Censo). Se o viés se repetir, os valores centrais de 2025 estão altos. O desvio é quase simétrico e não corrige o viés. Ficaria bem uma frase: «No último decénio o método previu sempre acima do valor do Censo.»

Aproveitar para partir o ponto (hoje cerca de 190 palavras) em três: o que é a mediana dos Censos; como se infere 2025; como se testou e de onde vem o desvio.

### R3. «Cai entre 200 e 300 euros: por isso vai arredondada às dezenas» não se segue
O escalão tem 100 euros de largura; arredondar às dezenas não decorre daí. A conta, no entanto, é mais sólida do que a frase sugere, e convém dizê-lo:
- Em Portugal, 2021, 50,4% das casas pagam menos de 300 € e 30,1% menos de 200 €: a mediana está a 98% do caminho dentro do escalão, ou seja, tem de estar perto do topo (só estaria muito abaixo com um pico de rendas pouco abaixo de 300). Já a de 2011 (65% abaixo de 300 €) está a 11% do caminho, perto de 200 €. Que a mediana do país subiu de 2011 a 2021 é seguro; o tamanho da subida (269 para 352 euros de 2025) depende da interpolação, e as duas caem no mesmo escalão.
- Testei a sensibilidade a outro formato dentro do escalão (distribuição logarítmica em vez de uniforme): as medianas dos Censos mudam menos de 2% (país 2021: 298,2 para 297,8 euros), a de 2025 do país passa de 434,6 para 432,0, e as margens de 8,8% para 7,9%. A suposição de «espalhadas por igual» não decide nada. Vale uma frase no Método.
- Proposta: «A do país, em 2021, cai no topo do escalão de 200 a 300 euros da época (236 a 354 em euros de 2025); a de 2011 cai no mesmo escalão, perto do limite de baixo. Arredondámos às dezenas.» Pode acrescentar-se que a conclusão não depende disto: o contrato novo de 2021 (521) fica acima do limite de cima do escalão (354).

### R4. Legibilidade do gráfico 1 (vista em ecrã)
- **1400 px:** bom. A diferença salta à vista, o eixo começa em zero, a escala é comum aos seis painéis, a legenda está direta e o tracejado com marcador vazio e faixa distingue-se bem da linha cheia dos Censos. Problemas pequenos: a etiqueta «480 €» do Censo de 2021 em Lisboa (e «410 €» nos nominais) fica atravessada pela linha que sobe; no Porto, «estimativa ≈ 460 €» toca o ponto de 2021.
- **360 px:** os seis painéis cabem e o título ocupa 4 linhas, aceitável. Mas as etiquetas dos Censos de 2021 (350 €, 480 €, etc.) desaparecem, e são os números que o texto cita logo a seguir; «110 €» (país) e «130 €» (Coimbra) tocam na linha; no Porto, a palavra «estimativa» é cortada pela linha. Proposta: deslocar a etiqueta de 2021 para cima e à esquerda do ponto (nos seis painéis a mediana está sempre abaixo do contrato novo, por isso o espaço acima do ponto está livre), ou mostrá-la também a 360 px.
- A descrição diz «A tracejado, de 2022 a 2025» e a legenda também; o tracejado parte do ponto de 2021 (Censo de abril). Diz «de 2021 a 2025», ou deixa como está porque os valores inferidos são de 2022 em diante. Escolher e manter igual nas duas.

### R5. O texto a seguir ao gráfico repete a descrição do gráfico
O primeiro parágrafo («As duas rendas são medianas, o valor do meio: metade dos contratos paga menos, metade paga mais») repete quase palavra por palavra a descrição que está por cima do gráfico («As duas rendas são medianas: metade paga menos, metade paga mais»). Cortar uma das duas. Sugestão: deixar a explicação no texto, antes do gráfico (na pergunta «Que distância vai de uma renda à outra?»), e a descrição do gráfico só com o que não está no texto. A intenção do editor (mediana com mediana, óbvio) fica servida e poupa-se uma frase.

### R6. Papéis de trabalho desatualizados
- `rascunho.md`: o cabeçalho diz «versão 7» e que «nenhum número muda»; falta a entrada da versão 8 (2026-12-17: G1 passa a mediana, estimativa de 2025 com desvio, introdução da secção 2, Método e Dados). A nota final «Separador Método/Dados» fala só da inferência da média.
- `mapa-numeros.md`: o título diz «versão 6» e cita «rascunho v6»; o intervalo de 236 a 354 euros que o Método mostra não tem ID (vem de `stock-renda-mediana-censos.csv`, N349 só tem o escalão nominal).
- `estado.md`: regista que falta a revisão parcial; atualizar depois desta.

### R7. Lição para o dossier (ver secção 7) e para a skill de gráficos
Quando um guarda de `article-data.ts` verifica o que o título afirma, deve cobrir todos os anos que o gráfico desenha (B3). Registar em «Lições sobre gráficos» do `estado.md`.

## 4. Verificação (recálculo independente)

Código à parte: `/private/tmp/claude-501/s/607085455081/scratchpad/rev3/recalc.py` (e a variante logarítmica `recalc_log.py`). Entradas: `censos-casas-por-escalao-e-epoca.csv`, IPC de `lei-das-rendas/renda-real-1976-2025.csv`, e as respostas do INE guardadas (0009631, 0012600, 0014698 para as rendas; 0009632, 0012601, 0014697 para as contagens). Reescrevi a mediana por interpolação, a mediana de uma mistura de distribuições, a inferência e os testes a partir do que o Método e o dossier descrevem. Não usei o código do gerador.

| Nº | ID | Afirmação | Estado | Valor recalculado / nota |
|---|---|---|---|---|
| C1 | N347 a N364 | Medianas dos Censos (18) | ✅ | Bate a 0,1 € nos 18 casos. Ex.: país 65,3 / 211,4 / 298,2 € nominais; Lisboa 53,5 / 167,4 / 408,8. Reais (IPC total, base 2025): 105,3 / 269,4 / 351,5; Lisboa 86,2 / 213,2 / 481,9. |
| C2 | N349, N352 | «Em 2021… andava pelos 350 euros no país… Em Lisboa, 480» | ✅ | 351,5 e 481,9, às dezenas. Escalão do país, 2021: 236 a 354 em euros de 2025. |
| C3 | N287, N288 | «um contrato novo de 70 m² custava 521… 936» (2021) | ✅ | 521 e 936 (Metodologia 2026, 70 × €/m² real). |
| C4 | N293, N294 | 2025: «650 euros no país e 1 182 em Lisboa» | ✅ | 650 e 1 182. |
| C5 | N365 | Mediana de 2025, país: «430 (entre 360 e 480)» | ✅ | 434,6 central; baixo 360,6 (só índice, 360,6 < 434,6 × 0,912 = 396); alto 476,5; margem 8,8%. |
| C6 | N366 | Lisboa: «650 (entre 490 e 810)» | ✅ | 653,7; 494,4 (só índice); 808,4; margem 19,1%. |
| C7 | N367 a N370 | Porto, Coimbra, Braga, Faro | ✅ | 455,3 (306–580), 463,6 (419–508), 463,2 (382–508), 477,4 (426–523); margens 21,5 / 8,8 / 8,8 / 8,8%. Bate nas dezenas da página (310–580, 420–510, 380–510, 430–520). |
| C8 | N371 a N382 | Os 12 testes (erro com parte nova do Censo, com a da década anterior, só índice) | ✅ | Bate nos 36 valores a ±0,05 pontos (diferenças só de arredondamento dos CSV). |
| C9 | — | Método: «de −19% a +7% em 2011 e de +5% a +21% em 2021» | ✅ | −19,1 a +7,2; +4,6 a +21,5. |
| C10 | — | Método: «falha em 2011: de −45% a −1%» | ⚠️ Impreciso | Valor certo (−44,7 a −1,1), mas incompleto: em 2021 esse teste erra de −6,6% a +6,6%. Ver B2. |
| C11 | — | Método: «a margem… nunca menos do que a do país (9%); a maior é a do Porto (21%), seguida de Lisboa (19%)» | ✅ | 8,8%; 21,5%; 19,1%. |
| C12 | N365 a N370 | «Em 2025, o contrato novo fica acima do limite de cima da margem nos seis locais» (dossier) | ✅ | Verdadeiro nos seis locais. |
| C13 | — | Título G1, nos anos mostrados | ⚠️ | Verdadeiro em 2021 e 2025; falso em Braga 2017 (321 < 338) contra a recta entre Censos. Ver B3. |
| C14 | — | «Os Censos só perguntam o escalão; o INE publica a média, mas não encontrámos a mediana» | ✅ | Procurei: o INE publica o valor médio das rendas (indicadores 0000777, 0006995, 0012522; 334 € em 2021) e as casas por escalão (0003888, 0006333, 0012508); não encontrei mediana. Fonte: [INE na dados.gov.pt](https://dados.gov.pt/en/datasets/valor-medio-mensal-das-rendas-dos-alojamentos-familiares-classicos-arrendados-eur-5/). |
| C15 | — | Secção 2: «todos os contratos passam a ser a renda média, porque antes de 2021 não há salário mediano por concelho» | ✅ | INE 0013008 só começa em 2021 (dossier). Nota: o salário mediano do país existe desde 2002, mas não por concelho. |
| C16 | — | Os números de 394 e 198 euros da secção 2 | ✅ | Não mudaram; 334 € nominais em 2021 convertidos a 394 (IPC total 84,825). |

Notas de método que confirmei:
- **Contagens de contratos novos encadeadas.** A inferência encadeia as contagens (método de 2021 até 2020, método de 2026 depois). Sem encadear (misturando os dois métodos) o país dava 455 € em vez de 435 €: o resultado é sensível a esta escolha, e a do gerador é a correta. Já estava no ponto da média; não é problema.
- **Simetria do desvio.** O erro dos testes mede-se como previsto/Censo − 1, e a faixa usa `renda × (1 − m)` e `renda ÷ (1 − m)`. Em rigor, para um erro de +m o valor verdadeiro seria `renda ÷ (1 + m)`. Nos casos de hoje não tem efeito, porque o limite de baixo é o cenário «só com o índice», sempre mais baixo. Sem ação.
- **Tipo de erro.** A inferência é testada contra a mediana interpolada do Censo seguinte, não contra uma mediana verdadeira (que não existe publicada). O desvio não inclui, por isso, o erro de interpolar dentro do escalão (ver R3: pequeno).

## 5. Rigor (raciocínio)

- **Mediana com mediana:** o que o editor pediu está certo e o título é mais fiel do que o anterior («média» contra «mediana por m² × 70»). Fica a ressalva, bem assumida no texto, de que uma é por casa e a outra por m² × 70.
- **Os dois valores medem coisas diferentes** (todos os contratos em vigor, incluindo habitação social e rendas congeladas; contratos novos declarados às Finanças). Está dito em «Duas rendas diferentes». Sem objeção.
- **Previsão apresentada como facto:** não: «Estimamos… É uma conta nossa, não um dado do INE» está dito no texto, na legenda e no Dados.
- **Intervalo lido como estatístico:** o texto diz «entre 360 e 480» sem dizer o que é. Quem só lê o corpo do artigo pode ler isto como intervalo de confiança. O Método diz «Não é uma margem estatística», mas é um passo à parte. Ver R1.
- **Efeito de base/data escolhida:** a mediana de 2001 é muito baixa (país 105 €), por isso a subida em percentagem 2001→2021 é enorme; o artigo não a usa no texto (só a média, secção 2). Sem problema.

## 6. Revisão linguística (PT-PT)

- **Ortografia/AO90:** sem erros. «desvio possível», «registo», «contacto» não aparecem; o resto está bem.
- **Brasileirismos:** nenhum.
- **Números e unidades:** vírgula decimal e espaços finos nos milhares (1 182) corretos. «Estimamos» (presente) e «calculámos», «testámos», «multiplicámo-la» (pretérito, com acento) estão certos em PT-PT. Na legenda, «entre 360 e 480» sem «euros»: dito antes («430 euros») e aceitável.
- **Gramática/estilo:** «Estimamos que a mediana ande pelos 430 euros» está bem; «a de todos os contratos andava pelos 350 euros» é claro. Uma queda: «e fomos nós que a calculámos» (B1 propõe frase mais limpa).
- **Legibilidade:** o ponto da mediana de 2025 no Método tem uma frase de 50 palavras («Com a parte da década anterior, como se não soubéssemos…»). Partir (R2).

## 7. Correções ao dossier

1. A secção «Renda mediana de todos os contratos (2026-12-17)» e N371–N382 só realçam a falha do primeiro teste em 2001→2011. Acrescentar que em 2011→2021 o primeiro teste erra menos (−6,6% a +6,6%) do que o escolhido (+4,6% a +21,5%), e que os seis erros do teste escolhido têm sinal positivo em 2021 (viés por excesso). Estas duas frases alimentam o B2 e o R2.
2. N349: acrescentar o escalão em euros de 2025 (235,8 a 353,7), que o Método mostra.
3. Não há números errados no dossier.

## 8. Legibilidade (as mudanças que mais valem)

1. **B1:** «A distância é uma ordem de grandeza.» → «Os dois valores só se comparam por aproximação.»
2. **R5:** cortar a repetição «as duas rendas são medianas…» entre o texto e a descrição do gráfico.
3. **R4:** etiquetas de 2021 sem colisão, e visíveis a 360 px.
4. **R1:** «estimativa» / «inferência» / «desvio» / «margem» → um par só.
5. **R2:** partir o ponto do Método da mediana de 2025 em três.

## 9. Texto revisto (só as frases tocadas)

Secção 1, depois do gráfico:

> As duas rendas são medianas, o valor do meio: metade dos contratos paga menos, metade paga mais. Em 2021, o último ano com dados para as duas, a de todos os contratos andava pelos 350 euros no país, e um contrato novo de 70 m² custava 521. Em Lisboa, 480 e 936.
>
> **[REVISOR: B1]** Os dois valores só se comparam por aproximação. A mediana de todos os contratos é por casa, e fomos nós que a calculámos, porque os Censos só perguntam o escalão da renda. A dos novos é a mediana por m², multiplicada por 70.
>
> Em 2025, o contrato novo já ia em 650 euros no país e 1 182 em Lisboa. De todos os contratos não há dados depois do Censo de 2021. **[REVISOR: R1]** Inferimos que a mediana ande pelos 430 euros no país (entre 360 e 480) e pelos 650 em Lisboa (entre 490 e 810): o desvio é o erro que o método teve nos testes com os Censos. É uma conta nossa, não um dado do INE.

Título do gráfico 1 **[REVISOR: B3, decisão do editor]:** «Desde 2021, um contrato novo custa mais do que a renda mediana de todos os contratos».

Método, ponto da mediana de 2025 **[REVISOR: B2, R2]**:

> **A renda mediana em 2025 (inferência nossa).** Usa as mesmas peças da renda média, explicada mais abaixo, mas junta as casas por escalão de renda em vez das médias.
>
> Testámo-la de um Censo para o seguinte, de duas maneiras. Com a parte de contratos novos medida em cada Censo, o erro vai de −19% a +7% em 2011 e de +5% a +21% em 2021. Com a parte da década anterior, como se não soubéssemos quantos contratos novos havia, o erro é de −45% a −1% em 2011 (falha em Lisboa e no Porto) e de −7% a +7% em 2021. Este foi o primeiro teste que fizemos. Escolhemos o outro para o desvio, porque para 2025 temos o número de contratos novos do INE; dá erros maiores em 2021, e é deles que vem a margem.
>
> Mesmo assim, é um teste otimista: nos Censos essa parte é conhecida (em 2025 é estimada), e as saídas de contratos medem-se na própria década testada. No último decénio, o método previu sempre acima do valor do Censo. O desvio de cada local é o maior erro do teste, nunca menos do que o do país (9%); o maior é o do Porto (21%), seguido de Lisboa (19%). Em baixo, conta também a hipótese de a renda só ter acompanhado o índice. Não é uma margem estatística.

Método, ponto da mediana dos Censos **[REVISOR: R3]**: substituir «por isso vai arredondada às dezenas» por: «A do país, em 2021, cai perto do topo do escalão (a de 2011 cai no mesmo escalão, perto da base); arredondámos às dezenas. Com outra forma dentro do escalão (logarítmica em vez de uniforme), as medianas mudam menos de 2%.»

## 10. Fontes consultadas

- INE, Censos 2001, 2011, 2021, casas por escalão de renda e época do contrato (0003888, 0006333, 0012508), e rendas dos novos contratos (0009631, 0012600, 0014698; número: 0009632, 0012601, 0014697): respostas do INE guardadas pelo gerador (consulta do gerador: 2026-12-15), lidas em 2026-12-17.
- INE, IPC base 2025, indicador 0014641 (IPC total e das rendas), via `apps/web/public/data/lei-das-rendas/renda-real-1976-2025.csv`.
- INE, valor médio mensal das rendas dos alojamentos familiares clássicos arrendados (Censos 2021), para confirmar que só se publica a média: https://dados.gov.pt/en/datasets/valor-medio-mensal-das-rendas-dos-alojamentos-familiares-classicos-arrendados-eur-5/ (acedido em 2026-12-17).
- Ficheiros do repositório: `stock-renda-mediana-censos.csv`, `stock-2025-mediana-inferencia.csv`, `stock-2025-mediana-teste-da-inferencia.csv`, `peso-contrato-novo-70m2.csv`, `fluxo-renda-mediana-m2-anual.csv`.
- Capturas de ecrã do gráfico 1: `/private/tmp/claude-501/s/607085455081/scratchpad/rev3/` (`wide1.png`, `narrow1.png`, `nom_wide.png`, `val_wide.png`).
