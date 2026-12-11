# Revisão 4: chuva-portugal

Revisor independente (skill `editor-dados`; o dossier diz «temas: nenhum», por isso não carreguei skill de tema). Rascunho v8, dossier corrigido (N1–N85) e mapa de números v8, de 2026-12-08. Data de publicação assumida: 8 de dezembro de 2026 (hoje).

**Âmbito: revisão completa, não parcial.** O pedido não dizia o que mudou desde a revisão 3, e entre a v5 (revista) e a v8 mudou muita coisa: sem Q0 nem blocos ocultos, V1 e V2 em percentagem de um ano normal, V2 com dois separadores, V3 com onze janelas. Li o rascunho inteiro e refiz as duas passagens (artigo contra dossier; dossier contra fonte primária) sem aceitar nada das revisões anteriores. Li também o código de formatação dos gráficos (`lib/format.ts`, `create-annual-rain-chart.ts`) só para o ponto R5; não revi o texto da página implementada, os separadores Dados e Método, nem vi os gráficos no ecrã.

`python3 -I scripts/count-words.py editorial/chuva-portugal/rascunho.md`: **1328 / 1800 palavras (passa)**. Com as minhas correções (cópia temporária, rascunho intacto): 1333.

## 1. Veredito

**Publicar com correções.** 0 correções bloqueantes, 10 recomendações (2 de prioridade alta).

Os números estão certos. Recalculei de raiz a série do continente (1931–2020 da série longa do IPMA, descarregada da página; 2020–2025 dos seis boletins anuais, abertos um a um), todas as tendências e intervalos, as médias por década, os dez anos mais secos e as percentagens da normal; recalculei também, a partir dos ficheiros diários do ECA&D, as 11 capitais e os dias de chuva de Lisboa desde 1941, e conferi nas fichas do IPMA as normais de Faro e do Porto. Tudo bate com o dossier e com o artigo. As citações do DN confirmam-se. Não há factos fora do dossier.

Os problemas são de formulação e de rigor fino, não de factos. Os dois mais importantes: (R1) o título do V1 diz «sem rumo», mais forte do que os dados (a reta desce 2% por década, com margem que inclui zero); (R2) a reta desde 2000 (−2,25% por década) e a reta desde 1931 (−2,39% por década) têm quase o mesmo declive, e o artigo diz «cerca de 2%» nas duas sem explicar porque uma se distingue de zero e a outra não. Um leitor atento fica sem perceber, e pode concluir que a descida parou, o que os dados não dizem. Nenhuma correção muda o título nem o argumento principal.

### Correções bloqueantes

Nenhuma.

**Nota de política sobre a técnica Veritasium (não é defeito do rascunho).** O rascunho já não tem nenhum momento em que o leitor se compromete antes de ver (decisões do editor a 2026-12-08, registadas em `estado.md`: «adivinhar desnecessário» e «mostra logo o gráfico em baixo, não escondas nunca»). A skill `jornalista-redator` (passo 2 da técnica e lista de verificação: «Pelo menos um momento em que o leitor adivinha antes de ver») e a regra do `editor-dados` continuam a pedi-lo. Li-o assim: o título e o subtítulo não dão a resposta, nenhum parágrafo responde antes da pergunta, e a resposta vem no gráfico, a seguir à pergunta, por decisão expressa do editor; por isso não classifico como bloqueante. Se a regra for lida à letra, passa a bloqueante, e a solução não é de texto: ou o editor regista a exceção, ou se atualizam a skill e a versão do fluxo (`versoes.md`).

### Recomendações

