# Revisão 9: temperatura-portugal (rascunho v11 e página)

Revisor independente (skill `editor-dados`), 2026-12-04. Revisão parcial desde `revisao-8.md`: rascunho v11 (correções da revisão 8) e a página alinhada com ele (`temperatura-portugal/`, `SeriesUnlock.tsx`, `lib/temperatura/series-lock.ts`, `lib/charts/year-spiral*.ts`). Temas: nenhum (o dossier diz «temas: nenhum»). Data de publicação: assumo 4 de dezembro de 2026.

## 1. Veredito

**Pronto a publicar. 0 correções bloqueantes.** A revisão 8 está resolvida no rascunho e na página, e a página bate com o rascunho. Antes do palpite, não encontrei nada que diga se aqueceram mais os dias ou as noites: título, resumo, metadados, imagem social, cartão da primeira página, imagem de abertura, descrição acessível, dica, legenda, ponteiro e versão sem JavaScript estão limpos. O bloqueio e o desbloqueio fazem o que o rascunho diz (testado num browser). O corpo tem 498 / 500 palavras (`count-words.py` passa); `npm test` (182 testes), `typecheck` e `lint` passam.

Fica uma recomendação que pesa (R1: o título de V2 pode aparecer no ecrã ao mesmo tempo que o palpite) e duas pequenas (R2 e R3). Nenhuma impede a publicação.

**O que vi:**
- O rascunho v11 inteiro, o mapa v11, `revisao-8.md` e a secção «Técnica Veritasium» da skill `jornalista-redator`.
- O código da página (`page.tsx`, `article-data.ts`, `SeriesUnlock.tsx`, `YearSpiralChart.tsx`, `series-lock.ts` e o seu teste, `opengraph-image.tsx`, `ModeToggle`, `GuessQuiz`, `TemperaturaTablesTabs.tsx`, `metodo/page.tsx`).
- A página servida pelo `next dev` já a correr (não corri `build`): HTML do servidor, metadados, imagem social (PNG 1200×630, vista), cartão da primeira página, e um browser (Playwright, Chromium) a 1280×900 e a 360 px, com movimento reduzido e sem JavaScript.
- Recalculei do CSV `temperatura-continente-mensal.csv` as anomalias face a 1931–1960, as médias por década das três séries (iguais a `anomalias-1931-1960-mensal.csv` com diferença máxima de 0,0003 °C), os intervalos de cada série, a média de janeiro a outubro de 2026 e as duas frases da espiral.

**O que ficou de fora:**
- Os dados, o dossier e o gerador não mudaram desde a revisão 8 (os ficheiros são das 16:17 a 16:25; a revisão 8 é das 16:51). Não refiz a passagem «dossier contra fonte primária»: a revisão 8 refez a série PT100 do IPMA do zero e os boletins foram verificados nas revisões 1 a 5.
- Não testei o ponteiro (a caixa com ano, mês e valor), o arrasto a rato nem por toque, a rotação, as setas do teclado no gráfico, nem um leitor de ecrã. O texto do ponteiro vem de `valueText` e bate com o rascunho (setembro de 2000: 20,68 °C e +0,919 °C no CSV, que o rascunho arredonda para 20,7 e +0,9, definitivo).
- Não revi de novo V1, o Método e as tabelas além de comparar o texto do Método e dos números com o rascunho (iguais).

## 2. Resolução da revisão 8

| Item | Estado | Nota |
|---|---|---|
| B1 frase da espiral depois de V2 | Resolvido no rascunho e na página | «Na espiral, até aos anos 1990 as máximas e as mínimas sobem e descem quase juntas (nessa década, 0,8 e 0,7 °C acima da média de 1931–1960). Depois separam-se: entre 2020 e outubro de 2026, +2,2 °C nas máximas e +1,0 °C nas mínimas.» Tem sujeito, um só dois-pontos e identifica a média de referência. A página gera-a de `together` e `lastDecade`: bate (0,8244 / 0,7049 e 2,1577 / 1,0376) |
| R1 frase de entrada diz «temperatura» | Resolvido, página igual | «cada ponto, a temperatura de um mês, comparada com a média desse mês em 1931–1960» |
| R2 frase das décadas da média | Resolvido, página igual | «as décadas até aos anos 1970 ficam a menos de 0,5 °C da média de 1931–1960; nos anos 2010, +0,9 °C; entre 2020 e outubro de 2026, +1,6 °C». Valores recalculados: máximo em módulo 0,4225; 2010–19 +0,8625; 2020–out. 2026 +1,5977 |
| R3 ordem das opções do quiz | Resolvido, página igual | «Mais as noites / Por igual / Mais os dias»; a certa já não é a primeira |
| «A mesma escala nas três séries» só depois de desbloquear | Resolvido na página | Antes do palpite a legenda não a tem; depois de desbloquear, tem (testado) |
| R5 linhas do mapa em atraso | Resolvido | Mapa v11 alinhado (título, abertura, Q1, V7) |
| Secção 7 (página por alinhar) | Resolvido | Título, resumo, descrição acessível, dica, ordem (espiral primeiro) e legenda alinhados; ver secção 3 |
| Rev. 7, R1 e R3 (anúncio «Espiral completa» no segundo «Repetir»; comentários antigos de `year-spiral.ts`) | Em aberto, não bloqueantes | Sem efeito no artigo |

