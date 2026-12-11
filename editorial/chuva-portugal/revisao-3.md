# Revisão 3: chuva-portugal

Revisor independente (skill `editor-dados`; sem skill de tema, o dossier diz «temas: nenhum»). Rascunho v5 (artigo único, fluxo 4.0), dossier corrigido (N1–N70) e mapa de números v5, de 2026-12-08. Data de publicação assumida: 8 de dezembro de 2026 (hoje).

**Âmbito: revisão completa, não parcial.** O pedido não dizia o que mudou desde a revisão 2 e a v5 mexe na espinha do artigo (sem Essencial, Q0 novo, V1 em barras, secções 5 e 6 atrás de Q0). Li o rascunho inteiro e refiz a verificação em duas passagens (artigo contra dossier; dossier contra fonte primária) sem aceitar nada das revisões 1 e 2. A página existe: li `page.tsx` e `article-data.ts` só para confirmar a lógica de revelação (R1); os gráficos avaliei pela especificação. O texto dos gráficos implementados e as tabelas do separador Dados não foram revistos.

`python3 -I scripts/count-words.py editorial/chuva-portugal/rascunho.md`: **1240 / 1800 palavras (passa)**. Com as minhas correções (cópia temporária, o rascunho não foi tocado): 1232.

## 1. Veredito

**Publicar com correções.** 0 correções bloqueantes, 10 recomendações (3 de prioridade alta).

Os números estão certos: recalculei a série do continente (1931–2020 da série longa do IPMA, 2021–2025 dos seis boletins anuais, abertos um a um), as tendências e os intervalos, as médias por década, as médias de 30 anos, as normais das seis cidades, as médias de cinco capitais no ECA&D (por cálculo próprio, a partir dos ficheiros diários) e os dias de chuva de Lisboa desde 1941. Tudo bate com o dossier e com o artigo. Não há afirmações fora do dossier relevantes, nem erros no dossier. O argumento é honesto e não excede o que os dados sustentam.

Os problemas são de arquitetura e de gráficos, não de factos. Primeiro, um leitor que passe por Q0 sem responder chega a V2, que dá a resposta de Q0 (R1). Segundo, a resposta à pergunta do título («desde quando?») é dada só em texto, com médias por década que nenhum gráfico mostra (R2). Terceiro, o artigo cita a frase de Santos como se os dados a pusessem em causa, quando o intervalo de confiança a inclui (R3). Nenhuma correção muda o título nem o argumento principal.

### Correções bloqueantes

Nenhuma. Nota sobre R1: não o classifiquei como bloqueante porque a fuga exige que o leitor ignore Q0 e responda a Q1 (há um botão explícito «Ver a resposta sem responder»); em revisões anteriores, as fugas bloqueantes (B1, B2 da revisão 2) estavam à vista de todos, sem qualquer ação. Se o editor ler a regra da skill à letra («um parágrafo que responda antes de o leitor adivinhar»), R1 passa a bloqueante; a correção é pequena.

### Recomendações