- **R1 (alta). V1: «sem rumo» afirma mais do que os dados mostram.** O título do gráfico, «Desde 2000, a chuva sobe e desce sem rumo», aparece por cima de uma reta que desce 2% por década (−2,25; IC95 de −15,04 a +10,54). A secção 1 diz bem que «26 anos tão irregulares não excluem uma descida»; o título contradiz-a, e é a frase que quem só olha para o gráfico leva. O próprio rascunho diz que desde 2000 é «não se vê descida, nunca “não desce”». O «Em resumo» já usa «sem rumo visível». Correção: título «Desde 2000, a chuva sobe e desce sem rumo visível» (aplicada na especificação do texto revisto).
- **R2 (alta). A reta desde 2000 e a reta desde 1931 têm quase o mesmo declive.** Recalculei: 2000–2025, −18,4 mm por década (−2,25% da normal); 1931–2025, −19,6 mm por década (−2,39%). Os declives de Sen, que não dependem de extremos, são −18,1 e −18,6. A secção 1 diz «desce 2%… não se distingue de zero»; a secção 2 diz «desce cerca de 2%… com a margem toda do lado da descida». O que muda é só a largura da margem (26 anos contra 95). Sem isto dito, o contraste «desde 2000 não se vê descida; antes sim» lê-se como «a descida parou», e os dados não o dizem: dizem que 26 anos não chegam para ver uma descida do ritmo de longo prazo. A leitura por décadas (97,4%, 101,5%, 98,2%: quase planas desde os anos 2000) é descritiva e está certa, mas é outra coisa. Correção aplicada: uma frase na secção 2 («quase o mesmo ritmo da reta desde 2000. A diferença está na margem de incerteza…»). O fecho (secção 6) pode manter-se.
- **R3 (média). Unidades misturadas na secção 1.** O editor decidiu que os leitores não leem milímetros, e V1 está em %; mas no texto a seguir aparecem 838, 811 e 816 mm por ano, 184 mm, 46 mm, e o «Em resumo» dá 812 mm e 819 mm. É o salto de unidade que a decisão queria evitar. Sugestão: passar 838/811/816 a % da normal (cálculo do revisor sobre N68, a registar pelo analista: 102,3%; 99,0%; 99,6%, ou seja, 102%, 99% e 100%), e dizer o 184 mm em % (184,2 ÷ 819,3 = 22,5%, também a registar). Não apliquei, porque são números novos fora do dossier; fica como pedido ao analista.
- **R4 (média). Pronome ambíguo e escopo de «o mais chuvoso».** (a) «…99% de um ano normal, a média de 1991 a 2020 (819 mm…). Mas as duas partilham 21 anos»: «as duas» não tem antecedente claro. (b) «2005 e 2014, o ano mais seco e o mais chuvoso» vem logo depois de «os anos mais secos desde 1931»; um leitor pode ler «mais chuvoso desde 1931», e 2014 é só o 17.º (N6). Aplicado: «o ano mais seco e o mais chuvoso do gráfico» e «esses dois períodos partilham 21 anos».
- **R5 (média). Arredondar duas vezes põe «102%» numa barra cujo valor é 101%.** O gráfico de décadas escreve `formatPct(row.pct, 0)` sobre o valor já arredondado a uma casa. Anos 2010: valor exato 101,49%, no CSV 101,5, rótulo «102%» (devia ser 101%). O mesmo acontece, nas dicas do separador «Anos», em 1933 (90,47 → mostra 91, devia 90), 1934 (105,49 → 106, devia 105), 1961 (125,46 → 126, devia 125) e 1977 (145,47 → 146, devia 145). Confirmei com `Intl.NumberFormat('pt-PT')` (101,5 → «102»). Diferença de um ponto, mas é um número errado no ecrã. Correção: arredondar a partir de mm ÷ normal exata, não do CSV. O dossier devia guardar duas casas (ver Correções ao dossier).
- **R6 (média). Repetições e frases densas.** (a) A linha por baixo do HeroCounter («A reta de tendência desce 46 mm entre 2000 e 2025, cerca de 6% de um ano normal») e a frase seguinte do texto dizem a mesma coisa quase palavra por palavra; cortar a linha do contador (as especificações não contam para as palavras, mas contam para o leitor). (b) A secção 1 repete em prosa a chave de V1 («desce 2%… descer 15% como subir 11%»); a explicação de «reta de tendência» é o que falta ao leitor, os números já estão no gráfico. (c) O primeiro parágrafo da secção 5 tem nove números, e uma frase com sete («24 mm… 117 mm… 61… 13… 200 mm… 40 mm»); aplicado: a frase parte-se em duas.
- **R7 (média). Secção 3, último parágrafo: afirma e desfaz.** «Lisboa ficou ao nível de Londres e de Paris: 659 mm… contra 645 e 651» e, duas orações depois, «não se comparam com os 797 mm de cima», quando as estações de Lisboa são outras, provisórias e encadeadas (Gago Coutinho, Geofísico, Relógio). Se o 659 não se compara com o 797, a comparação com Londres e Paris também merece a mesma cautela, e a frase «ficou ao nível» é um achado só em texto, sem gráfico. Correção aplicada: ficar só com a ressalva e remeter para a tabela do separador Dados (−17 palavras).
- **R8 (baixa). Fim da secção 4 e fio B.** O parágrafo de Lisboa (81 para 74 dias, tendência «não demonstrada») é um achado só em texto e acrescenta um terceiro valor de dias de chuva de Lisboa (73, 74, 76); já era candidato a corte na revisão 3 (R9b). Mantive-o no texto revisto, decisão do editor. Além disso, entre o fio B do guarda-chuva (secção 3) e o regresso da Inês (secção 5) passam V5, dois parágrafos de dias de chuva, o parágrafo de Santos e V3: mais de dois blocos técnicos seguidos sem fio B. Cortar o parágrafo de Lisboa já reduz o problema.
- **R9 (baixa). «220 mm em 65 anos».** A reta desde 1961 vai de 1961 a 2025: 64 anos de intervalo (−34,3 × 6,4 = −219,5), os 65 são valores. É o mesmo ponto que o HeroCounter já resolve com «entre 2000 e 2025» (N79). Aplicado: «entre 1961 e 2025». Fica também uma nota baixa: «um quarto do que muda de um ano para o outro» compara uma deriva de 25 anos com um salto anual; ilustra bem que o ruído domina, mas não tem interpretação estatística. Pode ficar.
- **R10 (baixa). V2: o que sustenta a conclusão está no separador que não abre por defeito.** «Seis dos dez anos mais secos» (também na Conclusão e no «Em resumo») e a reta 1931–2025 só se veem em «Anos». O texto remete para esse separador, o que é aceitável. «Dos dez mais chuvosos, nenhum» não aparece assinalado em nenhum separador: ou se marca no gráfico, ou se tira a frase (11 palavras).

### Técnica Veritasium e «Os gráficos primeiro»
- **Título e subtítulo:** passam. O título dá como certa uma premissa verdadeira (N14) e pergunta «desde quando»; o subtítulo não responde. O campo `summary` do `content.ts` é o subtítulo, sem a resposta.
- **Pergunta → gráfico → resposta:** cumprido nas secções 1 a 4. A secção 5 abre com a citação de Santos e a resposta em texto, e só depois vem V3 (pergunta sem gráfico antes); aceitável, mas a ordem pergunta → V3 → texto era mais coerente com as outras.
- **Achados só em texto:** o parágrafo de Lisboa (R8), a frase de 2020–2025 (R7), «nenhum dos dez mais chuvosos» (R10).
- **Fugas:** nenhuma antes da pergunta. A «Conclusão» (metadados) dá a resposta, mas só serve para partilha e listagens (confirmado: não é usada à vista).

