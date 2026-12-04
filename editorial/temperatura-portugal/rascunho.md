# Rascunho: temperatura-portugal — versão 13

v13, 2026-12-04: decisão do editor: subtítulo e introdução reescritos. Uma frase curta de gancho antes da espiral (a
explicação de como a ler passou para o início da legenda de V7; o resto do bloco [V7: …] não mudou); depois da espiral,
um só número e só da média; uma pergunta que não repete o título e que define «dia» e «noite»; subtítulo com a espiral
e o palpite.

v12, 2026-12-04: decisão do editor: a V7 ganha uma barra «Até ao ano» (1931–2026) por baixo da espiral. Especificação,
médias por década (só as décadas já visíveis; a década em curso aparece sem número) e dica atualizadas. Corpo sem
alterações: a especificação e a dica estão dentro do marcador [V7: …] e não contam para as 500 palavras.

Adenda à v12, 2026-12-04 (decisão do editor): a V7 passa a ter cor pelo ano (gradiente, substituído na v13 por azul-escuro → azul → laranja,
luminosidade monótona, legenda em barra com 1931, 1960, 1990 e 2026); a profundidade passa a espessura. Na legenda,
«mais clara» → «mais fina». Corpo sem alterações.

v11, 2026-12-04: correções da revisão 8 (`revisao-8.md`): B1 (frase da espiral depois de V2 com sujeito, um só
dois-pontos, máxima e mínima identificadas, sem presumir o desbloqueio), R1 (a frase de entrada diz «temperatura»), R2
(frase das décadas da média com os anos 2010), R3 (a opção certa do quiz já não é a primeira) e, na legenda da
espiral, «a mesma escala nas três séries» só depois de desbloquear. Nenhum número novo.

v10, 2026-12-04: decisões do editor na paragem 3. Título «Portugal continental aqueceu. Mais de dia ou de noite?». A
espiral V7 passa a ser o **primeiro gráfico**: abre só com a série «Média», desenhando-se ano a ano, e funciona como a
pergunta concreta da Técnica Veritasium; título, legenda, décadas, ponteiro e descrição dessa vista não revelam se
aqueceram mais os dias ou as noites. Logo a seguir, o palpite (Q1); ao responder, ficam disponíveis «Máxima» e
«Mínima» na espiral. Depois, V2 (revelação), a frase das máximas e mínimas juntas até aos anos 1990 (passou para depois
da revelação), o método, V1 e o fecho. Para caber nas 500 palavras, saíram a frase da média das máximas de um mês, a
amplitude das máximas por mês na resposta a V2 (1,2 a 2,8 °C; ficam no gráfico), a transição antiga da espiral e
«Antes de veres os números, escolhe».

v9, 2026-12-04: correções da revisão 6 (`revisao-6.md`): B1 (raio de base fixado e declarado; o círculo 0 não fica a
meio do intervalo), R1 (a frase depois de V7 diz o que é novo face a V2: máximas e mínimas perto uma da outra até aos
anos 1990, separação depois), R2 (Método), R3 (amplitude por série na legenda), R4 (dica), R5 (rótulos «1931–39» e
«2020–out. 2026»), rótulo de 2026 desde o início da animação, legenda mais curta. Para caber nas 500 palavras, saiu
«(contas feitas antes de arredondar)», que continua no Método.

v8, 2026-12-04: decisões do editor sobre V7: (1) a espiral desenha a anomalia de cada mês face à média desse mês em
1931–1960 (N51, ressalva 20, `monthlyAnomalies`); (2) desenha-se ano a ano quando o leitor chega, nunca começa vazia,
com botão «Repetir» e completa com `prefers-reduced-motion`. Reescritos a especificação, o título, a legenda, a
descrição acessível, a dica, a transição e a frase depois de V7 («pouco se vê» deixou de ser verdade). A V7 reforça a
resposta do quiz, mas vem depois da revelação (V2). A tabela «Todos os meses desde 1931» passa a mostrar, por defeito, o
que V7 desenha (diferença face a 1931–1960), com opção para a temperatura. Para caber nas 500 palavras, saíram «Cada
resposta tem a sua lógica.» e a amplitude das máximas de janeiro a agosto (fica em V1 e na tabela 1).

v7, 2026-12-04: correções da revisão 5 (`revisao-5.md`): B1 (a tabela de todos os meses é nomeada pelo título do
separador, não «tabela 4»), R1 a R4 e a maiúscula na descrição de V2. Ficam fixados a dica de interação de V7 e os
cabeçalhos e a legenda da tabela «Todos os meses desde 1931». «Pouco se vê» confirmado. Corpo sem alterações.

