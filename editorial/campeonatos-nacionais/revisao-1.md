# Revisão 1 (completa): campeonatos-nacionais

Revisor independente · 2026-12-16 · temas: desporto · rascunho v8 · página a correr em localhost:3001 (artigo, /dados, /metodo)

Não li `estado.md` nem `pauta.md`. Data de publicação assumida: 16 de dezembro de 2026 (a que está na página); «mais recente» = dados até 2025/26.

## 1. Veredito

**Publicar com correções.** O núcleo numérico está sólido: refiz de forma independente os campeões, as eras (nas cinco regras da régua), as séries, os 60 anos de tabelas cruzadas da RSSSF e os 32 anos de football-data, e tudo bate com o artigo e com os CSV. Os problemas estão à volta: uma estatística de fonte mal atribuída, uma série descrita de forma imprecisa, um título que adianta o achado e números escritos à mão no JSX.

**Correções bloqueantes: 4.**

1. **Título adianta o achado A1** (Veritasium e `references/titulos.md`). «O campeonato português já teve dono, e não foi sempre o mesmo» responde, em substância, à pergunta «quem mandou, e quando?» (houve donos, e rodaram) antes de a pergunta ser posta; a abertura do artigo desfaz precisamente esta ideia. **Decisão do editor**; proposta no ponto 5. Muda o título e, por arrasto, `championshipsPost.title`, o `<title>` dos separadores e a imagem de partilha.
2. **26,3% atribuído aos dez jogadores errados** (Amorim, painel da cobra, tabela «Chegadas» do separador Dados, `chegadas.csv`, gerador). O DN (13 mai. 2021) diz que os **dez** formados na Academia somaram **10 768 minutos nas 32 jornadas** (cerca de 34% dos minutos da equipa, a 31 680 minutos possíveis); os **26,3%** vêm de outra medida, a de um relatório do Observatório de Futebol: jogadores «com pelo menos três épocas no clube entre os 15 e os 21 anos». Juntar «dez jogadores» a «26,3%» é um valor com a definição trocada.
3. **«De 2016/17 a 2023/24 houve oito épocas sem dois títulos seguidos do mesmo clube»** é impreciso e contradiz a cobra: o Benfica ganhou 2016/17 pela quarta vez seguida (o «tetra» 2013/14–2016/17 está desenhado). Contado como o leitor lê, a série é de **sete** épocas, **2017/18 a 2023/24**, em que o campeão mudou todos os anos; continua a ser a mais longa (as seguintes têm seis: 1954/55–1959/60 e 1986/87–1991/92). A própria RTP diz «desde 2016/17», ou seja, que a última repetição foi em 2016/17.
4. **Números escritos à mão no JSX** (`page.tsx`): «70%» (linha 198), «de 1922 a 1938» (linha 176) e «10 anos» (linha 213). A regra do repositório pede que venham de `article-data.ts`/`lib/`. O «70%» está protegido por uma verificação em `claims`; os outros dois não. O separador Método também tem vários literais (1982, 2020, «5 em 10», «0, 1 e 3», «1934 a 1938», «1922–1938»); aí é recomendação, não bloqueio.

**Recomendações principais (não bloqueiam):** cortar a grossura da cobra e o parágrafo que a explica; reduzir ou tirar as chegadas do artigo (a seleção «só entram as que subiram» torna a leitura causal quase inevitável); passar o achado das 5 épocas de 1954–59 para o gráfico ou cortá-lo; dizer na secção 3 que a medida só conta vitórias e que os empates variaram muito.

**Vi os gráficos desenhados:** capturas no Chrome a 1100 px e a 390 px (cobra completa e com a barra; régua a 6, 7 e 8; gráfico dos três grandes) e abri os painéis de Amorim e Jesus. Não testei leitor de ecrã nem o teclado de ponta a ponta.

`count-words.py`: 796 palavras (limite 1800). `npm test`: 294 testes a passar. Texto da página igual ao do `rascunho.md` (comparei parágrafo a parágrafo). A ilustração `cobra.svg` tem 92 troços, pela ordem e cores certas dos campeões.

## 2. Verificação de factos

Estados: ✅ verificado · ⚠️ impreciso · 🚩 fora do dossier · ❓ não verificável. «Refiz» = recalculei a partir da fonte primária com código meu (em `/private/tmp/claude-501/s/422020504206/scratchpad/revisao/`), sem usar o gerador.