## 3. Técnica Veritasium: o que a página mostra antes do palpite

Verifiquei o que o leitor vê e ouve, em ordem: cabeçalho, metadados, primeira frase, espiral, frase das décadas, pergunta, definição, quiz.

| Elemento | Revela dias contra noites? | Como verifiquei |
|---|---|---|
| Título «Portugal continental aqueceu. Mais de dia ou de noite?» (cabeçalho, `<title>`, `og:title`, `twitter:title`) | Não | HTML servido; igual ao rascunho |
| Resumo (`description`, `og:description`, `twitter:description`, subtítulo na página, cartão da primeira página) | Não | «Comparámos as temperaturas máximas e mínimas… Antes de veres a resposta, faz o teu palpite.» Igual ao rascunho |
| Imagem de abertura (`abrigo.svg`, texto alternativo, legenda) | Não | Vista: sol, lua e abrigo sem números. Alt e legenda iguais ao rascunho. É a mesma imagem no cartão da primeira página |
| Imagem social (PNG, `og:image:alt`) | Não | Vista: «Um ano normal no continente (1991–2020), mês a mês»; duas curvas, «Máximas 13,9 °C» e «Mínimas 5,6 °C» (dezembro; no CSV, 13,91 e 5,59). Mostra o ano normal, não a subida, e não responde |
| Frase de entrada e frase das décadas | Não | Só a série média |
| Espiral: título, subtítulo, legenda, rótulos, décadas | Não | Título igual nas três séries; subtítulo «Temperatura média: diferença face a 1931–1960»; legenda com «Na temperatura média, os meses vão de −4,1 a +4,4 °C»; décadas só da média (1931–39 −0,4 °C … 2020–out. 2026 +1,6 °C) |
| Descrição acessível (`aria-describedby`, texto só para leitores de ecrã) | Não | A frase «mais nas máximas do que nas mínimas» saiu. Diz «Mostra a temperatura média; depois de responderes à pergunta seguinte, também as máximas e as mínimas» |
| Dica de interação | Não | Base, mais «As máximas e as mínimas ficam disponíveis depois de responderes à pergunta abaixo.» Sem «Repetir» com movimento reduzido |
| Seletor «Máxima / Média / Mínima» | Não | Os botões «Máxima» e «Mínima» estão visíveis mas `aria-disabled="true"` com `aria-describedby` para «Disponível depois de responderes à pergunta abaixo» |
| Versão sem JavaScript | Não | A espiral estática (`noscript`) é a série média, com as décadas da média e o mesmo título. Não há seletor |
| Pergunta e definição de «dia» e «noite» | Não | «Portugal continental aqueceu. Mas aqueceram mais os dias ou as noites?» |
| Quiz | Não | Sem valores; a resposta («Mais os dias. Vê o gráfico a seguir.») só aparece depois de escolher |
| Tabela «Todos os meses desde 1931», `.csv` | Não bloqueada, por decisão | Abre em «Média» e «Diferença face a 1931–1960». O separador Dados tem as três séries e as comparações (revisão 8: não pedir bloqueio) |

Observações que não pedem correção:
- **O raio e a escala dão uma pista mínima.** Antes do palpite, a escala vai até +7,5 °C e o círculo +6 está rotulado, mas a média só chega a +4,4 °C. Já tinha sido aceite na revisão 8 (não revela qual das séries é mais quente) e a legenda já não diz «a mesma escala nas três séries» enquanto estão bloqueadas.
- **Os dados das três séries estão no código da página** (props do cliente), não no texto nem em nenhum atributo visível. Quem inspeciona o código fonte vê-os. É inevitável numa página estática e é a decisão de quem abre o código; não pedir correção.
- **Sem JavaScript, o quiz não funciona** (os botões aparecem mas não respondem) e V2 fica em branco; a descrição da espiral continua a dizer «depois de responderes à pergunta seguinte, também as máximas e as mínimas», o que, sem JavaScript, nunca acontece. O texto «Os dias.» da secção «Então, dias ou noites?» responde no fim. É o mesmo comportamento do `GuessQuiz` noutros artigos; ver R3.

## 4. O bloqueio e o desbloqueio fazem o que o rascunho diz

Testado num browser (Chromium, 1280×900), com a espiral à vista:

