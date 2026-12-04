# Revisão 6: temperatura-portugal (rascunho v8)

Revisor independente (skill `editor-dados`), 2026-12-04. Revisão parcial: o que mudou desde `revisao-5.md` (rascunho v7 e v8, dossier com N51, ressalva 20 e V7 atualizada, mapa v8). Temas: nenhum (o dossier indica «temas: nenhum»; não carreguei skill de tema). Data de publicação: assumo 4 de dezembro de 2026.

## 1. Veredito

**Publicar com correções. 1 correção bloqueante.** Os números novos (N51) estão certos: recalculei-os do CSV e confrontei a base de 1931–1960 com a série PT100 do IPMA, sem diferenças. O corpo do Essencial passa o limite (494 / 500). A técnica Veritasium mantém-se: V7 e a frase nova vêm depois do palpite e da revelação (V2). O problema bloqueante está na especificação da escala de V7: diz que o círculo 0 «fica a meio da escala», mas a escala declarada (−4,5 a +7,5 °C) não tem o 0 a meio, e a especificação não fixa o raio de base. Isto é a honestidade da escala que o editor pediu para verificar (secção 4, B1). O resto são recomendações, a principal sobre a frase nova (cobre só os extremos e «passa de … para» sugere uma subida sem altos e baixos).

**O que vi:** o rascunho v8 inteiro; o dossier (N51, ressalva 20, linha V7, N17 e a lista de ressalvas); o mapa v8; `revisao-5.md`; a skill `jornalista-redator` (técnica Veritasium e lista de verificação). Recalculei do CSV `temperatura-continente-mensal.csv`: as 3 × 1 150 anomalias face à média mensal de 1931–1960, os extremos e as médias por década; comparei com `anomalias-1931-1960-mensal.csv` e com `monthlyAnomalies` e `summary.anomaly1931to1960ByDecade` em `temperatura-portugal-data.ts`. Descarreguei de novo a série PT100 do IPMA (1 078 meses, de janeiro de 1931 a outubro de 2020) e refiz as anomalias a partir dela. Testei o exemplo do ponteiro com `Intl.NumberFormat('pt-PT')`.

**O que ficou de fora:** a página e o código. Pediram-me o rascunho, e a página está a ser alinhada em paralelo. Vi só que ainda reflete a v6: `page.tsx` (modificado às 15:33, antes da v8) e `article-data.ts` descrevem V7 com «centro 0 °C», anéis a 10, 20 e 30 °C e a dica de interação antiga, e `monthlyAnomalies` ainda não é usado pelos componentes. Tem de ser alinhada com a v8 antes de construir (secção 4, nota de acabamento). Também não reabri os boletins mensais de novembro de 2020 a outubro de 2026 (72 meses; verificados nas revisões anteriores, sem alterações), nem testei o ecrã tátil nem leitores de ecrã.

`count-words.py` sobre o rascunho: **494 / 500, passa** (só há Essencial). A correção recomendada R1 dá 500 / 500 (testei num ficheiro à parte); as outras recomendações mexem na legenda, na especificação ou no Método, que não contam.

### Bloqueante

**B1. A escala de V7 diz «a meio» e a especificação não fixa o raio de base.**
A especificação diz: «o círculo de referência «0 = média de 1931–1960 desse mês» fica a meio da escala», e a escala é «de −4,5 a +7,5 °C», com «raio de base escolhido para que −4,5 °C fique ainda afastado do eixo». O 0 não está a meio de −4,5 a +7,5: está a 37,5 % do intervalo (4,5 em 12). Só ficaria «a meio do raio» se o raio de base fosse 7,5 (em unidades de °C), e isso não está dito. Sem o raio de base declarado, quem implementa escolhe um valor, e esse valor decide quanto parece subir uma anomalia: com uma base pequena, +2 °C é uma fração grande do círculo; com uma base grande, quase não se vê. É o mesmo tipo de escolha que o redator já travou na proporção altura/raio (constante com comentário, «não escolhida para dramatizar»).
Corrigir na especificação (0 palavras do corpo):
- Trocar «fica a meio da escala» por «fica a 37,5 % do intervalo −4,5 a +7,5 °C, e não a meio».
- Fixar o raio de base como constante declarada no código, com comentário, como `heightToRadius`. Indicar o valor e a razão (por exemplo: o raio de base igual a X °C, para que −4,5 °C fique a Y % do raio do círculo 0). O texto da legenda («O centro da espiral não é 0 °C») já está certo e fica.
- Como a base é uma convenção de desenho e não um dado, o teste da página deve verificar que a distância do ponto ao círculo 0 é a anomalia à mesma escala em todos os pontos (já está pedido: projeção ortogonal).

