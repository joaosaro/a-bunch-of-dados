# Revisão 1: natalidade (etapa 3, revisão independente)

Revisão de 2026-11-28 ao `rascunho.md` v1, com o `dossier.md` e o `mapa-numeros.md` como base. Verificação feita contra os CSV de `apps/web/public/data/natalidade/`, o script, a API do Eurostat (consultada a 2026-11-28) e as páginas do DN/Lusa e da RTP citadas no dossier. Não editei o rascunho, o dossier, o mapa nem o `estado.md`.

Em cada correção, a **origem** é: **dossier** (número, conta ou formulação errada na fonte), **rascunho** (número diferente do dossier ou facto fora do dossier) ou **língua** (língua/legibilidade).

---

## 1. Veredito: Publicar com correções

A tese aguenta-se e os números principais estão certos. 87 764 nascimentos em 2025 (+3,7% face a 2024, +10,3% face a 2021) e o ISF de 1,30 em 2021 e em 2025 batem com as fontes que pude abrir. O título é verdadeiro. A decomposição está aritmeticamente correta e bem apresentada como «conta, não explicação».

O problema está num ponto que o próprio artigo identifica como o mais importante, a quebra de série de 2021/2022 (revisão das estimativas de população), e que o texto depois viola. O artigo diz «antes de comparar dois valores do ISF, confirma que são da mesma série», mas compara o 1,43 de 2019 (população antiga) com o 1,30 de 2025 (população nova) em vários sítios. Faz o mesmo com a taxa bruta, com o número de mulheres e com o contrafactual de «+10 768 bebés / 450 turmas». Há ainda três afirmações sobre mulheres imigrantes que não têm suporte no dossier, e um efeito de base (2021 é o mínimo pandémico) que o texto não diz. Nenhuma correção muda o título nem a conclusão. Há duas que mudam frases do texto corrido (2019 e contrafactual) e uma que obriga a confirmar o INE antes de publicar.

Dimensão: o texto corrido (sem marcadores, de «No início de 2026» ao «Em resumo») tem cerca de 2 750 palavras. O `estado.md` fala em ~1 800 e a casa em 800–1 500. Ver legibilidade.

---

## 2. Verificação de factos

**O que verifiquei de forma independente (pass b):**
- Eurostat, API `demo_gind` e `demo_find`, atualizadas a 2026-11-26: nascimentos 2019 (86 579), 2021 (79 582), 2022 (83 671), 2024 (84 642), 2025 (87 764); taxa bruta 8,4 / 7,6 / 7,8 / 7,5 / 7,7; ISF Eurostat 1960 (3,16), 2013 (1,21), 2019 (1,44), 2021–2024 (1,35 / 1,34 / 1,32 / 1,27), com a marca de quebra de série em 2022; população a 1 de janeiro de 2025 = 11 387 222.
- Eurostat `demo_fordagec`: 79 582 e 84 642 nados-vivos em 2021 e 2024.
- DN/Lusa de 30/04/2026: título completo «Nascimentos aumentaram em Portugal. Um terço dos bebés são de mães estrangeiras»; 87 764 e +3,7% atribuídos ao INE (Estatísticas Vitais 2025).
- RTP: «Partos em Portugal crescem 3,7% em 2025 após recuo no ano anterior»; a página cita a publicação «Estatísticas dos partos» do INE com 26,3% (2024) → 28,8% (2025) de partos de mães de nacionalidade estrangeira e 10,5% para o Brasil. **N35 fica verificado em segunda mão.**
- RTP sobre a população: o título «População residente em Portugal atinge 11,4 milhões. 14% são estrangeiros» existe (conteúdo não lido por mim).
- Todos os CSV (nascimentos, ISF, decomposição, contrafactuais, curvas por idade, nacionalidade, UE) e as contas do rascunho a partir deles.

**O que não consegui verificar:**
- O portal do INE e a PORDATA (página dinâmica): o ISF do INE (1,30 em 2021, 1,34, 1,32, 1,27, 1,30 em 2025) e o 1,43/1,44/1,40 «antes» continuam apenas transcritos pelo analista.
- A Renascença, que devolveu «Service unavailable» (15/01/2026 e 22/04/2026).
- O ficheiro de população antes da revisão (10 749 635).

Legenda: ✅ verificado · ⚠️ impreciso · 🔀 diverge · 🚩 fora do dossier · ❓ não verificável.