- **R1 (alta). Q1 e V2 dão a resposta de Q0 a quem não respondeu a Q0.** No `page.tsx`, só as secções 5 e 6 (e as suas entradas no índice) esperam por Q0 (`answerSections`). A secção 2 abre sempre, com Q1; ao responder a Q1, V2 mostra as linhas «1991–2020: 819 mm» e «2000–2025: 812 mm», e o texto diz «Nos anos 2010, 832: deixou de descer». É a resposta de Q0. Correção: pôr a secção 2 inteira (título, Q1 e o bloco de V2) atrás de Q0, como as secções 5 e 6. As secções 3 e 4 não respondem a Q0 e ficam como estão. (A regra de revelação no topo do rascunho passa a dizer que Q0 desbloqueia também a secção 2.)
- **R2 (alta). A resposta ao título só existe em texto.** «Desde quando?» responde-se com as médias por década (1079, 939, 859, 824, 798, 832 mm) no último parágrafo da secção 2, e V2 desenha em vez disso médias de 30 anos, que a própria legenda diz serem «convenções». É um achado defendido só em texto (regra «Os gráficos primeiro»; a alternativa «médias por década» já estava nas notas do redator). Correção: V2 (ou um gráfico novo logo a seguir) com a média por década, em barras, com as décadas destacadas que o texto cita. N17 só tem 1960–2019; calculei as que faltam, a confirmar pelo analista: anos 1930 (1931–1939, só 9 anos) 943,6; anos 1940 907,3; anos 1950 925,0; 2020–2025 (6 anos, provisório) 804,8. Confirmei também que 1960 é, com folga, a década mais chuvosa («da série» verifica-se: nenhuma das décadas de 1930 a 1950 passa de 944 mm). Atenção: «Nos anos 2010, deixou de descer» ignora 2020–2025 (805 mm, abaixo dos 832 mm dos anos 2010, mas num período incompleto e provisório); se o gráfico incluir 2020–2025, o texto tem de o dizer.
- **R3 (média). A citação de Santos fica apresentada como se os dados a contrariassem.** Santos disse «no último meio século, Portugal perdeu cerca de 200 mm». O artigo mostra −117 mm para 1967–2016 e «não se distingue de zero», o que um leitor lê como «Santos exagerou». Mas 200 mm em 50 anos são 40 mm por década, e o intervalo de confiança dessa janela (N16: de −60,8 a +13,1 mm por década) inclui tanto zero como −40. Os dados não confirmam nem desmentem; a reta desde 1961 até dá cerca de 220 mm. Correção aplicada no texto revisto, sem número novo além da conta 200 ÷ 5.
- **R4 (média). O resultado de 2000–2025 depende de 2025, um ano provisório de outra rede.** A série homogeneizada acaba em 2020 (cerca de 50 estações); 2021–2025 vêm dos boletins, provisórios, «com a rede atual» (só o Método o diz). Recalculei a janela que só usa a série homogeneizada, 2000–2020: **−48,3 mm por década (IC95 de −203,6 a +107,0)**, não distinta de zero, mas bem mais negativa do que os −18 de 2000–2025; o que a faz subir é 2025 (1065 mm). V3 já mostra 2000–2024 (−46) e 2000–2022 (−51), por isso o artigo não esconde a sensibilidade, mas a janela «sem provisórios» é a mais natural e falta. Pedido ao analista: acrescentar a janela 2000–2020 (N novo) e pô-la em V3 e no separador Dados. Texto: a frase «um ano a mais ou a menos muda o sinal» generalizava (acrescentar 2025 não muda o sinal da reta de 2000–2024: só a torna menos negativa); no texto revisto fica «basta tirar o primeiro ano».
- **R5 (média). Abertura: «e não só na rua» não tem prova, e o exemplo é de seca.** O dossier (E1) diz que não encontrou sondagem sobre a perceção da chuva; a prova de que a crença é comum é cobertura mediática sobre secas. «Ouve-se em cada seca» é defensável; «e não só na rua» não está no dossier (📎). O exemplo do DN é sobre secas, não sobre chuva; «Aqui, olhamos só para a chuva» corrige-o quanto baste. Correção: cortar «e não só na rua» e escrever «Diário de Notícias (DN)» na primeira vez (a sigla aparece sem explicação).
- **R6 (média). Parágrafos que repetem em prosa o que os gráficos já mostram.** (a) Secção 1: «2005, 503 mm… 2014, 1098 mm» repete os dois rótulos de V1. (b) Secção 5: o parágrafo da Inês repete −18, −123/+86, +7, +62 e −46, que são rótulos de V3, e o aparte «(não confundir com os 46 mm no total da secção 1)» é remendo de uma coincidência (−46 mm no total e −46 mm por década são valores diferentes que calham iguais) que confunde mais do que ajuda. (c) A frase de 50 palavras com quatro números sobre as 184 e 46 mm. Correção aplicada: parte-se em duas, saem 2005/2014 em mm do texto (ficam no gráfico e no texto alternativo), saem o +62 e o −46 da Inês (ficam em V3) e o aparte. Líquido: −8 palavras.
- **R7 (baixa). 2020–2025: Lisboa não é comparável aos 797 mm.** O parágrafo diz que os valores «vêm de outras estações», mas não diz que isso invalida pôr 659 ao lado de 797 (um leitor pode concluir que Lisboa ficou 17% mais seca). Confirmei que a série vem de três estações dos boletins (Gago Coutinho, Instituto Geofísico, Relógio) e consegui abrir quatro boletins (abril de 2021, dezembro de 2022, março de 2023, junho de 2025); não consegui saber quanto diferem as estações (o IPMA não publica a normal de Gago Coutinho na página das normais) ❓. Correção aplicada: «não se comparam com os 797 mm de cima».
- **R8 (baixa). V4 mostra 11 capitais; só a legenda de Dublin está no gráfico.** Roma, Bruxelas e Atenas ficam de fora (Método), mas a legenda só menciona Dublin. «Das capitais comparadas, só Amesterdão recebeu mais» está certo e hedged; falta que o leitor veja, junto ao gráfico, que o conjunto não é «todas as capitais». Sugestão para a legenda: «Dublin, Roma, Bruxelas e Atenas ficam de fora por falta de dados completos». (Não verifiquei a chuva de Roma e Bruxelas: ❓, não é preciso.)
- **R9 (baixa). Fim da secção 4.** (a) «as séries diárias observadas das cidades que encontrámos acabam em 2010» lê-se, depois de V4, como se também valesse para as capitais (que têm dias até 2019 e 2025); aplicado: «para as cidades portuguesas». (b) O parágrafo de Lisboa (81 para 74 dias) defende um achado só em texto, sem gráfico, e conclui «não demonstrada»: pela regra «Os gráficos primeiro» é candidato a corte (são ~40 palavras); mantive-o no texto revisto, decisão do editor.
- **R10 (baixa). Notas de método e de gráficos.** (a) Método, Lisboa: diz que as tendências começam em 1941 (confirmado nos metadados do IPMA: torre a 100,9 m até 1940, nível do solo desde 1941), mas omite que o pluviómetro mudou outra vez de posição em 1980 (mesmos metadados; dossier, ressalva 7), a meio da série de 1941–2019 de que saem os 81 e 74 dias; acrescentar meia frase. (b) V3: as janelas de 13 anos (de −544 a +132) esticam o eixo e deixam quase ilegíveis as barras das janelas longas (1931–2025: de −35 a −4), que são justamente o contraste da secção; considerar escala separada por grupo ou cortar o eixo com nota. (c) V1: o rascunho diz «sem linha de tendência», mas o `estado.md` regista uma versão de teste com reta e faixa de confiança atrás de `showTrend`, com decisão do editor pendente. Se a reta ficar, a especificação, o texto alternativo e a restrição do dossier («nenhuma sem o intervalo») têm de ser reescritos. (d) «Percentagens sem espaço» é a regra do site; ok.

### Técnica Veritasium
- **Título e subtítulo:** passam. «Chove menos do que antigamente. Desde quando?» dá como certa uma premissa verdadeira (N14) e não responde a nenhum palpite; empurra até o leitor para a opção errada de Q0 («desceu»), que é o desenho pretendido. O subtítulo pede o palpite e não dá resposta.
- **Pergunta → compromisso → intuição levada a sério → revelação → método → volta à pergunta:** cumprido em Q0 (resposta «Não mudou de forma clara», com o «não mudou» e não «ficou igual» explicado) e em Q1, Q2 e Q3. O fecho (secção 6) responde ao título com os anos 1960, 1970 e 1980. O Método só aparece no separador, depois.
- **Fugas:** nenhuma à vista sem ação do leitor. Única exceção: R1. As entradas 5 e 6 do índice estão atrás de Q0, a entrada «2. E antes de 2000?» está visível e sugere que 2000 é uma fronteira (pista fraca, não resposta).
- **Conclusão (campo de resumo):** dá a resposta de Q0; a nota do autor está certa (só em metadados, depois da revelação). `content.ts` não a usa à vista.

