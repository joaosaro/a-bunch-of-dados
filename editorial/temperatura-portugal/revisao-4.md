# Revisão 4: temperatura-portugal (rascunho v5)

Revisor independente (skill `editor-dados`), 2026-12-04. Revisão parcial: o que mudou desde `revisao-3.md` (rascunho v4 e v5, tabela 4, N49 e N50 no dossier). Temas: nenhum (o dossier não indica skill de tema; não carreguei nenhuma). Data de publicação: assumo 4 de dezembro de 2026.

## 1. Veredito

**Publicar com correções. 3 correções bloqueantes.** As recomendações da revisão 3 estão bem aplicadas e nenhum número está errado: N49 e N50 batem certo com a fonte, e o corpo do Essencial continua fiel ao dossier. Um erro de descrição, herdado da minha própria sugestão da revisão 3, sobrevive no corpo: «intervalos mais curtos, como 1971–2000», quando 1971–2000 tem 30 anos, tantos como os períodos acabados de citar (B1). A V3 (espiral, exceção ao 3D decidida pelo editor) não responde à pergunta do artigo mas não a trai, e cumpre a técnica Veritasium. A especificação, porém, tem duas falhas que a implementação herdaria: a escala 0–35 °C não se consegue ler no gráfico nem se sabe que projeção usa (B2), e a vista 3D é inalcançável num ecrã tátil e o «foco num ponto» é impossível para o teclado (B3). Nenhuma das três mexe no título nem no argumento.

**O que vi:** o rascunho v5 inteiro, o mapa de números v5, o dossier inteiro (N49, N50 incluídos) e a diferença para a revisão 3. Voltei a descarregar a série PT100 do IPMA e confrontei-a com os 1 078 meses do CSV (0 diferenças), recalculei de raiz as diferenças mensais e anuais das duas vistas de V2 (N49, 72 valores, todos iguais ao `periodChanges` e ao CSV), conferi os 1 150 meses de `monthlySeries` com o CSV (0 diferenças, 72 provisórios, o primeiro em novembro de 2020), recalculei os declives (N48), o máximo, o mínimo e a normal dos 10 meses de 2026, e reabri nas fontes os boletins de outubro de 2026 e de julho de 2022, as normais de Bragança e de Faro, a nota da série (cerca de 50 estações), a altura de 1,5 m e o abrigo. A lista de boletins do IPMA continua a acabar em outubro de 2026.

**O que ficou de fora:** não reabri os outros 70 boletins mensais (conferidos nas revisões 1 e 2; o gerador confirma a coerência com a série), nem os números do dossier que não entram no artigo (exceto N28 e N45, recalculados). Não há V3 implementada: a página que existe é anterior à v5 (sem V3 nem tabela 4), por isso a V3 foi revista só pela especificação, com cálculos meus sobre a geometria. Não testei toque, leitor de ecrã nem teclado.

`count-words.py`: **484 / 500, passa**. Só há Essencial. Com as correções propostas (texto revisto), **494 / 500**.

### Bloqueantes

**B1. «Intervalos mais curtos» não é verdade para 1971–2000.**
O corpo diz: «Não é uma regra: em alguns intervalos mais curtos, como 1971–2000, as mínimas subiram um pouco mais depressa». A frase anterior fala de «dois períodos de 30 anos», e 1971–2000 também tem 30. O leitor fica sem saber «mais curtos» do que o quê. O Método tem a redação certa («intervalos de 30 anos ou menos»). Os valores estão certos: 0,544 contra 0,505 °C por década (cálculo meu).
Corrigir para: «em alguns intervalos de 30 anos ou menos, como 1971–2000, as mínimas subiram um pouco mais depressa (cálculo nosso)». Custa 3 palavras. Atualizar a página (`page.tsx`, linha 134, tem «mais curtos») e a linha correspondente do mapa.