| Comportamento do rascunho | Resultado |
|---|---|
| Abre só com «Média», sem ser possível mudar | Sim. `Média` com `aria-pressed="true"`; `Máxima` e `Mínima` com `aria-disabled="true"` |
| Clicar em «Máxima» ou «Mínima» antes do palpite não faz nada | Sim, com clique (forçado) e com Enter e Espaço no teclado; `Média` continua premida |
| Nota «Disponível depois de responderes à pergunta abaixo» | Sim, ligada aos botões por `aria-describedby`; desaparece ao desbloquear |
| Desbloqueia ao responder ao Q1, qualquer que seja a resposta | Sim (respondi «Mais as noites», errada: desbloqueou) |
| A espiral continua em «Média» (não muda sozinha) | Sim; o subtítulo continua «Temperatura média…» |
| `aria-live` educado: «Já podes ver as máximas e as mínimas na espiral» | Sim, no elemento `aria-live` |
| A dica passa a «O seletor «Máxima / Média / Mínima» troca de série para comparar.» | Sim |
| A legenda passa a incluir «A mesma escala nas três séries» | Sim, em «Média», «Máxima» e «Mínima» |
| Mudar de série mostra a espiral completa nessa série (não volta a animar) | Sim; «Máxima» mostrou logo as décadas todas (−0,5 … +2,2 °C) |
| Desbloqueia sem responder, quando V2 entra no ecrã | Sim. Com o cabeçalho «O que dizem os dados?» à vista, `Máxima` passou a disponível |
| Movimento reduzido: espiral completa, sem «Repetir» e sem a frase sobre «Repetir» | Sim |
| Estado partilhado entre quiz e espiral, não guardado entre visitas | Sim (`SeriesUnlockProvider`); cada carregamento começa bloqueado |
| 360 px: sem deslocamento horizontal da página | Sim (`scrollWidth` = 360); as décadas passam para baixo do gráfico |

Os três testes de `series-lock.test.ts` cobrem a lógica pura (série visível, séries indisponíveis, dica).

## 5. Verificação de factos

Acesso: 2026-12-04. «Rev.» = cálculo meu a partir do CSV.

| Nº | ID | Afirmação | Estado | Valor correto ou nota | Fonte |
|---|---|---|---|---|---|
| C1 | N51 | «Na temperatura média, as décadas até aos anos 1970 ficam a menos de 0,5 °C da média de 1931–1960» | Verificado | Médias: 1931–39 −0,4225; 1940s +0,3595; 1950s +0,0311; 1960s +0,1128; 1970s −0,2697 | CSV; Rev. |
| C2 | N51 | «nos anos 2010, +0,9 °C» | Verificado | +0,8625 | CSV; Rev. |
| C3 | N51 | «entre 2020 e outubro de 2026, +1,6 °C» | Verificado | +1,5977 (82 meses, provisório desde 11/2020) | CSV; Rev. |
| C4 | N51 | «nessa década [anos 1990], 0,8 e 0,7 °C acima da média de 1931–1960» (máximas e mínimas) | Verificado | +0,8244 e +0,7049 | CSV; Rev. |
| C5 | N51 | «entre 2020 e outubro de 2026, +2,2 °C nas máximas e +1,0 °C nas mínimas» | Verificado | +2,1577 e +1,0376 | CSV; Rev. |
| C6 | N51 | Legenda: meses de −3,9 a +7,3 (máximas), −4,1 a +4,4 (média), −4,3 a +4,9 °C (mínimas) | Verificado | −3,875 / +7,258; −4,067 / +4,415; −4,268 / +4,919 | CSV; Rev. |
| C7 | N51 | Décadas das máximas e das mínimas na espiral (por exemplo, máximas 2010–19 +1,4 °C; mínimas 1950–59 0,0 °C) | Verificado | +1,4498; +0,0456 (arredonda a 0,0 sem sinal) | CSV; Rev. |
| C8 | N29 | «17,9 °C, a mais alta desde 1931 nesses dez meses» | Verificado | 17,865 (média dos 10 meses de 2026) | CSV; Rev. |
| C9 | N20, N21, N23, N26, N48 e restantes | Texto de V2, da ressalva e do fecho | Verificado | Sem alterações desde a revisão 8; a página mostra as mesmas casas (por exemplo, janeiro +1,8 / +0,4; março mínimas −0,3; ano +1,9 / +0,7) | Revisão 8 |
| C10 | N11, N15, N38–N46 | V1, fio B e método | Verificado | A página gera-os dos dados; o texto do Método bate com o rascunho | Revisão 8 |

Fora do dossier: nenhum número, data ou atribuição novos. **Correções ao dossier:** nenhuma.

## 6. Rigor