## 2. Verificação de factos

Legenda: ✅ verificado (recalculado da fonte primária, ou lido nela); ⚠️ impreciso; 📎 falta fonte; ❓ não verificável por mim (digo o que tentei). Em todas as linhas a passagem (a), artigo contra dossier, coincide salvo indicação. «Recalc.» = calculei de novo a partir dos dados primários, sem usar os CSV do repositório.

| Nº | ID | Afirmação | Estado | Valor correto ou nota | Fonte |
|---|---|---|---|---|---|
| C1 | E1 | Em 2022, o DN escrevia que o IPMA alertava para secas mais longas e mais abrangentes | ✅ | Texto lido: «que alerta para secas mais longas e mais abrangentes» é paráfrase da redação, sem aspas, sobre secas (R5) | DN, 9/8/2022 |
| C2 | E3 | Santos (físico e especialista em alterações climáticas), 2017: «Portugal perdeu cerca de 200 mm da sua precipitação anual», no último meio século | ✅ | Literal: «No último meio século, Portugal perdeu cerca de 200 mm da sua precipitação anual, o que é um valor significativo»; DN descreve-o como «o físico e especialista em alterações climáticas» | DN, 21/11/2017 |
| C3 | N1 | Normal 1991–2020: 819 mm | ✅ | Recalc. 819,29; o boletim anual de 2025 implica 819,7 (1064,8 − 245,1) | IPMA, Séries longas PT100 |
| C4 | N2 | Média 2000–2025: 812 mm | ✅ | Recalc. 812,34 | idem + boletins anuais |
| C5 | N5 | 2005: ano mais seco desde 2000 e desde 1931, 503 mm | ✅ | 503,1; 1.º em 95 anos | Séries longas |
| C6 | N6, N7 | 2014: o mais chuvoso deste século, 1098 mm, mais do dobro de 2005 | ✅ | 1098,2 (2000 teve 1091,8; 2025, 1064,8); razão 2,18; 17.º mais chuvoso desde 1931 | Séries longas |
| C7 | N52, N54 | 2005 e 2017 entre os anos mais secos desde 1931 | ✅ | 1.º (503,1) e 3.º (541,3) | idem |
| C8 | N8 | Num ano típico a chuva muda 184 mm de um ano para o seguinte | ✅ | Mediana das 25 variações absolutas: 184,2 | Recalc. |
| C9 | N3 | Reta 2000–2025: −18 mm por década, IC95 de −123 a +86; 46 mm no total | ✅ | −18,4 (−123,2 a +86,4); variação ajustada −46,0; Mann-Kendall p = 0,79 e Sen −18,1 também recalculados | Recalc. |
| C10 | N8, N3 | 184 mm é «quatro vezes» os 46 mm | ✅ | 184,2 / 46,0 = 4,0 (comparação de escalas diferentes: salto de um ano contra deriva de 26; serve o argumento, mas ver nota em Rigor) | Calc. |
| C11 | N3, N44–N49 | Sete janelas desde 2000: −18, −46, −51, +7, +62, −206, −38 mm por década; cinco descem, duas sobem, nenhuma distinta de zero; 2000–2012 de −544 a +132 | ✅ | Recalc.: −18,4; −46,0 (−154,0 a +62,1); −50,8 (−179,4 a +77,9); +7,2 (−101,6 a +116,1); +61,5 (−77,0 a +200,0); −205,9 (−544,0 a +132,2); −37,7 (−330,8 a +255,3) | Recalc. |
| C12 | N15, N16 | 1931–2025: −20; 1961–2025: −34 (≈ −220 mm em 65 anos); 1967–2016: −24 (≈ −117 mm), n.s. | ✅ | −19,6 (−35,0 a −4,2); −34,3 (−59,6 a −9,0), ajustada −219,5; −23,9 (−60,8 a +13,1), ajustada −116,9 | Recalc. |
| C13 | N68 | 838 (1991–1999), 811 (2000–2020), 816 (2021–2025); 876 (1974–1999); 7% menos | ✅ | 837,8; 811,4; 816,4; 876,2; −7,3% | Recalc. |
| C14 | N11 | 2025: 1065 mm, mais do dobro de 2005 | ✅ | 1064,8 mm, +245,1 mm, 130% da normal, 3.º mais chuvoso desde 2000; provisório; razão 2,12 | IPMA, Boletim Climático Anual 2025 (lido) |
| C15 | série | Totais anuais 2020–2024 | ✅ | 746,8; 684,6; 797,6; 735,8; 799,2, lidos nos cinco boletins anuais | IPMA, boletins anuais 2020–2024 |
| C16 | série | 1931–2020 da série longa | ✅ | 90 anos; metadados: «aproximadamente 50 estações… homogenização»; última atualização 16/9/2021; 2020 coincide com o boletim (746,8) | IPMA, Séries longas |
| C17 | N14 | Média 2000–2025 126 mm (13%) abaixo da de 1931–1990 | ✅ | −125,7; −13,4% (938,0 → 812,3) | Recalc. |
| C18 | N18 | Seis dos dez mais secos são de 2000–2025 (2005, 2007, 2017, 2004, 2015, 2012); ao acaso, cerca de três; dos dez mais chuvosos, nenhum | ✅ | Mais secos: 2005, 2007, 2017, 2004, 1944, 1938, 2015, 1998, 1980, 2012. Esperado 2,74. Mais chuvosos: 1963, 1960, 1937, 1936, 1959, 1977, 1966, 1969, 1978, 1947 | Recalc. |
| C19 | N17, N13 | Anos 1960: 1079 mm (década mais chuvosa); 1970: 939; 1980: 859; 1990: 824; 2000: 798; 2010: 832; 1931–1960: 943 | ✅ | 1079,0; 938,8; 859,4; 823,6; 797,7; 831,5; 942,9. «Mais chuvosa da série» confere: anos 1930 (9 anos) 943,6; 1940 907,3; 1950 925,0 (R2) | Recalc. |
| C20 | N13, N1, N2 | V2: médias 943 / 933 / 819 / 812 mm | ✅ | 942,9; 933,2; 819,3; 812,3 | Recalc. |
| C21 | N35, N36, N37, N38, N40 | 2000–2019: Lisboa 797 mm em 73 dias; Londres 632 mm em 115; Paris e Berlim abaixo; Amesterdão 854 mm | ✅ | Recalc. dos ficheiros diários do ECA&D (qualidade 0, anos com ≥ 360 dias): Lisboa 797,3 / 73,3; Londres 631,7 / 115,3; Paris 631,9 / 109,7; Berlim 592,8 / 105,1; Amesterdão 854,0 / 134,9. As outras seis capitais (CSV): Viena 669, Copenhaga 642, Estocolmo 546, Varsóvia 553, Budapeste 519, Madrid 420: nenhuma passa 854 | ECA&D, STAID 214, 1860, 11249, 41, 593 |
| C22 | N35, N36 | 1 em cada 5 dias (Lisboa), 1 em cada 3 (Londres); 26% mais | ✅ | 20,1%; 31,6%; razão 1,262 | Calc. |
| C23 | N69 | Num dia de chuva: 10,7 mm em Lisboa, 5,3 em Londres, o dobro | ✅ | Soma da chuva dos dias ≥ 1 mm ÷ número desses dias: 10,74 e 5,27 | Recalc. |
| C24 | N41 | 2020–2025: Lisboa 659, Londres 645, Paris 651 mm | ✅ (Lisboa com ressalva R7) | Londres 645,3 e Paris 651,3 recalculados (6 anos completos). Lisboa 658,8: soma dos 72 meses do CSV dos boletins; conferi quatro (abr 2021: 69,3, Relógio; dez 2022: 368,4; mar 2023: 25,4; jun 2025: 0,3, Geofísico); restantes 68 meses não reabertos ❓ | ECA&D; IPMA, boletins mensais |
| C25 | N27, N31, N32 | Faro em julho: 0,2 dias; Porto: 3; Porto 105 dias (29%); Faro 49 (13%) | ✅ | 0,2; 3,1; 105,4 (28,9%); 48,9 (13,4%) | IPMA, Normais 1991–2020 |
| C26 | N26–N31 | V5, coluna «Ano»: Porto 29%, Coimbra 26%, Bragança 24%, Lisboa 21%, Beja 17%, Faro 13%; texto alternativo (Porto no inverno > 1/3; Beja e Faro em julho/agosto perto de zero) | ✅ | 28,9; 25,7; 23,6; 20,7; 17,3; 13,4. Porto: janeiro 41,3%, fevereiro 35,4%, novembro 43,3%, dezembro 40,0%; Beja 1,0% e 1,6%; Faro 0,6% e 0,6% | idem |
| C27 | N22, N23, N24 | Lisboa: 81 dias (1941–1970) para 74 (1990–2019); −1,0 dia por década (IC de −2,4 a +0,4) | ✅ | Recalc.: 80,7 e 74,1; −0,96 (−2,37 a +0,44), 79 anos completos | ECA&D, STAID 214 |
| C28 | N70 | Cada milímetro é um litro por metro quadrado | ✅ | Identidade geométrica; o IPMA escreve 1 mm = 1 kg/m² nas notas dos boletins (dossier) | N70 |
| C29 | fio B | Inês (fictícia): 5 anos em 2005, 14 em 2014, 25 em 2025 | ✅ | Aritmética sobre o nascimento fictício em 2000 | — |
| C30 | Método | Pluviómetro de Lisboa desceu de uma torre para o solo em 1941 | ✅ | «inicialmente a 95 m, entre 1863 a 1940 a 100,9 m na torre… passou para o nível do solo em 1941»; em 1980 mudou de posição (R10a) | IPMA, série 535, metadados |
| C31 | Método, V5 | Normais das cidades são «séries híbridas», com dados observados e modelados com o WRF | ✅ | Ficha de Lisboa/Geofísico: «Série híbrida… dados observados… e dados modelados… com o modelo WRF» | IPMA, ficha cn_91-20_LISBOA_GEOFISICO.pdf |
| C32 | Método | DataClima: modelado, WRF forçado pelo ERA5, 1979–2022 | ✅ | «Historical simulations cover a period of 43 years (1979–2022)… forced every 3 hours using ERA5» | DataClima, página «about» |
| C33 | Método | Mann-Kendall e Sen dão a mesma conclusão | ✅ | p = 0,79; Sen −18,1 mm por década | Recalc. |
| C34 | Método | Ressalvas sobre «séries diárias até 2010; Lisboa até março de 2020», E-OBS interpolado, ERA5 rejeitado, Dublin, Roma, Bruxelas, Atenas | ❓ | Lisboa/Geofísico no ECA&D chega até 2019 completo (confirmado, 79 anos completos 1941–2019). Não reabri o E-OBS, a validação ERA5 (`validacao-era5.csv`) nem a cobertura de Roma, Bruxelas e Atenas no ECA&D; ficam como no dossier | — |
| C35 | Método | Boletins de 2021–2025 «usam a rede atual» | ⚠️ | Os boletins anuais falam em «observações meteorológicas operacionais»; o dossier acrescenta «92 a 95 estações» nos de 2021, que não consegui confirmar ❓. O artigo só diz «rede atual»; aceitável | IPMA, boletins |