**B2. V3: a escala 0–35 °C não se vê no gráfico e a projeção não está definida.**
A especificação declara a base (0 °C) e a escala comum, mas só a diz na legenda; no gráfico não há nada onde o leitor leia um raio em graus. Faltam, e são o que torna a escala verificável:
- **Projeção ortogonal, sem perspetiva.** Numa projeção em perspetiva, os pontos mais próximos da câmara parecem mais afastados do eixo, e o raio deixa de ser a temperatura. O texto diz só «projeção 3D simples feita à mão».
- **Círculos de referência a 10, 20 e 30 °C**, finos e com rótulo, e **rótulos de mês** (jan, abr, jul, out) à volta; e **anos no eixo vertical** (1931, 1960, 1990, 2026), não só 1931 e 2026.
- **Proporção altura/raio fixa e declarada no código**, não escolhida para dramatizar o cone: a inclinação aparente do cone e a «subida» ao longo dos anos dependem dela.
- **Aviso sobre a vista de lado.** Calculei a projeção: de lado, a posição horizontal é a temperatura vezes o cosseno do ângulo do mês. Janeiro (+14) e julho (−29, em 2019, máximas) lêem-se; abril e outubro ficam **sempre no eixo**, seja qual for a temperatura. A vista de lado não é um gráfico de linhas, e a legenda deve dizê-lo.
Verifiquei que a base de 0 °C não cria raios negativos: o valor mensal mais baixo da série é 0,53 °C (mínimas, fevereiro de 1956), e o mais alto 33,34 °C (máximas, julho de 2020), dentro de 0–35.

**B3. V3: a vista 3D não se alcança num ecrã tátil e o «foco num ponto» não existe para o teclado.**
- **Toque.** A vista inicial tem a câmara perpendicular ao eixo (inclinação 0°). Rodar à volta do eixo vertical a partir daí só mostra a mesma vista de lado, noutra fase: o 3D só aparece quando se inclina. O rascunho diz que «arrastar com um dedo roda a espiral e inclina a câmara» e, na frase seguinte, que «no ecrã tátil, só o arrasto horizontal roda» (`touch-action: pan-y`). As duas frases contradizem-se, e com a segunda ninguém no telemóvel chega ao cone, que é a exceção que o editor decidiu abrir. Acrescentar botões «Inclinar mais / menos» (ou um controlo deslizante) ao lado de «Repor vista»: servem o toque, o teclado e quem não arrasta, e a especificação deixa de se contradizer.
- **Teclado.** «Ao passar o ponteiro ou com o foco num ponto: ano, mês, valor e estado» não se pode cumprir: só o contentor tem `tabindex="0"`, e 1 150 pontos não podem ser paragens de tabulação. Ou se especifica uma seleção por teclado (por exemplo Shift + setas para mudar de mês e de ano, lido num `aria-live` educado), ou se tira o «foco num ponto» e se diz que o teclado lê os valores na tabela 4. A segunda é mais simples e já está prevista.

### Antes de publicar (decisões do editor, a manter)
- **Título.** Continua pendente: «O continente» pode ler-se como a Europa; «Portugal continental aqueceu. Mais de dia ou de noite?» evita-o (revisão 3). Conferir também a exceção a `references/titulos.md` (pergunta de alternativa).
- **Exceção ao 3D.** Está registada no rascunho e no `estado.md`. Não a bloqueei. A `jornalista-redator` (checklist «nenhuma em 3D») e `references/visualizacoes.md` continuam a proibi-lo: a exceção vale só para este artigo.

## 2. Técnica Veritasium

| Passo | Estado | Nota |
|---|---|---|
| 1. Uma pergunta concreta | Cumprido | «Aqueceram mais os dias ou as noites?». O segundo palpite (V1) saiu na v4. A «pergunta» antes de V3 («E se empilharmos…») é uma transição, não um jogo |
| 2. O leitor compromete-se | Cumprido | Q1 sem números, com a pergunta e as opções da revisão 3. Título, subtítulo, título de V3 («as estações desenham a mesma onda») e descrição de V3 não respondem |
| 3. A intuição levada a sério | Cumprido | Uma razão para cada opção |
| 4. Revelação | Cumprido | V2 e as três frases |
| 5. Porquê e como | Cumprido | Método depois de V2 |
| 6. Volta à pergunta | Cumprido, com reparo | «Então, dias ou noites?» responde com os dois pares de períodos nomeados. Mas V3 fica entre o fio B e a resposta, e não tem ligação à pergunta: ver R1 |

A V3 não é uma segunda revelação nem adianta a resposta: mostra o ciclo das estações, que V1 já mostrou. Em nenhum modo («Máxima / Média / Mínima») consegue mostrar se subiram mais os dias ou as noites, e não finge que sim.

## 3. Verificação de factos

Acesso: 2026-12-04. «Rev.» = cálculo meu sobre os dados do IPMA. F1–F6 na secção 8. Só listo o que mudou ou entrou desde a revisão 3, mais o que reconfirmei.