v6, 2026-12-04: correções da revisão 4 (`revisao-4.md`): B1 («intervalos de 30 anos ou menos»), B2 e B3 na
especificação da espiral, R1 a R6. A espiral passa a chamar-se **V7**, a nova proposta do dossier (a V3 do dossier é
«2026 mês a mês contra o normal»). A série mensal completa já existe (`monthlySeries`, N50). Nenhum número novo no texto.

v5, 2026-12-04: entra um 3.º gráfico no Essencial, V7, a espiral de anos, por decisão do editor. **Exceção à regra
«nenhuma visualização em 3D» (`jornalista-redator`, `references/visualizacoes.md`), decidida pelo editor só para este
artigo:** V7 abre em 2D, de lado, e só passa a 3D quando o leitor a roda. Para caber nas 500 palavras, saíram do corpo
a amplitude das mínimas (4,7 a 15,9 °C) e a temperatura média do ano (15,6 °C), que continuam no gráfico V1 e na tabela 1.

v4, 2026-12-04: recomendações da revisão 3 (`revisao-3.md`: R1, R2, R3, R4, R5, R7, R8, R9 e a frase do Método
coerente com a ressalva 16); V2 passa a usar `periodChanges` (N49); saiu o segundo palpite antes de V1 (R6, decisão do
editor: só uma pergunta de adivinhar). B1 já aplicada antes. Nenhum número nem facto novo.

v3, 2026-12-04: Essencial reescrito com a «Técnica Veritasium» (`jornalista-redator`), por decisão do editor. Pergunta
de abertura do editor, palpite antes de qualquer número, revelação com V2, depois o método, V1 e o fecho que responde à
pergunta, com 2026 provisório. Título e subtítulo não dão a resposta. Aproveita as recomendações da `revisao-2.md` que
ainda se aplicam. Sem contador no topo (a técnica proíbe abrir com um número solto).

v2: correções da revisão 1. v1: primeira versão (só Essencial, V1 e V2, decisão da paragem 2). Fonte: `dossier.md`
(IDs N1–N48, A1–A3, V1–V6).

Os marcadores [Vn], [Qn], [Nn], [An] e [EDITOR] não são texto do artigo.

---

## Título
Portugal continental aqueceu. Mais de dia ou de noite?

[EDITOR: título decidido pelo editor na paragem 3. Pergunta de alternativa, não de sim/não; a premissa «aqueceu» é verdadeira (N22,
N23, N29) e não dá a resposta.]

## Subtítulo (resumo)
Uma espiral mostra, volta a volta desde 1931, o continente a aquecer. Antes de a separarmos em dias e noites, faz o
teu palpite: qual subiu mais?

## Conclusão
Nos períodos que comparámos (1931–1960 contra 2016–2025, e 1961–1990 contra 1991–2020), aqueceram mais os dias: a média
das máximas subiu mais do que a das mínimas. Não é uma regra para qualquer período. É a frase que responde à pergunta,
na secção «Então, dias ou noites?», antes do parágrafo sobre 2026.

- Categoria: Sociedade · Período dos dados: 1931 – outubro de 2026 · Data: (data de
  publicação)
- Assinatura: versão 3.0 do fluxo · edição de João Saro

## Imagem de abertura
[EDITOR: a definir. Proposta: um abrigo meteorológico de plástico numa estação ao ar livre, metade ao sol, metade à
noite; sem números. Respeitar a zona segura das capas.]
- Texto alternativo: Ilustração de um abrigo meteorológico numa estação ao ar livre, entre o dia e a noite.
- Legenda: Ilustração: um abrigo meteorológico, que protege o sensor de temperatura do sol e da chuva.

---

<!-- essencial -->

Desde 1931, cada ano desenha uma volta. Repara no que acontece às de cima.