## 2. Verificação de factos

Legenda: ✅ verificado (recalculado a partir da fonte primária, ou lido nela); ⚠️ impreciso; ❓ não verificado por mim (digo o que tentei). Passagem (a), artigo contra dossier: coincide em todas as linhas, salvo indicação. «Recalc.» = calculei de novo a partir dos dados primários, sem usar os CSV do repositório.

| Nº | ID | Afirmação | Estado | Valor correto ou nota | Fonte |
|---|---|---|---|---|---|
| C1 | E1 | Em 2022, o DN escrevia que o IPMA alertava para secas mais longas e mais abrangentes | ✅ | Texto lido: «indica o IPMA, que alerta para secas mais longas e mais abrangentes» é redação do DN, sem aspas, sobre secas; as aspas do IPMA («Em 14 dos últimos 20 anos…») não são usadas | DN, 9/8/2022 |
| C2 | E3 | Santos, «físico e especialista em alterações climáticas», 2017: «Portugal perdeu cerca de 200 mm da sua precipitação anual», «no último meio século» | ✅ | Literal: «no último meio século, Portugal perdeu cerca de 200 mm da sua precipitação anual, o que é um valor significativo»; descrição do DN igual; 21/11/2017 | DN, 21/11/2017 |
| C3 | N1 | Normal 1991–2020: 819 mm = 100% | ✅ | Recalc. 819,29; o boletim anual de 2025 dá +245,1 sobre 1064,8, ou seja 819,7 | IPMA, série PT100; boletim anual 2025 |
| C4 | N2, N81 | Média 2000–2025: 812 mm, 99% de um ano normal | ✅ | 812,34; 99,15% | Recalc. |
| C5 | série | 1931–2020 | ✅ | PT100, «aproximadamente 50 estações… homogenização», última atualização 2021-09-16; 90 anos | IPMA, Séries longas |
| C6 | série | 2020 = 746,8; 2021 = 684,6; 2022 = 797,6; 2023 = 735,8; 2024 = 799,2; 2025 = 1064,8 | ✅ | Lidos nos seis boletins anuais (texto extraído com PDFKit e à mão). 2025: «130% em relação ao valor normal», «3.º mais chuvoso desde 2000», anomalia +245,1; 2023 «9.º mais baixo desde 2000» e 2024 «14.º mais baixo desde 2000» batem com a minha ordenação | IPMA, boletins anuais 2020–2025 |
| C7 | N77 | V1: 2005 = 61%; 2014 = 134%; 2025 = 130% | ✅ | 61,4; 134,0; 130,0. Nota: 2000 tem 133,3%, a 0,7 pontos de 2014; «o mais chuvoso» está certo | Recalc. |
| C8 | N5, N52, N54 | 2005 e 2017 entre os mais secos desde 1931 | ✅ | 1.º (503,1) e 3.º (541,3) | Recalc. |
| C9 | N7 | De 2005 a 2014 a chuva mais do que duplica | ✅ | 1098,2 ÷ 503,1 = 2,18 | Recalc. |
| C10 | N78 | Reta 2000–2025: −2% por década (de −15% a +11%) | ✅ | −2,25 (−15,04 a +10,54) | Recalc. |
| C11 | N3 | −18 mm por década, IC95 −123 a +86 | ✅ | −18,4 (−123,2 a +86,4); Mann-Kendall p = 0,791; Sen −18,1 | Recalc. |
| C12 | N79, N8 | 184 mm; reta desce 46 mm (6%); «um quarto» | ✅ | Mediana das 25 variações absolutas 184,2; variação ajustada −46,0 (−5,62%); 46,0 ÷ 184,2 = 0,25 | Recalc. |
| C13 | N68 | 838 (1991–1999), 811 (2000–2020), 816 (2021–2025); 7% menos que 1974–1999 | ✅ | 837,8; 811,4; 816,4; 876,2; −7,29% | Recalc. |
| C14 | fio B | Inês: 5 anos em 2005, 14 em 2014, 25 em 2025; 130% = mais do dobro de 2005 | ✅ | Aritmética sobre nascimento fictício em 2000; 130,0 ÷ 61,4 = 2,12 | Calc. |
| C15 | N83, N17 | Décadas em % da normal | ⚠️ | Todas batem (115,2; 110,7; 112,9; 131,7; 114,6; 104,9; 100,5; 97,4; 101,5; 98,2; mm 943,6 … 804,8). Mas o rótulo de 2010–2019 sai «102%» por arredondar duas vezes (valor exato 101,49%): R5 | Recalc. |
| C16 | N13, N14 | Média desde 2000 está 13% abaixo de 1931–1990 | ✅ | 938,0 → 812,3: −125,7 mm; −13,40% | Recalc. |
| C17 | N83, A2 | Anos 1960 a década mais chuvosa; anos 1970 ao nível das anteriores; nenhuma década desde os anos 1980 voltou lá | ✅ | 1970s 114,6% contra 110,7–115,2% das décadas de 1931–1959; 1980s 104,9% | Recalc. |
| C18 | N18, N85 | Seis dos dez mais secos são deste século (2005, 2007, 2017, 2004, 2015, 2012); esperado ≈ 3; dos dez mais chuvosos, nenhum | ✅ | Dez mais secos: 2005, 2007, 2017, 2004, 1944, 1938, 2015, 1998, 1980, 2012 (61,4% a 77,6%). Esperado 2,74. Dez mais chuvosos: 1963, 1960, 1937, 1936, 1959, 1977, 1966, 1969, 1978, 1947. 2017 e 2004 ambos 66,1%; ordem pelos mm (541,3 e 541,9) | Recalc. |
| C19 | N84 | Reta 1931–2025: −2,4% por década (de −4,3% a −0,5%) | ✅ | −2,39 (−4,27 a −0,52); em mm −19,6 (−35,0 a −4,2); MK p = 0,028; Sen −18,6 | Recalc. |
| C20 | N3, N44–N49, N76 | V3, oito janelas desde 2000: −18; −46; −51; −48; +7; +61; −206; −38 mm por década; seis descem, duas sobem; nenhuma distinta de zero; 2000–2012 de −544 a +132 | ✅ | −18,4; −46,0 (−154,0 a +62,1); −50,8 (−179,4 a +77,8); −48,3 (−203,6 a +107,0); +7,2 (−101,6 a +116,1); +61,5 (−77,0 a +200,0); −205,9 (−544,0 a +132,2); −37,7 (−330,8 a +255,3) | Recalc. |
| C21 | N15, N16 | 1931–2025 −20; 1961–2025 −34 (≈ −220 mm); 1967–2016 −24 (≈ −117 mm), de −61 a +13 | ✅ ⚠️ | −19,6; −34,3 (−59,6 a −9,0), ajustada −219,5; −23,9 (−60,8 a +13,1), ajustada −116,9. O −220 é a variação entre 1961 e 2025 (64 anos), não «em 65 anos» (R9) | Recalc. |
| C22 | N75 | 200 mm em 50 anos = 40 mm por década, dentro do IC de 1967–2016 | ✅ | −40 está entre −60,8 e +13,1 | Calc. |
| C23 | N35–N40 | 2000–2019: Lisboa 797 mm em 73 dias; Londres 632 em 115; Paris e Berlim abaixo; Amesterdão 854 | ✅ | Recalc. dos ficheiros diários do ECA&D (qualidade 0, anos com ≥ 360 dias válidos, ≥ 1,0 mm): Lisboa 797,3 / 73,3; Londres 631,7 / 115,3; Paris 631,9 / 109,7; Berlim 592,8 / 105,1; Amesterdão 854,0 / 134,9. As outras seis (Madrid 419,6; Viena 669,0; Copenhaga 641,8; Estocolmo 545,8; Varsóvia 552,7; Budapeste 519,0) também batem: só Amesterdão passa Lisboa | ECA&D, STAID 214, 1860, 11249, 41, 593, 230, 16, 25254, 10, 209, 64 |
| C24 | N35, N36 | 1 em cada 5; 1 em cada 3; 26% mais | ✅ | 20,1%; 31,6%; 797,3 ÷ 631,7 = 1,262 | Calc. |
| C25 | N69 | Num dia de chuva: 10,7 mm em Lisboa, 5,3 em Londres, o dobro | ✅ | Soma da chuva dos dias ≥ 1 mm ÷ número desses dias: 10,74 e 5,27 (a chuva do ano ÷ dias dá 10,9 e 5,5: outra medida, não usada) | Recalc. |
| C26 | N41 | 2020–2025: Lisboa 659; Londres 645; Paris 651 | ❓ | Londres e Paris não recalculei para 2020–2025; Lisboa (soma de 72 meses de boletins de três estações) não a reabri (a revisão 3 conferiu quatro meses). Com o R7 a frase deixa de afirmar a comparação | ECA&D; boletins mensais do IPMA |
| C27 | N27, N31, N32 | Faro em julho 0,2 dias; Porto 3; Porto 105 dias (29%); Faro 49 (13%) | ✅ | Fichas do IPMA lidas: Faro P ≥ 1 mm em julho 0,2 (mensais 6,0 / 5,4 / 5,6 / 5,3 / 3,8 / 0,8 / 0,2 / 0,2 / 1,9…); Porto 12,8 / 10,0 / 9,9 / 10,4 / 8,9 / 4,9 / 3,1 / 3,2 / 5,8 / 11,1 / 13,0…; anuais do dossier 105,4 e 48,9 (soma das fichas, 105,5 e 48,8: arredondamentos); «Série híbrida» confirmada | IPMA, normais 1991–2020, fichas Faro e Porto/Pedras Rubras |
| C28 | N26–N31 | V5, coluna «Ano» e ordem das linhas | ✅ | Porto 28,9; Coimbra 25,7; Bragança 23,6; Lisboa 20,7; Beja 17,3; Faro 13,4 (dossier). Ficha de Lisboa lida (híbrida); Coimbra, Bragança e Beja não reabri ❓ | IPMA, normais |
| C29 | N22–N24 | Lisboa: 81 dias (1941–1970) para 74 (1990–2019); −1,0 por década (de −2,4 a +0,4) | ✅ | 80,7; 74,1; −0,96 (−2,37 a +0,44); 79 anos completos | Recalc., ECA&D 214 |
| C30 | N70 | 1 mm = 1 litro por metro quadrado | ✅ | Identidade geométrica; o IPMA escreve 1 mm = 1 kg/m² nas notas dos boletins (dossier; não reabri) | N70 |
| C31 | Método | Em 2020 o total do boletim (746,8 mm) é igual ao da série | ✅ | Boletim anual 2020: «746.8 mm… cerca de 85 %» (da normal 1971–2000) e série 746,8 | IPMA |
| C32 | Método | Mann-Kendall e Sen dão a mesma conclusão | ✅ | MK p = 0,791 e Sen −18,1 (2000–2025); p = 0,028 e −18,6 (1931–2025) | Recalc. |
| C33 | Método | Lisboa: pluviómetro desceu da torre em 1941; 1980 outra mudança | ✅ (revisão 3) | Metadados do IPMA lidos na revisão 3; não reabri | IPMA, série 535 |
| C34 | Método | DataClima, E-OBS, ERA5 rejeitado, Roma, Bruxelas, Atenas, Dublin | ❓ | Não mudaram desde a revisão 3 e não os reabri. Dublin: ver dossier (seis anos incompletos). A afirmação de que as fichas dizem «Série híbrida» confirmei-a em três fichas | — |