| Nº | ID | Afirmação | Estado | Valor correto ou nota | Fonte |
|---|---|---|---|---|---|
| C1 | N22, N23 | Título e abertura: o continente aqueceu / está mais quente | Verificado | +1,30 (1,299) e +0,65 (0,648) °C | F1; Rev. |
| C2 | N20, N21 | Q1 e corpo: máximas +1,9 °C, mínimas +0,7 °C | Verificado | 1,939; 0,659 | F1; Rev. |
| C3 | N25 | Máximas subiram em todos os meses, de 1,2 (novembro e março) a 2,8 (maio) | Verificado | 1,165; 1,203; 2,764 | F1; Rev. |
| C4 | N26, N25 | Em todos os meses as mínimas ficaram atrás das máximas; março −0,3 | Verificado | −0,303; 12 comparações mês a mês nas duas vistas | F1; Rev. |
| C5 | N23 | 1961–1990 → 1991–2020: +0,9 e +0,4 | Verificado | 0,896; 0,398 | F1; Rev. |
| C6 | N48 | «Não é uma regra»: 1971–2000, mínimas um pouco mais depressa | **Impreciso** (B1) | 0,544 contra 0,505 °C por década; o intervalo tem 30 anos, não é «mais curto» | F1; Rev. |
| C7 | N49 | V2, vista 2: 24 diferenças mensais e «Ano» +0,9 / +0,4; fevereiro nas mínimas −0,5; título «as máximas também subiram mais em todos os meses» | Verificado | Os 72 valores de `periodChanges` (2 vistas × 12 meses + ano × 3 séries) e do CSV coincidem com os meus, a três casas; fevereiro −0,485; único mês negativo; agosto nas máximas 1,255 (1,3 a uma casa) | F1; Rev. |
| C8 | N20–N26, N49 | V2, vista 1: títulos, rótulos (maio +2,8, março −0,3), «Ano» +1,9 / +0,7; escala comum −0,6 a +3 °C | Verificado | Mínimo −0,485 e máximo 2,764 cabem em −0,6 a +3 | F1; Rev. |
| C9 | N50 | V3: 1 150 meses, janeiro de 1931 a outubro de 2026, `monthlySeries` e CSV iguais | Verificado | 1 078 meses do PT100 iguais ao CSV; 72 provisórios desde 11/2020. Amostra dos boletins: outubro de 2026 (24,36 / 17,83 / 11,30) e julho de 2022 (33,16 / 25,14 / 17,13) iguais ao CSV | F1, F5; Rev. |
| C10 | N17 | V3: escala 0–35 °C; «o valor mensal mais alto da série é 33,34 °C» | Verificado | 33,34 (máximas, julho de 2020; o boletim de julho de 2022 diz que foi «o 2º mais alto … depois de julho de 2020»). É o mais alto das três séries; o mais baixo é 0,53 | F1, F6; Rev. |
| C11 | N4, N11, N20, N21 | Depois de V3: «a mesma onda, muito maior do que a subida desde 1931–1960» | Verificado, com reparo (R1) | Onda de janeiro a agosto: 16,5 °C nas máximas e 11,2 nas mínimas (normal 1991–2020); subida: 1,94 e 0,66. Comparam-se duas coisas diferentes (amplitude entre meses, subida entre períodos); não tem número no texto | F1; Rev. |
| C12 | N29 | 2026, jan.–out.: 17,9 °C, a mais alta desde 1931; +1,3 sobre 16,5 | Verificado | 17,865; normal 16,530; +1,335; segue-se 2025 (17,545), 2023 (17,529) e 2017 (17,386). Ver R4 sobre o arredondamento | F1, F5; Rev. |
| C13 | N11, N15 | V1: 14 e 8 °C; anotações 14,0 e 8,3 | Verificado | 13,96; 8,32 | F1; Rev. |
| C14 | N4, N11 | Máximas de 13,4 (janeiro) a 29,9 (agosto) | Verificado | 13,35; 29,89 | F1; Rev. |
| C15 | N38 | Bragança 29,6 / 14,0; Faro 29,2 / 19,9 (agosto) | Verificado | Reconfirmado nas fichas das normais do IPMA | F2 |
| C16 | N39 | Calculado pelo IPMA; cerca de 50 estações; combinação não descrita | Verificado | «aproximadamente 50 estações», sem dizer como as combina | F1 |
| C17 | N40, N46 | 1,5 m; abrigo que protege do sol e da chuva | Verificado | «1.5 metros de altura»; «abrigo de plástico ou de fibra de vidro» | F3, F4 |
| C18 | N42, N43 | 0–24 UTC; temperatura média = ponto a meio | Verificado | Não reabertos; vêm das revisões 2 e 3 | F6 |
| C19 | N1–N3 | Tabela 1, linha «Ano»: 21,08 / 15,62 / 10,15 | Verificado | 21,082; 15,615; 10,147 | F1; Rev. |
| C20 | N28, N45 | (Dados) 78 / 86 / 71 em 120; 10 em 10, 8 em 10, 9 em 10 | Verificado | Recalculado | F1; Rev. |
| C21 | N48 | Método: «em alguns intervalos de 30 anos ou menos, por exemplo 1961–1990 e 1971–2000» | Verificado | 0,235 contra 0,224; 0,544 contra 0,505. E nos declives longos as máximas sobem mais (1931–2025: 0,220 contra 0,094) | F1; Rev. |
| C22 | — | Tabela 4 (todos os meses desde 1931, 96 linhas × 12 meses) | Verificado | Vem de `monthlySeries` (N50) | F1; Rev. |
| C23 | ressalva 8 | Último boletim: outubro de 2026 | Verificado | Novembro ainda não está na lista | F5 |