- **Frase das décadas da média.** Salta de «até aos anos 1970» para os anos 2010 e 2020, sem o degrau que a revisão 8 apontava. Os anos 1980 (+0,5) e 1990 (+0,8) ficam na lista de décadas ao lado da espiral e na espiral.
- **«Quase juntas».** Assenta nas médias por década (diferenças máx.−mín. até 0,26 °C nas décadas até aos anos 1990); a frase diz «sobem e descem», sem sugerir subida contínua.
- **Dados incompletos:** 2020–out. 2026 são 82 meses e provisórios, ditos na legenda e no Método.
- **Causalidade:** nenhuma; «estes números mostram quanto aqueceu, não porquê».
- **Generalização:** o fecho «Os dias.» nomeia os dois pares de períodos e a ressalva «Não é uma regra» vem antes.

## 7. Revisão linguística

Ortografia (AO90), brasileirismos, números e unidades, gramática: sem erros novos. Vírgula decimal, «°C» com espaço, «+» e «−» consistentes. As duas frases novas leem-se bem.

## 8. Recomendações (não bloqueantes)

**R1. O título de V2 pode estar no ecrã ao mesmo tempo que o palpite.** Na página a 1280×900, com o quiz a meio do ecrã, o título «Entre 1931–1960 e 2016–2025, as máximas subiram mais do que as mínimas em todos os meses» entra no fundo do ecrã, a cerca de 240 px dos botões do quiz. Em ecrãs de telemóvel o intervalo é maior, mas um leitor com o quiz no topo também o vê. O desbloqueio por visibilidade reconhece isto («a resposta já está à vista») e é o que o rascunho decidiu, por isso não é uma regressão nem bloqueante. É, porém, o único sítio onde a técnica ainda pode falhar. Se o editor quiser fechar o ponto: o bloco de V2 (ou só o seu título) fica colapsado até o leitor responder ou até o quiz sair do ecrã por cima (um `IntersectionObserver` no quiz, em vez de no V2). Custo: código, nenhuma palavra. Se não, aceitar.

**R2. A frase depois de V2 não manda o leitor de volta à espiral (+2 palavras).** «Na espiral, até aos anos 1990 as máximas e as mínimas…» refere-se a um gráfico que está lá no topo, com um seletor que o leitor tem de usar. Proposta: «Na espiral do início, até aos anos 1990…». Contagem: 500 / 500 (passa); para folga, cortar «(cálculo nosso)» na frase seguinte (−2 palavras, 498 / 500; o Método já diz «declives calculados por nós»). Se o editor preferir o texto atual, é aceitável: o leitor acabou de ver as três séries disponíveis.

**R3. Sem JavaScript, o quiz fica morto e a descrição da espiral promete máximas e mínimas.** Sem JavaScript, os botões do quiz aparecem e não respondem; a descrição diz «depois de responderes à pergunta seguinte, também as máximas e as mínimas», que nunca chega. É o comportamento de `GuessQuiz` em todo o site e não afeta o argumento. Se o editor quiser, o quiz sem JavaScript pode não aparecer; não vale a pena mexer no texto.

## 9. Texto revisto (só as passagens com proposta)

**Frase depois de V2** [R2]: «Na espiral do início, até aos anos 1990 as máximas e as mínimas sobem e descem quase juntas (nessa década, 0,8 e 0,7 °C acima da média de 1931–1960). Depois separam-se: entre 2020 e outubro de 2026, +2,2 °C nas máximas e +1,0 °C nas mínimas [N51].» **[EDITOR: R2; sem números novos, +2 palavras; 500 / 500. Para folga, cortar «(cálculo nosso)» na frase das mínimas de 1971–2000: 498 / 500.]**

O resto fica como no rascunho v11.

## 10. Fontes consultadas

Todas a 2026-12-04.
- CSV locais, de `apps/web/public/data/temperatura-portugal/`: `temperatura-continente-mensal.csv` (anomalias e médias recalculadas), `anomalias-1931-1960-mensal.csv`, `normal-1991-2020-continente.csv` (dezembro 13,91 / 5,59).
- Página servida pelo `next dev` local (HTML, metadados, imagem social, cartão da primeira página, browser).
- Código: `apps/web/src/app/(public)/publicacoes/temperatura-portugal/` (`page.tsx`, `article-data.ts`, `SeriesUnlock.tsx`, `YearSpiralChart.tsx`, `opengraph-image.tsx`, `TemperaturaTablesTabs.tsx`, `metodo/page.tsx`), `apps/web/src/lib/temperatura/series-lock.ts` e o seu teste, `apps/web/src/components/article/ModeToggle.tsx` e `GuessQuiz.tsx`.
- Série «Portugal Continental» (PT100) do IPMA e boletins mensais (https://www.ipma.pt/pt/oclima/series.longas/): não reabertos nesta revisão; verificados nas revisões 1 a 8.
- Skill `jornalista-redator` (técnica Veritasium) e `revisao-8.md`.
