# Revisão 8: temperatura-portugal (rascunho v10)

Revisor independente (skill `editor-dados`), 2026-12-04. Revisão parcial: o que mudou desde `revisao-7.md` (rascunho v10: título novo, espiral V7 como primeiro gráfico só em «Média», nova frase sobre as décadas da média, reordenação e cortes). Temas: nenhum (o dossier diz «temas: nenhum»). Data de publicação: assumo 4 de dezembro de 2026. A página está a ser alinhada em paralelo; reviu-se o rascunho e só se espreitou a página para assinalar o que ainda não bate (secção 7).

## 1. Veredito

**Publicar com correções. 1 correção bloqueante, de redação (uma frase), sem custo de palavras relevante.** A técnica Veritasium está cumprida: não encontrei nada, antes do palpite, que diga se aqueceram mais os dias ou as noites (título, subtítulo, espiral em média, décadas, legenda, descrição, dica, imagem). Todos os números novos e os antigos que recalculei batem com a fonte primária. O corpo tem 489 / 500 palavras (`count-words.py` passa). O problema é a frase que apresenta a espiral com máximas e mínimas depois de V2 (B1). Há ainda cinco recomendações: duas pesam na leitura (R1, R2), as outras são do mapa, da página e do quiz.

**O que vi:** o rascunho v10 inteiro, o mapa v10, `revisao-7.md`, a secção «Técnica Veritasium» e a lista de verificação de `jornalista-redator`, `references/titulos.md`, o dossier (N51, V7, ressalva 20). Corri `python3 -I scripts/count-words.py editorial/temperatura-portugal/rascunho.md`: 489 / 500. Recalculei do CSV `temperatura-continente-mensal.csv` as médias por década das três séries e comparei com N51; **descarreguei de novo a série PT100 do IPMA** (atualização 2021-09-16, 1 078 meses, janeiro de 1931 a outubro de 2020), comparei-a mês a mês com o CSV (0 diferenças) e refiz as 9 décadas de 1931–39 a 2010–19 a partir da fonte: iguais a N51 (4 casas). Recalculei do CSV as diferenças entre períodos (+1,939 / +0,659; +0,896 / +0,398), as diferenças por mês (março nas mínimas −0,303; mínimas abaixo das máximas nos 12 meses), os 82 meses de 2020–2026, a média de janeiro a outubro de 2026 (17,865 °C, a mais alta de 96 anos; normal dos mesmos dez meses 16,530) e a diferença (+1,335).

**O que ficou de fora:** não vi a página num browser (animação, posição dos rótulos, 360 px, leitor de ecrã). Os 72 boletins mensais de novembro de 2020 a outubro de 2026 não foram reabertos (verificados nas revisões 1 a 5): os valores da década 2020–out. 2026 (+2,158 / +1,598 / +1,038) assentam neles e no CSV, que recalculei, mas não os refiz a partir dos PDF. Não revi de novo o Método, as tabelas e o V1/V2 para lá do que está citado acima (sem alterações desde a revisão 7). Não revi a página alinhada (ainda não está).

### Bloqueante

**B1. A frase que apresenta a espiral com máximas e mínimas está truncada e pontuada com dois dois-pontos.**
Texto atual: «Na espiral, já com máximas e mínimas: até aos anos 1990, sobem e descem quase juntas: nessa década, 0,8 e 0,7 °C acima de 1931–1960.»
Problemas: (a) não tem sujeito; «sobem e descem» só se percebe como «as máximas e as mínimas» por dedução; (b) dois dois-pontos seguidos; (c) «já com máximas e mínimas» presume que o leitor desbloqueou as séries (quem não as escolheu fica sem saber o que «já» quer dizer); (d) «0,8 e 0,7 °C acima de 1931–1960» não diz qual é a máxima e qual é a mínima, nem que 1931–1960 é a média de referência.
Correção, sem pôr o argumento de outra forma (+2 palavras):
«Na espiral, até aos anos 1990 as máximas e as mínimas sobem e descem quase juntas (nessa década, 0,8 e 0,7 °C acima da média de 1931–1960). Depois separam-se: entre 2020 e outubro de 2026, +2,2 °C nas máximas e +1,0 °C nas mínimas [N51].»
Os valores estão certos (0,824 / 0,705 e 2,158 / 1,038); só a frase muda.