Fora do dossier (🚩): nenhum facto novo. Duas notas: «e não só na rua» (R5, 📎) e a conta «200 mm = 40 mm por década» do texto revisto (R3, aritmética sobre N16; o analista deve registá-la como cálculo).

**Mapa de números.** Completo e sem divergências face ao rascunho v5. Depois das minhas correções: (i) as linhas «2005, 503 mm» e «2014, 1098 mm… mais do dobro» da secção 1 passam a só gráfico e texto alternativo; (ii) saem do texto da secção 5 as linhas «a começar em 2005… sobe 62» e «parando em 2024… desce 46» (ficam em V3); (iii) a linha «quatro vezes a descida…» passa a «um quarto dessa variação de um só ano» (46 / 184 = 0,25); (iv) linha nova para «200 mm de Santos = 40 mm por década» (N16, cálculo); (v) a linha do mapa que cita «seis dos dez» na secção 2 não muda.

## 3. Rigor

- **Comparação de escalas diferentes (baixa).** «184 mm de um ano para o seguinte» contra «46 mm em 26 anos» compara o salto típico de um ano com a deriva total de uma reta. Não é falsa e ilustra bem que o ruído domina, mas é uma razão sem interpretação estatística. Correção: manter, ou comparar com o desvio-padrão (191 mm, N4) ou com a meia-largura do intervalo; no texto revisto uso «um quarto dessa variação», sem «quatro vezes».
- **Sensibilidade a 2025 (R4).** Ver acima: 2000–2020 dá −48 mm por década (n.s.). Não muda a conclusão, mas é a janela mais natural e falta.
- **Santos (R3).** A comparação com um valor por década (24 mm) que o leitor não consegue pôr ao lado dos 200 mm foi resolvida na revisão 2 (R5) com os 117 mm; falta dizer que o intervalo inclui os 200 mm.
- **Comparação Lisboa 2020–2025 (R7).** Estações diferentes, três estações encadeadas, provisório; a ressalva está, a incomparabilidade com 797 não estava.
- **«Chove menos do que antigamente» (título).** Verdadeiro (−13%, N14), mas compara uma série homogeneizada (1931–1990) com uma série que, a partir de 2021, muda de fonte e de rede, e inclui cinco anos provisórios. A diferença de 126 mm é muito maior do que qualquer efeito plausível de rede, e o artigo di-lo no Método; sem ação.
- **Causas.** Corretamente excluídas («não porquê», «não usámos estudos que atribuam causas»). Nada sugere causa.
- **Gráficos.** V1, V2, V4 em barras ou pontos com zero: ok. V5 usa tom, mas com o valor escrito em cada célula: ok. V3 tem zero e rótulo «sem tendência»; ver R10b. O padrão de riscas e a palavra «provisório» marcam 2021–2025 sem depender da cor. Sem eixos duplos nem áreas ou ângulos para valores a comparar.
- **Transformação em vez de dados em bruto.** V1 mostra barras contra a normal (referência); V2 destaca os dez mais secos; V3 mostra tendência com incerteza; V4 relaciona duas medidas; V5 mostra o ciclo anual. Os dados completos estão no separador Dados e nos CSV. Ok.
- **«Ao acaso» (secção 2).** «Se os anos secos caíssem ao acaso, seriam cerca de três» assume anos trocáveis; é a hipótese nula do dossier (p = 0,024) e o texto não fala de p. Aceitável.
- **«Mais do dobro» (2014 e 2025 contra 2005).** Verdadeiro nos dois casos (2,18 e 2,12); a repetição é só estilo.