| Nº | ID | Afirmação | Estado | Valor correto ou nota | Fonte |
|---|---|---|---|---|---|
| C1 | N1 | 92 campeonatos, 1934/35–2025/26 | ✅ | A RSSSF titula «Number of League Championships (92; since 1934/35)», embora marque 1934–38 como «unofficial»; o artigo di-lo no Método. zerozero lista 2025/26 como #31 do FC Porto | RSSSF, lista de campeões (atual. 9 ago. 2026); zerozero, vencedores; 16 dez. 2026 |
| C2 | N7, N2–N4 | 90 dos 92 para os três grandes (38+31+21) | ✅ | Liga Portugal confirma 38 para o Benfica | RSSSF; ligaportugal.pt/equipa/278 |
| C3 | N5, N6 | Belenenses 1945/46; Boavista 2000/01 | ✅ | | RSSSF |
| C4 | N8 | Sporting, 8 em 11, 1943/44–1953/54 | ✅ | Refiz | RSSSF |
| C5 | N9 | Benfica, 14 em 18, 1959/60–1976/77; os outros 4 do Sporting | ✅ | Refiz (1961/62, 1965/66, 1969/70, 1973/74) | RSSSF |
| C6 | N10, N82 | FC Porto, 20 em 29, 1984/85–2012/13; sem o 2.º passo, 1987/88 com 18 em 26 | ✅ | Refiz os dois passos; 18/26 = 69,2% e 20/29 = 69,0% arredondam ambos a 69%. Ver rigor R1 | RSSSF |
| C7 | N11 | três eras = 58 de 92 épocas | ✅ | 11+18+29 | |
| C8 | N20 | 11 sequências de 3+ títulos; 5 seguidos só o FC Porto, 1994/95–1998/99 | ✅ | Refiz: 7 tri, 3 tetra, 1 penta | RSSSF |
| C9 | N78, N79 | grossura: 4 em 1943/44; Benfica 6 em 1940/41 (sem dono) | ✅ | Refiz (janela 5 antes, a própria, 4 depois) | RSSSF |
| C10 | N29, N15 | 1954/55–1958/59: em 4 de 5 épocas campeão com os mesmos pontos do 2.º; na outra, mais 1 | ✅ | RSSSF: 39–39, 43–43, 41–40, 43–43, 41–41 | RSSSF, classificações de cada época |
| C11 | N17 | desde 2013/14: Benfica 6, FC Porto 4, Sporting 3; 13 épocas; o mais longo sem dono | ✅ | Os outros: 9, 7 e 5 épocas | RSSSF |
| C12 | N19 | «2016/17 a 2023/24: oito épocas sem dois títulos seguidos» | ⚠️ | Ver bloqueante 3: são sete (2017/18–2023/24) | RSSSF; RTP, 5 mai. 2024 |
| C13 | — | «Acabou em 2024/25, quando o Sporting voltou a ganhar» | ✅ | | RSSSF |
| C14 | N21–N23, N85 | régua: com 5 a 8, Benfica 1959/60–1976/77 e FC Porto 1989/90–1998/99 e 2002/03–2012/13 em todas | ✅ | Refiz as eras com 5, 6, 7, 8 e 9 em 10; com 5, o FC Porto vai até 2021/22 (contém o miolo) | RSSSF |
| C15 | N85, N23 | Com 8, o Sporting fica sem era; com 9, ninguém (máximo 8) | ✅ | Máximo em 10 épocas: Benfica 8 (1963/64–1972/73) e FC Porto 8 (1989/90–1998/99) | RSSSF |
| C16 | N21 | Com 6, Benfica 2009/10–2022/23, começa dentro da era do FC Porto | ✅ | 7 em 14; as janelas 2009/10–18/19 e 2013/14–22/23 têm 6 | RSSSF |
| C17 | N28, E2 | Campeonato de Portugal 1922–1938; Sporting reclama; eras iguais | ✅ | Refiz com a Taça somada até 1933/34 e com a Taça em vez das ligas de 1934–38: as três eras mantêm-se. O Sporting reclama 1922/23, 1933/34, 1935/36 e 1937/38 | Lusa, 29 jun. 2022; RSSSF |
| C18 | N86–N91 | 67,7% a 73,1% nos períodos de 1943/44 a 2012/13; 78,7% desde 2013/14; 77,7% no 1.º | ✅ | Refiz de ponta a ponta: 60 épocas RSSSF (tabelas cruzadas) e 32 de football-data, jogo a jogo; 0 diferenças face ao CSV | RSSSF (Teixeira); football-data.co.uk |
| C19 | N93 | 81,8% em 1962/63 (mais alta de 1943/44–2012/13) | ✅ | 54 vitórias em 66 jogos | RSSSF 1962/63 |
| C20 | N95 | Belenenses nos três primeiros em 5 das 9 épocas (1934/35–1942/43); 83,3% sem ele (220/264) | ✅ | Épocas: 1936/37, 1939/40, 1940/41, 1941/42, 1942/43 | RSSSF |
| C21 | N92 | 69,1% (3680/5328) de 1943/44 a 2012/13 | ✅ | 69,07% | |
| C22 | N94 | Método: máx. 72,9% em 10 épocas seguidas (1976/77–1985/86) e 78,8% nas últimas 10; 4 de 70 épocas acima do atual | ✅ | | |
| C23 | secção 6 | 10 anos em 1960 → 14 em 18; em 1985 → 20 em 29 | ✅ | Conta derivada de N9/N10; sem personagem | |
| C24 | N77 | 8 a 20 clubes | ✅ | Valores 8, 10, 12, 14, 16, 18, 20 | RSSSF; football-data |
| C25 | — | Dados: 1944/45, Sporting e Belenenses com 27 pontos; 1986/87 com 3 de avanço (RSSSF lista 2); 2007/08, 20 pontos de avanço | ✅ | Classificações: 1986/87 49–46; 2007/08 69 (com −6) contra 55, devolvidos pelo Conselho de Justiça da FPF a 5 jul. 2017 | RSSSF; Lusa, 15 fev. 2025 |
| C26 | N51 | Amorim: «dez jogadores lá formados … com 26,3% dos minutos da equipa até à 32.ª jornada» | ⚠️ | Ver bloqueante 2 | DN, 13 mai. 2021 |
| C27 | F13 | Ribeiro Ferreira: eleito 19 jan. 1946; estatutos, Stadium, sede, filiais, fundos para novo estádio | ✅ | | A Bola, 10 nov. 2023; Observador, 9 mar. 2026 |
| C28 | F17 | Bogalho 15 mar. 1952–30 mar. 1957; Estádio da Luz a 1 dez. 1954; Lar do Jogador | ✅ | | slbenfica.pt |
| C29 | F20 | Guttmann: 1959/60 a 1962, dispensou 20 jogadores para dar lugar a jovens do clube | ✅ | | FIFA (em francês) |
| C30 | F26 | Pinto da Costa: eleito 17 abr. 1982, saiu a 7 mai. 2024 | ✅ | | Lusa, 15 fev. 2025 |
| C31 | F28 | Vieira: eleito 31 out. 2003, demissão a 15 jul. 2021 | ✅ | | RR e DN, 15 jul. 2021 |
| C32 | F40 | Academia, 10 jogadores, 10 768 minutos | ✅ (o valor certo) | Ver C26 | DN, 13 mai. 2021 |
| C33 | — | Método: «Jesus voltou ao Benfica em 2020» | 🚩 | Verdadeiro (regresso em julho de 2020), mas não está no dossier; juntar ao dossier com fonte (F35 ou F30) | — |
| C34 | N2–N6 | Liga Portugal, zerozero e A Bola iguais à RSSSF | ✅ (zerozero e Liga Portugal) | Abri o zerozero (campeões e numeração #19 a #31 iguais) e o Benfica na Liga Portugal. FPF por confirmar, como o dossier diz | |
| C35 | — | Outras datas e mudanças documentadas (Glória 24 jun. 1954, Pedroto, Jesus 15 jun. 2009, Amorim 5 mar. 2020 e 10 nov. 2024, Varandas, Seixal, Olival, Dragão) | ❓ | Não reabri estas fontes; estão no dossier com ligação e qualidade da fonte. Pedroto, Glória e Seixal têm o grau «média» no dossier | |

**Fora do dossier (🚩):** só C33. Tudo o resto do artigo e dos painéis está no dossier.

## 3. Rigor

- **R1. A regra do segundo passo é posterior aos dados, e muda o início da era do FC Porto em 3 épocas.** O artigo di-lo duas vezes («nasceu do caso do FC Porto», «sem ele, começaria em 1987/88») e o Método mostra que, com uma casa decimal, o passo já não alargava. Está divulgado, por isso não bloqueio; mas a frase «Houve três donos» e o «FC Porto 20 em 29» do resumo ficam apoiados numa fronteira que um arredondamento decide. Recomendo manter o aviso, com a data 1987/88 já no corpo (está).
- **R2. «Não: a distância aumentou» mede só vitórias.** Os empates foram 21,1% dos jogos na era do FC Porto e 13,5% desde 2013/14; as derrotas, 11,2% e 7,9% (o mínimo de todos os períodos). Com os empates a valer meio, o período atual (85%) continua à frente, mas o 1.º (83%) e o de 1977/78–1983/84 (82%) ficam perto. A conclusão aguenta-se (período, décadas, janelas de 10 épocas), mas «anda sempre à volta dos 70%» é em parte um efeito de ligas com mais empates. Sugestão: uma frase na secção 3 (ou no Método) com as derrotas, que já estão no CSV.
- **R3. O salto começa em 2014/15, não em 2013/14.** O primeiro ano do «período atual» tem 73,1% (dentro da banda dos 70%) e o campeonato passou de 16 para 18 clubes nesse ano. O dossier sabe-o (secção 5, «Períodos do fosso»); o Método não. Sugestão: uma frase no Método.
- **R4. As chegadas lêem-se como causa apesar dos avisos.** Só entram as que subiram (o dossier A4 di-lo), uma é exceção sem mudança documentada, a etiqueta visível («3 títulos + 2 após sair») não mostra a base de comparação (só o painel mostra as «10 épocas antes») e cinco das onze são anteriores à era do clube. O texto avisa «mostram a ordem das coisas, não a causa», e isso é honesto; mas o gráfico que responde a «quem mandou, e quando?» não precisa das setas. Recomendação forte: tirar as setas do artigo e manter a tabela «Chegadas» no separador Dados; ou, no mínimo, pôr na etiqueta visível «antes: X em 10».
- **R5. A grossura é uma segunda codificação que cria um problema que depois o texto tem de explicar.** Cor = campeão, letra = campeão, sombra = era, grossura = títulos à volta, setas, blocos tri/tetra/penta. A grossura contradiz as fronteiras das eras em alguns pontos (1940/41 e o início da era do Sporting), e o parágrafo «pode enganar» existe só por isso. Recomendação: retirar a grossura (e o parágrafo, a nota da legenda e o ponto do Método). Poupa cerca de 110 palavras entre texto, legenda e Método e uma conta que o leitor não pediu.
- **R6. O achado das 5 épocas de 1954/55–1958/59 (A3) está só em texto.** «Os gráficos primeiro»: o painel da barra mostra o avanço de cada época, mas o parágrafo não tem gráfico próprio. Ou se corta (50 palavras) ou se marca essas cinco épocas na cobra. Nas outras eras sem dono os avanços também são pequenos (média de 1,7 e 2,0 pontos, contra 5,2 na era do Benfica e 4,5 na do Sporting), por isso a frase podia generalizar-se em vez de falar só de uma.
- **R7. Séries sem repetição (bloqueante 3).** Corrigir também `longestWithoutRepeat` (a função inclui a primeira época da série mesmo que seja uma repetição) e N19/A2 no dossier.
- **R8. «Manda sempre» na secção 2** é correto, mas com 5 em 10 o Benfica e o FC Porto «mandam» ao mesmo tempo em 1989/90–1990/91. Não muda a frase; a régua mostra-o.
- **R9. Sem revisões de causalidade no texto.** O artigo evita causas e di-lo («Porque é que a distância aumentou, não investigámos»). Bem.
- **R10. Gráficos:** eixo 0–100% no gráfico dos três grandes, eixos e títulos verdadeiros. A cobra mostra uma época por troço, igual. A régua mostra as cinco regras, incluindo as que apagam a do Sporting. Cor e nome/letra em todos; nome acessível e descrição existem. Nenhum gráfico escondido atrás de botão.
- **R11. Régua:** com 5 e com 6 a frase de resumo é a mesma («O Benfica passa a ter mais duas eras, a última até 2022/23») e só a lista muda. Pequeno: dizer também que a era do Sporting começa em 1940/41 e a do FC Porto vai até 2021/22 com 5.

## 4. Revisão linguística

**Ortografia/AO90:** sem erros. «traçámos», «ficámos», «contámos» corretos (pretérito). Datas em minúsculas.

**Brasileirismos:** nenhum.

**Números e unidades:** vírgula decimal e «%» corretos; «mil milhões» não aparece. Mistura de algarismos e extenso («Sete em dez» no início de frase, «7 títulos em 10 épocas» noutros sítios): aceitável. «p.p.» não é usado.

**Gramática e clareza:**
- «com 9, ficam todos» é ambíguo (todos mantêm a era?): **«com 9, ficam todos sem era»**.
- «Os blocos sem cortes mostram ciclos mais curtos»: «blocos sem cortes» não se percebe sem ver o gráfico. Melhor: «Os troços ligados, com «tri», «tetra» ou «penta», são sequências de títulos seguidos do mesmo clube: houve 11, e cinco seguidos só o FC Porto, de 1994/95 a 1998/99.» Define-se assim «tri/tetra/penta» no corpo, e não só na legenda.
- «Nesta cobra, cada troço é uma época, com a cor e a letra do campeão» repete quase palavra por palavra a descrição do gráfico.
- «uma regra nossa; com outra, as fronteiras mudam, tal como o «sem dono» de hoje» (legenda): frase longa.
- Painel de Amorim: «No clube: lançou jovens…» com «No clube» seguido de minúscula; funciona, mas o rótulo lê-se melhor com dois pontos e frase completa.
- Formulação «Quem fez 10 anos em 1960 viu…»: correta, sem personagem inventada; não precisa de «fictício» porque é uma condição genérica.

**Versão do fluxo:** `byline.workflow` está a `'5.0'`; `workflow.ts` e a skill `artigo-e2e` estão em `5.1`. Confirmar com o editor qual estava em vigor na etapa 0 (não li o `estado.md`).

## 5. Legibilidade

As cinco mudanças que mais valem:

1. **Título (bloqueante 1).** Antes: «O campeonato português já teve dono, e não foi sempre o mesmo». Depois (facto + pergunta, 12 palavras, sem A1; é a ideia da abertura): **«Três clubes ganharam 90 dos 92 campeonatos. Mandaram todos ao mesmo tempo?»** (90 e 92 são N7 e N1). Alternativa de pergunta direta, se o editor quiser: «Benfica, FC Porto e Sporting: quem mandou em cada época?». O subtítulo atual («Os 92 campeonatos…: quem mandou e quando») não responde, fica.
2. **Cortar a grossura e o seu parágrafo** (R5). Antes: «A grossura da cobra é outra conta, e pode enganar: a era do Sporting começa fina, com 4 títulos nas 10 épocas à volta, e em 1940/41, ainda sem dono, o Benfica tinha 6.» Depois: sai. Sai também «e o corpo engorda quando um clube ganha muito à volta dela» no parágrafo da pergunta.
3. **Tirar as setas do artigo** (R4), ou pelo menos não dizer «quase todos ligados a uma mudança no clube». Se ficarem, a etiqueta visível passa a «Pedroto · 2 + 2 após sair · antes: 0 em 10».
4. **Explicar «tri/tetra/penta» no corpo e tirar a repetição da descrição do gráfico** (ponto linguístico acima).
5. **Secção 3: dizer a medida em palavras e o contexto numa frase só.** Antes: «Não: a distância aumentou. De 1943/44 a 2012/13, com ou sem dono, andou sempre à volta dos 70%…» Depois: «Não: a distância aumentou. Só contamos vitórias; as derrotas dos três grandes também desceram, para 7,9% (antes, entre 8% e 16%).» — [REVISOR: verificar com `tres-grandes-por-periodo.csv`: derrotas por período: 11,9; 16,4; 11,8; 12,8; 8,4; 11,2; 7,9; o mínimo antes de 2013/14 é 8,4% (1977/78–1983/84), pelo que a frase a usar é «a mais baixa de todos os períodos».]

**Veritasium:** o título adianta (bloqueante 1). Nada mais responde antes da pergunta: a secção 1 apresenta a intuição, o contador (que parece dar-lhe razão), a pergunta e logo a seguir o gráfico, sempre visível; sem palpites nem botões que escondam. As perguntas das secções 2 e 3 vêm antes dos gráficos. O método só aparece depois do primeiro gráfico. O fim responde à pergunta do início.

**Fio B:** sem personagens; a comparação por gerações é um caso concreto dos dados.

**Extensão:** 796 palavras, folga grande, por isso os cortes acima são por clareza, não por limite.

## 6. Texto revisto

Só marquei com **[REVISOR]** o que muda factos, números ou sentido; as alterações de língua estão aplicadas. Os cortes recomendados (R4, R5, R6) **não** estão aplicados: são decisão do editor.

**Título:** Três clubes ganharam 90 dos 92 campeonatos. Mandaram todos ao mesmo tempo? **[REVISOR: proposta; o atual dá o achado A1. Alternativas do rascunho mantêm-se válidas.]**

**Subtítulo:** Os 92 campeonatos de futebol desde 1934/35, época a época: quem mandou e quando.

### 1. Quem mandou, e quando?

É fácil pensar que Benfica, FC Porto e Sporting sempre repartiram os campeonatos entre si. A contagem parece dar razão à ideia.

[HeroCounter: 90 — dos 92 campeonatos nacionais foram para um dos três grandes. Os outros dois foram do Belenenses (1945/46) e do Boavista (2000/01).]

Mas repartir pode querer dizer duas coisas: alternar todos os anos ou mandar à vez. Nesta cobra, cada troço é uma época, com a cor e a letra do campeão. Quem mandou, e quando?

[G1: cobra]

Houve três donos, um de cada vez. O **Sporting** ganhou 8 dos 11 campeonatos de 1943/44 a 1953/54. O **Benfica** ganhou 14 dos 18 de 1959/60 a 1976/77, e os outros quatro foram todos do Sporting. O **FC Porto** ganhou 20 dos 29 de 1984/85 a 2012/13. Juntas, as três eras ocupam 58 das 92 épocas.

O que é uma era? Aqui, pelo menos 7 títulos em 10 épocas seguidas. Depois, a era alarga-se a títulos vizinhos do mesmo clube, se a percentagem de campeonatos ganhos, arredondada, não baixar. Este segundo passo nasceu do caso do FC Porto e só muda essa era: sem ele, começaria em 1987/88, com 18 em 26. A regra é escolha nossa, e as fronteiras das eras dependem dela.

Os troços ligados, com «tri», «tetra» ou «penta», são sequências de títulos seguidos do mesmo clube: por 11 vezes, um clube ganhou três ou mais campeonatos seguidos. Cinco seguidos, só o FC Porto, de 1994/95 a 1998/99.

[Parágrafo da grossura: recomendado cortar (R5).]

As setas marcam a chegada de presidentes e treinadores, quase todos ligados a uma mudança no clube: um estádio, um centro de estágio, uma equipa técnica diferente. Só marcámos chegadas depois das quais o clube ganhou mais vezes: mostram a ordem das coisas, não a causa. [REVISOR: recomendado cortar as setas (R4).]

Fora das eras, não há dono. Entre a era do Sporting e a do Benfica, de 1954/55 a 1958/59, quase tudo se decidiu no limite: em quatro das cinco épocas, o campeão acabou com os mesmos pontos do segundo; na outra, teve mais um. [REVISOR: achado só em texto (R6); cortar ou marcar na cobra.]

E agora? Pela mesma regra, ninguém manda desde 2013/14: o Benfica ganhou 6 campeonatos, o FC Porto 4 e o Sporting 3. São 13 épocas, o período sem dono mais longo dos 92 campeonatos, e continua em aberto. **De 2017/18 a 2023/24, o campeão mudou sete anos seguidos, a série mais longa de sempre.** **[REVISOR: era «De 2016/17 a 2023/24 houve oito épocas sem dois títulos seguidos do mesmo clube»; em 2016/17 o Benfica ganhou pela quarta vez seguida. Sete mudanças de campeão, 2017/18 a 2023/24; as séries seguintes têm seis. Corrigir também `figures.unrepeated`, `longestWithoutRepeat` e N19/A2.]** Acabou em 2024/25, quando o Sporting, campeão em 2023/24, voltou a ganhar.

### 2. E se a regra fosse outra?

Sete em dez é uma linha que nós traçámos. Se a mudares, as eras continuam lá?

[G2: régua]

O miolo de duas eras resiste. Com 5 a 8 títulos, o Benfica manda sempre de 1959/60 a 1976/77, e o FC Porto de 1989/90 a 1998/99 e de 2002/03 a 2012/13.

O resto depende da regra. Com 8, o Sporting fica sem era; com 9, ficam todos sem era, porque nunca um clube ganhou tanto em 10 épocas. E «ninguém manda desde 2013/14» deixa de ser verdade com uma regra mais larga: com 6, o Benfica teria uma era de 2009/10 a 2022/23, que começa ainda dentro da do FC Porto. Já somar o Campeonato de Portugal, a prova a eliminar de 1922 a 1938, como o [Sporting reclama](https://www.noticiasaominuto.com/desporto/2025288/ag-da-fpf-rejeita-recontagem-dos-titulos-de-campeao-nacional), não mudaria nenhuma das nossas três eras.

### 3. Sem dono, os outros clubes estão mais perto?

Se nenhum dos três grandes manda, talvez os outros clubes se tenham aproximado. Que parte dos jogos contra eles ganham os três grandes?

[G3: três grandes contra os outros]

Não: a distância aumentou. De 1943/44 a 2012/13, com ou sem dono, andou sempre à volta dos 70%: entre 67,7% e 73,1%, conforme o período. Desde 2013/14, os três grandes ganham 78,7% desses jogos. **[REVISOR: acrescentar que só contamos vitórias e que as derrotas dos três grandes também são as mais baixas de todos os períodos (7,9%); o salto começa em 2014/15, com 2013/14 ainda a 73,1%. Ver R2 e R3.]** Uma época solta pode enganar: já em 1962/63 tinham ganho 81,8%. Num período inteiro, só os primeiros campeonatos ficam perto, com 77,7%.

Mas esses tinham só 8 a 12 clubes, e os três ainda não estavam tão à parte: o Belenenses, que aqui conta como um dos outros, acabou nos três primeiros em 5 das 9 épocas. Hoje, o título troca de mãos, mas só entre os mesmos três. Porque é que a distância aumentou, não investigámos.

### 4. Então, quem mandou?

A resposta que te vem à cabeça pode depender da idade. Quem fez 10 anos em 1960 viu o Benfica ganhar 14 campeonatos em 18. Quem os fez em 1985 viu o FC Porto ganhar 20 em 29. Os dois têm razão, cada um no seu tempo.

**Em resumo**

- **Três eras, uma de cada vez:** Sporting (1943/44 a 1953/54), Benfica (1959/60 a 1976/77) e FC Porto (1984/85 a 2012/13).
- **Agora, ninguém:** desde 2013/14, nenhum clube ganhou 7 campeonatos em 10 épocas seguidas. Com uma regra mais larga, a resposta seria outra.
- **Os outros não se aproximaram:** desde 2013/14, os três grandes ganharam 78,7% dos jogos contra os outros clubes. De 1943/44 a 2012/13, tinham ganho 69,1%.

### Painel de Amorim (cobra) e tabela «Chegadas» (Dados)

Antes: «Lançou jovens da Academia: dez jogadores lá formados foram campeões em 2020/21, com 26,3% dos minutos da equipa até à 32.ª jornada.»

Depois: **«Lançou jovens da Academia: dez jogadores lá formados, campeões em 2020/21, somaram 10 768 minutos nas 32 primeiras jornadas.»** **[REVISOR: o 26,3% é do Observatório de Futebol e mede jogadores com pelo menos três épocas no clube entre os 15 e os 21 anos, não os dez. Usar só um dos dois e dizer a definição. Mudar no gerador (`scripts/build-campeonatos-nacionais.py`, linha 140), no dossier (N51) e no mapa, e voltar a correr o gerador.]**

## 7. Correções ao dossier

1. **N51:** «26,3% dos minutos do Sporting campeão jogada por dez jogadores formados na Academia» está errado. Os dez jogadores somaram 10 768 minutos nas 32 jornadas (DN, 13 mai. 2021); os 26,3% são de um relatório do Observatório de Futebol e referem-se a jogadores com pelo menos três épocas no clube entre os 15 e os 21 anos. Corrigir valor, definição e a coluna «Mudança documentada» de Amorim.
2. **N19 / A2:** «De 2016/17 a 2023/24, nenhum campeão repetiu na época seguinte» e «série de 8» ficam melhor como «sete anos seguidos em que o campeão mudou, de 2017/18 a 2023/24» (as segundas séries têm seis). A mesma ideia: `longestWithoutRepeat` em `lib/campeonatos/campeonatos.ts` conta a primeira época, que pode ser uma repetição.
3. **Acrescentar:** Jorge Jesus voltou ao Benfica em 2020 (usado no Método, sem ID nem fonte).
4. **Secção 5, «Pontos de 2007/08»:** a restituição é de 5 jul. 2017 pelo Conselho de Justiça da FPF (Lusa, F26); no dossier diz «devolvidos a 5 de julho de 2017», o que bate. Só uma nota: outras peças datam a absolvição a meados de julho; manter a data da Lusa.
5. **Mapa de números:** a linha «G2, régua» ainda diz «eras com 6, 7 e 8 títulos»; a régua tem 5, 6, 7, 8 e 9. Acrescentar o «Jesus voltou em 2020» (item 3) e os três literais do `page.tsx` quando passarem para `article-data.ts`.

## 8. Fontes consultadas (acesso a 16 de dezembro de 2026)

- RSSSF, Paulo Claro, [lista de campeões](https://www.rsssf.org/tablesp/portchamp.html) (atualizada a 9 ago. 2026) e classificações de [1944/45](https://www.rsssf.org/tablesp/porthist194445.html), [1954/55 a 1958/59](https://www.rsssf.org/tablesp/porthist195455.html), [1986/87](https://www.rsssf.org/tablesp/porthist198687.html) e [2007/08](https://www.rsssf.org/tablesp/port08.html).
- RSSSF, Jorge Miguel Teixeira, tabelas cruzadas de 1934/35 a 1993/94 (uma página por época, `porthist<ano><ano>.html`), recalculadas por mim.
- football-data.co.uk, [ficheiros P1.csv](https://www.football-data.co.uk/portugalm.php) de 1994/95 a 2025/26, recalculados por mim.
- zerozero, [vencedores](https://www.zerozero.pt/competicao/liga-portuguesa/3/vencedores).
- Liga Portugal, [palmarés do Benfica](https://www.ligaportugal.pt/equipa/278/sl-benfica).
- Lusa/Notícias ao Minuto, [AG da FPF rejeita a recontagem](https://www.noticiasaominuto.com/desporto/2025288/ag-da-fpf-rejeita-recontagem-dos-titulos-de-campeao-nacional), 29 jun. 2022.
- Lusa/Notícias ao Minuto, [marcos de Pinto da Costa](https://www.noticiasaominuto.com/desporto/2729011/marcos-historicos-de-pinto-da-costa-na-presidencia-do-fc-porto), 15 fev. 2025.
- DN, [campeões da formação e dos minutos jogados](https://www.dn.pt/arquivo/diario-de-noticias/campeoes-da-formacao-e-dos-minutos-jogados-13714536.html), 13 mai. 2021.
- RTP, [oito campeões em oito anos](https://www.rtp.pt/noticias/sporting/sporting-campeao-oito-campeoes-em-oito-anos-e-alternancia-inedita-na-i-liga_d1569396), 5 mai. 2024.
- A Bola, [7-2 do Benfica pôs Cândido no Sporting](https://www.abola.pt/futebol/noticias/7-2-do-benfica-pos-candido-no-sporting-de-graca-2023111009511927889), 10 nov. 2023.
- Observador, [os 43 presidentes do Sporting](https://observador.pt/especiais/militares-medicos-advogados-empresarios-o-politico-que-renunciou-no-dia-seguinte-quem-sao-e-o-que-fizeram-os-43-presidentes-do-sporting/), 9 mar. 2026 (primeiros 100 000 caracteres).
- SL Benfica, [Bogalho](https://www.slbenfica.pt/en-us/instituicao/clube/historia/presidentes/joaquim-bogalho).
- FIFA, [Guttmann](https://inside.fifa.com/fr/news/guttmann-gagne-tout-et-ne-pardonne-rien-2823715) (em francês).
- RR, [Benfica confirma demissão de Vieira](https://rr.pt/bola-branca/noticia/benfica/2021/07/15/benfica-confirma-demissao-de-luis-filipe-vieira/246356/), 15 jul. 2021 (via pesquisa); DN, [demissão de Vieira](https://www.dn.pt/desporto/benfica-vieira-prepara-se-para-renunciar-a-direcao-do-clube-e-da-sad-13943381.html).
- A Bola e Observador sobre a tomada de posse de Villas-Boas a 7 mai. 2024 (via pesquisa).

**Não reverifiquei:** FPF (bloqueia pedidos automáticos), Público, Record, Maisfutebol, UEFA, ECO, Sábado e as restantes fontes das chegadas (datas de Glória, Pedroto, Jesus, Amorim, Varandas); as páginas do Liga Portugal do FC Porto e do Sporting; as tabelas cruzadas RSSSF de 1994/95–2004/05 (coberto pelo football-data, que bate com o CSV em todas as 32 épocas).