Fora do dossier (🚩): nenhum facto. Contas novas do texto revisto: nenhuma. Contas propostas em R3 (102,3%; 99,0%; 99,6%; 22,5%) ficam por registar.

**Mapa de números.** Completo; sem divergências face ao rascunho v8. Com as minhas correções: (i) a linha «as duas partilham 21 anos» passa a «esses dois períodos» (sem mudança de ID); (ii) nova linha para a frase da secção 2, «quase o mesmo ritmo da reta desde 2000» (N84 −2,39 contra N78 −2,25, cálculo); (iii) sai a linha «Secção 3: 2020–2025, Lisboa 659, Londres 645, Paris 651» (N41) do texto, fica só no separador Dados; (iv) «220 mm em 65 anos» passa a «entre 1961 e 2025».

## 3. Correções ao dossier

Para o analista corrigir na origem. Nenhuma altera números do artigo.
- **A1 (e a linha V1 da secção 7).** «A chuva no continente não tem diminuído: tem oscilado» e «sobe e desce sem rumo» afirmam mais do que a tendência de −18 mm por década com IC de −123 a +86 permite. Escrever «não se vê diminuição» / «sem rumo visível». É o mesmo caso de R1 e vem do dossier.
- **N82, N83 e `chuva-continente-percentagem-normal*.csv`.** Guardar a % da normal com duas casas (ou mm e normal exata) para a formatação não arredondar duas vezes: anos 2010 = 101,49 (não 101,5); anos 1990 = 100,52; e os anos 1933 (90,47), 1934 (105,49), 1961 (125,46) e 1977 (145,47) deixam de dar saltos de um ponto (R5).
- **N16.** A «variação ajustada −220 mm» é declive × 64 anos (1961 a 2025), tal como N79 avisa para 2000–2025; acrescentar a nota e escrever «entre 1961 e 2025», não «em 65 anos».
- **N18.** Recalculei a probabilidade hipergeométrica de ≥ 6 em 10, com 26 anos em 95: 0,0235, ou seja 0,023 (o dossier diz 0,024). Sem efeito no artigo, que não cita p.
- **N68.** Se o editor aceitar R3, registar as médias sem sobreposição em % da normal (102,3; 99,0; 99,6) e a mediana de variação anual em % (22,5%).
- **A2 (texto).** Acrescentar que o declive de 2000–2025 e o de 1931–2025 são quase iguais (−2,25 e −2,39 % por década, Sen −18,1 e −18,6 mm por década), para o redator não os apresentar como contraste (R2).