## 4. Revisão linguística

- **Ortografia/AO90:** sem erros. *reta*, *pluviómetro*, *facto*, *equipa*, *perceção* (não aparece), *ótimo* (não aparece).
- **Brasileirismos:** nenhum. «Palpite» é PT-PT.
- **Números e unidades:** vírgula decimal e «mm» consistentes; «13%» sem espaço (estilo do site, `formatPct`); milhares sem espaço em quatro algarismos (1065, 1098, 1079), como o resto do site. «Mil milhões» não é usado. «p.p.» não é preciso.
- **Siglas:** «DN» sem expansão na primeira vez (corrigido). «WRF» aparece na legenda de V5 sem explicação (basta «modelo meteorológico WRF»). «ECA&D» só em legendas e fontes.
- **Gramática e estilo:**
  - «Desde 2000, não se vê:» (secção 6) é elíptico; passa a «não se vê descida:».
  - «sobe e desce» aparece cinco vezes (secções 1 e 6, título de V1); variar uma delas.
  - Concordância e pontuação: sem erros.
  - «Se escolheste «desceu»»: a opção de Q0 é «Desceu de forma clara»; ok como abreviatura, mas quem escolheu «Subiu» também merece uma frase (opcional).

## 5. Legibilidade

As cinco mudanças que mais valem (a 1 e a 2 são R1 e R2):

1. **Secção 2 atrás de Q0** (R1). Antes: «2. E antes de 2000?» + Q1 sempre visíveis. Depois: título, Q1 e V2 só aparecem depois de Q0, e a entrada do índice também.
2. **Gráfico para a resposta ao título** (R2). Antes: seis números numa frase (1079, 939, 859, 824, 798, 832). Depois: barras por década, com as décadas citadas destacadas, e uma frase a dizer onde olhar.
3. **Frase longa dividida** (R6c). Antes: «Num ano típico, a chuva muda 184 mm de um ano para o seguinte: quatro vezes a descida que a reta de tendência (a que melhor acompanha os 26 totais anuais) atribui aos 26 anos inteiros, 46 mm no total, e que nem sequer se distingue de zero.» (~50 palavras, 4 números). Depois: «Num ano típico, a chuva muda 184 mm de um ano para o seguinte. A reta de tendência (a que melhor acompanha os 26 totais anuais) desce, ao todo, 46 mm em 26 anos: um quarto dessa variação de um só ano, e nem sequer se distingue de zero.»
4. **Secção 5 mais curta** (R3, R6b). Antes: dois parágrafos com doze números, seis repetidos no gráfico, e um aparte sobre os «46 mm». Depois: Santos com o intervalo, e a Inês só com a mensagem (tirar o primeiro ano muda o sinal; sete janelas, cinco descem, nenhuma distinta de zero).
5. **Abertura sem prova em falta** (R5). Antes: «Ouve-se em cada seca, e não só na rua: em 2022, o DN escrevia…». Depois: «Ouve-se em cada seca: em 2022, o Diário de Notícias (DN) escrevia…».