### Resolução da revisão 5

| Item | Estado | Nota |
|---|---|---|
| B1 «tabela 4» | Resolvido no rascunho | Especificação, legenda e descrição acessível usam «separador Dados, tabela «Todos os meses desde 1931»». A página ainda não foi relida (alinhamento em curso) |
| R1 dica de interação | Resolvido no rascunho | Texto da revisão 5, com «Repetir» acrescentado |
| R2 «Na vista inicial, de lado» | Resolvido | Legenda e descrição |
| R3 vista de lado como traços | Resolvido | Descrição acessível v8: «as voltas são traços» |
| R4 metade de trás mais clara | Resolvido | Na legenda |
| R5 título «O continente» | Pendente | Decisão do editor, repetida pela terceira vez; não bloqueia |
| Maiúscula após ponto na descrição de V2 | Resolvido no rascunho | Fixado na especificação de V2 |

## 2. Técnica Veritasium

Cumprida. O título («Mais de dia ou de noite?») e o subtítulo abrem a pergunta sem a responder. O leitor compromete-se com o quiz antes de ver qualquer número. A revelação é V2. O método vem depois. V7 entra só depois do método, de V1 e do fio B, e traz a pergunta («E se cada ano fosse uma volta de uma espiral, comparada mês a mês com a média de 1931–1960?»), sem resposta. O título de V7 («As voltas recentes saem do círculo de 1931–1960, mais nas máximas do que nas mínimas») só repete o que V2 já revelou, por isso não antecipa nada. A animação ano a ano (nunca vazia, com «Repetir» e `prefers-reduced-motion`) é uma revelação visual depois do palpite e não o substitui. O fecho («Os dias.») responde à pergunta inicial, com os períodos nomeados. A exceção ao 3D está declarada no rascunho como decisão do editor.

## 3. Verificação de factos

Acesso: 2026-12-04. «Rev.» = cálculo meu. F1 = série PT100 do IPMA (descarregada de novo); CSV mensal = `temperatura-continente-mensal.csv`, que bate com F1 até outubro de 2020 (anomalias refeitas de F1 contra as do CSV: diferença máxima 0,0003 °C, nos 1 078 meses).