## 4. Rigor

- **Mesmo declive, margens diferentes (R2).** É a questão estatística mais importante do artigo e não estava dita. O resultado de 2000–2025 é falta de potência (26 anos, desvio-padrão 191 mm), não prova de planície.
- **«Sem rumo» (R1).** Título de gráfico mais forte do que os dados; ver acima.
- **Médias que partilham anos (N1 e N2).** Bem tratado: 21 de 26 anos em comum, e as comparações sem sobreposição estão no texto e no Método (N68). A comparação 1974–1999 usa uma janela de igual comprimento, escolhida pelo comprimento, não pelo resultado; está declarada.
- **Janelas de tendência (V3).** Todas as oito desde 2000 que o dossier calculou estão no gráfico, incluindo as que contrariam a história (2005–2025: +61); o texto diz «das oito janelas que calculámos», o que é honesto, porque não são todas as janelas possíveis. Escalas horizontais diferentes por grupo, com escala escrita e zero nos dois: aceitável.
- **Santos (secção 5).** Bem hedged: os dados «não o desmentem, mas também não o confirmam com segurança». O IC de 1961–2025 (−60 a −9) exclui zero; o texto di-lo ao dar os 34 mm por década.
- **2025 e a rede.** «O que aproxima dos −18 é sobretudo 2025, um ano muito chuvoso e ainda provisório»: confirmado (2000–2024 dá −46,0; juntar 2025 dá −18,4).
- **Causas.** Corretamente excluídas; «não porquê» está dito na secção 6 e no Método.
- **Gráficos.** V1, V2 «Décadas» e V2 «Anos», V4: barras ou pontos com zero (V1 0–150%, V2 0–140% e 0–200%, V4 0–150 dias e 0–900 mm). V5: tom com o valor escrito em cada célula. Provisório e incompleto não só por cor (riscas e rótulo). A reta com faixa: verifiquei que uma reta horizontal pela média cai dentro da faixa de confiança sempre que o IC do declive inclui zero, por isso «a faixa inclui subidas e descidas» é verdadeiro. Sem eixos duplos nem valores em área ou ângulo. As transformações (percentagem da normal, décadas, retas com IC) respondem à pergunta, e os dados completos estão no separador Dados e nos CSV.
- **«Ao acaso».** «Se os anos secos caíssem ao acaso, seriam cerca de três» assume anos trocáveis; é a hipótese nula do dossier (p = 0,023) e o texto não fala de p.
- **Lisboa, estação.** A comparação Lisboa–Londres usa uma estação por cidade (Geofísico, no centro de Lisboa; Heathrow, na periferia de Londres); o texto di-lo. Ok.