[V7: YearSpiralChart — espiral de anos em anomalias, D3 à medida (projeção feita à mão em SVG ou canvas; sem
bibliotecas de 3D nem outras bibliotecas de gráficos). **Exceção ao 3D decidida pelo editor só neste artigo.**
**Primeiro gráfico do artigo, por decisão do editor (paragem 3):** abre o Essencial, logo depois da frase de entrada,
e funciona como a pergunta concreta da Técnica Veritasium («aqueceu, mas mais de dia ou de noite?»). Abre **só com a
série «Média»**; as séries «Máxima» e «Mínima» ficam bloqueadas até o leitor responder ao quiz (Q1), que vem logo a
seguir. Nada nesta vista (título, legenda, médias por década, descrição, ponteiro, dica) pode revelar se aqueceram
mais os dias ou as noites.
Pergunta que responde: mês a mês, quanto se afastou cada ano da média de 1931–1960?
Título (o mesmo nas três séries, sem comparar máximas com mínimas): «As voltas recentes saem do círculo de
1931–1960». Por baixo do título, a
série ativa por extenso («Média das máximas: diferença face a 1931–1960», «Temperatura média: diferença face a
1931–1960» ou «Média das mínimas: diferença face a 1931–1960»); a mudança de série é anunciada num `aria-live` educado.
Forma: uma volta por ano, de janeiro de 1931 (em baixo) a outubro de 2026 (em cima); 12 pontos por volta, um por mês,
com o ângulo dado pelo mês (janeiro a dezembro no sentido dos ponteiros do relógio, vistos de cima) e a altura dada pelo
ano e pelo mês (ano + (mês − 0,5)/12), ligados numa linha contínua. O valor de cada ponto é a anomalia do mês: a
temperatura desse mês menos a média do mesmo mês em 1931–1960 (N51).
Raio: **o centro não é 0 °C nem nenhuma temperatura.** Escala linear igual nas três séries, de −4,5 a +7,5 °C (as
anomalias mensais vão de −4,27 a +7,26 °C, N51). O raio de um ponto é proporcional a (anomalia + 4,5 + 3): a constante
`ANOMALY_AXIS_OFFSET = 3` (°C), declarada no código com comentário, é a distância entre o eixo e o limite −4,5 °C. Com
ela, −4,5 °C fica a 20 % do raio máximo (afastado do eixo, para as voltas frias não se colarem ao centro) e o círculo 0
fica a 50 % do raio máximo, com tanto espaço para fora (até +7,5) como para dentro (até ao eixo). O círculo 0 fica a
37,5 % do intervalo −4,5 a +7,5 °C, e não a meio dele. Não escolher a constante para dramatizar: é uma convenção de
desenho, não um dado; o teste confirma que a distância de cada ponto ao círculo 0 é a anomalia, à mesma escala em todos
os pontos e nas três séries. Círculo 0 («média de 1931–1960»), mais grosso e com rótulo; círculos finos a −4, −2, +2,
+4 e +6 °C, com rótulo.
**Projeção ortogonal, sem perspetiva**, para que a distância ao círculo 0 seja sempre a anomalia. **Proporção entre a
altura da espiral e o raio fixa e declarada no código** (uma constante com comentário), não escolhida para dramatizar o
cone. Rótulos dos meses jan, abr, jul e out à volta; anos no eixo vertical (1931, 1960, 1990, 2026). Anotar à direita,
fora da espiral, as médias por década das anomalias da série ativa (N51; antes do palpite, só as da média), com uma casa e rótulos «1931–39», «1940–49»
… «2020–out. 2026» (por exemplo «1931–39 −0,4 °C … 2020–out. 2026 +1,6 °C» na média): é aí que se lê a tendência,
não num mês. Uma casa, arredondada a partir do valor sem arredondar (revisão 7, B1: máximas 2010–19 +1,4 °C, mínimas
1950–59 0,0 °C, sem sinal). Título da coluna: «Diferença média por década». Rótulo do círculo 0: «0 (média de
1931–1960)». (Textos fixados a partir da página, revisão 7, R4.)
Médias por década e barra «Até ao ano»: a coluna mostra só as décadas cujo último ano já está visível (até 1975, por
exemplo, mostra 1931–39 a 1960–69). A década em curso aparece como uma linha sem número, «1970–… (em curso)»: uma média
de parte de uma década não se apresenta como a da década. Exceção: com a barra em 2026, a última linha é
«2020–out. 2026» com o seu valor (N51), porque é o período completo publicado e o rótulo diz onde acaba. Entre 2020 e
2025, essa linha aparece como «2020–… (em curso)», sem número.
Vista inicial: de lado, em 2D (câmara perpendicular ao eixo vertical, com janeiro e julho nos extremos horizontais).
Inclinando a câmara, vê-se o cone em 3D.
Barra «Até ao ano» (decisão do editor): um controlo deslizante por baixo da espiral, de 1931 a 2026, passo de um ano,
com rótulo visível «Até ao ano» e o valor escrito ao lado («até 1975»; em 2026, «até outubro de 2026, provisório»).
Muda o último ano visível: subir acrescenta voltas, descer tira as voltas depois desse ano. A volta de 1931, o círculo
0 e os círculos de referência ficam sempre (nunca se remove o passado: o mínimo é 1931). É um `input type="range"`
nativo (ou com `role="slider"`), com `aria-valuemin` 1931, `aria-valuemax` 2026, `aria-valuenow` e `aria-valuetext`
«até 1975» (em 2026: «até outubro de 2026, provisório»). Setas esquerda/direita (e cima/baixo) mudam um ano; Home e End
vão a 1931 e a 2026. Funciona em todas as séries e não mexe na escala nem na câmara. O ponteiro só mostra pontos
visíveis. A 360 px, a barra ocupa a largura do gráfico e o polegar tem pelo menos 44 px de área de toque.
Desenho ao chegar: quando o gráfico entra no ecrã (uma só vez; no topo do artigo pode ser logo ao abrir), em média, as voltas desenham-se ano a ano, de 1931 a 2026, com o
ano corrente escrito ao lado (só o número do ano, a negrito, junto ao último ponto desenhado; 50 ms por ano, uns 5 s
no total). A animação é a barra «Até ao ano» a mover-se sozinha de 1931 a 2026; se o leitor mexer na barra durante
a animação, a animação para nesse ano e a barra fica onde o leitor a deixou. **Nunca começa vazio:** antes da animação já
estão o círculo 0 (média de 1931–1960), os círculos de referência, a volta de 1931 e o rótulo «2026: janeiro a
outubro, provisório» no topo, para a última volta não parecer um ano acabado. Botão «Repetir» põe a barra em 1931
e volta a desenhar até 2026. Com `prefers-reduced-motion`, a espiral aparece completa, a barra começa em 2026 e o botão
«Repetir» não aparece (a barra continua disponível). O `aria-live`
não anuncia cada ano; só «Espiral completa, de 1931 a outubro de 2026» no fim. Mudar de série (depois do palpite)
mostra a espiral completa nessa série (não volta a animar). Arrastar e os botões funcionam durante a animação.
ModeToggle das séries: «Máxima» / «Média» (por defeito) / «Mínima». Muda só os valores, não a escala nem a câmara.
Bloqueio até ao palpite: «Máxima» e «Mínima» aparecem desativados (`aria-disabled="true"`, com o texto «Disponível
depois de responderes à pergunta abaixo»); quando o leitor responde a Q1 (ou, se não responder, quando V2 entra no ecrã, porque a resposta já
está à vista), ficam disponíveis, a espiral continua na
série «Média» (não muda sozinha) e um `aria-live` educado diz «Já podes ver as máximas e as mínimas na espiral». O
estado (respondeu ou não) é partilhado entre o quiz e a espiral num Client Component pequeno; não se guarda entre
visitas. Com JavaScript desligado, a página mostra a espiral completa em média, sem seletor.
2026: volta incompleta (janeiro a outubro), traço diferente (tracejado ou ponto oco) e rótulo «2026: janeiro a outubro,
provisório». Os meses desde novembro de 2020 são provisórios: dito na legenda (sem os distinguir só pela cor).
Cor pelo ano (decisões do editor, 2026-12-04): cada volta tem a cor do seu ano, num gradiente contínuo com três
âncoras, frio no passado e quente no presente, com as cores que o artigo já usa em V2: azul-900 `#112954` em 1931 (o
azul mais escuro usado nos gráficos do site), o azul das mínimas de V2 `#3d6ab0` em 1960 e o laranja (coral-500) das máximas de
V2 `#e0654c` em 2026, interpolado em OKLab (`lib/charts/theme.ts`). As três âncoras distinguem-se bem, também em
daltonismo (validador `dataviz`: ΔE ≥ 16 entre vizinhas). A luminosidade sobe sempre, do escuro (1931, L 0,29) para o
claro (2026, L 0,65), por isso a ordem lê-se também em escala de cinzentos; o troço entre 1960 e 2026 passa por tons
mais neutros (lilás acinzentado) e sobe menos em luminosidade, e aí a ordem lê-se sobretudo pela legenda e pela altura.
Contraste de pelo menos 3,4:1 sobre o branco em todo o gradiente (o mínimo é o laranja de 2026). A cor repete o que a
altura já diz (o ano); não é a única pista. Legenda em barra por cima da espiral, com 1931, 1960, 1990 e 2026
escritos. O ano mais recente continua em destaque por espessura, tracejado e rótulo. A profundidade (metade de trás)
não usa opacidade, que colidiria com a luminosidade da cor: a metade de trás é mais fina, mas não pálida (0,8 px,
contra 1,0 px de lado e 1,4 px à frente; revisão 11, R2). Nota: em V2, o laranja é a média das máximas e o azul a das
mínimas; em V7, as mesmas cores dizem o ano, e a legenda em barra di-lo.
Interação:
- Rato: arrastar na horizontal roda a espiral à volta do eixo vertical; arrastar na vertical inclina a câmara.
- Toque: o arrasto horizontal roda; o deslocamento vertical da página continua a funcionar (`touch-action: pan-y`); a
  inclinação faz-se com os botões.
- Botões, ao lado do gráfico: «Repetir», «Inclinar mais», «Inclinar menos» e «Repor vista» (volta à vista de lado).
- Teclado: o gráfico recebe o foco (`tabindex="0"`, contorno de foco visível); setas esquerda/direita rodam, setas
  cima/baixo inclinam. Os valores de cada mês não se leem por teclado no gráfico: estão na tabela «Todos os meses desde
  1931», no separador Dados, e a legenda di-lo.
- Ao passar o ponteiro ou tocar num ponto: ano, mês, diferença face a 1931–1960 e a temperatura do mês (por exemplo
  «setembro de 2000 · Temperatura média: 20,7 °C, +0,9 °C face a 1931–1960 · Definitivo»; valores de `monthlySeries` e
  `monthlyAnomalies`; antes do palpite, só a série média).
- Dica de interação, por cima ou por baixo do gráfico: «Arrasta para rodar e inclinar; os botões «Inclinar mais» e
  «Inclinar menos» fazem o mesmo, e as setas também, com o gráfico em foco. Passa o ponteiro ou toca num ponto para ver
  o mês. A barra «Até ao ano» mostra a espiral até ao ano que escolheres; com a barra em foco, as setas mudam um ano.» (revisão 10, R2), seguida, antes do
  palpite, de «As máximas e as mínimas ficam disponíveis depois de responderes à pergunta
  abaixo.» e, depois do palpite, de «O seletor «Máxima / Média / Mínima» troca de série para comparar.»; e, só quando o botão «Repetir» aparece
  (sem `prefers-reduced-motion`): «Repetir» volta a desenhar desde 1931; mexer na barra para a animação.» (Condição da revisão 7, B2: com movimento
  reduzido, o botão não aparece e esta frase também não.)
- A 360 px: altura mínima da área do gráfico (por exemplo 480 px), a testar; as médias por década passam para baixo do
  gráfico se não couberem ao lado; arrastar não é obrigatório para perceber o gráfico.
Descrição acessível (`aria-label` / `figcaption`): «Espiral com uma volta por ano, de janeiro de 1931, em baixo, a
outubro de 2026, em cima. Cada volta tem um ponto por mês; a distância a um círculo de referência é a diferença entre a
temperatura do mês e a média desse mês em 1931–1960. Vista de lado, as voltas são traços; nas décadas recentes
estendem-se para lá do círculo de referência. De mês para mês, os valores variam muito. Mostra a temperatura média;
depois de responderes à pergunta seguinte, também as máximas e as mínimas. Os valores exatos estão no separador Dados, na tabela «Todos os meses desde 1931», e no CSV.»
Legenda: «Cada volta é um ano, de 1931 (em baixo) a 2026 (em cima); cada ponto, a temperatura de um mês comparada
com a média desse mês em 1931–1960. O centro não é 0 °C. O círculo mais grosso (0) é a média de 1931–1960 de cada mês: para fora, mais quente;
para dentro, mais frio. Círculos de 2 em 2 °C. (frase da série ativa) (só depois de desbloquear: «A mesma escala nas
três séries.») A tendência lê-se
nas médias por década, não num mês. Na vista inicial, de lado, só se leem janeiro e julho. A metade de trás de cada
volta é mais fina, só para dar profundidade. Provisório desde novembro de 2020; 2026 só até outubro. Valores exatos
no separador Dados («Todos os meses desde 1931») ou no CSV. Fonte: IPMA; cálculo próprio.»
Frase da série ativa (muda com o seletor; antes do palpite, só a da média): «Nas máximas, os meses vão de −3,9 a +7,3 °C.» / «Na temperatura média, os
meses vão de −4,1 a +4,4 °C.» / «Nas mínimas, os meses vão de −4,3 a +4,9 °C.»
Alternativa: a tabela «Todos os meses desde 1931», no separador Dados, e o CSV.
Dados: `monthlyAnomalies` (N51; os mesmos valores de `anomalias-1931-1960-mensal.csv`, a duas casas), `monthlySeries`
(N50) para o valor absoluto no ponteiro, e as médias por década de `summary` (N51).]