| Nº | ID | Afirmação (rascunho) | Estado | Nota |
|---|---|---|---|---|
| C1 | N5 | 87 764 nascimentos em 2025; +3,7% face a 2024 | ✅ | Eurostat, DN/Lusa. 87 764/84 642 = +3,69% |
| C2 | N6 | +8 182 e +10,3% face a 2021; «subiu 10%» no subtítulo | ✅ | 87 764 − 79 582 = 8 182; +10,28%. Ver rigor, ponto 6 (efeito de base) |
| C3 | N3 | 2021 é o ano com menos nascimentos desde 1960 | ✅ | Mínimo da série (79 582), seguido de 2014 (82 367) |
| C4 | N13, N12 | ISF 1,30 em 2021 e em 2025 (INE) | ❓ | Só vem da PORDATA. Eurostat dá 1,35 (2021), cálculo próprio 1,323. Sustenta título, subtítulo e contador: confirmar no INE (ver D5) |
| C5 | N11 | ISF 1,27 em 2024 | ✅ | Eurostat 1,27; INE 1,27 (PORDATA) |
| C6 | N6 | Nascimentos +6,4% de 2021 a 2024; +5 060 | ✅ | 84 642/79 582 = +6,36% |
| C7 | N10 | 1,43 em 2019 (INE) | ✅ ⚠️ | Valor certo (Eurostat 1,44), mas é série antiga: a comparação com 2025 é o problema (C20) |
| C8 | N17 | 2 419 100 mulheres 15–49 a 1/1/2025; +184 992 (+8,3%) vs 2021 | ✅ ⚠️ | Conta certa (CSV). O texto diz que «parte» é de método; ver rigor, ponto 3 |
| C9 | N39 | Sala de cem mulheres: 4,7 / 3,4 / 3,8 / 3,5 | ✅ | 116 321/2 500 084 = 4,65; 82 787/2 435 122 = 3,40; 86 579/2 264 907 = 3,82; 84 642/2 409 534 = 3,51 |
| C10 | N43 | Idade do pico: 32 anos em 2024 | ✅ | 32 anos, 86,2‰. 1990: 25 anos, 112,8‰. 1960: 25 anos, 192,2‰ |
| C11 | N23 | +5 483, +2 944, −3 367; saldo +5 060 | ✅ | Soma exata |
| C12 | N20 | 2000→2013: −37 221; 59% / 41% | ✅ | 22 008/37 221 = 59,1%; (7 012+8 201)/37 221 = 40,9% |
| C13 | N21 | 2013→2019: +16 518 «mais do que se perdeu» | ✅ | 6 167+6 558 = 12 725 < 16 518. A soma dá +3 793 contra +3 792 (arredondamento) |
| C14 | N27 | 95 410 hipotéticos; +10 768 (+12,7%); ~450 turmas de 24 | ⚠️ | Aritmética certa (448,7). **Enviesado pela quebra de série**: ver rigor, ponto 2 |
| C15 | N24 | 1990→2024: −31 679; 62% / 26% / 11% | ✅ | 62,5% / 26,0% / 11,5%. Os três arredondados somam 99 |
| C16 | N16 | 10 749 635 → 11 387 222; +637 587; +5,9% | ✅ | Soma e percentagem certas. 11 387 222 = Eurostat JAN 2025. O «antes» só vem da Renascença |
| C17 | N14, N13 | 1,44 (2023, antes) → 1,32; 0,17 de diferença, 0,05 «verdadeira» | ✅ | 1,44 − 1,27 = 0,17; 1,32 − 1,27 = 0,05; resto 0,12 (= N15) |
| C18 | N14 | «mais 637 mil residentes» ligado ao ISF de **2023** | ⚠️ | O +637 587 é a 31/12/2024, não 2023. Ver §6 |
| C19 | N7, N42, N9 | 3,14 (1960); abaixo de 2,1 desde 1982; mínimo 1,21 em 2013 | ✅ | INE 3,14 / 2,08 (1982); 2,13 em 1981. Eurostat 3,16 / 2,07 |
| C20 | N10, N12 | «menos do que os 1,43 de 2019», «nunca lá voltou» | ⚠️ | Comparação entre séries (população antiga vs nova). Ver rigor, ponto 1 |
| C21 | N40 | Nascimentos −60% de 1960 a 2024 (213 895 → 84 642) | ✅ | −60,4%. A V1b vai até 2025: −59,0% |
| C22 | N37 | PT é o 11.º ISF mais baixo da UE27; MT 1,01, ES 1,10, IT 1,18, FR 1,61, BG 1,72 | ✅ | Ordem confirmada em `isf-ue-2024.csv` (11.º). Valores batem |
| C23 | N30 | 1.º filho: 24,9 (1990), 30,3 (2024); 30,2–30,4 desde 2020; ~0,2 anos/ano (1990–2015) | ✅ | 2020–2024: 30,2 / 30,4 / 30,4 / 30,2 / 30,3. (29,5 − 24,9)/25 = 0,18 |
| C24 | N31 | 26,2% (2024), 13,6% (2021), 8,4% (2015); «quase o dobro», «mais do triplo» | ✅ | ×1,93 e ×3,12 |
| C25 | N32 | 33,0% nascidas no estrangeiro (2024); 18,9% (2010) | ✅ | CSV |
| C26 | N33, N36 | −6 274 / +11 336; 62 498 (−31% vs 2010); 22 144 («o dobro de 2021») | ✅ | −9,1%, +104,9%, −31,0%. As duas variações somam 5 062 (nacionalidade desconhecida em 2 nascimentos de 2021) |
| C27 | N19 | Taxa bruta 7,6 → 7,7; «quase não se mexe» | ⚠️ | Valores certos, comparação atravessa a quebra (ver rigor, ponto 3) |
| C28 | N30 | Idade ao 1.º filho 30,4 → 30,3 na T1 | ✅ | |
| C29 | E1 | Títulos «Muito mais bebés nascidos em 2025» (Renascença, janeiro) e «Nascimentos aumentaram em Portugal» (DN/Lusa, abril) | ✅ ❓ | DN confirmado (título completo: ver língua L8). Renascença: página indisponível; só conheço o título pelo URL |
| C30 | E1 | A abertura diz que a conclusão que «parece óbvia» é «voltámos a ter mais filhos» | ⚠️ | Os títulos falam de nascimentos, não de filhos por mulher. Ver rigor, ponto 7 |
| C31 | N35 | 28,8% dos partos de 2025 com mãe estrangeira (frase [PENDENTE]) | ✅ | Confirmado em segunda mão (RTP, a citar «Estatísticas dos partos» do INE). Pode manter, com a atribuição «segundo o INE, citado pela RTP/Lusa» |
| C32 | A2 | 22/06/2026: primeiras estimativas «totalmente a partir de registos administrativos»; revisão de 2021–2024 | ❓ | Só em segunda mão (RTP). A quebra de série do Eurostat em 2022 é consistente com isto |
| C33 | — | «Sobretudo imigrantes» (§3) | 🚩 | Sem número nem fonte no dossier. Ver rigor, ponto 5 |
| C34 | — | «Uma parte das mulheres a mais na sala veio de fora»; «há mais mulheres estrangeiras em idade fértil»; «o número de mulheres em idade fértil subiu com a imigração» (§5, §7) | 🚩 | O dossier só tem **nascimentos** por nacionalidade, não mulheres 15–49 por nacionalidade |
| C35 | — | O «um em cada três» dos títulos conta mães nascidas no estrangeiro | ⚠️ | Inferência do analista (33,0% é 2024; os títulos são de 2025). O DN/Lusa não define o critério. Dizer «provavelmente» |
| C36 | N12 | ISF de 2025 «provisório» (V1, T1, Dados) | ⚠️ | O dossier diz «estado não indicado; tratar como provisório» |