## 5. Revisão linguística

- **Ortografia/AO90:** sem erros. Meses em minúscula nas fontes («9 de agosto de 2022»).
- **Brasileirismos:** nenhum. «Tu» (Repara, lembra-te) é a voz da casa (confirmado noutros artigos do site).
- **Números e unidades:** vírgula decimal e «mm» consistentes; «13%» sem espaço (`formatPct`); milhares sem espaço em quatro algarismos (1064, 1098). «Mil milhões» não aparece. Salto mm ↔ % na secção 1 (R3).
- **Gramática:** «as duas» sem antecedente (R4); «tanto podia descer 15% como subir 11%» passa melhor no presente («tanto pode descer…»), opcional; «sobe e desce» aparece quatro vezes (título de V1, secção 1 duas vezes, secção 6), variar uma.
- **Siglas:** DN e IPMA expandidos na primeira vez; WRF só na legenda de V5, com «modelo meteorológico» antes: ok.

## 6. Legibilidade

As mudanças que mais valem:

1. **Título de V1 e frase de R2.** Antes: «Desde 2000, a chuva sobe e desce sem rumo» / «desce cerca de 2%… com a margem toda do lado da descida». Depois: «…sem rumo visível» / «…quase o mesmo ritmo da reta desde 2000. A diferença está na margem de incerteza: com 95 anos fica toda do lado da descida; com 26, atravessa o zero.»
2. **Uma só unidade na secção 1** (R3). Antes: 99%, 819 mm, 838/811/816 mm, 184 mm, 46 mm e 6% em quatro parágrafos. Depois: tudo em % de um ano normal, e os mm só nas dicas dos gráficos.
3. **Cortar a linha do HeroCounter** (R6a). A frase do texto dá o mesmo.
4. **Secção 3 sem a frase que se desfaz** (R7). Antes: «Lisboa ficou ao nível de Londres e de Paris… não se comparam». Depois: só a ressalva e a remissão para o separador Dados.
5. **Secção 5 com a frase de sete números partida** (R6c). Antes: «…desce 24 mm por década, cerca de 117 mm no total, e a margem… inclui… os 200 mm de Santos (40 mm por década)». Depois: duas frases.

## 7. Texto revisto

Só o artigo (título, subtítulo, conclusão e corpo). Os gráficos entram como marcador curto; as suas especificações ficam como no rascunho v8, salvo as notas **[EDITOR]**. Fontes, separador Dados e separador Método ficam como no rascunho. Mudanças de língua aplicadas sem marca.

**Título:** Chove menos do que antigamente. Desde quando?

**Subtítulo:** Quanto choveu em Portugal continental em cada ano desde 2000, comparado com as décadas anteriores, com outras capitais europeias e entre cidades.

**Conclusão (metadados):** Desde 2000, não se vê descida da chuva em Portugal continental: sobe e desce à volta da normal, sem tendência que se distinga de zero. Comparado com 1931–1990, chove 13% menos, e a maioria dos dez anos mais secos desde 1931 é deste século. Depois do pico dos anos 1960, a chuva desceu década a década até aos anos 2000, e ficou abaixo do nível de 1931–1960 a partir dos anos 1980.

### 1. Chove cada vez menos?

«Chove cada vez menos.» Ouve-se em cada seca: em 2022, o Diário de Notícias (DN) escrevia que o Instituto Português do Mar e da Atmosfera (IPMA) alertava para secas mais longas e mais abrangentes. Aqui, olhamos só para a chuva: desde 2000, a quantidade que cai em Portugal continental tem mesmo descido?

[V1: barras anuais 2000–2025, em % de um ano normal, com a reta de tendência e a faixa a 95%. **[EDITOR: título do gráfico «Desde 2000, a chuva sobe e desce sem rumo visível» (R1); o título anterior, «sem rumo», afirmava mais do que o intervalo de confiança permite.]** O resto da especificação, como no v8.]

A ideia de uma descida percebe-se: 2005 e 2017, ainda recentes, estão entre os anos mais secos desde 1931.

Mas não se vê uma descida: a chuva sobe e desce. Repara em 2005 e 2014, o ano mais seco e o mais chuvoso do gráfico: entre os dois, a chuva mais do que duplica. **[EDITOR: «do gráfico»; 2014 é só o 17.º mais chuvoso desde 1931 (N6).]** Em média, desde 2000, choveu 99% de um ano normal (a média de 1991 a 2020: 819 mm; cada milímetro é um litro por metro quadrado). Mas esses dois períodos partilham 21 anos. Sem anos em comum, em mm por ano: 838 em 1991–1999, 811 em 2000–2020 e 816 em 2021–2025. Os valores de 2021 a 2025 são provisórios. **[EDITOR: pedido ao analista para pôr estes três valores em % (102%, 99%, 100%); ver R3.]**