| Nº | ID | Afirmação | Estado | Valor correto ou nota | Fonte |
|---|---|---|---|---|---|
| C1 | N51 | Anomalia = valor do mês menos a média do mesmo mês em 1931–1960, nas três séries, 1 150 meses | Verificado | Refeito de F1 (1 078 meses) e do CSV (1 150): iguais a 0,0003 °C. As três séries têm média 0 em 1931–1960 (resíduo 1,4 × 10⁻⁴, do arredondamento do CSV) | F1; Rev. |
| C2 | N51 | Extremos: máx. −3,875 (fev. 1956) / +7,258 (mar. 1997); méd. −4,067 / +4,415 (mesmos meses); mín. −4,268 (fev. 1956) / +4,919 (dez. 1989) | Verificado | Idênticos | F1; Rev. |
| C3 | N51 | Médias por década (máx. / méd. / mín.): 1931–39 −0,50 / −0,42 / −0,35 (108 meses); 1940s +0,47 / +0,36 / +0,25; 1950s +0,02 / +0,03 / +0,05; 1960s +0,12 / +0,11 / +0,10; 1970s −0,14 / −0,27 / −0,40; 1980s +0,55 / +0,46 / +0,36; 1990s +0,82 / +0,77 / +0,70; 2000s +1,01 / +0,70 / +0,39; 2010s +1,45 / +0,86 / +0,27; 2020–10/2026 +2,16 / +1,60 / +1,04 (82 meses) | Verificado | Todos iguais. `summary.anomaly1931to1960ByDecade` bate com o dossier. Máximas dos anos 1930: −0,4954; mínimas: −0,3503; 2020–2026: +2,1577 e +1,0377 | Rev. |
| C4 | N51 | Corpo: «Nas máximas, a diferença média passa de −0,5 °C nos anos 1930 para +2,2 °C entre 2020 e outubro de 2026; nas mínimas, de −0,4 °C para +1,0 °C» | Verificado, com reparo (R1) | Valores certos: −0,495 → −0,5; +2,158 → +2,2; −0,350 → −0,4 (−0,3503); +1,038 → +1,0. Reparos: «passa de … para» sugere subida contínua e a série não é monótona; falta a base (R1) | Rev. |
| C5 | N51 | Escala de V7: «as anomalias mensais vão de −4,27 a +7,26 °C»; escala −4,5 a +7,5 °C | Verificado | Mínimo −4,268 (mín.), máximo +7,258 (máx.). A margem de 0,24 °C no topo é curta, mas chega | Rev. |
| C6 | N51 | Legenda: «Cada mês varia muito de um ano para o outro (de cerca de −4 a +7 °C)» | Impreciso (R3) | −4,3 a +7,3 só é verdade para o conjunto das três séries. Nas máximas: −3,9 a +7,3; nas médias −4,1 a +4,4; nas mínimas −4,3 a +4,9 | Rev. |
| C7 | N50, N51 | Ponteiro, exemplo «setembro de 2000 · Média das máximas: 27,5 °C, +1,8 °C face a 1931–1960 · Definitivo» | Verificado | CSV: 27,45 °C e +1,771 °C; `Intl.NumberFormat('pt-PT')` dá 27,5 (meia unidade para cima); definitivo (anterior a 11/2020) | CSV; Rev. |
| C8 | N50, N51 | «de janeiro de 1931 (em baixo) a outubro de 2026 (em cima)»; 96 voltas; 2026 só até outubro; provisório desde novembro de 2020 | Verificado | 1 150 meses; 72 provisórios | CSV |
| C9 | N20, N21, N23 | Corpo (inalterado): +1,9 e +0,7 °C; +0,9 e +0,4 °C | Verificado | 1,939 e 0,659; 0,896 e 0,398 (reconfirmado na revisão 5) | F1; Rev. |
| C10 | N29 | 2026, jan.–out.: 17,9 °C; +1,3 sobre 16,5 | Verificado | 17,865; 16,530; +1,335 (reconfirmado na revisão 5) | F1; Rev. |
| C11 | N48 | «em alguns intervalos de 30 anos ou menos, como 1971–2000, as mínimas subiram um pouco mais depressa» | Verificado | Revisão 5, C3; não reaberto | F1 |
| C12 | N20 / N51 | «+2,2 °C» da frase nova ao lado de «+1,9 °C» de V2 | Verificado | Janelas diferentes: 2020–outubro de 2026 (82 meses) contra 2016–2025 (10 anos). O texto nomeia as duas janelas | Rev. |

Fora do dossier: nenhum número, data ou atribuição novos. Saíram do corpo «Cada resposta tem a sua lógica.» e as máximas de 13,4 e 29,9 °C (N4, N11); ficam em V1 e na tabela 1 e não deixam referência solta (leitura do corpo: sem frases órfãs).

### Correções ao dossier

Nenhum número está errado. Duas passagens desatualizadas, para o analista:
1. **N17**, coluna de nota: «nenhum é negativo, o que sustenta a base de 0 °C da V7». V7 já não usa base 0 °C (anomalias, N51); a frase deve sair ou dizer que só vale para a versão anterior.
2. **V7**, linha das restrições: «círculo de referência «0 = média 1931–1960 do mesmo mês»» e «cerca de −4,5 a +7,5 °C» estão certos; acrescentar o raio de base como parâmetro a fixar (B1) e a nota de que o 0 não fica a meio.