Mapa de números: sem erros de ID nem de valor. Faltam duas linhas: «35 taxas» (15 a 49 anos, conta certa, só no Método) e a atribuição de 28,8% passou de pendente a confirmada em segunda mão (C31). O mapa deve passar a marcar também como dependentes da PORDATA todos os valores do ISF do INE (C4).

---

## 3. Rigor económico e demográfico

1. **A quebra de série contamina as comparações com 2019.** O ISF do INE está revisto de 2021 a 2024 (população nova) e **não** de 2019 e 2020 (1,43 e 1,41, população antiga). A revisão baixou o ISF em 0,05 (2021) a 0,13 (2024). O texto diz «Em 2025 voltou a 1,30: o mesmo de 2021 e menos do que os 1,43 de 2019», «na série atual nunca lá voltou» (§3), «tantos como em 2021, menos do que em 2019» (§7), e o dossier repete o mesmo em E1 e A2. Isto compara duas séries, o que o artigo diz que não se deve fazer. Se 2019 tivesse a revisão de 2021 (−0,05), o valor seria cerca de 1,38 e a diferença para 1,30 ficaria quase pela metade. Correção: dizer que 2019 está na série antiga («1,43 na série antiga, que não é comparável com a atual») e tirar «nunca voltou ao nível de 2019» ou qualificá-lo («a revisão não chegou a 2019, por isso a diferença está sobrestimada»). O 2021 revisto do INE (1,30) é, aliás, a base mais frágil da tese: de 2020 (1,41, antigo) a 2021 (1,30, novo) há uma queda de 0,11, em boa parte de método.
2. **Contrafactual enviesado (N27).** «Mulheres de 2024 com as taxas de 2019» multiplica taxas calculadas com a população antiga (denominadores mais pequenos, taxas mais altas) por mulheres da população revista. O resultado de +10 768 bebés (+12,7%, «450 turmas») é uma sobrestimativa de dimensão desconhecida. Ordem de grandeza ilustrativa, só para o analista (não para o texto): se as taxas de 2019 fossem corrigidas como as de 2021 (cerca de −4%), o excesso cairia para cerca de 7 000 (+8%). Correção: ou o analista recalcula/qualifica, ou o parágrafo sai (também ajuda no comprimento). O mesmo vale para a decomposição 2019→2024 (N22, só nos Dados).
3. **A mesma quebra afeta «mais mulheres» e a taxa bruta.** Na API do Eurostat, a população a 1 de janeiro passa de 10 394 297 (2021) a 10 599 117 (2022, marca de quebra): +2,0% num ano, e boa parte não é crescimento real. O efeito «mais mulheres» (+5 483) usa a média de 1/1/2021 (antigo) e 1/1/2022 (novo), por isso fica empolado, e o efeito das taxas (−3 367), subavaliado em módulo. A diferença entre o ISF calculado (1,323) e o do INE (1,30) sugere uns 2%, ou cerca de 1 400 nascimentos (estimativa do editor). O sentido da conclusão não muda, mas a §2 diz «todo o aumento vem de haver mais mulheres» sem qualquer ressalva (o aviso está só na §1 e só para N17). A taxa bruta de 7,6 (2021, população antiga) contra 7,7 (2025, nova) mostra a mesma coisa: com nascimentos +10%, a população implícita sobe cerca de 9%. «Quase não se mexe» é, em parte, artefacto. Correção: repetir o aviso na §2 e na T1; trocar «quase não se mexe» por uma frase que não dependa da comparação.
4. **Os 0,03 não são tratados por igual.** O texto diz que a subida de 1,27 para 1,30 «não é uma recuperação, é uma diferença do tamanho das revisões», mas responde «Desceu» (Q1) a 1,30 → 1,27, que é a mesma diferença no outro sentido (e, na série do INE, 2021→2022 sobe 0,04). O argumento sólido é o do cálculo próprio (1,323 → 1,269, −0,05) e da decomposição. Correção: Q1 passar a «Não subiu» ou «Ficou praticamente igual, com tendência a descer», ou apoiar a descida no cálculo; deixar a regra dos 0,03 simétrica.
5. **«Sobretudo imigrantes» e «mulheres a mais veio de fora» não estão no dossier.** O dossier tem nascimentos por nacionalidade da mãe (N31–N36), não mulheres em idade fértil por nacionalidade, nem a decomposição da revisão de 637 587 por origem. Os títulos da imprensa (14% estrangeiros) tornam a hipótese plausível, mas é afirmação do jornalista. Correção: dizer o que os dados dizem («os nascimentos de mães estrangeiras explicam todo o aumento») e deixar a ligação às mulheres em idade fértil como hipótese («é provável que...») ou tirá-la. A frase «O que se sabe é que há mais mulheres estrangeiras em idade fértil» (§5) é a mais problemática: não se sabe, no dossier.
6. **Efeito de base não dito.** Os +10% partem do mínimo da série (2021, ano de pandemia). Face a 2019, o aumento é de 1,4% (87 764 contra 86 579). O texto diz que 2021 é o mínimo, mas não que os nascimentos de 2025 só voltaram ao nível de 2017–2019 (86–87 mil). É informação que ajuda o leitor e sustenta o argumento (o que sobe, vindo do fundo, não é «recuperação»). 86 579 está no CSV e na decomposição, mas não tem ID: pedir ao analista (origem: rascunho/dossier).
7. **Espantalho na abertura.** «A conclusão que parece óbvia é que voltámos a ter mais filhos»: os títulos citados falam de nascimentos, e o dossier (E1) não traz prova de que o leitor conclua isso. Reformular («Muitos leitores concluiriam...») ou citar quem diz que a natalidade «recupera». O mesmo para a §7 («Quando ouvires "nascem mais bebés, a natalidade está a recuperar"»): é uma citação hipotética, convém que o texto o diga.
8. **«Seis em cada dez» e «cada mulher ter menos filhos» (Resumo).** O efeito das taxas por idade inclui o adiamento (efeito de calendário), que o próprio artigo explica na §4 e no cuidado 3. A formulação do resumo («vêm de cada mulher ter menos filhos») ignora isso. Usar «de taxas de fecundidade mais baixas em cada idade». O 62% de 1990–2024 atravessa também a quebra de série (1990 antigo, 2024 novo), mas aí o enviesamento é provavelmente menor e a ressalva do Método chega.
9. **Escala do contador.** «mais 8 182 do que em 2021» tem escala (87 764, +10,3%). OK. Os 450 turmas são só conversão ilustrativa (o artigo avisa); sairiam com o contrafactual.
10. **O que está bem:** «É uma conta, não uma explicação»; a regra da mesma série; a separação nacionalidade/naturalidade; partos ≠ nados-vivos; nenhuma causa afirmada; nenhuma afirmação sobre fecundidade das estrangeiras.