As voltas recentes saem do círculo: entre 2020 e outubro de 2026, a temperatura média dos meses ficou 1,6 °C acima da
de 1931–1960 [N51].

Só que esta espiral mistura o dia e a noite: a temperatura média fica a meio entre a máxima de cada dia e a mínima.
Aqui, «dia» (ou «tarde») quer dizer a máxima e «noite», a mínima. Separando as duas, qual subiu mais?

[Q1: GuessQuiz — escolha múltipla (Mais as noites / Por igual / Mais os dias, por esta ordem, para a certa não vir em
primeiro; valores −1 / 0 / 1, resposta 1). Pergunta:
«Entre 1931–1960 e 2016–2025, o que aqueceu mais no continente?» Resposta, sem números: «Mais os dias. Vê o gráfico
a seguir.» Nenhum valor que responda aparece antes de o leitor escolher. Ao responder, desbloqueia as séries «Máxima» e
«Mínima» da espiral (V7).]

De tarde, o calor aperta. Uma noite quente que não deixa dormir fica na memória. E, se o clima aquece, porque não
aqueceria tudo ao mesmo ritmo?

## O que dizem os dados?

[V2: WarmingByMonthChart — barras emparelhadas por mês (Plot), eixo em zero: subida da média das máximas e da média das
mínimas, mais um par «Ano» no fim. Pergunta: aqueceram mais os dias ou as noites? ModeToggle com duas vistas, cada uma
com título, rótulos e legenda próprios, e a mesma escala vertical nas duas (cerca de −0,6 a +3 °C), para que +0,9 não
pareça tão alto como +1,9:
(1) «1931–1960 → 2016–2025» (por defeito). Título: «Entre 1931–1960 e 2016–2025, as máximas subiram mais do que as
mínimas em todos os meses». Rótulos: maio +2,8 °C nas máximas, março −0,3 °C nas mínimas; «Ano» +1,9 e +0,7 (N25, N26,
N20, N21, N49). Legenda: «2016–2025 tem só 10 anos e valores provisórios desde novembro de 2020.»
(2) «1961–1990 → 1991–2020». Título: «Entre 1961–1990 e 1991–2020, as máximas também subiram mais em todos os meses».
Sem os rótulos de maio e março da vista 1; «Ano» +0,9 e +0,4 (N23, N49); o eixo mostra o valor negativo de fevereiro
nas mínimas (−0,5 °C). Legenda: «Dois períodos de 30 anos; novembro e dezembro de 2020 são provisórios.»
Máximas em barra cheia e mínimas com padrão (`lib/charts/patterns.ts`), com o nome escrito na legenda direta; não só
cor. Valores das duas vistas de `periodChanges` (diferenças calculadas pelo gerador sem arredondar, mostradas com uma
casa); não recalcular a partir de `periods`. Descrição: «Subida da média das máximas e da média das mínimas no
continente, por mês, entre dois períodos.» Na descrição por mês, depois do ponto, o primeiro mês com maiúscula
(«De 1931–1960 para 2016–2025. Janeiro: máximas …»). Fonte: IPMA; cálculo próprio. Dados: `diferencas-periodos.csv`
(`periodChanges`).]