No mapa de números (não é o dossier): a linha «V7, legenda» diz que «cerca de −4 a +7 °C» é arredondado de −4,27 e +7,26; passa a ser o conjunto das três séries (R3). A linha «V7, escala» deve levar o raio de base quando B1 estiver fechado.

## 4. Rigor

**Honestidade da escala (o que me pediram).** A decisão está certa: mostrar anomalias face a uma base fixa resolve o problema da v6 (o leitor via «a temperatura» e não a diferença que o título diz). Verifiquei o resto:
- O centro não é 0 nem nenhuma temperatura, e a legenda di-lo («O centro da espiral não é 0 °C»). Certo.
- O círculo 0 está desenhado, mais grosso e rotulado. Certo.
- A escala é igual nas três séries, linear e declarada. A série das mínimas só chega a +4,9 °C, por isso o seu desenho ocupa menos espaço do que o das máximas na mesma escala: é a leitura honesta e a legenda já avisa («a mesma escala nas três séries»).
- A projeção é ortogonal; a proporção altura/raio é constante declarada. Certo.
- Falha: o raio de base (B1 acima). Sem ele, a escala não está completamente declarada.
- Consequência de um gráfico polar com raio de base: a distância tangencial entre dois pontos cresce com o raio, por isso a área entre voltas recentes parece maior do que a das voltas antigas, mesmo que a anomalia seja só a distância ao círculo 0. A legenda diz que a anomalia é a distância ao círculo e o título aponta para as médias por década: aceitável, e a mesma razão pela qual a tendência se lê nas médias e não no desenho.

**R1. A frase nova cobre só os extremos e dá a ideia de uma subida contínua (recomendada, não bloqueante).** «A diferença média passa de −0,5 °C nos anos 1930 para +2,2 °C» começa na década mais fria da base (a série tem de começar em 1931, por isso não é uma escolha a dedo) mas omite que o caminho tem altos e baixos: nas máximas, +0,47 °C nos anos 1940 e −0,14 °C nos anos 1970; nas mínimas, −0,40 °C nos anos 1970 e só +0,27 °C nos anos 2010 (menos do que +0,39 °C nos anos 2000). Falta também dizer face a quê a diferença é medida: a frase vem depois do gráfico, mas o Essencial tem de se ler sozinho. Proposta, que mantém as 500 palavras (testada: 500 / 500): «Nas máximas, a diferença média vai de −0,5 °C nos anos 1930 a +2,2 °C entre 2020 e outubro de 2026, com altos e baixos pelo meio; nas mínimas, de −0,4 °C a +1,0 °C [N51].» Se o editor quiser a base na própria frase, é preciso cortar 1 palavra noutro sítio (a versão «média para 1931–1960» dá 501).

**O que a frase acrescenta de novo (a pedido).** Os extremos que o corpo cita (1,9 contra 0,7) repetem o que V2 já mostrou, noutra janela: o leitor não aprende nada de novo com a frase. O que é novo, e está em N51, é o caminho: máximas e mínimas andam juntas até aos anos 1990 (diferença entre as duas séries: +0,12 °C nessa década, contra +0,62, +1,18 e +1,12 °C nas décadas seguintes), e a separação só abre depois. É coerente com a ressalva de 1971–2000 e fecha o fio que o corpo já abre («em alguns intervalos … as mínimas subiram um pouco mais depressa»). Se o editor quiser que V7 traga algo que V2 não tem, a frase deve dizê-lo. Seria uma decisão do editor, porque obriga a reescrever a frase (o dossier tem os números: N51, décadas 1990s a 2020s). Não a imponho.

**R2. Método não explica que V7 usa outra base (recomendada, 0 palavras do corpo).** O Método diz que a normal é 1991–2020 e que se comparam médias de períodos. V7 usa 1931–1960. Uma frase no Método evita a confusão com a normal de V1 e de 2026: «A espiral usa como referência a média de cada mês em 1931–1960 (não a normal de 1991–2020); as médias por década são médias simples dos meses, e 2020–2026 só tem 82 meses.»