### Resolução da revisão 7

| Item | Estado | Nota |
|---|---|---|
| B1 arredondamento duplo nas décadas | Resolvido no dossier e no rascunho | N51 passa a 4 casas; o rascunho fixa «arredondada a partir do valor sem arredondar» (máx. 2010–19 +1,4; mín. 1950–59 0,0). A página/código não revistos |
| B2 «Repetir» na dica | Resolvido no rascunho | Frase condicional à existência do botão. A página ainda tem a dica fixa sem «Repetir» (secção 7) |
| R4 registar título, rótulo e ano corrente | Resolvido | «Diferença média por década» e «0 (média de 1931–1960)» no rascunho |
| R1 a R3 | Em aberto, não bloqueantes | Sem alteração |

## 2. Técnica Veritasium (verificação pedida)

**Cumprida.** Ponto a ponto, antes do palpite (Q1):

| Elemento | Revela dias ou noites? | Nota |
|---|---|---|
| Título «Portugal continental aqueceu. Mais de dia ou de noite?» | Não | Premissa verdadeira (N22, N23, N29); pergunta de alternativa, não de sim/não; passa o teste de `titulos.md`. Lido sozinho, o leitor fica a acreditar em algo verdadeiro |
| Subtítulo | Não | «Comparámos as temperaturas máximas e mínimas… Antes de veres a resposta, faz o teu palpite.» Nomeia as duas séries, não a conclusão |
| Frase de entrada e espiral só em «Média» | Não | A média é o meio entre máxima e mínima (N43); não permite inferir a diferença. Título da espiral igual nas três séries; frase da série ativa «Na temperatura média, os meses vão de −4,1 a +4,4 °C» |
| Frase das décadas da média (N51) | Não | −0,4 a +0,4 °C até aos anos 1970; +1,6 °C em 2020–out. 2026. Só a série média; verificada (secção 3) |
| Legenda, descrição acessível, dica, ponteiro | Não | Sem frases comparativas; a descrição diz «Mostra a temperatura média» e que as outras séries abrem depois da resposta. A frase «mais nas máximas do que nas mínimas» saiu do rascunho (ver secção 7: ainda está na página) |
| «Máxima» e «Mínima» bloqueadas | Cumpre | O desbloqueio é por palpite ou por V2 entrar no ecrã (resposta já à vista) |
| Imagem de abertura | Não | Abrigo meteorológico, metade ao sol, metade à noite, sem números; a legenda dá o N46, que não responde |
| Tabela «Todos os meses desde 1931», `.csv` | Não bloqueada | O separador Dados tem as três séries e o `diferencas-periodos.csv` tem a resposta. É inevitável e aceitável (quem vai ao separador Dados antes do palpite abdica dele); não pedir bloqueio |

Observações (não bloqueantes):
- **Pista fraca na escala.** A escala é comum, de −4,5 a +7,5 °C, com o círculo +6 desenhado e rotulado, e a legenda diz «a mesma escala nas três séries». Na vista «Média» (máximo +4,4) fica espaço vazio até +7,5, e só a série das máximas (+7,3) precisa dele. Um leitor atento pode deduzir que há uma série que vai mais alto, mas não qual das duas é mais quente nas décadas. Não revela a resposta nem se pode evitar sem desenhar uma escala diferente (pior: desonesta). Aceito. O editor pode, se quiser ser mais estrito, tirar «a mesma escala nas três séries» da legenda enquanto as séries estão bloqueadas.
- **Ordem dos blocos (Veritasium).** Abertura (espiral e frase das décadas) → pergunta e definições → Q1 → intuição → V2 (revelação) → espiral completa → ressalvas → método → V1 e fio B → fecho. O método só vem depois da primeira revelação; o fecho responde à pergunta inicial. Coerente. Uma leitura estrita de «nada de abrir com um número solto» tropeçaria na frase das décadas, que vem antes da pergunta; aqui não é «solto» (explica o que o leitor vê e fundamenta «aqueceu»), e é decisão do editor.
- **A pergunta concreta chega depois do gráfico.** O leitor vê a espiral e uma frase de números antes de ler «Mas aqueceram mais os dias ou as noites?»; o título já a pôs, por isso é aceitável.

## 3. Verificação de factos

