# Revisão 2 (parcial): campeonatos-nacionais

Revisor independente · 2026-12-16 · tema: desporto · rascunho v9 · página a correr em localhost:3001 (artigo, /dados, /metodo)

Não li `estado.md` nem `pauta.md`. Data de publicação assumida: 16 de dezembro de 2026; «mais recente» = dados até 2025/26.

## 1. Veredito

**Publicar com correções.** As seis mudanças pedidas estão certas: refiz as contas a partir das fontes primárias e bateram todas (sete mudanças de campeão seguidas, 10 768 minutos, 7,9% de derrotas, 73,1% em 2013/14). Rascunho, página, dossier, CSV, gerador e Método dizem o mesmo nas partes que mudaram. Não encontrei nenhum erro novo.

**Correções bloqueantes: 1, e é a da revisão anterior que continua por resolver.**

1. **O título continua a adiantar o achado A1** (bloqueante 1 da revisão 1). Rascunho, `championshipsPost.title` e `<title>` da página dizem ainda «O campeonato português já teve dono, e não foi sempre o mesmo». Era decisão do editor e não consta das seis mudanças. Proposta da revisão 1 mantém-se: «Três clubes ganharam 90 dos 92 campeonatos. Mandaram todos ao mesmo tempo?» (N7, N1). Se o editor decidir manter o título, não vejo mais nada que bloqueie.

**Das quatro correções bloqueantes da revisão 1:** a 2 (26,3% atribuído aos dez jogadores) e a 3 (série de oito épocas) estão **resolvidas**; a 4 (números escritos à mão no JSX) está **resolvida** em `page.tsx` (os três literais passaram para `article-data.ts`; o Método ainda tem literais, que na revisão 1 eram recomendação); a 1 (título) está **por resolver**.

**Recomendações novas (não bloqueiam):** ponto 3.

**O que vi:** `git diff HEAD~1 HEAD` completo (código, dados, dossier, mapa, rascunho; fora `estado.md` e `revisao-1.md`); a página a correr (HTML do artigo, de /dados e de /metodo) e comparei o texto do rascunho com o da página e do Método, frase a frase (iguais); abri o painel de Ruben Amorim no Chrome (texto lido, não captura); revi o desenho da cobra da revisão anterior para os rótulos «tri/tetra/penta» (o código do gráfico não mudou). `npm test`: 295 testes a passar (eram 294); `npm run typecheck`: sem erros; `count-words.py`: 811 palavras (limite 1800).

**O que ficou de fora:** tudo o que não mudou (campeões, eras, régua, painéis das outras chegadas, linguística do resto), que verifiquei na revisão 1. Não reexecutei o gerador (escreve no repositório): confirmei por diferença que a única alteração em `chegadas.csv` e em `championships-data.ts` é a frase de Amorim, igual à do gerador. Não testei leitor de ecrã nem o teclado.

## 2. Verificação de factos (só o que mudou)

«Refiz» = recalculei com código meu, em `/private/tmp/claude-501/s/422020504206/scratchpad/revisao2/`, sem usar o gerador.