---

## 4. Revisão linguística (PT-PT)

**Ortografia / AO90.** Sem erros. «Facto», «económico», «contacto» não aparecem mal.

**Brasileirismos.** Nenhum encontrado. Sem gerúndios progressivos.

**Números e unidades.**
- L1. Espaço de milhares: usar espaço fino/inseparável (`87 764`, `1 234`) para o número não partir na mudança de linha (o rascunho usa espaço normal). Aplicação no componente, não no texto.
- L2. Sem «mil milhões» nem «bilião»: não aplicável.
- L3. «p.p.» não é usado; as subidas do ISF são em «filhos por mulher», não em %, correto. «Subir 0,03»: acrescentar a unidade na primeira ocorrência («0,03 filhos por mulher»).
- L4. Percentagens com vírgula: corretas.

**Gramática e estilo.**
- L5. Abertura: «cada mulher tinha, em média, 1,30 filhos» → «teria» (ISF é indicador de período). Corrigido no subtítulo («mede quantos filhos tem cada mulher», aceitável pelo uso do INE) mas não no corpo.
- L6. «mais do triplo de 2015» → «mais de três vezes o de 2015».
- L7. «os dois números mais citados ... andam em sentidos diferentes»: 2021→2025 o ISF fica igual, não desce. «Um sobe e o outro não» é mais exato. (Rascunho, não língua pura.)
- L8. Citações de títulos: o DN é «Nascimentos aumentaram em Portugal. Um terço dos bebés são de mães estrangeiras». O rascunho cita só a primeira parte; está certo se for assinalado como excerto, mas aqui a segunda parte é precisamente o equívoco que o artigo vai desmontar na §5: vale a pena citá-lo inteiro. A Renascença: o título completo continua «…aumento é um pouco maior do que esperavam»; não consegui abrir a página, o analista deve confirmar a grafia exata.
- L9. T1, título: «quatro números, três histórias» é incoerente: das quatro linhas, uma sobe e três ficam iguais. Sugestão: «2021 e 2025: quatro números, uma só subida».
- L10. V5, título: «Desde 2021, os bebés a mais são todos de mães estrangeiras» → «De 2021 a 2024» (não há nacionalidade para 2025). V1b: «caíram 60%» é de 2024; a vista vai até 2025 (−59%). Escrever «quase 60%» ou fixar 2024.
- L11. Registo misto (tu: «imagina», «confirma»; nós: «vamos ver», «não estimámos»). Consistente com a casa; só confirmar com o artigo mais recente.
- L12. A expressão «uma diferença do tamanho das revisões de que falamos adiante» (§1) faz referência a uma coisa que o leitor ainda não conhece. Ver legibilidade.