[HeroCounter: 184 mm, «quanto muda a chuva, num ano típico, de um ano para o seguinte». **[EDITOR: sai a linha «A reta de tendência desce 46 mm entre 2000 e 2025…»: repete a frase seguinte (R6a).]**]

Num ano típico, a chuva muda 184 mm de um ano para o seguinte. A reta de tendência do gráfico (a que melhor acompanha os 26 anos) desce, entre 2000 e 2025, 46 mm, cerca de 6% de um ano normal: um quarto do que muda de um ano para o outro. Por década, desce 2%, mas com anos tão diferentes tanto podia descer 15% como subir 11%: não se distingue de zero. Não quer dizer que tenha ficado igual: 26 anos tão irregulares não excluem uma descida, mas também não a mostram.

A Inês (personagem fictícia) nasceu em 2000. Aos 5 anos, viveu o ano mais seco desde 1931; aos 14, o mais chuvoso deste século. No ano em que fez 25, em 2025, choveu 130% de um ano normal, mais do dobro de 2005. Ao longo da vida dela, a chuva não desceu: oscilou. Mas choveu 7% menos do que nos 26 anos antes de ela nascer, de 1974 a 1999.

Se desde 2000 não se vê descida, de onde vem a ideia?

### 2. E antes de 2000?

Recua até 1931. Desde quando chove menos?

[V2: gráfico com dois separadores, «Décadas» (por defeito) e «Anos», como no v8. **[EDITOR: as dicas e os rótulos de % devem arredondar a partir de mm ÷ 819,29, não do CSV a uma casa: o rótulo dos anos 2010 sai «102%» e devia ser «101%» (R5).]**]

Os anos 1960 foram a década mais chuvosa da série, e os anos 1970 ainda estavam ao nível das décadas anteriores. A partir dos anos 1980, nenhuma voltou lá, e desde os anos 2000 as décadas quase não mexem (2020–2025 ainda está incompleto e é provisório). Em média, desde 2000 chove 13% menos do que em 1931–1990.

No separador «Anos», os dez anos mais secos desde 1931 têm o ano escrito. Seis são deste século: 2005, 2007, 2017, 2004, 2015 e 2012. Se os anos secos caíssem ao acaso, seriam cerca de três. Dos dez mais chuvosos, nenhum. **[EDITOR: «nenhum» não está assinalado em nenhum gráfico; marcar ou cortar a frase (R10).]** E a reta de 1931 a 2025 desce cerca de 2% de um ano normal por década, quase o mesmo ritmo da reta desde 2000. A diferença está na margem de incerteza: com 95 anos fica toda do lado da descida; com 26, atravessa o zero. **[EDITOR: frase nova (R2). Números: N84 (−2,39; IC −4,27 a −0,52) e N78 (−2,25; IC −15,04 a +10,54); declives de Sen −18,6 e −18,1 mm por década. Compensação: a secção 3 perde 17 palavras e a 5 não ganha nenhuma; saldo +5.]**

### 3. Lisboa ou Londres?

Agora, a Europa. A imagem é conhecida: Lisboa seca e soalheira, Londres sempre de guarda-chuva na mão. Entre 2000 e 2019, onde caiu mais chuva por ano?

[V4: dispersão de 11 capitais, como no v8.]

Em Lisboa: 797 mm por ano, contra 632 em Londres, 26% mais. São os números de uma estação por cidade: o Instituto Geofísico, em Lisboa, e o aeroporto de Heathrow, em Londres. Paris e Berlim também ficam atrás. Das capitais comparadas, só Amesterdão recebeu mais (854 mm).

Mas o guarda-chuva tem razão. Contando como dia de chuva um dia com pelo menos 1 mm, Lisboa teve 73 dias de chuva por ano: 1 em cada 5. Londres teve 115: 1 em cada 3. Num dia de chuva, caíram em média 10,7 mm em Lisboa e 5,3 em Londres, o dobro. Em Lisboa chove mais, em menos dias.

De 2020 a 2025 só há seis anos, e os valores de Lisboa vêm de outras estações e são provisórios: não se comparam com os 797 mm de cima. Ficam na tabela do separador Dados. **[EDITOR: sai «Lisboa ficou ao nível de Londres e de Paris: 659 mm por ano, contra 645 e 651» (R7): afirmava uma comparação que a frase seguinte desfazia, sem gráfico.]**

### 4. Onde e quando chove?

Dentro do país, o calendário da chuva muda muito de cidade para cidade. Num julho normal, em quantos dias chove em Faro?

[V5: grelha cidade × mês, como no v8.]

Num julho normal, chove em Faro em 0,2 dias: um dia de chuva a cada cinco julhos. No Porto, em 3. No ano todo, chove em 105 dias no Porto (29% dos dias) e em 49 em Faro (13%). São normais do IPMA: médias de 1991 a 2020, em séries que juntam observações e um modelo meteorológico.

Terá chovido em menos dias nos últimos anos? Com o que encontrámos, não se consegue dizer. Para o continente, não encontrámos uma série observada de dias de chuva: os boletins do IPMA dão a quantidade, não os dias. E as séries diárias observadas que encontrámos para as cidades portuguesas acabam em 2010 (a de Lisboa, no princípio de 2020).

Em Lisboa, a média de 30 anos passou de 81 dias de chuva por ano (1941–1970) para 74 (1990–2019). É uma descida possível, mas não demonstrada: a tendência, menos 1 dia por década, não se distingue de zero. **[EDITOR: mantido; candidato a corte por ser um achado só em texto (R8). Decisão do editor.]**