Acesso: 2026-12-04. «Rev.» = cálculo meu. F1 = série PT100 do IPMA, descarregada de novo.

| Nº | ID | Afirmação | Estado | Valor correto ou nota | Fonte |
|---|---|---|---|---|---|
| C1 | N22, N23, N29 | Título: «Portugal continental aqueceu» | Verificado | Premissa suportada pelos períodos e por 2026; ver C9 e C10 | CSV; Rev. |
| C2 | N51 | «Na temperatura média, as décadas de 1931 a 1979 ficam entre −0,4 °C e +0,4 °C da média de 1931–1960» | Verificado | Médias das anomalias da média: 1931–39 −0,4225; 1940s +0,3595; 1950s +0,0311; 1960s +0,1128; 1970s −0,2697. Extremos arredondados −0,4 e +0,4. Refeito a partir de F1 | F1; Rev. |
| C3 | N51 | «Entre 2020 e outubro de 2026, +1,6 °C» | Verificado | +1,5977 (82 meses; provisório desde novembro de 2020). Não refeito a partir dos boletins | CSV; Rev. |
| C4 | N51 | «Até aos anos 1990 … sobem e descem quase juntas» | Verificado | Diferença máx.−mín. por década: −0,15 / +0,22 / −0,03 / +0,02 / +0,25 / +0,19 / +0,12 °C até aos anos 1990; depois +0,62 / +1,18 / +1,12. «Quase» justificado (nunca mais de 0,26 °C) | F1; Rev. |
| C5 | N51 | «nessa década, 0,8 e 0,7 °C acima de 1931–1960» | Verificado | Anos 1990: máximas +0,8244; mínimas +0,7049 (F1 e CSV iguais) | F1 |
| C6 | N51 | «Depois separam-se: entre 2020 e outubro de 2026, +2,2 °C nas máximas e +1,0 °C nas mínimas» | Verificado | +2,1577 e +1,0376 (82 meses, provisório desde 11/2020, dito no Método e na legenda) | CSV; Rev. |
| C7 | N20, N21 | «a média das máximas subiu 1,9 °C e a das mínimas 0,7 °C» (1931–1960 → 2016–2025) | Verificado | +1,939 e +0,659 | CSV; Rev. |
| C8 | N26 | «em todos os meses as mínimas ficaram atrás das máximas e, em março, até desceram 0,3 °C» | Verificado | Mínimas abaixo das máximas nos 12 meses (por exemplo, janeiro +1,84 / +0,44; dezembro +1,93 / +1,20); março mínimas −0,303 | CSV; Rev. |
| C9 | N23 | 1961–1990 → 1991–2020: «+0,9 °C nas máximas, +0,4 °C nas mínimas» | Verificado | +0,896 e +0,398 | CSV; Rev. |
| C10 | N29 | «17,9 °C, a mais alta desde 1931 nesses dez meses; +1,3 °C face ao normal, 16,5 °C» | Verificado | 17,865 (1.º em 96 anos; 2025: 17,545); normal 16,530; diferença +1,335. Provisório, faltam novembro e dezembro (dito) | CSV; Rev. |
| C11 | N48 | «em alguns intervalos de 30 anos ou menos, como 1971–2000, as mínimas subiram um pouco mais depressa» | Verificado | Declives por década 1971–2000: máx. 0,505, mín. 0,544 (revisão 7, C10) | Revisão 7 |
| C12 | N11, N15, N38, N39–N46 | V1, fio B, método | Verificado | Sem alterações desde a revisão 7 | Revisão 7 |
| C13 | — | «de 1931 a 2026» na frase de entrada | Verificado | A volta de 2026 só vai até outubro; está rotulada no gráfico («2026: janeiro a outubro, provisório») | Rascunho |

Fora do dossier: nenhum número, data ou atribuição novos. O mapa v10 cobre a frase nova e as décadas; as linhas do mapa em atraso estão em R5.

### Correções ao dossier
Nenhuma. N51 tem os valores certos, a 4 casas.

## 4. Rigor