---

## 5. Legibilidade

1. **Comprimento (~2 750 palavras).** É quase o dobro do tecto da casa. Cortes que não custam à tese: o parágrafo do contrafactual e das turmas (§2), que também é o que tem o problema de rigor; a frase da UE (§4) ou passá-la a gráfico; metade da §4 sobre idade da mãe-tipo; o parágrafo dos «cuidados» da §6 que repete a §3; o §7 antes do resumo. Isto leva-o a perto de 2 000 palavras sem perder nenhum achado.
2. **Densidade de números.** Vários parágrafos com mais de três números. Exemplo (§3): «de 10 749 635 para 11 387 222 pessoas: mais 637 587, ou 5,9%» → «de 10,7 para 11,4 milhões de pessoas (+5,9%)». Os valores exatos ficam no gráfico e nos Dados. Exemplo (§4): «Malta 1,01, Espanha 1,10 e Itália 1,18; França 1,61 e a Bulgária, a mais alta, 1,72» → «de 1,01 em Malta a 1,72 na Bulgária; Portugal fica no terço mais baixo».
3. **Introduzir a ideia antes do termo.** A §1 diz «uma diferença do tamanho das revisões de que falamos adiante» sem o leitor saber que há revisões. Trocar por «Um ano a subir 0,03 ainda não é uma recuperação; é uma diferença do tamanho das revisões que veremos na secção 3», ou simplesmente «da ordem de grandeza das correções que veremos na secção 3».
4. **Sala de cem mulheres.** A imagem é boa, mas a frase «com as idades da média do país» é ambígua e a taxa por 100 mulheres é afinal a taxa geral, que depende da estrutura etária (o que o parágrafo seguinte diz que o ISF não faz). Sugestão: «Imagina uma sala com cem mulheres entre os 15 e os 49 anos, como as do país. Em 1990 nasceram nessa sala 4,7 bebés num ano…» e acrescentar uma meia frase a dizer que a idade das mulheres também conta (já está no parágrafo a seguir).
5. **Perguntas de «adivinha» Q1 e Q2.** Q1 («Desceu» com 1,30 → 1,27) é o ponto mais discutível (rigor, ponto 4). Q3 (1,44, 1,40 ou 1,32) é muito boa. Q4 opcional: dado o comprimento, cortar.