Estrutura da casa: equívoco → pergunta → revelação → método → resumo no fim: cumprida. Um só equívoco com prova (E1, cobertura mediática de secas) e a ressalva de que seca não é chuva. Fio B três vezes (Inês secção 1, guarda-chuva secção 3, Inês secção 5), sem mais de dois blocos técnicos seguidos: ok. O texto fica a 1232 palavras com as correções.

## 6. Texto revisto

Só o corpo do artigo (entre as marcas), com as mudanças de língua aplicadas sem marca e as de substância marcadas com [EDITOR]. As especificações de Q0–Q3, V1–V5, HeroCounter e SectionLinks ficam como no rascunho v5; as alterações pedidas a essas especificações estão em R1 (regra de revelação e índice), R2 (V2), R4 (V3 e Dados), R8 (legenda de V4) e R10 (V3, V1, Método).

<!-- artigo -->

[SectionLinks: sem alterações, exceto a entrada «2. E antes de 2000?», que passa a aparecer só depois de Q0 (R1).]

## 1. Chove cada vez menos?

«Chove cada vez menos.» Ouve-se em cada seca: em 2022, o Diário de Notícias (DN) escrevia que o Instituto Português do Mar e da Atmosfera (IPMA) alertava para secas mais longas e mais abrangentes. Aqui, olhamos só para a chuva: desde 2000, a quantidade que cai em Portugal continental tem mesmo descido?

[EDITOR: cortado «e não só na rua» (sem prova no dossier: E1 diz que não há sondagem); DN expandido na primeira vez. R5.]

Antes de veres os números, dá o teu palpite.

[Q0: sem alterações.]

[OCULTO ATÉ AO PALPITE (Q0) — início: inclui V1.]

[V1: sem alterações à especificação (ver R10c sobre a linha de tendência de teste).]

Se escolheste «desceu», percebe-se: 2005 e 2017, ainda recentes, estão entre os anos mais secos desde 1931.

Mas não se vê uma descida: a chuva sobe e desce. Repara em 2005 e 2014, o ano mais seco e o mais chuvoso: entre os dois, a chuva mais do que duplica (cada milímetro é um litro por metro quadrado). A média desde 2000, 812 mm por ano, é quase a de um ano normal: 819 mm, a média de 1991 a 2020. Mas as duas partilham 21 anos. Sem anos em comum: 838 mm por ano em 1991–1999, 811 em 2000–2020 e 816 em 2021–2025. Os valores de 2021 a 2025 são provisórios.

[EDITOR: os 503 e 1098 mm saem do texto porque V1 já os rotula (N5, N6, N7; ficam no texto alternativo). R6a.]

[HeroCounter: sem alterações.]

Num ano típico, a chuva muda 184 mm de um ano para o seguinte. A reta de tendência (a que melhor acompanha os 26 totais anuais) desce, ao todo, 46 mm em 26 anos: um quarto dessa variação de um só ano, e nem sequer se distingue de zero. Por isso a resposta é «não mudou de forma clara» e não «ficou igual»: 26 anos tão irregulares não excluem uma descida, mas também não a mostram.

[EDITOR: frase partida em duas; «quatro vezes a descida» passa a «um quarto dessa variação» (46 / 184, N3, N8). R6c.]

A Inês (personagem fictícia) nasceu em 2000. Aos 5 anos, viveu o ano mais seco desde 1931; aos 14, o mais chuvoso deste século. No ano em que fez 25, em 2025, choveu 1065 mm, mais do dobro de 2005. Ao longo da vida dela, a chuva não desceu: oscilou. Mas choveu 7% menos do que nos 26 anos antes de ela nascer, de 1974 a 1999 (876 mm por ano).

Se desde 2000 não se vê descida, de onde vem a ideia?

[OCULTO ATÉ AO PALPITE (Q0) — fim.]

[OCULTO ATÉ AO PALPITE (Q0) — início: secção 2 inteira, com Q1 e V2.]

## 2. E antes de 2000?

Recua até 1931.

[EDITOR: a secção 2 (título, Q1 e V2) passa a esperar por Q0, como as secções 5 e 6, porque V2 e o fim da secção dão a resposta de Q0 (linhas de 819 e 812 mm; «nos anos 2010… deixou de descer»). R1.]

[Q1: sem alterações.]

[OCULTO ATÉ AO PALPITE (Q1) — início: inclui V2.]

[V2: sem alterações à especificação. Recomendado: acrescentar as médias por década (R2).]

Seis: 2005, 2007, 2017, 2004, 2015 e 2012. Se os anos secos caíssem ao acaso, seriam cerca de três. Dos dez mais chuvosos, nenhum é deste século.

A média desde 2000 está 126 mm abaixo da de 1931–1990: menos 13%. Mas a queda não foi de agora, nem de uma vez. Os anos 1960 foram a década mais chuvosa da série, com 1079 mm por ano. Depois, cada década teve menos chuva do que a anterior: 939 mm nos anos 1970, ainda ao nível dos 943 mm de 1931–1960; 859 nos anos 1980, 824 nos anos 1990 e 798 nos anos 2000. Nos anos 2010, 832: deixou de descer.

[EDITOR: sem mudança de texto. Se o gráfico por década (R2) incluir 2020–2025, acrescentar «2020–2025, ainda incompleto e provisório: 805».]

[OCULTO ATÉ AO PALPITE (Q1) — fim.]