Entre 1931–1960 e a última década, 2016–2025, a média das máximas subiu 1,9 °C e a das mínimas 0,7 °C [N20, N21]. Em
todos os meses, as mínimas ficaram atrás das máximas e, em março, até desceram 0,3 °C [N26].

Na espiral, até aos anos 1990 as máximas e as mínimas sobem e descem quase juntas (nessa década, 0,8 e 0,7 °C acima
da média de 1931–1960). Depois separam-se: entre 2020 e outubro de 2026, +2,2 °C nas máximas e +1,0 °C nas
mínimas [N51].

Dez anos são pouco, e há valores provisórios desde novembro de 2020. Mas entre dois períodos de 30 anos, 1961–1990 e
1991–2020, o padrão repete-se: +0,9 °C nas máximas, +0,4 °C nas mínimas [N23]. Não é uma regra: em alguns intervalos
de 30 anos ou menos, como 1971–2000, as mínimas subiram um pouco mais depressa (cálculo nosso) [N48]. E estes números
mostram quanto aqueceu, não porquê.

## De onde vêm estes números?

O valor do continente é calculado pelo Instituto Português do Mar e da Atmosfera (IPMA). A série histórica usa cerca de
50 estações; as páginas que consultámos não dizem como são combinadas [N39].

Hoje, nas estações automáticas do IPMA, a temperatura do ar é medida a 1,5 metros do chão, num abrigo que protege o
sensor do sol e da chuva [N40, N46]. De cada dia, das 0 às 24 horas UTC, a hora universal (na hora de verão, da 1h à
1h), guardam-se a máxima e a mínima [N42]; a média das duas não é a leitura de um termómetro
[N43]. Não verificámos como se media em 1931.

