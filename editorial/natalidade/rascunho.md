# Rascunho: natalidade — versão 5

v5, 2026-11-30: correções da revisão 3 (`revisao-3.md`, pontos 1, 2, 4 a 11); estrutura e tamanho da v4 mantidos. Lista
dos sítios da página que mudam no fim («Mudanças na página para o implementador»). Texto corrido: cerca de 1 090 palavras
(abertura, cinco secções, caixa e Resumo).

v4: reestruturação pedida pelo editor a 2026-11-30 («separa uma secção nominal com por mulher… encurta, torna cada
secção mais singular, curta e objetiva»). Uma pergunta por secção: primeiro o número absoluto (nascimentos), depois o
número por mulher (ISF), e só então o que os liga (mais mulheres), a revisão do INE e as mães estrangeiras. Mantém as
formulações aprovadas na revisão 2. Fonte: `dossier.md` (IDs N1–N61, R1–R15).

Os marcadores [Vn], [Qn], [Nn], [En], [An], [Rn], [PENDENTE] e [EDITOR] não são texto do artigo.

**Regra de séries (dossier).** Indicadores por mulher só se comparam dentro de 1960–2020 ou dentro de 2022–2025; 2021 é
um ano de transição. Os nascimentos comparam-se em qualquer ano.

**Pendentes no INE (R4).** O ISF de 2025 (1,30, N12) só vem da PORDATA e aparece sempre «segundo o INE, via PORDATA»; a
tese assenta em 2022→2024 (1,34 → 1,27, também publicado pelo Eurostat). Se não se confirmar, sai das frases onde aparece.
O ISF de 2022 antes da revisão (1,42 ou 1,43, N14) só aparece em V4 e nos separadores, com «a confirmar».

---

## Título
Nascem mais bebés, mas não mais filhos por mulher

## Subtítulo (resumo)
De 2022 para 2025 nasceram 4,9% mais bebés, mas cada mulher teria menos filhos: 1,34 em 2022, 1,27 em 2024. Até 2024,
os bebés a mais vêm de haver mais mulheres em idade fértil.

- Categoria: Sociedade · Período dos dados: 1960–2025 · Data: (data de publicação)
- Assinatura: Claude Code, com o modelo Opus 5.5 · edição de João Saro

## Imagem de abertura
[EDITOR: a definir. Proposta: fila de berços vistos de cima, poucos ocupados, um ou dois a mais na ponta; sem números.
Respeitar a zona segura das capas.]
- Texto alternativo: Ilustração de uma fila de berços vistos de cima, a maioria vazios.
- Legenda: Ilustração: mais berços ocupados não querem dizer mais filhos por mulher.

## Número-gancho (contador)
**87 764 bebés**
nasceram em Portugal em 2025, mais 4 093 do que em 2022 (+4,9%) [N5, N49].
E filhos por mulher? 1,34 em 2022. 1,27 em 2024. 1,30 em 2025, segundo o INE, via PORDATA [N12, N11].
Fonte: Eurostat e INE (via PORDATA), consultados a 28 de novembro de 2026.

[HeroCounter: `value` 87 764. A segunda linha fica por baixo, sem animação, com o 1,27 de 2024 em destaque. Valores de
`annualSeries`.]

## Índice
1. Quantos bebés nascem?
2. Quantos filhos teria cada mulher?
3. Porque é que os dois números não batem certo?
4. Porque mudou o número de 2023?
5. Quem são as mães?

---

Em janeiro, a Renascença noticiava que tinham nascido muitos mais bebés em 2025. Em abril, o DN, com a Lusa, titulava:
«Nascimentos aumentaram em Portugal. Um terço dos bebés são de mães estrangeiras» [E1]. Os números do Instituto
Nacional de Estatística (INE) confirmam a subida.

Mas mais bebés não quer dizer mais filhos por mulher. São dois números diferentes, e contam histórias diferentes. Vamos
vê-los um de cada vez.

## 1. Quantos bebés nascem?

Comecemos pelo número mais simples: quantos bebés nascem por ano em Portugal?

[V1: BirthsChart — barras (ou linha com área) dos nascimentos por ano, 1960–2025, eixo em zero (Plot). Pergunta: quantos
bebés nascem por ano? Título: «Nascem quase 60% menos bebés do que em 1960, mas mais do que em 2021» (1960→2025: −59%). Rótulos diretos:
«213 895 em 1960», «79 582 em 2021, o mínimo», «83 671 em 2022», «87 764 em 2025» [N1, N3, N49, N5]. ModeToggle opcional
«Desde 1960» / «Últimos 15 anos». Descrição: «Nascimentos por ano em Portugal, 1960–2025.» Legenda: «Contagem de
nados-vivos; não depende das estimativas de população. 2025: sem estado indicado.» Fonte: Eurostat (demo_gind). Dados:
`nascimentos-isf-1960-2025.csv` (`annualSeries.births`).]