**R3. Legenda: «de cerca de −4 a +7 °C» (recomendada).** Só vale para as máximas (−3,9 a +7,3). Nas mínimas o intervalo é −4,3 a +4,9 °C. Como a legenda é igual nas três séries: «(nas máximas, de cerca de −4 a +7 °C)» ou «(até 11 °C de amplitude nas máximas)».

**R4. O título de V7 só se confirma ao trocar de série (recomendada).** «…mais nas máximas do que nas mínimas» compara duas séries, e o gráfico mostra uma de cada vez («Máxima» por defeito). O leitor tem de usar o seletor para ver a diferença. As médias por década anotadas à direita ajudam, mas só da série ativa. Aceitável porque a descrição e as décadas o sustentam, mas convém que a dica diga que o seletor «Máxima / Média / Mínima» serve para comparar (a dica não conta para as 500 palavras).

**R5. «Anos 1930» são nove anos (opcional).** N51 mede 1931–39. O texto do artigo diz «anos 1930», e a anotação do gráfico («1930s») não avisa. Para o leitor não interessa, mas o rótulo de V7 devia dizer «1931–39» (e «2020–out. 2026»).

**R6. Casas decimais nas médias por década (opcional).** As anotações à direita usam uma casa; o dossier dá duas (−0,50 / −0,35). Com uma casa, −0,35 aparece como −0,4 (o valor exato é −0,3503) e −0,50 como −0,5: correto. Manter uma casa, como no corpo.

**R7. Legenda comprida (recomendada).** A legenda de V7 é longa (mais de 120 palavras); já havia «Valores exatos…» na descrição acessível e na dica. Cortar duas frases repetidas («Valores exatos: ponteiro, separador Dados (…) ou CSV» pode ficar só uma vez, na legenda; a dica já fala do ponteiro). Não conta para as 500.

**Animação.** Desenho ano a ano, nunca vazio, com ano corrente escrito, «Repetir», `prefers-reduced-motion` e `aria-live` só no fim: bom. Duas notas: (a) 96 anos a 50 ms dão 4,8 s, perto dos «uns 5 s» do rascunho; (b) a animação mostra a volta de 2026 incompleta, e o rótulo «2026: janeiro a outubro, provisório» tem de estar no ecrã desde o início da animação (não só no fim) para não parecer um ano acabado. Pedir ao implementador que o rótulo apareça com a volta de 2026.

**Nota de acabamento (para o alinhamento da página, não do rascunho).** `page.tsx` e `article-data.ts` ainda têm: anéis a 10, 20 e 30 °C, «centro 0 °C», `spiral.base`, a dica antiga, a legenda antiga e a transição «E se cada ano fosse uma volta de uma espiral, de janeiro a dezembro?». Tudo isto tem de ir para a v8, e `monthlyAnomalies` e `summary.anomaly1931to1960ByDecade` têm de alimentar o gráfico, a tabela e as anotações (AGENTS.md: nenhum número literal no JSX). O teste de `year-spiral` precisa de cobrir: a anomalia 0 cai no círculo 0; os extremos −4,27 e +7,26 ficam dentro da escala; e a escala é igual nas três séries.

## 5. Revisão linguística

**Ortografia / AO90:** sem erros. Meses em minúscula.

**Brasileirismos:** nenhum.

**Números e unidades:** vírgula decimal, «°C» com espaço, sinal menos «−» e mais «+» consistentes. «1 150 meses» com espaço. Na frase nova, quatro números numa frase (−0,5, +2,2, −0,4, +1,0): passa do limite de 2–3 números por frase. A proposta de R1 mantém os quatro; se o editor preferir cortar, dividir em duas frases («Nas máximas, … ; nas mínimas, …» já é uma divisão natural por ponto e vírgula, e os valores são pares).