Fora do dossier: nenhum número, data ou atribuição novos. A frase depois de V3 não tem número; os valores em que assenta (N4, N11, N20, N21) estão no dossier.

## 4. Rigor

- **B1** (acima): descrição de um intervalo como «mais curto» quando tem a mesma duração.
- **R1. A frase depois de V3 (recomendada).** «Cada volta repete a mesma onda, muito maior do que a subida desde 1931–1960» é verdadeira, mas não diz que subida (as máximas, 1,9 °C, ou as mínimas, 0,7), não tem número e compara coisas diferentes. Lida com o gráfico à frente, pode soar a «a subida é pequena», quando o artigo mostra o contrário. Na escala declarada (a subida de 1,9 °C é 5 % de um raio de 35 °C), dizê-lo é a lição honesta de V3: «Nesta escala, a subida de 1,9 °C nas máximas pouco se vê.» Confirmar na imagem renderizada antes de manter «pouco se vê».
- **R2. «Três vistas» (recomendada).** A especificação usa «vista» para os três modos (máxima, média, mínima), para a vista de lado e a 3D, e em «Repor vista». Chamar «séries» aos três modos evita confundir «mesma escala nas três vistas» com a câmara.
- **R3. O modo ativo tem de estar escrito no gráfico (recomendada).** O título («as estações desenham a mesma onda») não muda com o ModeToggle e a cor é a mesma; o leitor pode não saber se está a ver máximas ou mínimas. Escrever o modo no título ou na legenda («Média das máximas de cada mês»), e anunciar a mudança com `aria-live`.
- **R4. 17,9 − 16,5 ≠ 1,3 (recomendada, opcional).** Com os números do texto, o leitor subtrai e obtém 1,4. A diferença certa (1,335) está calculada antes de arredondar e o Método di-lo, mas noutro separador. Ou se escreve «(contas feitas antes de arredondar)» (+5 palavras; total 499), ou se mostram duas casas (17,87; 16,53; +1,34). Já vinha das revisões anteriores.
- **R5. Densidade a 360 px (recomendada, para a implementação).** A vista de lado empilha 96 ondas. Se a altura útil for cerca de 320 px, cada ano ocupa cerca de 3 px e a onda vira uma trama. Fixar uma altura mínima (por exemplo 480 px) e testar a leitura a 360 px; o texto diz que «a vista de lado cabe na largura», mas não que se lê.
- **R6. Descrição acessível (recomendada).** «Mais larga no verão e mais estreita no inverno» não é o que a vista de lado mostra (ver B2: o verão afasta-se mais do eixo do que o inverno, para o lado oposto ao de janeiro). Sugestão: «o verão afasta-se mais do centro do que o inverno». Dizer também que, para valores exatos, há a tabela 4 e o CSV.
- Causalidade, base de comparação, provisórios e 2026 (mesmos meses): sem problemas.

## 5. Revisão linguística

**Ortografia / AO90:** sem erros.

**Brasileirismos:** nenhum.

**Números e unidades:** vírgula decimal, «°C», intervalos com travessão e «p.p.» não aplicável: coerentes. «1 150 meses» com espaço, como pede o estilo da casa.