---

## 6. Texto revisto: passagens a substituir

Não reproduzo o artigo completo (não se pediu e há decisões do editor em aberto). Substituições propostas, por ordem de aparição:

- **Abertura, 2.º parágrafo.** «A conclusão que parece óbvia é que voltámos a ter mais filhos. Os dados não a sustentam.» → «Seria fácil concluir que voltámos a ter mais filhos. Os dados não o dizem. [EDITOR: ou citar quem diz que a natalidade «recupera»; os títulos citados só falam de nascimentos.]»
- **Abertura.** «cada mulher tinha, em média, 1,30 filhos» → «cada mulher teria, em média, 1,30 filhos» (ritmo desse ano).
- **§1.** «Desceu. De 2021 para 2024, os nascimentos subiram 6,4%, e o ISF passou de 1,30 para 1,27 [...] Em 2025 voltou a 1,30: o mesmo de 2021 e menos do que os 1,43 de 2019, antes da pandemia» → «Não subiu. De 2021 para 2024, os nascimentos subiram 6,4% e o ISF passou de 1,30 para 1,27; em 2025 voltou a 1,30. Em ambos os sentidos, a diferença é pequena e do tamanho das correções que veremos na secção 3. [EDITOR: retirar «menos do que os 1,43 de 2019»; 2019 está na série antiga, ver rigor, ponto 1.]»
- **Acrescentar (após o contador/§1).** «Os nascimentos de 2025 são só 1,4% acima dos de 2019 (86 579): subimos do fundo de 2021, não de um nível normal.» [EDITOR: 86 579 está no CSV mas sem ID no dossier; pedir ao analista.]
- **§2, depois de «Saldo: mais 5 060».** Acrescentar: «Parte do aumento do número de mulheres é de método: a população de 2021 é a antiga e a de 2022 em diante é a revista (secção 3). A conclusão não muda, mas a parte das mulheres é, por isso, um limite máximo.»
- **§2, parágrafo «Outra forma de ver o peso das taxas».** Cortar (ver rigor, ponto 2), ou, se ficar, «Com as taxas de 2019 haveria mais bebés, mas o valor de 2019 usa a população antiga e a diferença está sobrestimada». [EDITOR: sem o número até o analista recalcular.]
- **§3.** «o país tinha mais 637 mil residentes do que se pensava» → «no fim de 2024, o país tinha mais 637 mil residentes do que se pensava». «sobretudo imigrantes» → tirar, ou «em boa parte, segundo a imprensa, imigrantes [EDITOR: sem dado no dossier]».
- **§3, «Na série atual, nunca lá voltou».** → «Na série atual (2021 em diante), anda entre 1,27 e 1,34; o valor de 2019 é da série antiga e não é comparável.»
- **§4.** «A longo prazo, o que pesa é que cada mulher, em cada idade, tem menos filhos» (ok). No Resumo: «cada mulher ter menos filhos» → «taxas de fecundidade mais baixas em cada idade».
- **§5, abertura.** «Uma parte das mulheres a mais na sala veio de fora.» → «Quem são as mães destes bebés?» (ou «Os bebés a mais têm mães estrangeiras»). Tirar «O que se sabe é que há mais mulheres estrangeiras em idade fértil, e mais mulheres trazem mais bebés, não mais filhos por mulher.» → «Mais mulheres em idade fértil trazem mais bebés, mas não mais filhos por mulher.»
- **§5.** «O "um em cada três" dos títulos é outra conta: mães nascidas no estrangeiro» → «O "um em cada três" dos títulos é, provavelmente, outra conta: mães nascidas no estrangeiro (33,0% em 2024) [EDITOR: o DN/Lusa não define o critério]».
- **§5, frase [PENDENTE N35].** Pode ficar (C31), atribuída ao INE «citado pela Lusa/RTP», sem a etiqueta de pendente.
- **§7.** «o número de mulheres em idade fértil subiu com a imigração» → «o número de mulheres em idade fértil subiu (em parte, por mudança de método, e provavelmente também pela imigração)». A citação «nascem mais bebés, a natalidade está a recuperar» deve ser apresentada como hipotética.
- **T1.** Título → «2021 e 2025: quatro números, uma só subida». Acrescentar à nota que a taxa bruta de 2021 usa a população antiga.
- **V1/T1/Dados.** «ISF provisório» → «dado mais recente; o INE ainda não o classificou» ou manter «provisório» só se o INE o disser.