- **Nova frase das décadas (R2, abaixo):** salta de «até 1979» para 2020. Os números estão certos, mas a frase, lida sozinha, sugere um degrau (de ±0,4 para +1,6 °C), quando as décadas intermédias são +0,46 (1980s), +0,77 (1990s), +0,70 (2000s) e +0,86 (2010s). Não é um erro, porque a espiral e a lista de décadas mostram tudo, e o texto não afirma que não houve subida entre 1980 e 2019. É, ainda assim, uma janela escolhida: convém dizê-lo de outra forma (R2). As décadas de 1931–1960 estão perto de 0 por construção (é a base); a informação está nos anos 1960 e 1970.
- **«Quase juntas» (B1):** assenta nas médias por década, não em meses; «sobem e descem» evita sugerir subida contínua. Honesto.
- **Dado incompleto assinalado:** 2020–out. 2026 tem 82 meses e valores provisórios (legenda e Método).
- **Raciocínio causal:** o texto não atribui causa («mostram quanto aqueceu, não porquê»). Correto.
- **Fecho:** «Os dias.» nomeia os dois pares de períodos, e a ressalva «Não é uma regra» está antes. Sem generalização indevida.
- **Dia = máxima, noite = mínima:** declarado como convenção («Quando falamos do dia ou da tarde, referimo-nos à temperatura máxima…»). Aceitável; a hora a que ocorre cada extremo não está no dossier, e o texto não a afirma.

## 5. Revisão linguística

**Ortografia / AO90:** sem erros. **Brasileirismos:** nenhum. **Números e unidades:** vírgula decimal, «°C» com espaço, «−» e «+» consistentes. Na frase da espiral (B1), «0,8 e 0,7 °C acima» (sem sinal) e «+2,2 °C … +1,0 °C» (com sinal) misturam dois estilos; aceitável, cada um com o seu contexto. **Gramática:** B1; «ficam entre −0,4 °C e +0,4 °C da média» soa estranho («ficam … da média»); ver R2. Título e subtítulo: «Portugal continental aqueceu» sem artigo e sem período no título; o período («desde 1931») vem no subtítulo. Aceitável.

## 6. Recomendações (não bloqueantes)

**R1. Dizer o que se mede na frase de entrada (+3 palavras).** «Cada volta desta espiral é um ano, de 1931 a 2026; cada ponto, um mês, comparado com a média desse mês em 1931–1960.» Nunca diz «temperatura». Quem lê só esta frase não sabe o que é comparado. Proposta: «… cada ponto, a temperatura de um mês, comparada com a média desse mês em 1931–1960.»

**R2. Frase das décadas: evitar o degrau e a gramática estranha.** Proposta (verificada nos números e na contagem, 498 / 500 com R1 e B1):
«Na temperatura média, as décadas até aos anos 1970 ficam a menos de 0,5 °C da média de 1931–1960; nos anos 2010, +0,9 °C; entre 2020 e outubro de 2026, +1,6 °C [N51].»
Valores: 0,4225 máx. em módulo; 2010s +0,8625; 2020–out. 2026 +1,5977. Só a série média, por isso não revela nada. Se o editor preferir a frase atual, aceitável.

**R3. Q1: a resposta certa é a primeira opção** («Mais os dias / Mais as noites / Por igual», valores 1 / −1 / 0, sem ordem aleatória no `GuessQuiz`). Não é um erro; a opção certa em primeiro lugar enviesa quem adivinha. Trocar a ordem (por exemplo, «Mais as noites / Por igual / Mais os dias») ou aceitar. Não vale palavras.

**R4. Revisão 7, R1 e R3 mantêm-se:** o anúncio «Espiral completa…» não se repete no segundo «Repetir»; comentários e testes antigos de `year-spiral.ts` descrevem escalas anteriores. Não afetam o artigo.

**R5. Mapa de números v10: linhas por atualizar** (o mapa não é o dossier):
- Cabeçalho: «`rascunho.md` (versão 9 …)» → versão 10.
- «Título»: «Portugal continental aqueceu» → o título completo, «Portugal continental aqueceu. Mais de dia ou de noite?».
- «Abertura»: «O continente está mais quente» já não está no texto; a abertura é a frase da espiral, a frase das décadas (N51) e «Portugal continental aqueceu. Mas aqueceram mais os dias ou as noites?» (N22, N23, A2).
- «V7, descrição acessível e dica»: «dica com “Repetir”» → «“Repetir” só quando o botão aparece» (revisão 7, B2).
- «V7, legenda»: diz que a amplitude das três séries aparece; antes do palpite só aparece a frase da média.
- Se R1, R2 ou B1 forem aplicados, acrescentar a linha do N51 de 2010s (+0,86) e a da espiral com «0,8 e 0,7» (já tem).