Em 1960 nasceram 213 895 bebés. Em 2024, 84 642: menos 60% [N1, N4, N40]. O ponto mais baixo foi 2021, com 79 582
[N3].

Desde então, a contagem subiu. Em 2025 nasceram 87 764 bebés, mais 4,9% do que em 2022 [N5, N49]. Face a 2021, a subida
é de 10,3%, mas parte do mínimo da pandemia: face a 2019, é de só 1,4% [N6, N44, N45].

## 2. Quantos filhos teria cada mulher?

O número de bebés depende de quantas mulheres há em idade de ter filhos. Para saber se cada uma tem mais ou menos
filhos, é preciso outro número.

É o índice sintético de fecundidade (ISF). Soma as 35 taxas de fecundidade de um ano, uma por cada idade dos 15 aos 49, e
diz quantos filhos uma mulher teria se vivesse toda a vida fértil a esse ritmo [N55]. Não depende de quantas mulheres há.

[Q1: GuessQuiz — escolha múltipla (Subiu / Ficou igual / Desceu; valores 1 / 0 / −1, resposta −1). Pergunta: «De 2022
para 2025 nasceram mais 4 093 bebés. E o ISF?» Resposta: «Desceu: 1,34 em 2022, 1,27 em 2024. Em 2025, segundo o INE,
1,30, ainda abaixo de 2022.» [N49, N12, N11]]

Desceu: de 1,34 em 2022 para 1,27 em 2024, valores que o Eurostat também publica [N12, N11]. Em 2025, segundo o INE, via
PORDATA, ficou em 1,30, ainda abaixo de 2022 [N12]. Uma subida de 0,03 num só ano não chega para falar de viragem.

[V2: TfrChart — linha do ISF do INE (`tfrIne`), 1960–2025 (Plot), interrompida entre 2020 e 2022, com 2021 como ponto oco
(ano de transição). Linha de referência em 2,1, «2,1: substituição das gerações». Pergunta: quantos filhos teria cada
mulher? Título: «Cada mulher teria menos de 2,1 filhos desde 1982». Rótulos: «3,14 em 1960», «1982: abaixo de 2,1»,
«1,21 em 2013, o mínimo», «1,34 em 2022», «1,27 em 2024» e «1,30 em 2025 (INE, via PORDATA)» [N7, N42, N9, N12, N11].
Nota no corte: «Até 2020 e desde 2022, duas séries de população diferentes (secção 4)». Descrição: «Índice sintético de
fecundidade, 1960–2025.» Legenda: «Filhos que uma mulher teria ao ritmo de cada ano. 2025: sem estado indicado.» Fontes:
INE via PORDATA; Eurostat (demo_find). Dados: `annualSeries.tfrIne`, `basis`.]

A longo prazo, a queda é maior. Em 1960, cada mulher teria mais de três filhos (3,14). O ISF caiu abaixo de 2,1, o nível
com que cada geração substitui a anterior, em 1982, e chegou ao mínimo em 2013: 1,21 [N7, N42, N9]. Desde 2022, anda
entre 1,27 e 1,34 [A2].