---

## 7. Correções ao dossier

D1. **Quebra de série não carregada para as contas.** A ressalva «2021 sem quebra» cobre só o ISF de 2021. Não cobre: o contrafactual N27 (taxas de 2019 antigas × mulheres de 2024 novas), N22 (2019→2024), N17 (mulheres 2021→2025), N19 (taxa bruta 2021 vs 2025) e a decomposição N23. A2 e E1 afirmam que o ISF «nunca voltou ao nível de 2019» na série atual, quando 2019 não está na série atual. Acrescentar uma ressalva e, se possível, uma estimativa do ISF de 2019–2020 na base nova, ou a indicação de que o INE não a publicou. Gravidade: alta.
D2. **E3: «Fica abaixo de 2,1 com ou sem imigração».** Não há ISF por nacionalidade (o dossier diz-o noutro sítio); a frase não tem suporte. Retirar. Gravidade: média (não passou ao rascunho).
D3. **A2: «sobretudo imigrantes».** Sem fonte nem número (mulheres 15–49 revistas, por nacionalidade, ou componentes da revisão de 637 587). Dar fonte ou retirar. Gravidade: média.
D4. **N12 «provisório».** O próprio dossier diz «estado não indicado». Uniformizar. Gravidade: baixa.
D5. **Dependência de PORDATA/segunda mão mais ampla do que o dossier assume.** Pendentes listados: 1,43 de 2022 e 28,8%. Mas todo o ISF do INE (incluindo 1,30 de 2021 e 2025, que sustentam o título) vem da PORDATA, e a população «antes» (10 749 635) só da Renascença. N35 pode passar a «confirmado em segunda mão» (RTP). Gravidade: média, antes de publicar.
D6. **N32/ressalvas: «os títulos ... correspondem à naturalidade».** É inferência; DN/Lusa não define o critério e 33,0% é de 2024 (os títulos são de 2025). Marcar como hipótese. Gravidade: baixa.
D7. **N38 «definitivo; não verificado».** Contradição de rótulo (sem uso no texto). Gravidade: baixa.
D8. **Falta N para 2019:** nascimentos 86 579 (+1,4% de 2019 a 2025), necessário para o efeito de base. Gravidade: média.