## Como é um ano normal?

Um ano normal é a média de 1991 a 2020. Mês a mês, quanto separa a tarde da noite?

[V1: AnnualCycleChart — linhas (Plot), 12 meses no eixo horizontal: média das máximas, temperatura média e média das
mínimas, com a faixa entre máximas e mínimas sombreada. Pergunta: quanto muda a temperatura ao longo do ano e entre o dia
e a noite? Título: «Em agosto, a mínima fica 14 °C abaixo da máxima; em dezembro, 8 °C». Rótulos diretos no fim de cada
linha («Média das máximas», «Temperatura média», «Média das mínimas»), não só cor; anotação da largura da faixa em agosto
(14,0 °C) e em dezembro (8,3 °C) (N11, N15). Eixo em °C sem zero obrigatório, o mesmo para as três linhas. Ponteiro ou
toque num mês mostra os três valores. Descrição: «Média das máximas, temperatura média e média das mínimas no continente,
por mês, normal 1991–2020.» Legenda: «Valor do continente, calculado pelo IPMA; não é a temperatura de um lugar.»
Alternativa: tabela com os 36 valores (separador Dados). Fonte: IPMA, série Portugal Continental e boletins
climatológicos; cálculo próprio. Dados: `normal-1991-2020-continente.csv` (`normal1991to2020`).]