### 5. A tendência, período a período

Em 2017, o físico e especialista em alterações climáticas Filipe Duarte Santos disse ao DN que, no último meio século, «Portugal perdeu cerca de 200 mm da sua precipitação anual». A resposta muda com os anos que se contam. Uma reta desde 1961 desce 34 mm por década, cerca de 220 mm entre 1961 e 2025, mas 1961 cai na década mais chuvosa da série. Nos 50 anos até 2016, desce 24 mm por década, cerca de 117 mm no total. A margem de incerteza (de menos 61 a mais 13 mm por década) inclui tanto zero como os 200 mm de Santos (40 mm por década). Os dados não o desmentem, mas também não o confirmam com segurança.

[V3: onze janelas em dois grupos, como no v8.]

Com a Inês passa-se o mesmo. Contando desde que ela nasceu, em 2000, a reta desce 18 mm por década (os 2% por década do primeiro gráfico), mas a margem de incerteza (o intervalo de confiança a 95%) vai de menos 123 a mais 86 mm por década: tanto pode descer muito como subir. Basta tirar o primeiro ano, contando desde o primeiro aniversário dela, para a reta passar a subir 7 mm por década. E só com a série homogeneizada, que acaba em 2020, desce 48 mm por década: o que a aproxima dos −18 é sobretudo 2025, um ano muito chuvoso e ainda provisório. Das oito janelas desde 2000 que calculámos, seis descem e duas sobem, e nenhuma se distingue de zero.

### 6. Então, chove cada vez menos?

Desde 2000, não se vê descida: a chuva oscila à volta da normal, e nenhuma das tendências medidas desde 2000 se distingue de zero. Comparado com antes de 1990, sim: chove menos, e seis dos dez anos mais secos desde 1931 são deste século.

E desde quando? Depois do pico dos anos 1960, a década mais chuvosa da série, cada década teve menos chuva do que a anterior, até aos anos 2000. Mas os anos 1970 ainda estavam ao nível de 1931–1960: a chuva só ficou abaixo do que era antes a partir dos anos 1980. Desde os anos 2000, as décadas quase não mexem.

Estes números dizem quanto choveu, não porquê. Vinte e seis anos são pouco para separar uma tendência das oscilações naturais, e não usámos estudos que atribuam causas.

Da próxima vez que um ano seco parecer a prova de que chove cada vez menos, ou um ano chuvoso a prova do contrário, lembra-te: um ano, sozinho, diz pouco.

**Em resumo**
- Desde 2000, a chuva em Portugal continental oscila sem rumo visível: a tendência não se distingue de zero, e a média (812 mm por ano) é quase a normal de 1991–2020 (819 mm), com a qual partilha 21 anos. **[EDITOR: em % se R3 for aceite: «99% de um ano normal».]**
- Comparado com 1931–1990, chove 13% menos, e seis dos dez anos mais secos desde 1931 são deste século. A descida veio depois do pico dos anos 1960, década a década, até aos anos 2000.
- Em 2000–2019, Lisboa recebeu mais chuva por ano do que Londres, Paris ou Berlim, mas em muito menos dias.

Contagem do texto revisto (cópia temporária): 1333 / 1800 palavras.

## 8. Fontes consultadas

Todas a 8 de dezembro de 2026.
- IPMA, Séries longas, série «Portugal Continental» (PT100, precipitação mensal 1931–2020, última atualização 2021-09-16): https://www.ipma.pt/pt/oclima/series.longas/ (dados na própria página).
- IPMA, Boletins climáticos anuais de Portugal continental, 2020 a 2025 (lidos os seis): ligação de cada um no script `scripts/build-chuva-portugal.py` (por exemplo, 2025: https://www.ipma.pt/resources.www/docs/im.publicacoes/edicoes.online/20261109/gUGpDBOpwsfOzIULcCAJ/cli_20251229_20261231_pcl_aa_co_pt.pdf).
- IPMA, Normais climatológicas 1991–2020, fichas de Faro, Porto/Pedras Rubras e Lisboa/Instituto Geofísico: https://www.ipma.pt/bin/file.data/climate-normal/cn_91-20_FARO.pdf (e `_PORTO_PEDRAS_RUBRAS`, `_LISBOA_GEOFISICO`).
- ECA&D (KNMI), séries diárias combinadas de precipitação (`ECA_blend_rr.zip`, criado a 11-11-2026), STAID 214, 1860, 11249, 41, 593, 230, 16, 25254, 10, 209 e 64: https://www.ecad.eu/dailydata/predefinedseries.php. Klein Tank, A.M.G. and Coauthors, 2002, Int. J. of Climatol., 22, 1441-1453.
- DN, 21 de novembro de 2017 (Santos): https://www.dn.pt/sociedade/interior/nos-proximos-meses-tera-de-chover-quase-tanto-como-a-media-anual-8931583.html
- DN, 9 de agosto de 2022 (seca e IPMA): https://www.dn.pt/sociedade/seca-14-dos-ultimos-20-anos-foram-de-pouca-chuva-15079858.html

**Não reabertos nesta revisão (❓):** boletins mensais de Lisboa 2020–2025, ECA&D de Londres e Paris para 2020–2025, normais de Coimbra, Bragança e Beja, metadados de Lisboa (série 535), DataClima, E-OBS, ERA5, Roma, Bruxelas, Atenas e Dublin. Não mudaram desde a revisão 3, e nenhuma afirmação central do artigo depende deles.