## 7. A conferir na página (a ser alinhada em paralelo; não conta para o veredito)

Li `article-data.ts` e `page.tsx` tal como estão agora:
- **Título e resumo ainda são os antigos:** `title: 'O continente aqueceu. Mais de dia ou de noite?'` (o rascunho diz «Portugal continental aqueceu. …») e o `summary` termina em «Antes de veres os números, faz o teu palpite.» (o rascunho: «Antes de veres a resposta, faz o teu palpite.»).
- **A descrição acessível (`spiralDescription` em `page.tsx`) ainda diz «mais nas máximas do que nas mínimas»**: se ficar assim, revela a resposta antes do palpite, no `aria-label` e no `figcaption` do primeiro gráfico. O rascunho já a tem sem esta frase e com «Mostra a temperatura média; depois de responderes…».
- **Dica:** `instructions` é fixa e já inclui «O seletor «Máxima / Média / Mínima» troca de série para comparar.» e não tem a frase condicional de «Repetir»; o rascunho pede a frase de «Máximas e mínimas ficam disponíveis…» antes do palpite. A conferir quando alinhada.
- **Ordem na página:** a espiral ainda vem depois de V1 (secção «E se cada ano fosse uma volta…»); o rascunho v10 põe-na primeiro. A ordem do rascunho é a que vale.
- **Legenda da espiral:** inclui «a mesma escala nas três séries» (ver a observação da secção 2).

Quando a página estiver alinhada, convém uma revisão 9 curta só a ela (descrição, dica, legenda, ordem, bloqueio das séries, título e resumo, e a verificação em browser que eu não fiz).

## 8. Texto revisto (só as passagens alteradas; o resto fica como na v10)

**Frase de entrada** [R1]: «Cada volta desta espiral é um ano, de 1931 a 2026; cada ponto, a temperatura de um mês, comparada com a média desse mês em 1931–1960.» **[EDITOR: R1; +3 palavras.]**

**Frase das décadas** [R2]: «Na temperatura média, as décadas até aos anos 1970 ficam a menos de 0,5 °C da média de 1931–1960; nos anos 2010, +0,9 °C; entre 2020 e outubro de 2026, +1,6 °C [N51].» **[EDITOR: R2; valores 0,4225 (máx. em módulo, 1931–79), +0,8625 e +1,5977; só a série média.]**

**Frase da espiral depois de V2** [B1]: «Na espiral, até aos anos 1990 as máximas e as mínimas sobem e descem quase juntas (nessa década, 0,8 e 0,7 °C acima da média de 1931–1960). Depois separam-se: entre 2020 e outubro de 2026, +2,2 °C nas máximas e +1,0 °C nas mínimas [N51].» **[EDITOR: B1; sem mudança de números, +2 palavras.]**

Contagem com as três mudanças aplicadas a uma cópia: **498 / 500** (`count-words.py` passa). Sem R1 e R2, só com B1: 491 / 500.

## 9. Fontes consultadas

Todas a 2026-12-04.
- IPMA, Séries longas, série «Portugal Continental» (PT100), descarregada de novo (atualização 2021-09-16, 1 078 meses, de janeiro de 1931 a outubro de 2020): https://www.ipma.pt/pt/oclima/series.longas/
- CSV locais: `apps/web/public/data/temperatura-portugal/temperatura-continente-mensal.csv`, `anomalias-1931-1960-mensal.csv`.
- Dossier (N22, N23, N29, N48, N51, V7, ressalva 20), mapa v10, `revisao-7.md`, `.claude/skills/jornalista-redator/SKILL.md` (técnica Veritasium) e `references/titulos.md`.
- Página: `apps/web/src/app/(public)/publicacoes/temperatura-portugal/article-data.ts` e `page.tsx` (só para a secção 7); `apps/web/src/components/article/GuessQuiz.tsx` (ordem das opções).
- Boletins climatológicos mensais do IPMA (novembro de 2020 a outubro de 2026): não reabertos; verificados nas revisões 1 a 5.