[OCULTO ATÉ AO PALPITE (Q0) — fim da secção 2.]

## 3. Lisboa ou Londres?

Agora, a Europa. A imagem é conhecida: Lisboa seca e soalheira, Londres sempre de guarda-chuva na mão.

[Q2: sem alterações.]

[OCULTO ATÉ AO PALPITE (Q2) — início: inclui V4.]

[V4: sem alterações, exceto a legenda: «Dublin, Roma, Bruxelas e Atenas ficam de fora por falta de dados completos» (R8).]

Em Lisboa: 797 mm por ano, contra 632 em Londres, 26% mais. São os números de uma estação por cidade: o Instituto Geofísico, em Lisboa, e o aeroporto de Heathrow, em Londres. Paris e Berlim também ficam atrás. Das capitais comparadas, só Amesterdão recebeu mais (854 mm).

Mas o guarda-chuva tem razão. Contando como dia de chuva um dia com pelo menos 1 mm, Lisboa teve 73 dias de chuva por ano: 1 em cada 5. Londres teve 115: 1 em cada 3. Num dia de chuva, caíram em média 10,7 mm em Lisboa e 5,3 em Londres, o dobro. Em Lisboa chove mais, em menos dias.

De 2020 a 2025, Lisboa ficou ao nível de Londres e de Paris: 659 mm por ano, contra 645 e 651. Mas são só seis anos, e os valores de Lisboa vêm de outras estações, são provisórios e não trazem dias de chuva: não se comparam com os 797 mm de cima.

[EDITOR: acrescentado «não se comparam com os 797 mm de cima» (R7); sem número novo.]

[OCULTO ATÉ AO PALPITE (Q2) — fim.]

## 4. Onde e quando chove?

Dentro do país, o calendário da chuva muda muito de cidade para cidade.

[Q3: sem alterações.]

[OCULTO ATÉ AO PALPITE (Q3) — início: inclui V5.]

[V5: sem alterações; na legenda, «o modelo WRF» passa a «o modelo meteorológico WRF».]

Num julho normal, chove em Faro em 0,2 dias: um dia de chuva a cada cinco julhos. No Porto, em 3. No ano todo, chove em 105 dias no Porto (29% dos dias) e em 49 em Faro (13%). São normais do IPMA: médias de 1991 a 2020, em séries que juntam observações e um modelo meteorológico.

[OCULTO ATÉ AO PALPITE (Q3) — fim.]

Terá chovido em menos dias nos últimos anos? Com o que encontrámos, não se consegue dizer. Para o continente, não encontrámos uma série observada de dias de chuva: os boletins do IPMA dão a quantidade, não os dias. E as séries diárias observadas que encontrámos para as cidades portuguesas acabam em 2010 (a de Lisboa, no princípio de 2020).

[EDITOR: «das cidades» passa a «para as cidades portuguesas», porque a seguir a V4 lia-se como se valesse também para as capitais (R9a).]

Em Lisboa, a média de 30 anos passou de 81 dias de chuva por ano (1941–1970) para 74 (1990–2019). É uma descida possível, mas não demonstrada: a tendência, menos 1 dia por década, não se distingue de zero.

[EDITOR: parágrafo defendido só em texto; candidato a corte se o editor quiser poupar ~40 palavras (R9b).]

[OCULTO ATÉ AO PALPITE (Q0) — início: secções 5, 6 e «Em resumo»; dão a resposta de Q0.]

## 5. A tendência, período a período

Em 2017, o físico e especialista em alterações climáticas Filipe Duarte Santos disse ao DN que, no último meio século, «Portugal perdeu cerca de 200 mm da sua precipitação anual». A resposta muda com os anos que se contam. Uma reta desde 1961 desce 34 mm por década, cerca de 220 mm em 65 anos, mas 1961 cai na década mais chuvosa da série. Nos 50 anos até 2016, desce 24 mm por década, cerca de 117 mm no total, e a margem de incerteza (de menos 61 a mais 13 mm por década) inclui tanto zero como os 200 mm de Santos (40 mm por década).

[EDITOR: acrescentada a margem de incerteza de 1967–2016 (N16: −60,8 a +13,1) e a conta 200 mm ÷ 5 décadas = 40 mm por década (cálculo, a registar no dossier). Os dados não confirmam nem desmentem Santos. R3.]

[V3: sem alterações à especificação. Recomendado: acrescentar a janela 2000–2020 (R4) e rever a escala (R10b).]

Com a Inês passa-se o mesmo. Contando desde que ela nasceu, em 2000, a reta desce 18 mm por década, mas a margem de incerteza (o intervalo de confiança a 95%) vai de menos 123 a mais 86 mm por década: tanto pode descer muito como subir. Basta tirar o primeiro ano, contando desde o primeiro aniversário dela, para a reta passar a subir 7 mm por década. Das sete janelas desde 2000 que calculámos, cinco descem e duas sobem, e nenhuma se distingue de zero.

[EDITOR: saem +62 e −46 (ficam em V3) e o aparte «não confundir com os 46 mm no total». «Um ano a mais ou a menos muda o sinal» era demasiado geral: só tirar o primeiro ano o muda (N45). R4, R6b.]

## 6. Então, chove cada vez menos?

Desde 2000, não se vê descida: a chuva sobe e desce à volta da normal, e nenhuma das tendências medidas desde 2000 se distingue de zero. Comparado com antes de 1990, sim: chove menos, e seis dos dez anos mais secos desde 1931 são deste século.

E desde quando? Depois do pico dos anos 1960, a década mais chuvosa da série, cada década teve menos chuva do que a anterior, até aos anos 2000. Mas os anos 1970 ainda estavam ao nível de 1931–1960: a chuva só ficou abaixo do que era antes a partir dos anos 1980. Nos anos 2010, deixou de descer.

Estes números dizem quanto choveu, não porquê. Vinte e seis anos são pouco para separar uma tendência das oscilações naturais, e não usámos estudos que atribuam causas.