Em agosto, cerca de 14 °C; em dezembro, 8 °C [N11, N15].

Mas ninguém mora na média do continente. Num agosto normal, as tardes de Bragança e de Faro quase empatam (29,6 °C e
29,2 °C de média das máximas), mas as noites não: 14,0 °C contra 19,9 °C [N38].

## Então, dias ou noites?

Os dias. Entre 1931–1960 e 2016–2025, e também entre 1961–1990 e 1991–2020, a média das máximas subiu mais do que a
das mínimas [N20, N21, N23].

E 2026? De janeiro a outubro, a temperatura média foi 17,9 °C, a mais alta desde 1931 nesses dez meses: mais 1,3 °C do
que o normal do mesmo período, 16,5 °C [N29]. São valores provisórios, e faltam novembro e dezembro.

<!-- /essencial -->

## Fontes
- IPMA, Séries longas, série «Portugal Continental»: https://www.ipma.pt/pt/oclima/series.longas/ (consultado a 4 de
  dezembro de 2026)
- IPMA, Boletins climatológicos mensais, novembro de 2020 a outubro de 2026, e boletim anual de 2025:
  https://www.ipma.pt/pt/publicacoes/boletins.jsp?cmbDep=cli&cmbTema=pcl&idDep=cli&idTema=pcl (consultado a 4 de
  dezembro de 2026)
- IPMA, Normais climatológicas 1991-2020 (Bragança e Faro): https://www.ipma.pt/pt/oclima/normais.clima/1991-2020/ ;
  método: https://www.ipma.pt/pt/oclima/normais.clima/index.jsp (consultado a 4 de dezembro de 2026)
- IPMA, Observação de superfície, valores diários (altura de medição):
  https://www.ipma.pt/pt/otempo/obs.superficie/index-map-dia-chart.jsp (consultado a 4 de dezembro de 2026)
- IPMA, Área educativa, Temperatura e humidade relativa do ar (abrigo das estações automáticas):
  https://www.ipma.pt/pt/educativa/observar.tempo/index.jsp?page=ema.temp.humid.xml (consultado a 4 de dezembro de
  2026)

---

## Separador Dados

Os números do artigo, mês a mês. Valores em °C. Desde novembro de 2020, provisórios.

[TablesTabs com quatro tabelas:]
1. **Um ano normal (1991–2020)** — por mês: média das máximas, temperatura média, média das mínimas e diferença entre
   máximas e mínimas; linha «Ano» (21,08 / 15,62 / 10,15). (`normal1991to2020`, `annualNormal`; N1–N15)
2. **Quanto subiu, por mês** — média das máximas e das mínimas em 1931–1960, 1961–1990, 1991–2020 e 2016–2025, e as
   diferenças 1931–1960 → 2016–2025 e 1961–1990 → 1991–2020, calculadas pelo gerador antes de arredondar e mostradas com uma
   casa. (`periods`, `periodChanges`; N20–N27, N49)