**Gramática e clareza:** «passa de … para … ; nas mínimas, de … para …» (frase nova) é gramatical. «Vai de … a … » é mais curto. «comparada mês a mês com a média de 1931–1960»: o «comparada» refere-se a «cada ano» (feminino), correto.

## 6. Legibilidade (as mudanças que mais valem)

1. Frase depois de V7: «a diferença média passa de −0,5 °C nos anos 1930 para +2,2 °C …» → «a diferença média vai de −0,5 °C nos anos 1930 a +2,2 °C …, com altos e baixos pelo meio» (R1; 500 / 500).
2. Escala: «fica a meio da escala» → «fica a 37,5 % do intervalo −4,5 a +7,5 °C» e fixar o raio de base (B1).
3. Legenda: «(de cerca de −4 a +7 °C)» → «(nas máximas, de cerca de −4 a +7 °C)» (R3).
4. Método: acrescentar a base 1931–1960 da espiral (R2).
5. Legenda de V7: cortar a repetição de «Valores exatos…» (R7).

## 7. Texto revisto

Revisão parcial: só as passagens alteradas. O resto do corpo, títulos, subtítulo, conclusão, fontes, Dados e Método ficam como no v8 (à parte R2).

**Frase depois de V7:**
«Nas máximas, a diferença média vai de −0,5 °C nos anos 1930 a +2,2 °C entre 2020 e outubro de 2026, com altos e baixos pelo meio; nas mínimas, de −0,4 °C a +1,0 °C [N51]. **[EDITOR: R1; valores confirmados; +5 palavras e −0 (a troca de «passa de … para» por «vai de … a» é neutra), total 500 / 500.]**»

**Especificação de V7, raio:**
«Raio: **o centro não é 0 °C nem nenhuma temperatura.** O raio é um raio de base mais a anomalia, numa escala linear; o círculo de referência «0 = média de 1931–1960 desse mês» fica a 37,5 % do intervalo −4,5 a +7,5 °C, mais grosso e com rótulo. O raio de base é uma constante declarada no código, com comentário (valor e razão), como a proporção altura/raio. **[EDITOR: B1; o «a meio» do v8 estava errado; falta decidir o valor do raio de base.]**»

**Legenda de V7** (só as passagens que mudam):
«… Cada mês varia muito de um ano para o outro (nas máximas, de cerca de −4 a +7 °C): a tendência lê-se nas médias por década, não num mês. … **[EDITOR: R3; e R7: cortar a repetição de «Valores exatos…»]**»

**Dica de V7:**
«Arrasta para rodar e inclinar; os botões «Inclinar mais» e «Inclinar menos» fazem o mesmo, e as setas também, com o gráfico em foco. Passa o ponteiro ou toca num ponto para ver o mês. O seletor «Máxima / Média / Mínima» troca de série para comparar. «Repetir» volta a desenhar desde 1931. **[EDITOR: R4.]**»

**Método, nova frase (após «Comparações»):**
«A espiral usa como referência a média de cada mês em 1931–1960, não a normal de 1991–2020; as médias por década são médias simples dos meses, e 2020–2026 tem só 82 meses. **[EDITOR: R2; 0 palavras do corpo.]**»

## 8. Fontes consultadas

Todas a 2026-12-04.
- F1. IPMA, Séries longas, série «Portugal Continental» (PT100), descarregada de novo nesta revisão (última atualização 2021-09-16, 1 078 meses): https://www.ipma.pt/pt/oclima/series.longas/
- CSV locais: `apps/web/public/data/temperatura-portugal/temperatura-continente-mensal.csv` e `anomalias-1931-1960-mensal.csv`; `temperatura-portugal-data.ts` (`monthlyAnomalies`, `summary`).
- Dossier (N51, N17, ressalva 20), mapa v8, `revisao-5.md`, `.claude/skills/jornalista-redator/SKILL.md` (técnica Veritasium, lista de verificação).
- Boletins climatológicos mensais do IPMA (novembro de 2020 a outubro de 2026): não reabertos; verificados nas revisões 1 a 5.