**Gramática e clareza:**
- «E se empilharmos todos os anos desde 1931, mês a mês?»: o leitor não imagina o que se empilha. Ver legibilidade 2.
- «Hoje, nas estações automáticas...», «guardam-se a máxima e a mínima»: corretos (R8 da revisão 3 aplicada).
- «Antes de veres os números, escolhe» / «faz o teu palpite»: tratamento por «tu» coerente em todo o texto do leitor.

## 6. Legibilidade (as mudanças que mais valem)

1. «em alguns intervalos mais curtos, como 1971–2000» → «em alguns intervalos de 30 anos ou menos, como 1971–2000» (B1).
2. «E se empilharmos todos os anos desde 1931, mês a mês?» → «E se cada ano fosse uma volta de uma espiral, de janeiro a dezembro?» (+2 palavras). Diz o que o gráfico é antes de o leitor o ver e liga o fio B a V3.
3. «Cada volta repete a mesma onda, muito maior do que a subida desde 1931–1960.» → «Cada volta repete a mesma onda. Nesta escala, a subida de 1,9 °C nas máximas pouco se vê.» (+2 palavras; R1).
4. Descrição acessível de V3: «mais larga no verão e mais estreita no inverno» → «o verão afasta-se mais do centro do que o inverno» (R6).
5. «Mínima / Média / Máxima» no gráfico, escritos no título ou na legenda (R3).

## 7. Texto revisto

Só B1 é obrigatória no texto do artigo. As alterações 2 e 3 (legibilidade) são recomendadas e estão aplicadas abaixo; contado numa cópia com `count-words.py`, o corpo dá **494 / 500**. Título, subtítulo, conclusão, fontes e separador Método: sem alterações. O resto das especificações (Q1, V1, V2) fica como no rascunho v5.

### Corpo (Essencial)

O continente está mais quente. Aqueceram mais os dias ou as noites?

Quando falamos do dia ou da tarde, referimo-nos à temperatura máxima de cada dia; da noite, à mínima. Antes de veres os números, escolhe.

[Q1: sem alterações.]

Cada resposta tem a sua lógica. É de tarde que o calor aperta. Uma noite quente que não deixa dormir fica na memória. E, se o clima aquece, porque não aqueceria tudo ao mesmo ritmo?

#### O que dizem os dados?

[V2: sem alterações.]

Entre 1931–1960 e a última década, 2016–2025, a média das máximas subiu 1,9 °C e a das mínimas 0,7 °C. As máximas subiram em todos os meses, entre 1,2 °C (novembro e março) e 2,8 °C (maio). Em todos os meses, as mínimas ficaram atrás das máximas e, em março, até desceram 0,3 °C.

Dez anos são pouco, e há valores provisórios desde novembro de 2020. Mas entre dois períodos de 30 anos, 1961–1990 e 1991–2020, o padrão repete-se: +0,9 °C nas máximas, +0,4 °C nas mínimas. Não é uma regra: em alguns intervalos de 30 anos ou menos, como 1971–2000, as mínimas subiram um pouco mais depressa (cálculo nosso). **[EDITOR: B1; «mais curtos» não era verdade para 1971–2000, que tem 30 anos.]** E estes números mostram quanto aqueceu, não porquê.

#### De onde vêm estes números?

[Sem alterações.]

#### Como é um ano normal?

Um ano normal é a média de 1991 a 2020. Mês a mês, quanto separa a tarde da noite?

[V1: sem alterações.]

Em agosto, cerca de 14 °C; em dezembro, 8 °C. A média das máximas vai de 13,4 °C em janeiro a 29,9 °C em agosto.

Mas ninguém mora na média do continente. Num agosto normal, as tardes de Bragança e de Faro quase empatam (29,6 °C e 29,2 °C de média das máximas), mas as noites não: 14,0 °C contra 19,9 °C.

E se cada ano fosse uma volta de uma espiral, de janeiro a dezembro? **[EDITOR: legibilidade 2.]**

[V3: YearSpiralChart, com as alterações abaixo.]
- **[EDITOR: B2]** Projeção ortogonal (sem perspetiva). Círculos de referência a 10, 20 e 30 °C, finos e com rótulo; rótulos de mês (jan, abr, jul, out) à volta; anos no eixo vertical (1931, 1960, 1990, 2026). Proporção altura/raio fixa e declarada no código. Legenda: acrescentar «De lado, só se lê o valor de janeiro e de julho; abril e outubro ficam sempre no eixo. Valores exatos: ponteiro, tabela 4 ou CSV.»
- **[EDITOR: B3]** Botões «Inclinar mais» e «Inclinar menos», ao lado de «Repor vista», para toque e teclado. Tirar a frase «arrasto com um dedo ... inclina». No toque, o arrasto horizontal roda e os botões inclinam. Tirar «com o foco num ponto»: o teclado lê os valores na tabela 4 (ou, em alternativa, especificar a seleção por teclado e o `aria-live`).
- **[EDITOR: R3, R6]** Modo ativo escrito no título ou na legenda; descrição acessível com «o verão afasta-se mais do centro do que o inverno».
- **[EDITOR: R2, R5]** Chamar «séries» aos três modos; altura mínima da vista de lado, a testar a 360 px.