Da próxima vez que um ano seco parecer a prova de que chove cada vez menos, ou um ano chuvoso a prova do contrário, lembra-te: um ano, sozinho, diz pouco.

### Em resumo
- Desde 2000, a chuva em Portugal continental oscila sem rumo visível: a tendência não se distingue de zero, e a média (812 mm por ano) é quase a normal de 1991–2020 (819 mm), com a qual partilha 21 anos.
- Comparado com 1931–1990, chove 13% menos, e seis dos dez anos mais secos desde 1931 são deste século. A descida veio depois do pico dos anos 1960, década a década, até aos anos 2000.
- Em 2000–2019, Lisboa recebeu mais chuva por ano do que Londres, Paris ou Berlim, mas em muito menos dias.

[OCULTO ATÉ AO PALPITE (Q0) — fim.]

<!-- /artigo -->

**Separador Método, duas frases a acrescentar** (R4 e R10a), com factos já no dossier:
- Em «O continente»: depois de «que são provisórios e usam a rede atual», acrescentar «(a série homogeneizada acaba em 2020)». [Já lá está implícito; fica explícito para quem lê só o Método.]
- Em «As cidades», onde diz «Em Lisboa, as tendências começam em 1941, quando o pluviómetro desceu de uma torre para o nível do solo», acrescentar «; em 1980 mudou outra vez de posição».

## 7. Correções ao dossier

Nenhum número está errado no dossier. Recalculei, sem diferenças: N1, N2, N3, N5–N8, N9 (e as sete janelas N44–N49), N11–N18, N35–N38, N40 (valores de Amesterdão), N41 (Londres e Paris), N22–N24, N26–N32, N68, N69. Conferi nas fontes primárias os seis totais anuais de 2020–2025, a citação e a descrição de Santos, a natureza do texto do DN de 2022, a nota de «série híbrida» e a página do DataClima.

**Pedidos ao analista (não são erros):**
1. Acrescentar a janela 2000–2020 (só a série homogeneizada): −48,3 mm por década, IC95 de −203,6 a +107,0 (os meus valores; confirmar e registar com N novo e `tendencias-continente.csv`).
2. Acrescentar as médias por década que faltam em N17: anos 1930 (1931–1939, 9 anos) 943,6; anos 1940 907,3; anos 1950 925,0; e 2020–2025 (6 anos, provisório) 804,8 (os meus valores), se o editor aceitar R2.
3. Registar a conta 200 mm ÷ 5 = 40 mm por década, dentro do IC95 de N16.
4. Ressalva 2: «os boletins de 2021 indicam 92 a 95 estações» não consegui confirmá-lo nos boletins de janeiro e de dezembro de 2021 (que abri); o artigo não o usa. Confirmar ou retirar.
5. Ressalva 7: já tem a mudança de 1980; passar para o Método (R10a).
6. Verificar o E-OBS, a cobertura de Roma, Bruxelas e Atenas no ECA&D e o `validacao-era5.csv`, que não reabri (C34).

## 8. Fontes consultadas

Todas abertas a 8 de dezembro de 2026.

- IPMA, Séries longas, série «Portugal Continental» (PT100; última atualização 16/9/2021): https://www.ipma.pt/pt/oclima/series.longas/
- IPMA, Séries longas, série mensal de Lisboa/Geofísico (535, metadados da torre e de 1980): https://api.ipma.pt/open-data/observation/climate/monthly-long-series/535-tx-tn-prec.xlsx
- IPMA, Boletim Climático Anual 2025: https://www.ipma.pt/resources.www/docs/im.publicacoes/edicoes.online/20261109/gUGpDBOpwsfOzIULcCAJ/cli_20251229_20261231_pcl_aa_co_pt.pdf
- IPMA, Boletins climáticos anuais 2020 a 2024: https://www.ipma.pt/resources.www/docs/im.publicacoes/edicoes.online/20210819/LFIMMoMGFYtEbLbCHRTw/cli_20200101_20201231_pcl_aa_po_pt.pdf ; …/20220114/OsDbAwhZGBQbebLJSLoA/cli_20211201_20211231_pcl_aa_co_pt.pdf ; …/20230328/RLuazVlyZulVPByQUNey/cli_20220101_20221231_pcl_aa_co_pt.pdf ; …/20240325/NJwiNVXlahTAVKioLFka/cli_20231201_20231231_pcl_aa_co_pt.pdf ; …/20251127/doppsRVLJJpnqeqUkuzF/cli_20241201_20251231_pcl_aa_co_pt.pdf
- IPMA, Boletins climatológicos mensais (Lisboa; janeiro de 2021, abril de 2021, dezembro de 2022, março de 2023, junho de 2025): ligações no `lisboa-boletins-2020-2025.csv`.
- IPMA, Normais climatológicas 1991–2020: https://www.ipma.pt/pt/oclima/normais.clima/1991-2020/ ; ficha de Lisboa/Geofísico: https://www.ipma.pt/bin/file.data/climate-normal/cn_91-20_LISBOA_GEOFISICO.pdf
- IPMA, DataClima, página «about»: https://dataclima.ipma.pt/en/about-project/
- ECA&D (KNMI), séries diárias de precipitação (ECA_blend_rr.zip, ficheiros STAID 214, 1860, 11249, 41 e 593 e `stations.txt`): https://www.ecad.eu/dailydata/predefinedseries.php
- DN, 9 de agosto de 2022: https://www.dn.pt/sociedade/seca-14-dos-ultimos-20-anos-foram-de-pouca-chuva-15079858.html
- DN, 21 de novembro de 2017: https://www.dn.pt/sociedade/interior/nos-proximos-meses-tera-de-chover-quase-tanto-como-a-media-anual-8931583.html

Cálculos próprios feitos em ficheiros temporários, fora do repositório; o rascunho, o dossier, o código e os dados não foram alterados.