3. **2026 mês a mês** — janeiro a outubro: média das máximas, temperatura média e média das mínimas, e a diferença para
   a normal 1991–2020; todas marcadas «provisório». (`recentMonths`; N29–N31, N45)
4. **Todos os meses desde 1931** (alternativa a V7) — uma linha por ano, de 1931 a 2026, e uma coluna por mês, com
   dois ModeToggle: série (máxima / média / mínima; por defeito, a média, como na espiral) e valor («Diferença face a 1931–1960», por defeito, que é o que V7
   desenha, / «Temperatura»). Numa caixa com deslocamento, cabeçalhos fixos; duas casas decimais; diferenças com sinal
   (+1,25 / −0,40). Cabeçalhos: «Ano», «janeiro», «fevereiro», «março», «abril», «maio», «junho», «julho», «agosto»,
   «setembro», «outubro», «novembro», «dezembro». Legenda (muda com as escolhas): «Todos os meses desde 1931, em °C:
   média das máximas de cada mês, diferença face à média desse mês em 1931–1960» (ou «… de cada mês» sem a diferença,
   na opção «Temperatura»; «temperatura média», «média das mínimas» nas outras séries) «. * Provisório (desde novembro
   de 2020); 2026 só até outubro.» (`monthlyAnomalies`, N51; `monthlySeries`, N50; `anomalias-1931-1960-mensal.csv`,
   `temperatura-continente-mensal.csv`). Com nome acessível e os ModeToggle utilizáveis por teclado: é a alternativa de
   teclado aos valores de V7.

[DownloadList, de `apps/web/public/data/temperatura-portugal/`:]
- `temperatura-continente-mensal.csv` — o continente mês a mês, janeiro de 1931 a outubro de 2026, com a diferença para
  a normal e o estado (definitivo ou provisório)
- `temperatura-continente-anual.csv` — médias anuais (média dos 12 meses) e de janeiro a outubro
- `normal-1991-2020-continente.csv` — o ano normal, por mês
- `comparacao-periodos.csv` — médias por mês em quatro períodos
- `anomalias-1931-1960-mensal.csv` — a diferença de cada mês, desde 1931, face à média desse mês em 1931–1960
- `diferencas-periodos.csv` — quanto subiram as máximas, as médias e as mínimas, por mês, nas duas comparações
- `normais-estacoes-1991-2020.csv` — normais de 19 estações do continente
- `verificacao-boletins.csv` — como verificámos os boletins mensais do IPMA
- `boletins-anuais-comparacao.csv` — como verificámos os boletins anuais do IPMA

## Separador Método

**Fontes.** Os números vêm do IPMA. Até outubro de 2020, da série mensal «Portugal Continental», feita com dados de cerca
de 50 estações, cujas séries o IPMA diz ter tratado, validado e homogeneizado. Depois, do valor do continente em cada
boletim mensal, até outubro de 2026: valores provisórios, transcritos dos PDF. Batem certo com a série nos testes que
fizemos, mas o IPMA não diz se estão homogeneizados nem como combina as estações. A altura, o abrigo e o horário
descritos são os de hoje; não verificámos como se media em 1931.

**A normal.** É a média de 1991 a 2020, o período que o IPMA usa desde 2025. Calculámo-la a partir da série. Mês a mês,
difere menos de 0,01 °C da dos boletins mensais. No ano, o boletim anual de 2025 implica uma normal 0,03 a 0,06 °C mais
alta (na temperatura média, cerca de 15,65 °C, contra os nossos 15,62 °C). A temperatura média é a meia soma das médias
das máximas e das mínimas.

**Comparações.** Comparamos médias de períodos. Como 2016–2025 tem só 10 anos, mostramos também 1961–1990 contra
1991–2020. As máximas sobem mais nesses períodos e nas tendências longas (declives calculados por nós). Em alguns
intervalos de 30 anos ou menos, por exemplo 1961–1990 e 1971–2000, as mínimas subiram um pouco mais depressa. 2026 só se compara com os
mesmos dez meses. As diferenças são calculadas antes de arredondar. A espiral usa como referência a média de cada mês
em 1931–1960, não a normal de 1991–2020; as médias por década são médias simples dos meses, e 2020–2026 tem só 82
meses. Bragança e Faro: normais
das estações publicadas pelo IPMA, com falhas preenchidas por um modelo.

**O que não dizemos.** Estes números mostram quanto aqueceu, não porquê. Extremos diários e ondas de calor ficam de fora.

Código: `scripts/build-temperatura-portugal.py`. Fontes consultadas a 4 de dezembro de 2026.