Cada volta repete a mesma onda. Nesta escala, a subida de 1,9 °C nas máximas pouco se vê. **[EDITOR: R1; confirmar na imagem renderizada antes de manter «pouco se vê». Se se vir bem, trocar por «é pequena».]**

#### Então, dias ou noites?

Os dias. Entre 1931–1960 e 2016–2025, e também entre 1961–1990 e 1991–2020, a média das máximas subiu mais do que a das mínimas.

E 2026? De janeiro a outubro, a temperatura média foi 17,9 °C, a mais alta desde 1931 nesses dez meses: mais 1,3 °C do que o normal do mesmo período, 16,5 °C. São valores provisórios, e faltam novembro e dezembro. **[EDITOR: R4, opcional: «(contas feitas antes de arredondar)», +5 palavras, 499 no total.]**

### Separador Dados
Sem alterações. A tabela 4 (alternativa a V3) fica como está; é a única alternativa de teclado para os valores de V3, por isso tem de ter cabeçalhos fixos, nome acessível e o ModeToggle com teclado.

## Correções ao dossier (para o analista)

Nenhum número está errado: N49 e N50 conferem com a fonte. Duas correções de estrutura:

1. **ID da espiral.** O rascunho e o mapa chamam «V3» à espiral, mas a V3 do dossier (§7) é «2026 mês a mês contra o normal». Acrescentar ao dossier uma proposta nova (V7) para a espiral, com as restrições de honestidade (base de 0 °C declarada, escala comum 0–35 °C, 2026 incompleto e provisório desde novembro de 2020, projeção ortogonal, círculos de referência) e a nota «exceção ao 3D decidida pelo editor». O redator renumera no rascunho e no mapa.
2. **N17.** Descreve «33,34 máx. (jul 2020)» como «maior média das máximas», o que é verdade. Passa a servir também de limite da escala de V3: acrescentar «0,53 (mínimas, fev. 1956)» como o valor mensal mais baixo das três séries, para sustentar a base de 0 °C.

No mapa de números (não é o dossier): o cabeçalho diz «rascunho versão 4» e o título diz «versão 5»; N17 está na lista «Números do dossier que não entram» mas é usado na linha de V3; e a linha da ressalva «alguns intervalos mais curtos» tem de acompanhar B1.

## 8. Fontes consultadas

Todas a 2026-12-04.
- F1. IPMA, Séries longas, série «Portugal Continental» (PT100), descarregada de novo: https://www.ipma.pt/pt/oclima/series.longas/
- F2. IPMA, Normais 1991-2020, página e fichas de Bragança e de Faro (`cn_91-20_BRAGANCA.pdf`, `cn_91-20_FARO.pdf`): https://www.ipma.pt/pt/oclima/normais.clima/1991-2020/
- F3. IPMA, Observação de superfície, valores diários (1,5 m): https://www.ipma.pt/pt/otempo/obs.superficie/index-map-dia-chart.jsp
- F4. IPMA, Área educativa, temperatura e humidade (abrigo): https://www.ipma.pt/pt/educativa/observar.tempo/index.jsp?page=ema.temp.humid.xml
- F5. IPMA, lista de boletins climatológicos: https://www.ipma.pt/pt/publicacoes/boletins.jsp?cmbDep=cli&cmbTema=pcl&idDep=cli&idTema=pcl
- F6. IPMA, boletins mensais: outubro de 2026 (https://www.ipma.pt/resources.www/docs/im.publicacoes/edicoes.online/20261116/yENqanrsEpRbOaTQhmUa/cli_20261001_20261031_pcl_mm_co_pt.pdf) e julho de 2022 (https://www.ipma.pt/resources.www/docs/im.publicacoes/edicoes.online/20230111/WJZHMhaokqkoozKEywXg/cli_20220701_20220731_pcl_mm_co_pt.pdf), abertos nesta revisão; os restantes não foram reabertos (conferidos nas revisões 1 e 2).