---

## 8. Lista curta de correções (por ordem de gravidade)

1. **Alta, dossier + rascunho.** Comparações com o ISF de 2019 (série antiga) em §1, §3, §7 e dossier E1/A2: retirar «menos do que 2019» / «nunca lá voltou» ou qualificar.
2. **Alta, dossier + rascunho.** Contrafactual 95 410 / +10 768 / 450 turmas enviesado pela quebra de série: recalcular ou cortar.
3. **Alta, dossier.** Confirmar no INE o ISF 1,30 de 2021 e 2025 (e 1,34/1,32/1,27) antes de publicar; hoje só PORDATA. Alargar a lista de pendentes.
4. **Média, rascunho + dossier.** §2 («todo o aumento vem de haver mais mulheres») e taxa bruta («quase não se mexe») sem aviso da quebra de série.
5. **Média, rascunho.** Efeito de base: +10% parte do mínimo de 2021; face a 2019, +1,4%. Dizê-lo (N a pedir ao analista).
6. **Média, rascunho.** Q1/§1 tratam de forma assimétrica os 0,03: «Desceu» vs «não é recuperação».
7. **Média, rascunho (fora do dossier).** «Sobretudo imigrantes», «mulheres a mais veio de fora», «há mais mulheres estrangeiras em idade fértil» (§3, §5, §7): sem dado.
8. **Média, dossier.** E3 «abaixo de 2,1 com ou sem imigração» e A2 «sobretudo imigrantes» sem suporte.
9. **Média, rascunho.** «mais 637 mil residentes» ligado a 2023, mas é a 31/12/2024.
10. **Média, língua/rascunho.** «cada mulher tinha 1,30 filhos» → «teria»; Resumo «cada mulher ter menos filhos» → «taxas mais baixas em cada idade».
11. **Média, língua.** Comprimento ~2 750 palavras contra 800–1 500: cortar contrafactual, UE, parte da §4 e repetições da §6/§7.
12. **Baixa, rascunho.** Abertura atribui à imprensa uma conclusão («voltámos a ter mais filhos») que os títulos não dizem; citar o título completo do DN.
13. **Baixa, rascunho.** «um em cada três» dos títulos = naturalidade: dizer «provavelmente».
14. **Baixa, rascunho.** «ISF provisório»: o dossier diz «estado não indicado».
15. **Baixa, língua.** Título T1 «quatro números, três histórias»; V5 «Desde 2021» → «De 2021 a 2024»; V1b «60%» vs 2025 (−59%); «mais do triplo» → «mais de três vezes»; referência adiantada a «revisões» na §1.
16. **Baixa, dossier.** N35 pode passar a «confirmado em segunda mão»; N38 sem rótulo «definitivo»; falta o ID dos 86 579 de 2019.

---

## 9. Fontes consultadas (acesso a 2026-11-28)

- Eurostat, API de disseminação, `demo_gind` (LBIRTH, JAN, GBIRTHRT), `demo_find` (TOTFERRT) e `demo_fordagec`, atualizados a 2026-11-26: https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/
- CSV de `apps/web/public/data/natalidade/` e `scripts/build-natalidade.py` (contas refeitas a partir dos CSV).
- DN/Lusa, 30/04/2026: https://www.dn.pt/sociedade/nascimentos-aumentaram-em-portugal-um-tero-dos-bebs-so-de-mes-estrangeiras
- RTP, «Partos em Portugal crescem 3,7% em 2025 após recuo no ano anterior»: https://www.rtp.pt/noticias/pais/partos-em-portugal-crescem-37-em-2025-apos-recuo-no-ano-anterior_n1745914
- RTP, «População residente em Portugal atinge 11,4 milhões. 14% são estrangeiros» (só o título): https://www.rtp.pt/noticias/pais/populacao-residente-em-portugal-atinge-114-milhoes-14-sao-estrangeiros_n1748664
- Não consegui abrir: rr.pt (Renascença, indisponível), portal do INE e PORDATA (ISF do INE).