| Nº | ID | Afirmação | Estado | Valor correto ou nota | Fonte |
|---|---|---|---|---|---|
| C1 | N19, A2 | «De 2017/18 a 2023/24, o campeão mudou sete épocas seguidas, a série mais longa de sempre» | ✅ | Refiz com a lista da RSSSF (92 campeões): séries de épocas em que o campeão difere do da época anterior: 2017/18–2023/24 = 7; 1954/55–1959/60 = 6; 1986/87–1991/92 = 6; 1943/44–1946/47 = 4. 2016/17 não entra: o Benfica ganhou o 4.º seguido. Ver rigor R1 sobre a convenção da RTP | RSSSF, lista de campeões (atual. 9 ago. 2026); 16 dez. 2026 |
| C2 | N19 | «Acabou em 2024/25, quando o Sporting, campeão em 2023/24, voltou a ganhar» | ✅ | 2023/24 e 2024/25: Sporting | RSSSF |
| C3 | — | Função `longestRunOfChanges` | ✅ | Percorri a lógica (início em 1, fim em `index-1`, `from = index+1` depois de uma repetição) e os casos do teste: `BBPBPPB` → épocas 2–4; `BPB` → 1–2. Devolve 2017/18–2023/24 (7), confirmado também por `npm test` | `campeonatos.ts`, `campeonatos.test.ts` |
| C4 | N20 | «Os troços ligados, com tri, tetra ou penta … por 11 vezes, um clube ganhou três ou mais»; cinco seguidos só o FC Porto, 1994/95–1998/99 | ✅ | Refiz: 7 tri, 3 tetra, 1 penta = 11. Os rótulos «tri/tetra/penta» aparecem no gráfico (cobra) e a legenda dá a mesma definição | RSSSF |
| C5 | N51 | Amorim: «dez jogadores lá formados foram campeões em 2020/21 e, juntos, fizeram 10 768 minutos até à 32.ª jornada» | ✅ | DN: «Juntos têm 10 768 minutos nas 32 jornadas do campeonato», os dez formados na Academia (Essugo, Quaresma, Maximiano, Jovane Cabral, Bragança, Tiago Tomás, Inácio, Nuno Mendes, Palhinha, João Mário). Os 26,3% já não aparecem em nenhum sítio (página, Dados, CSV, gerador, dossier, mapa); são de outra medida, a do Observatório de Futebol | DN, 13 mai. 2021 (https://www.dn.pt/arquivo/diario-de-noticias/campeoes-da-formacao-e-dos-minutos-jogados-13714536.html); 16 dez. 2026 |
| C6 | N97 | Derrotas dos três grandes desde 2013/14: 7,9% (91 em 1158) | ✅ | Refiz jogo a jogo: 60 épocas das tabelas cruzadas da RSSSF (1934/35–1993/94) e 32 do football-data (1994/95–2025/26). 2013/14–2025/26: 911 vitórias, 156 empates, 91 derrotas em 1158 = 78,7% / 13,5% / 7,9%. Comparei as 92 épocas com `tres-grandes-contra-os-outros.csv`: 0 diferenças em vitórias, empates, derrotas e jogos | RSSSF (Teixeira); football-data.co.uk, P1.csv |
| C7 | N97 | «as mais baixas de todos os períodos»; outros períodos 11,9; 16,4; 11,8; 12,8; 8,4; 11,2 | ✅ | Refiz: 11,95; 16,37; 11,82; 12,78; 8,42; 11,24 (arredonda como o dossier). Margem curta: o período de 1977/78–1983/84 está a 0,5 p.p. | idem |
| C8 | Método | «No último período, a subida só começa na segunda época: em 2013/14, a primeira, ainda foram 73,1%» | ✅ | 2013/14: 57 em 78 = 73,08%. 2014/15: 72 em 90 = 80,0%; 2012/13: 55 em 78 = 70,5%. Coincide com o 73,1% do período 1977/78–1983/84 (399 em 546), por acaso | idem |
| C9 | secção 2 | «com 9, ficam todos sem era» | ✅ | Só língua; o facto (máximo 8 em 10 épocas) verificado na revisão 1 | RSSSF |
| C10 | Método | Frase sobre regressos de treinadores, agora sem Jesus em 2020 | ✅ | Resolve o 🚩 C33 da revisão 1 (o facto já não está no texto). A frase continua verdadeira: o regresso de Pedroto (1982) junta-se, o de Jesus (2020) ficava fora da janela 2009/10–2016/17 | — |
| C11 | — | Quatro valores passaram do JSX: Campeonato de Portugal 1922–1938, «10 anos», «70%» | ✅ | Idênticos aos valores anteriores; renderizados «de 1922 a 1938», «Quem fez 10 anos em 1960», «à volta dos 70%». `formatRate(0.7, 0)` dá «70%» | `article-data.ts`; página |

**Fora do dossier (🚩):** nenhuma afirmação nova. A frase do Método sobre 2013/14 (73,1%) está no dossier em prosa (secção 5, «Períodos do fosso»), mas sem ID; ver ponto 3.

## 3. Rigor e coerência

- **R1. «Sete» contra a «oito» da RTP.** O dossier cita a RTP (5 mai. 2024) para N19, e a RTP diz «oito campeões em oito anos» e «sem campeão repetido desde 2016/17». A RTP conta oito épocas (2016/17–2023/24) porque a última repetição foi em 2016/17 e a época conta como parte da série; o artigo conta as épocas em que o campeão **mudou**, e 2016/17 foi uma repetição. As duas contas são corretas, mas um leitor que procure vai achar «oito». A RTP diz também que o único caso comparável tinha acabado em 1953/54 (sete); pela convenção do artigo é 1954/55–1959/60 (seis). Recomendo uma frase no Método: «Contamos as épocas em que o campeão foi outro do que na época anterior; a RTP conta oito porque inclui 2016/17, em que o Benfica repetiu» e uma nota em N19 (a coluna «Fonte» diz «S; RTP, 2024», o que dá a entender que a RTP confirma o sete).
- **R2. O «7,9%» e as «mais baixas de todos os períodos» não se confirmam nas tabelas do período.** A tabela «Três grandes, por período» (separador Dados) e `tres-grandes-por-periodo.csv` só têm jogos, vitórias e parte de vitórias; sem empates nem derrotas. O leitor só chega às derrotas somando 13 épocas na tabela época a época. O gerador já as calcula por época. Recomendação: acrescentar «Derrotas» e «Parte de derrotas» (e «Empates») ao CSV e à tabela do período. Não bloqueia: o número está na tabela por época, no CSV e no dossier.
- **R3. A frase das derrotas.** «Os três grandes ganham 78,7% desses jogos, e as derrotas (7,9%) também são as mais baixas de todos os períodos»: lê-se bem, mas o sujeito das «derrotas» fica implícito e o «também» pode soar a que as vitórias são as mais altas por construção. Sugestão: «Desde 2013/14, os três grandes ganham 78,7% desses jogos e perdem só 7,9%, a parte mais baixa de todos os períodos.» (28 palavras, igual). A margem para o período seguinte (8,4%) é curta: se o editor quiser a frase prudente, «a mais baixa de todos os períodos» é correta e não precisa de adjetivo.
- **R4. 10 768 minutos sem escala.** O painel diz o que a Academia somou, mas não diz se é muito ou pouco. A escala existe: 32 jornadas × 11 jogadores × 90 minutos = 31 680, cerca de 34% (conta nossa; a DN não a faz). Se for para pôr, é um número derivado novo: entra primeiro no dossier, com a conta e a ressalva de que os descontos e o prolongamento não entram. Recomendação, não bloqueio (o painel já diz o que quer dizer: lançou jovens).
- **R5. A série «mais longa de sempre».** O universo são os 92 campeonatos; «de sempre» pode ler-se como incluindo o Campeonato de Portugal (1922–1938). Sugestão: «a série mais longa dos 92 campeonatos» (palavra poupada: nenhuma; igual à construção usada na frase anterior).
- **R6. Amostra e arredondamento:** a leitura de 2013/14 como «ainda 73,1%» é correta, mas 2012/13 (70,5%) → 2013/14 (73,1%) já subiu 2,6 p.p.; «a subida só começa na segunda época» é ligeiro exagero para quem olhe época a época. Está explicado como valor «ainda dentro do normal» no dossier; no Método seria mais exato «a subida grande só começa na segunda época».
- **R7. A cobra: «Os troços ligados … por 11 vezes, um clube ganhou três ou mais».** Falta o objeto (três ou mais **títulos seguidos**); a frase anterior dá-o, mas por pouco. «…ganhou três ou mais seguidos» ou «…ganhou três ou mais títulos seguidos». A legenda do gráfico repete a definição de tri/tetra/penta («três, quatro, cinco títulos seguidos»): uma das duas pode sair, de preferência a da legenda (o corpo do texto já a dá).

## 4. Revisão linguística (só o que mudou)

**Ortografia/AO90:** sem erros. **Brasileirismos:** nenhum.

**Números e unidades:** «7,9%», «73,1%» e «10 768 minutos» com vírgula decimal e espaço de milhares corretos. O gerador escreve o espaço de «10 768» como espaço normal (U+0020); o resto do site usa espaço duro. No painel e na tabela, a quebra de linha pode separar «10» de «768»; trocar por U+00A0 no gerador.

**Gramática e clareza:**
- «dez jogadores … fizeram 10 768 minutos»: aceitável; «somaram» ou «jogaram» é mais natural em PT-PT.
- «o campeão mudou sete épocas seguidas»: claro e correto («seguidas» liga-se a «mudou»).
- «ficam todos sem era»: claro.
- «No clube: lançou jovens…» (painel): a minúscula depois de dois pontos continua (nota da revisão 1, não era destas mudanças).

## 5. Legibilidade

A secção 1 continua a ser a mais pesada (série, era, tri/tetra/penta, grossura, setas, lacuna 1954–59, «E agora?»). As três mudanças que mais valem nesta volta:

1. **Frase das derrotas (R3).** Antes: «os três grandes ganham 78,7% desses jogos, e as derrotas (7,9%) também são as mais baixas de todos os períodos.» Depois: «os três grandes ganham 78,7% desses jogos e perdem só 7,9%, a parte mais baixa de todos os períodos.»
2. **«três ou mais» (R7).** Antes: «por 11 vezes, um clube ganhou três ou mais.» Depois: «por 11 vezes, um clube ganhou três ou mais títulos seguidos.» (+2 palavras; a frase anterior já diz «seguidos», pode sair daí: «são sequências do mesmo clube».)
3. **Painel de Amorim (R4):** com a escala, ou, se se quiser menos, «somaram 10 768 minutos» em vez de «fizeram».

**Veritasium:** o título continua a responder antes da pergunta (bloqueante, ponto 1). As seis mudanças não mexem na ordem pergunta–gráfico–resposta e nenhuma põe resposta antes da pergunta. **«Os gráficos primeiro»:** a frase das derrotas é uma afirmação em texto sem gráfico (o gráfico G3 mostra só vitórias); é curta e está na tabela por época, por isso não corto, mas se o editor quiser o ponto no gráfico, uma faixa de empates e derrotas por período resolve (mudança maior, não proposta). **Fio B:** sem personagens. **Extensão:** 811 palavras.

## 6. Texto revisto (só as frases que mudam)

Marquei com **[REVISOR]** o que é substância; o resto, língua, está aplicado.

**Secção 1, parágrafo «E agora?»:** … São 13 épocas, o período sem dono mais longo dos 92 campeonatos, e continua em aberto. De 2017/18 a 2023/24, o campeão mudou sete épocas seguidas, a série mais longa dos 92 campeonatos. **[REVISOR: «de sempre» → «dos 92 campeonatos», para não incluir o Campeonato de Portugal; ver R5. Acrescentar no Método uma frase sobre a convenção contra a RTP (R1).]** Acabou em 2024/25, quando o Sporting, campeão em 2023/24, voltou a ganhar.

**Secção 1, tri/tetra/penta:** Os troços ligados, com «tri», «tetra» ou «penta», são sequências do mesmo clube: por 11 vezes, um clube ganhou três ou mais títulos seguidos. Cinco seguidos, só o FC Porto, de 1994/95 a 1998/99.

**Secção 3:** … Desde 2013/14, os três grandes ganham 78,7% desses jogos e perdem só 7,9%, a parte mais baixa de todos os períodos. **[REVISOR: 7,9% verificado (91 em 1158); o período seguinte tem 8,4%.]** Uma época solta pode enganar: …

**Painel de Amorim:** Lançou jovens da Academia: dez jogadores lá formados, campeões em 2020/21, somaram 10 768 minutos até à 32.ª jornada. **[REVISOR: valor verificado na DN; se se quiser escala, é um número derivado novo (cerca de 34% de 31 680 minutos possíveis) e entra primeiro no dossier.]**

**Método, a seguir à frase de 2013/14:** (acrescentar) A RTP conta oito épocas (de 2016/17 a 2023/24) porque inclui 2016/17, em que o Benfica repetiu; nós só contamos as épocas em que o campeão mudou.

## 7. Correções ao dossier e ao mapa

1. **N19:** a coluna «Fonte» diz «S; RTP, 2024». A RTP diz «oito» (convenção diferente). Acrescentar a nota (R1).
2. **N97:** fica sem os períodos intermédios por ID. Dar ID às percentagens de derrotas por período (ou incluí-las em N86–N91) quando a tabela do período as passar a ter (R2). A secção «Secundário (secção 3)» do dossier (linha 23) não menciona as derrotas nem N97; acrescentar.
3. **Mapa:** o cabeçalho diz «versão 8» e «rascunho.md (v8)»; o rascunho é a v9. Faltam linhas para (a) a frase do Método sobre 2013/14 (73,1%, dossier secção 5, sem ID: dar-lhe um, p. ex. N98) e (b) a definição de «tri/tetra/penta» no corpo (N20 já a cobre; só a nota).
4. **Dossier A2:** diz «sete épocas seguidas», certo; o campo «Números: N17–N20, N21» pode ficar.

## 8. Código e dados (pequenas recomendações)

- `lostShareOf` está em `article-data.ts`; `wonShareOf` (a gémea) está em `lib/campeonatos/campeonatos.ts`. Regra do repositório: lógica de domínio em `lib/`. Mover e importar de lá; o teste passa a importar da mesma pasta.
- `figures.unrepeated` e a variável `unrepeated` mantêm o nome antigo («sem repetição»), agora que a função se chama `longestRunOfChanges`. Renomear para `runOfChanges` evita confundir quem ler.
- `usualWonShare = 0.7` é o valor do texto, mas a verificação em `claims` usa 0,67 e 0,74 à parte: não são a mesma fonte. Funciona; basta um comentário a ligá-las.
- O Método ainda tem literais (1922–1938, 1982, «1934 a 1938», «5 em 10», «0, 1 e 3»): a revisão 1 deixou-os como recomendação; mantém-se.

## 9. Pontos da revisão 1 que continuam abertos (decisões do editor, não bloqueiam)

- R4 (setas de chegadas lidas como causa), R5 (grossura e parágrafo que a explica), R6 (achado de 1954–59 só em texto), R8 (régua), R11 (régua, resumo igual com 5 e 6).
- `byline.workflow` está a `'5.0'`; a revisão 1 notou que o fluxo está em 5.1. Não li `estado.md`; confirmar com o editor.
- O painel «No clube: lançou…» com minúscula.

## 10. Fontes consultadas (acesso a 16 de dezembro de 2026)

- RSSSF, Paulo Claro, [lista de campeões](https://www.rsssf.org/tablesp/portchamp.html) (atualizada a 9 ago. 2026), para as séries de mudanças e de títulos seguidos.
- RSSSF, Jorge Miguel Teixeira, tabelas cruzadas de 1934/35 a 1993/94 (`porthist<ano><ano>.html`), recalculadas para vitórias, empates e derrotas dos três grandes contra os outros.
- football-data.co.uk, [P1.csv](https://www.football-data.co.uk/portugalm.php) de 1994/95 a 2025/26, recalculados.
- DN, [campeões da formação e dos minutos jogados](https://www.dn.pt/arquivo/diario-de-noticias/campeoes-da-formacao-e-dos-minutos-jogados-13714536.html), 13 mai. 2021.
- RTP, [oito campeões em oito anos](https://www.rtp.pt/noticias/sporting/sporting-campeao-oito-campeoes-em-oito-anos-e-alternancia-inedita-na-i-liga_d1569396), 5 mai. 2024 (para a convenção de contagem, R1).

**Não reverifiquei:** as fontes das chegadas fora de Amorim (datas, mudanças) e as restantes secções do artigo, já cobertas na revisão 1.