[Caixa — «Outras fontes, outros números» [R15]:] O Our World in Data mostra para Portugal valores diferentes, sobretudo
nos anos mais recentes. Usa as estimativas da ONU, que acabam em 2023 e são anteriores à revisão do INE. A ONU refaz as
contas com um modelo próprio, igual para todos os países. Para comparar Portugal com outros países, é uma boa fonte. Para
seguir Portugal ano a ano, usamos o INE e o Eurostat.
(Ligação: https://ourworldindata.org/grapher/children-born-per-woman)

## 3. Porque é que os dois números não batem certo?

Se o ISF desce, como é que nascem mais bebés? Porque há mais mulheres.

De 1 de janeiro de 2022 a 1 de janeiro de 2025, as mulheres dos 15 aos 49 anos passaram de 2 273 692 para 2 419 100:
mais 6,4%, mais do que os nascimentos (4,9%) [N50, N49].

[V3: BirthsDecompositionChart — barras divergentes em torno de zero, uma por efeito e uma para o total (Plot). ModeToggle
com períodos da mesma série de população: «2022→2024» (por defeito), «2013→2019», «2000→2013». Pergunta: de onde vem a
variação dos nascimentos? Título (muda com o período): 2022→2024 «Os bebés a mais vêm de haver mais mulheres; as taxas
puxaram para baixo» (+3 565, +2 003, −4 596; total +971) [N46]; 2013→2019 «Entre 2013 e 2019, foram as taxas que
subiram» (−6 167, −6 558, +16 518; +3 792) [N21]; 2000→2013 «Entre 2000 e 2013, a queda veio sobretudo das taxas»
(−7 012, −8 201, −22 008; −37 221) [N20]. Cada barra com o nome escrito («Mais ou menos mulheres dos 15 aos 49», «Idades
das mulheres», «Filhos por mulher em cada idade», «Total»), não só cor. Descrição: «Variação dos nascimentos entre dois
anos, repartida em três efeitos.» Legenda: «É uma conta, não uma explicação. Método de Das Gupta (ver Método).» Fonte:
cálculo próprio com dados do Eurostat. Dados: `decomposicao-nascimentos.csv` (`decomposition`, só linhas com
`mesma_serie_populacao = sim`).]

Partimos os nascimentos em três peças: quantas mulheres há, as suas idades e as taxas de fecundidade em cada idade. De
2022 para 2024, haver mais mulheres deu mais 3 565 bebés e as idades mais 2 003; as taxas tiraram 4 596. Saldo: mais
971 [N46]. Dito de outra forma: com as taxas de 2022, as mulheres de 2024 teriam tido 89 394 bebés, mais 4 752 do que os
que nasceram [N47].

É uma conta, não uma explicação: diz de onde vem a diferença, não porque é que as taxas desceram. O adiamento já não
explica a descida: a idade média ao primeiro filho está parada entre 30,2 e 30,4 anos desde 2020 [A5, N30]. Para 2025
ainda não há dados por idade.

## 4. Porque mudou o número de 2023?

[Q2: GuessQuiz — escolha múltipla (1,44 / 1,40 / 1,32; resposta 1,32). Pergunta: «Em 2024 lia-se que, ao ritmo de 2023,
cada mulher teria 1,44 filhos. Quanto vale hoje o ISF desse mesmo ano?» Resposta: «1,32. Os bebés de 2023 são os mesmos;
mudou a contagem das mulheres.» [N14, A2]]

1,32. Não nasceu menos nenhum bebé: mudou a contagem das mulheres [A2].

A 22 de junho de 2026, o INE publicou novas estimativas de população, feitas a partir de dados administrativos cruzados,
e reviu os anos de 2021 a 2024 [R1]. No fim de 2024, o país tinha mais 638 mil residentes do que se pensava (+5,9%)
[N16]. A conta aponta para que a revisão tenha acrescentado pessoas em idade de ter filhos em maior
proporção do que no resto da população; os dados não dizem de que nacionalidade [N57, A2]. Com mais mulheres para os mesmos bebés, o ISF baixou.

[V4: TfrRevisionChart — pontos «antes» e «depois» ligados por um segmento, 2021–2025 (Plot; padrão dos dumbbells
existentes). Pergunta: quanto mudou o ISF com a revisão? Título: «A revisão baixou o ISF de 2021 a 2024; os nascimentos
não mudaram». Pontos: 2021 1,35 → 1,30 (nota «ano de transição; o 1,30 não é reprodutível com os dados do Eurostat»);
2022 «1,42–1,43 (a confirmar)» → 1,34; 2023 1,44 → 1,32; 2024 1,40 → 1,27; 2025 só «depois», 1,30 (INE, via PORDATA)
[N13, N14, N11, N12]. Etiquetas diretas «antes da revisão» e «depois (22/06/2026)». Eixo de 1,2 a 1,5, com a escala
indicada. Por baixo: «Nascimentos: iguais nas duas versões. População no fim de 2023: +565 mil; no fim de 2024: +638
mil.» [N52, N16] Descrição: «ISF de 2021 a 2025, antes e depois da revisão das estimativas de população de 22 de junho de
2026.» Fontes: INE (indicador 0008274 e Estimativas de População Residente 2024, cópias arquivadas; via PORDATA);
Eurostat. Dados: `isf-revisao-2021-2025.csv` (`tfrRevision`), `populacao-revisao-2021-2024.csv` (`populationRevision`).
[PENDENTE N14: o «antes» de 2022.]]

A revisão quase apagou a recuperação. Na série antiga, o ISF subia de 1,35 em 2021 para 1,44 em 2023; depois da revisão,
a subida é de 0,02 [N13, N14, A2]. A descida do ISF desde 2022 também assenta nestas estimativas novas: se o INE as
voltar a rever, o valor muda [R1, R4].

A lição: só se comparam valores do ISF da mesma série. O 1,43 de 2019, por exemplo, vem das estimativas definitivas, que
a revisão não tocou, e não se compara diretamente com os anos recentes [N10, R3]. É por isso que este artigo compara a
partir de 2022.

## 5. Quem são as mães?

Quem são as mães dos bebés a mais?

[V5: ForeignMothersChart — áreas empilhadas em números absolutos, 2007–2024, eixo em zero (Plot), com ModeToggle «Bebés»
/ «Percentagem». Duas áreas, mãe de nacionalidade portuguesa e estrangeira, com o nome escrito dentro, não só cor.
Pergunta: quem são as mães dos bebés que nascem? Título: «De 2021 a 2024, a parte dos bebés com mãe estrangeira quase
duplicou». Rótulos: «62 498 de mães portuguesas em 2024» e «22 144 de mães estrangeiras em 2024 (14 003 em 2022)» [N36,
fio B]. Vista «Percentagem»: mãe estrangeira 13,6% (2021) e 26,2% (2024) [N31]; a tracejado, mãe nascida no estrangeiro,
33,0% (2024) [N32]; e a linha «Estrangeiras nas mulheres de 15 a 49 anos (a 1 de janeiro)», 10,1% (2022) → 19,1% (2025),
com a nota «série nova de população» [N51]. Não juntar os partos de 2025. Descrição: «Bebés nascidos em Portugal por nacionalidade
da mãe, 2007–2024.» Legenda: «Nacionalidade da mãe no registo. Uma mãe naturalizada conta como portuguesa. "Nascida no
estrangeiro" é outra classificação.» Fonte: Eurostat (demo_faczc, demo_facbc, migr_pop1ctz). Dados:
`nascimentos-nacionalidade-mae-2007-2024.csv` (`foreignMothers`), `mulheres-15-49-nacionalidade-2011-2025.csv`
(`womenByCitizenship`).
Terceira vista no ModeToggle, «Comparação» (pedido do editor, 2026-11-30): duas linhas, 2011–2024 — «Bebés com mãe
estrangeira (% dos bebés)» e «Estrangeiras nas mulheres de 15 a 49 anos (média do ano)» [N60] —, eixo em zero, linhas
interrompidas entre 2020 e 2022 (2021, ano de transição, a oco), nomes junto às linhas. Rótulos da relação só dentro de
cada série, em pares: «1,7×» (2011) e «1,8×» (2019); «1,4×» (2022) e «1,4×» (2024) [N60]. Sem rótulo que ligue 2019 a
2022 ou 2024. Título: «As mães estrangeiras têm mais bebés do que o seu peso entre as mulheres». Nota, em três frases
curtas:
1. «Relação = parte dos bebés com mãe estrangeira ÷ parte das estrangeiras nas mulheres de 15 a 49 anos (média de 1 de
   janeiro desse ano e do seguinte). Dentro de cada série mexe pouco; entre séries não se compara: a revisão da
   população mudou a parte das estrangeiras.» [N60, R1]
2. «Se as estrangeiras tivessem as taxas de fecundidade por idade das portuguesas, teriam tido menos bebés: em 2024
   tiveram cerca de 21% mais do que isso (em 2022, 12%; em 2011 e 2019, 47% e 48%). É uma estimativa nossa; o resto da
   diferença pode vir também de naturalizações e da estimativa da população estrangeira.» [N61]
3. «Ter mais bebés do que o seu peso não é o mesmo que ter mais filhos por mulher.» [E3, R9]
Texto alternativo: «Duas linhas, de 2011 a 2024: a parte dos bebés com mãe estrangeira e a parte das estrangeiras nas
mulheres de 15 a 49 anos (média do ano). Na série até 2020, a primeira é 1,7 vezes a segunda em 2011 e 1,8 vezes em
2019; na série desde 2022, 1,4 vezes em 2022 e em 2024. Entre as duas séries, os valores não se comparam.» Fonte:
Eurostat (demo_faczc, migr_pop1ctz); cálculo próprio. Dados: `foreignMothersRelation` (`relacao-maes-estrangeiras-2011-2024.csv`)
[N60, N61].]

Em 2024, 26,2% dos bebés tiveram mãe de nacionalidade estrangeira, quase o dobro de 2021 (13,6%) [N31]. O «um terço» dos
títulos é, provavelmente, outra conta: mães nascidas no estrangeiro (33,0%). Entre elas há portuguesas: pelo menos 5 807
bebés tiveram mãe portuguesa nascida fora do país [N32, N58, R12].

De 2022 para 2024, os bebés de mães portuguesas caíram 7 170 e os de mães estrangeiras subiram 8 141 [N53]. As mulheres
a mais também são estrangeiras: de 1 de janeiro de 2022 a 1 de janeiro de 2025, passaram de 10,1% para 19,1% das mulheres
dos 15 aos 49 anos, e as portuguesas diminuíram 87 824 [N51].

Têm as estrangeiras mais filhos? A vista «Comparação» mostra que as mães estrangeiras têm mais bebés do que o seu peso
entre as mulheres, em parte porque são mais jovens [N60, N61]. Isso não é o mesmo que ter mais filhos por mulher: não há
ISF oficial por nacionalidade [o que os dados não permitem dizer]. Mais mulheres trazem mais bebés, não mais filhos por
mulher [E3].

### Em resumo
- Nascem mais bebés: 87 764 em 2025, 4,9% mais do que em 2022, mas só 1,4% mais do que em 2019 [N5, N49, N45].
- Cada mulher teria menos filhos: o ISF desceu de 1,34 em 2022 para 1,27 em 2024 (1,30 em 2025, segundo o INE, via
  PORDATA). Até 2024, os bebés a mais vêm de haver mais mulheres em idade fértil, sobretudo estrangeiras [N12, N11, N46,
  N51].
- Para saber se se tem mais ou menos filhos, o número certo é o ISF, comparado dentro da mesma série: a revisão de junho
  de 2026 baixou o de 2023 de 1,44 para 1,32 sem mudar um nascimento. O porquê da descida fica fora destes dados [A2,
  N14].

Nota para o separador Método: «Que números usámos, porque comparamos a partir de 2022, como repartimos a variação dos
nascimentos e o que os dados não permitem dizer.»

### Fontes
A lista da secção 9 do dossier, com ligações e data de consulta (28 de novembro de 2026). Assinalar as fontes em segunda
mão ou arquivadas: INE, indicador 0008274 e Estimativas de População Residente 2024 (cópias da Wayback Machine); INE,
revisão de 22/06/2026 (via RTP); INE, Estatísticas Vitais 2025 (via DN/Lusa). As Estatísticas dos partos 2025 (N35) saíram do
texto na v4; só entram se o editor quiser a frase de volta. O Inquérito à Fecundidade não é usado no texto e sai da lista. A Renascença de 15/01/2026 e o DN/Lusa de
30/04/2026 são as fontes das citações da abertura (a Renascença parafraseada; a página não foi lida). A
Renascença de 22/04/2026 não é citada: sai da lista ou fica como contexto [EDITOR].

Nota final: «Dados consultados a 28 de novembro de 2026.» Segue-se o parágrafo sobre a autoria por IA e a revisão do
editor, como nas outras publicações.

---

## Separador Dados

Tabelas com separadores (`TablesTabs`), uma por CSV publicado:
1. **Nascimentos e ISF** — «Nados-vivos, taxa bruta de natalidade, índice sintético de fecundidade (Eurostat e INE),
   idade média da mãe ao nascimento e ao 1.º filho e mulheres de 15 a 49 anos, 1960–2025, com a base de população de cada
   ano (definitiva até 2020, transição em 2021, nova desde 2022). Os indicadores por mulher ou por habitante só se
   comparam dentro da mesma base. 2025: ISF do INE sem estado indicado; ainda sem idades médias nem ISF do Eurostat.»
   (`nascimentos-isf-1960-2025.csv`)
2. **ISF antes e depois da revisão** — «Índice sintético de fecundidade de 2021 a 2025: valor publicado antes da revisão
   das estimativas de população, valor revisto do INE, valor do Eurostat e o nosso cálculo. O valor de 2022 antes da
   revisão (1,43; uma publicação de 2023 dá 1,42) não foi confirmado numa publicação primária do INE. O 1,30 de 2021 do
   INE não é reprodutível com os dados do Eurostat.» (`isf-revisao-2021-2025.csv`) [PENDENTE N14]
3. **População antes e depois da revisão** — «População residente no fim de 2021, 2023 e 2024, antes e depois da revisão
   de 22 de junho de 2026.» (`populacao-revisao-2021-2024.csv`)
4. **De onde vem a variação dos nascimentos** — «Variação dos nascimentos entre dois anos, repartida em três efeitos:
   número de mulheres de 15 a 49 anos, estrutura etária e taxas de fecundidade por idade (método de Das Gupta). A coluna
   "mesma série" indica se os dois anos usam a mesma base de população; nas linhas que atravessam a quebra (2019→2024,
   2021→2024, 1990→2024), o efeito "mulheres" inclui mudança de método. Antes de 1990, os nascimentos são reconstruídos
   com as taxas por idade do Eurostat.» (`decomposicao-nascimentos.csv`)
5. **E se as taxas fossem outras** — «Nascimentos que teria havido com as mulheres de um ano e as taxas por idade de
   outro. Só as linhas com os dois anos na mesma base são comparáveis.» (`contrafactuais-nascimentos.csv`)
6. **Fecundidade por idade** — «Nascimentos por mil mulheres de cada idade, dos 15 aos 49 anos, em 1960, 1990, 2000,
   2013, 2019 e 2024. Sem gráfico no texto (a curva por idade saiu na v4).» (`taxas-fecundidade-idade.csv`)
7. **Nascimentos por nacionalidade da mãe** — «Nados-vivos por nacionalidade da mãe (2007–2024) e por país de nascimento
   da mãe (2010–2024; falta 2012). Nacionalidade e naturalidade são classificações diferentes.»
   (`nascimentos-nacionalidade-mae-2007-2024.csv`)
8. **Mulheres de 15 a 49 anos por nacionalidade** — «Mulheres de 15 a 49 anos a 1 de janeiro, portuguesas e estrangeiras
   (incluindo apátridas e nacionalidade desconhecida), 2011–2025. Quebra de série em 2022.»
   (`mulheres-15-49-nacionalidade-2011-2025.csv`)
9. **ISF nos países da UE** — «Índice sintético de fecundidade em 2024, por país da UE27. O agregado da UE27 de 2024
   ainda não está publicado.» (`isf-ue-2024.csv`)

Não publicar `isf-estimado-nacionalidade-mae-2013-2024.csv` (estimativa exploratória, R9; decisão do editor).

Downloads (`DownloadList`, nove): Nascimentos e índice sintético de fecundidade, 1960–2025 · ISF antes e depois da
revisão, 2021–2025 · População antes e depois da revisão · Decomposição da variação dos nascimentos · Nascimentos com
outras taxas (contrafactuais) · Taxas de fecundidade por idade · Nascimentos por nacionalidade e naturalidade da mãe,
2007–2024 · Mulheres de 15 a 49 anos por nacionalidade, 2011–2025 · ISF na UE27, 2024.

Texto: «Cada linha dos CSV tem a fonte indicada. Os valores de 2021 em diante dependem das novas estimativas de população
do INE. Dados consultados a 28 de novembro de 2026.»

---

## Separador Método — «Como fizemos isto»

- **Que números usámos.** Os nascimentos, o índice sintético de fecundidade (ISF), as idades médias da mãe, os
  nascimentos por idade e por nacionalidade da mãe e a população feminina por idade e nacionalidade publicados pelo
  Eurostat (que os recebe do INE), consultados a 28 de novembro de 2026, e o ISF publicado pelo INE, transcrito da
  PORDATA, que já inclui a revisão das estimativas de população de 22 de junho de 2026. No texto e nos gráficos usamos o
  ISF do INE; o do Eurostat difere até 0,02 em alguns anos (por exemplo, 3,16 contra 3,14 em 1960), por arredondamentos e
  pequenas diferenças de método. O portal do INE não respondeu na data de consulta; os valores do INE de antes da revisão
  vêm de cópias arquivadas das suas publicações.
- **O que é o ISF.** Para cada idade dos 15 aos 49 anos, dividem-se os nascimentos de mães dessa idade pelo número de
  mulheres dessa idade, e somam-se as 35 taxas. O resultado é o número de filhos que uma mulher teria se vivesse toda a
  vida fértil com as taxas desse ano. Não depende de quantas mulheres há nem das suas idades. É um indicador de período, um
  retrato de um ano, e não o número de filhos que uma geração acaba por ter.
- **A revisão de 22 de junho de 2026 e as três bases.** Nesse dia, o INE publicou as estimativas de população de 2025, feitas
  a partir de dados administrativos cruzados, e reviu 2021–2024 com o mesmo método. As estimativas até 2020 não foram
  revistas. Daí três bases: definitiva (até 2020), transição (2021) e nova (desde 2022). Comparamos indicadores por mulher
  ou por habitante só dentro da mesma base; por isso a comparação principal é de 2022 a 2025. A população do fim de 2024
  subiu 5,9% com a revisão; o ISF desceu: 2021 de 1,35 para 1,30; 2022 de 1,43 (ou 1,42) para 1,34; 2023 de 1,44 para
  1,32; 2024 de 1,40 para 1,27. Os nascimentos não foram revistos. O Eurostat mantém 1,35 em 2021 e marca quebra de série
  em 2022. O 1,30 do INE para 2021 não é reprodutível com os dados do Eurostat (o nosso cálculo dá 1,323), por isso não
  usamos 2021 como base de comparação. O valor de 2022 antes da revisão não foi confirmado numa publicação primária.
  [PENDENTE N14: retirar esta última frase se o portal do INE confirmar o valor.]
- **De onde vem a variação dos nascimentos.** Escrevemos os nascimentos de cada ano como mulheres de 15 a 49 anos ×
  estrutura etária × taxas de fecundidade por idade, e repartimos a variação entre dois anos pelos três fatores, idade a
  idade (método de Das Gupta, simétrico). Contámos os nascimentos de mães com menos de 15 anos nos 15 e os de mães com 50
  ou mais nos 49, e repartimos os de idade desconhecida. Antes de 1990 não há nascimentos por idade da mãe: reconstruímos
  os nascimentos como a soma de mulheres × taxas por idade do Eurostat (em 1960, 213 844 contra 213 895 observados). Os
  efeitos são uma conta, não causas; com outros métodos, a partilha muda umas centenas de nascimentos. O efeito «taxas»
  inclui o adiamento. Nos períodos que atravessam a quebra de série, o efeito «mulheres» inclui mudança de método: esses
  períodos só aparecem na tabela dos Dados.
- **Mulheres em idade fértil.** Mulheres de 15 a 49 anos a 1 de janeiro (Eurostat, demo_pjan e migr_pop1ctz); nos
  cálculos por ano, a média de 1 de janeiro desse ano e do seguinte. Estrangeiras = total menos as de nacionalidade
  portuguesa (inclui apátridas e nacionalidade desconhecida).
- **2025.** O Eurostat ainda não tem nascimentos por idade nem população por idade a 1 de janeiro de 2026. Por isso, as
  contas por idade acabam em 2024. Para 2025 só há os nascimentos, o ISF do INE (sem estado indicado) e as mulheres de 15
  a 49 anos a 1 de janeiro de 2025.
- **Nacionalidade e naturalidade.** «Mãe estrangeira» é a nacionalidade da mãe (26,2% dos nascimentos em 2024); «mãe
  nascida no estrangeiro» é o país de nascimento (33,0%). Muitas mães nascidas no estrangeiro são portuguesas. As
  naturalizações mudam a contagem por nacionalidade de um ano para o outro. Nem o INE nem o Eurostat publicam o ISF por
  nacionalidade ou por naturalidade; este artigo não calcula nem usa um ISF por nacionalidade. A vista «Comparação» do
  último gráfico é outra conta (ver a seguir).
- **Bebés e mulheres, por nacionalidade (vista «Comparação»).** A relação é a parte dos bebés com mãe de nacionalidade
  estrangeira a dividir pela parte das estrangeiras nas mulheres de 15 a 49 anos (média de 1 de janeiro desse ano e do
  seguinte). Não está ajustada à idade, e as estrangeiras concentram-se nas idades em que nascem mais bebés. O ajuste à
  idade é uma estimativa nossa: comparamos os bebés de mães estrangeiras com os que teriam nascido se essas mulheres
  tivessem as taxas de fecundidade das portuguesas, por grupos de 5 anos de idade (padronização indireta; menos de 15
  anos contam nos 15–19 e 50 ou mais nos 45–49), com os dados do Eurostat (demo_faczc e migr_pop1ctz). O resultado é
  sensível às naturalizações (uma mulher naturalizada passa a contar como portuguesa) e às estimativas da população
  estrangeira da série nova. Só se compara dentro de cada série; 2021 mistura as duas.
- **Adiamento.** Quando a idade da maternidade sobe, o ISF de cada ano fica abaixo da fecundidade final das gerações (o
  chamado efeito de calendário). Entre 1990 e 2015, a idade ao 1.º filho subiu cerca de 0,2 anos por ano. Desde 2020 está
  estável (30,2–30,4), por isso este efeito não explica a descida recente. Não calculámos um ISF ajustado ao calendário.
- **O que os dados não permitem dizer.** Porque é que as taxas desceram (nada aqui demonstra causas); se o ISF de 2025 é o
  início de uma recuperação; quanto da diferença entre o ISF de 2019 e o de 2025 é real; quantos filhos as gerações vão
  ter no fim da vida; quantos filhos têm, ao certo, as mulheres estrangeiras face às portuguesas (não há ISF por nacionalidade); que parte da revisão de 2026 são
  imigrantes; e se a queda dos nascimentos de mães portuguesas é menos fecundidade, menos mulheres portuguesas ou
  naturalizações.
- **Código.** O script `scripts/build-natalidade.py` descarrega os dados do Eurostat, faz as contas e escreve os CSV do
  separador Dados, com a fonte em cada linha.

---

## [FALTA]
Nenhum número em falta: todos os números do texto e dos gráficos estão no dossier (ver `mapa-numeros.md`). Pendentes de
confirmação no INE: N12 (ISF de 2025) e N14 (ISF de 2022 antes da revisão).

## Notas para o editor
1. **Estrutura v4.** Abertura → 1. nascimentos (número absoluto) → 2. ISF (por mulher) → 3. porque divergem → 4. a
   revisão → 5. as mães → Em resumo. Um gráfico por secção (V1 a V5) e duas perguntas (Q1 na secção 2, Q2 na 4).
2. **O que saiu face à v3:** a secção «Então, que número usar?» (passou a uma frase no Resumo) e a tabela T1; a curva por
   idade (antigo V4; a tabela fica nos Dados); as duas mães-tipo e a sala de cem mulheres (fio B); a frase da UE; a
   pergunta sobre a origem dos bebés a mais (antigo Q2); os partos de 2025 (28,8%, N35); a decomposição de 1960–1990 no
   seletor de V3 (fica nos Dados); as ressalvas repetidas no corpo, que ficam no Método; o histórico de correções das
   versões 1 a 3 (está nos relatórios `revisao-1.md` e `revisao-2.md`).
3. **Gráfico das duas séries.** V1 e V2 são agora dois gráficos separados (nascimentos; ISF), em vez de dois painéis
   num só, para cada secção ter o seu número. Se o editor quiser ver a divergência lado a lado, V1 e V2 podem partilhar o
   eixo de anos e ficar alinhados.
4. **Se o 1,30 de 2025 (N12) não se confirmar no INE.** Sai do subtítulo, do contador, da §2, de Q1, do Resumo e de V2 e
   V4. A tese assenta em 2022→2024 e não muda.
5. **Fio B.** Ficou só o que serve uma secção: o contrafactual (§3). Se o editor quiser mais ritmo, a sala de cem
   mulheres (N39) pode voltar à §3 numa frase.
6. **Imagem de abertura.** Proposta acima; pendente de aprovação.

## Mudanças na página para o implementador (v5, revisão 3)
1. **V1** — título: «Nascem quase 60% menos bebés do que em 1960, mas mais do que em 2021».
2. **Caixa «Outras fontes, outros números» (fim da §2)** — novo texto (acrescenta «acabam em 2023 e são anteriores à
   revisão do INE»; «A ONU refaz as contas…» passa a frase própria).
3. **§4, 2.º parágrafo** — «A conta aponta para que a revisão tenha acrescentado…».
4. **§4, parágrafo «A revisão quase apagou a recuperação»** — frase nova no fim: «A descida do ISF desde 2022 também
   assenta nestas estimativas novas: se o INE as voltar a rever, o valor muda.»
5. **§4, parágrafo «A lição»** — «a direito» → «diretamente».
6. **V5, vista «Percentagem»** — nome da linha: «Estrangeiras nas mulheres de 15 a 49 anos (a 1 de janeiro)».
7. **V5, vista «Comparação»** — nomes das linhas (com «(média do ano)»); rótulos só em pares dentro de cada série (2011 e
   2019; 2022 e 2024); nota nova em três frases; texto alternativo (`mothersRelationDescription`) novo.
8. **§5, último parágrafo** — frase ponte «A vista «Comparação» mostra… Isso não é o mesmo que ter mais filhos por mulher…».
9. **Separador Método** — bullet «Nacionalidade e naturalidade» (fim emendado); bullet novo «Bebés e mulheres, por
   nacionalidade (vista «Comparação»)»; «O que os dados não permitem dizer» com «ao certo… (não há ISF por
   nacionalidade)».

