# Revisão 1: chuva-portugal

Revisor independente (skill `editor-dados`; sem skill de tema, o dossier diz «temas: nenhum»). Rascunho v1 de 2026-12-08, dossier v1 (N1–N67), mapa de números v1. Data de publicação assumida: 8 de dezembro de 2026 (hoje). `python3 -I scripts/count-words.py`: Essencial 350 / 500, Artigo completo 911 / 1800 (passa); com as minhas correções, 393 e 1017, sem necessidade de cortar nada.

## 1. Veredito

**Publicar com correções.** 7 correções bloqueantes, 8 recomendações.

Os números do artigo estão certos: refiz as contas a partir da série oficial do IPMA e das séries diárias do ECA&D e bateram todas, incluindo as sete tendências, os intervalos de confiança e as médias de Lisboa, Londres, Paris, Berlim e Amesterdão. O ângulo e o título resistem (a premissa «chove menos do que antigamente» é verdadeira: −13,4 % face a 1931–1990; a pergunta «desde quando?» não dá a resposta do palpite). Os problemas são de atribuição, de transparência do método e de uma frase que os dados não sustentam.

Nenhuma correção muda o título nem o argumento principal.

### Correções bloqueantes

- **B1. Citação do IPMA que não é do IPMA.** «secas mais longas e mais abrangentes» entre aspas, com «o IPMA falava à Lusa de», aparece no Essencial e na secção 1. No DN de 9 de agosto de 2022 é paráfrase da redação do DN («o IPMA, que alerta para secas mais longas e mais abrangentes»). A única citação literal é outra: «Em 14 dos últimos 20 anos registámos défice de precipitação em relação ao período 1970/2000», dita por «fonte oficial do IPMA» em resposta a perguntas da Lusa. Retirar as aspas (texto revisto abaixo). A origem é o dossier (E1 e secção 9 do dossier apresentam as duas frases como citações): ver «Correções ao dossier».
- **B2. Profissão errada de uma pessoa citada.** O artigo chama «climatologista» a Filipe Duarte Santos. O DN de 21 de novembro de 2017 diz «físico e especialista em alterações climáticas». A citação «Portugal perdeu cerca de 200 mm da sua precipitação anual» é literal (o DN escreve «no último meio século, Portugal perdeu cerca de 200 mm da sua precipitação anual, o que é um valor significativo»).
- **B3. «O IPMA publica só a quantidade» / «não há série de dias de chuva» não está provado.** Aparece no Essencial (ressalvas), na secção 4 («o IPMA publica só a quantidade», «as séries diárias públicas das estações acabam em 2010») e no Método («Não há série pública…», «seria preciso pedir os dados ao IPMA»). A própria plataforma DataClima do IPMA (https://dataclima.ipma.pt/en/about-project/) lista como indicador «Days with precipitation > 1 mm (number of wet days)», para Portugal continental, por concelho, distrito e NUTS3 (modelo WRF forçado pelo ERA5, simulações de 1979 a 2022, com atualização mensal prevista), e a página «Observed historical» tem um seletor «No. days» para estações observadas (não consegui abrir os dados para ver se inclui dias de chuva). O dossier não consultou o DataClima. Também não discute o SNIRH (APA) nem o E-OBS: não consegui confirmar nem excluir que tenham dias de chuva. O que se pode afirmar é só «não encontrámos uma série de dias de chuva **observada** para o continente nas fontes que usámos». Reformulado no texto revisto. Pedido ao analista: abrir o DataClima e dizer se há dias de chuva observados por estação em 2000–2025 (isso resolveria o pedido original do editor, dias de chuva por cidade até 2025).
- **B4. O Método não diz que as normais das seis cidades são «séries híbridas».** A ficha de cada estação (Lisboa/Geofísico, Porto/Pedras Rubras, Coimbra/Bencanta, Bragança, Beja, Faro) tem a nota «Série híbrida», e o rodapé explica: «dados observados (…) e dados modelados (…) com o modelo WRF». O artigo diz «Normais 1991–2020 do IPMA» e, no Método, «Nenhum número do artigo vem do ERA5», depois de explicar que o ERA5 conta dias de chuva a mais. O leitor fica a pensar que o calendário (V5, Q3 «Faro em julho: 0,2 dias») é só observação. Acrescentar ao Método e à legenda de V5 que as normais são híbridas (observações completadas com o modelo WRF, que o IPMA alimenta com o ERA5) e que não sabemos que parte é modelada. Pedido ao analista: procurar essa informação junto do IPMA.
- **B5. «Mais em degrau do que em rampa» (Essencial) e «não é uma rampa» (secção 2) contradizem os dados do próprio artigo.** As médias por década são 1079 (anos 1960), 939, 859, 824 (anos 1990), 798, 832: a descida faz-se década a década, com os anos 1960 como pico. O «degrau» vem de os patamares de V2 serem médias de 30 anos, cujas fronteiras são arbitrárias. Não há teste de mudança de patamar no dossier. Reescrito com as médias por década (N17).
- **B6. Técnica Veritasium: o texto depois de cada palpite tem de ficar oculto até à resposta.** O rascunho diz que os gráficos se revelam «ao responder» (V1, Q1→V2, Q2→V4, Q3→V5), mas não diz o mesmo do texto que vem logo a seguir, e é esse texto que dá a resposta («Mas a chuva não desce: sobe e desce. 503 mm… 1098 mm», «Seis: 2005, 2007…», «Em Lisboa: 797 mm… contra 632», «Num julho normal… 0,2 dias»). Se a página mostrar tudo de uma vez, o leitor lê a resposta antes de adivinhar. Fixar na especificação: o bloco de texto de cada palpite só aparece depois de a pessoa responder (ou de usar «Ver sem desenhar» e equivalentes). Sem isso não passa a regra «um parágrafo que responda antes de o leitor adivinhar».
- **B7. Agradecimento do ECA&D incompleto.** O Método cita só Klein Tank et al. (2002). A política de dados exige o texto transcrito no dossier: «We acknowledge the data providers in the ECA&D project. Klein Tank, A.M.G. and Coauthors, 2002. Daily dataset of 20th-century surface air temperature and precipitation series for the European Climate Assessment. Int. J. of Climatol., 22, 1441-1453. Data and metadata available at https://www.ecad.eu». O rascunho deixa a nota [EDITOR: confirmar…]; o texto já está no dossier (secção 9), por isso é só colá-lo nos «Créditos dos dados» (mais a ligação). A licença («non-commercial research and education projects only») foi confirmada pelo editor na paragem 2.

### Recomendações

- **R1. A comparação 812 mm contra 819 mm não é independente.** A normal de 1991–2020 contém 21 dos 26 anos de 2000–2025 (2000–2020). Assim, «a média desde 2000 é quase a normal» é em parte por construção; e «em média, a chuva da vida dela é a de um ano normal» é quase uma tautologia. O que a série mostra de forma independente: 1991–1999 teve 838 mm por ano, 2000–2020 teve 811, 2021–2025 teve 816. A conclusão «não desce desde 2000» não muda (o argumento vem das tendências e dos intervalos), mas a frase pode induzir em erro. Aplicado no texto revisto: aviso entre parênteses; «no clima atual» saiu (a normal é uma convenção da OMM, não «o clima atual»).
- **R2. O número 46 aparece com duas medidas.** «Desce só 46 mm no total» (2000–2025, N3: −18,4 por década × 2,5 décadas) e «Até 2024, desce 46» (N44, 2000–2024: −46,0 **mm por década**) são coincidência, e na secção 5 a segunda vem sem unidade. Explicitar a unidade e avisar. Feito no texto revisto.
- **R3. O Essencial devia dizer que os 46 mm não se distinguem de zero.** «Desce só 46 mm no total e, a começar em 2001, já sobe» pode ler-se como «desce um pouco». A ressalva que muda a leitura (intervalo de confiança de −123 a +86 mm por década) só está no completo. O Essencial tem 107 palavras de folga. Feito.
- **R4. «Cada dia de chuva traz, em média, 10,9 mm»** (e 5,5 em Londres) divide a chuva total do ano pelos dias com pelo menos 1 mm; não é a média desses dias. Calculado só nos dias com pelo menos 1 mm: 10,5 mm em Lisboa e 5,2 em Londres (2000–2019, ECA&D, anos com pelo menos 360 dias válidos). A razão (dois) mantém-se. Reescrito como «dividindo a chuva do ano pelos dias de chuva». Também «abriu-o» (o guarda-chuva) transformava uma contagem de dias com pelo menos 1 mm em usos do guarda-chuva; passou a «teve 73 dias de chuva».
- **R5. «Lisboa» e «Londres» são uma estação cada** (Instituto Geofísico; Heathrow). O texto do corpo fala da cidade e só a legenda dá a estação; o «Geofísico» nem é explicado. Acrescentado ao texto. (Contra-prova: a série mensal do IPMA para o mesmo Geofísico dá 816 mm em 2000–2019 em 19 anos completos, contra 797 da série diária do ECA&D; a ressalva 6 do dossier já avisa de que as duas diferem. Lisboa fica acima de Londres em ambas.)
- **R6. O fim do Essencial não responde à pergunta do título («desde quando?»).** Responde a «chove cada vez menos?». Acrescentei uma frase de fecho.
- **R7. Três valores de dias de chuva para Lisboa** (73 em 2000–2019, 76 na normal 1991–2020, 74 em 1990–2019) em duas secções, sem aviso. Acrescentada uma frase que diz que são períodos e fontes diferentes.
- **R8. Fio B espaçado.** O fio B (a Inês) aparece na secção 1 e só volta na secção 6; ficam quatro blocos técnicos seguidos (secções 2 a 5), contra o limite de cerca de dois. Há folga de 783 palavras no completo e o dossier tem material para isso (o agricultor de Beja, 316 mm em 2004 e 815 mm em 2010, N34; Bragança). Não o escrevi: seria acrescentar factos ao texto do redator.

Fora do dossier: nenhuma afirmação 🚩. As expressões «ainda recentes» e «aos 5 anos / aos 14 / aos 25» são cálculo sobre a data de nascimento fictícia.

## 2. Verificação de factos

Estados: ✅ verificado; ⚠️ impreciso; ❌ errado; ❓ não verificável por mim (diz-se o que tentei). A coluna «Passagem (a)» é artigo contra dossier (todos coincidem, salvo indicação); a coluna «Passagem (b)» é dossier contra fonte primária.

| Nº | ID dossier | Afirmação | Estado | Valor correto ou nota | Fonte |
|---|---|---|---|---|---|
| C1 | E1 | Em 2022, o IPMA falava à Lusa de «secas mais longas e mais abrangentes» | ⚠️ | Paráfrase do DN, não citação do IPMA. Literal: «Em 14 dos últimos 20 anos registámos défice de precipitação…» (fonte oficial do IPMA, à Lusa). Ver B1. | DN, 9/8/2022 (texto lido) |
| C2 | N1 | Normal 1991–2020: 819 mm | ✅ | 819,29 (média dos 30 totais da série IPMA). O boletim anual de 2025 implica 819,7. | IPMA, Séries longas, PT100; boletim anual 2025 |
| C3 | N2 | Média 2000–2025: 812 mm | ✅ | 812,34 | idem |
| C4 | N5, N52 | 2005 foi o ano mais seco desde 1931: 503 mm | ✅ | 503,1; posição 1 em 95 anos | IPMA, Séries longas |
| C5 | N6, N7 | 2014, o mais chuvoso deste século: 1098 mm, mais do dobro de 2005 | ✅ | 1098,2; razão 2,18. Nota: 2000 teve 1091,8; «deste século» fica certo em 2001–2025 e em 2000–2025. | idem |
| C6 | N54 | 2017 entre os anos mais secos desde 1931 | ✅ | 3.º mais seco (541,3) | idem |
| C7 | N8 | Num ano típico a chuva muda 184 mm de um ano para o seguinte | ✅ | Mediana das 25 variações absolutas: 184,2 | recalculado da série |
| C8 | N3 | Reta pelos 26 anos desce 46 mm no total | ✅ | −46,0 mm no período (−18,4 por década; IC95 −123,2 a +86,4; p = 0,72) | recalculado (mínimos quadrados) |
| C9 | N9, N45 | A começar em 2001 a reta sobe (+7 mm por década) | ✅ | +7,2 (IC95 −101,6 a +116,1; p = 0,89) | recalculado |
| C10 | N11 | 2025: 1065 mm, «o dobro de 2005» | ✅ | 1064,8 (boletim anual 2025, provisório); 1064,8/503,1 = 2,12: «mais do dobro» é mais exato (corrigido) | IPMA, Boletim Climático Anual 2025 |
| C11 | N1–N2 | Totais de 2021 a 2025: 684,6; 797,6; 735,8; 799,2; 1064,8 | ✅ | Todos conferem com os cinco boletins anuais | IPMA, boletins anuais 2021–2025 |
| C12 | série 1931–2020 | Os 90 totais anuais de 1931 a 2020 | ✅ | Coluna «Annual» da série PT100: 0 diferenças acima de 0,1 mm face ao CSV | IPMA, Séries longas (dados da página, última atualização 16/9/2021) |
| C13 | N14 | Média 2000–2025 está 13 % (126 mm) abaixo da de 1931–1990 | ✅ | −125,7 mm; −13,4 % (938,0 → 812,3) | recalculado |
| C14 | N18 | Seis dos dez anos mais secos desde 1931 são de 2000–2025 (2005, 2007, 2017, 2004, 2015, 2012); dos dez mais chuvosos, nenhum; «cerca de três» ao acaso | ✅ | Mais secos: 2005, 2007, 2017, 2004, 1944, 1938, 2015, 1998, 1980, 2012. Esperado 2,74; p hipergeométrica 0,0235. Mais chuvosos: 1947, 1978, 1969, 1966, 1977, 1959, 1936, 1937, 1960, 1963. | recalculado |
| C15 | A2, N17 | «A descida deu-se… mais em degrau do que em rampa» | ⚠️ | Médias por década 1079 / 939 / 859 / 824 / 798 / 832: descida gradual década a década. Ver B5. | recalculado |
| C16 | N17 | 1960s: 1079 mm (década mais chuvosa); 1990s: 824; 2000s: 798; 2010s: 832 | ✅ | 1079,0; 823,6; 797,7; 831,5. Décadas anteriores: 944, 907, 925. | recalculado |
| C17 | N13, N1, N2 | V2: médias 943, 933, 819, 812 mm | ✅ | 942,9; 933,2; 819,3; 812,3 | recalculado |
| C18 | N35 | Lisboa 2000–2019: 797 mm em 73 dias; 1 em cada 5 | ✅ | 797,3; 73,3; 20,1 % (ECA&D, STAID 214, anos com ≥ 360 dias válidos) | ECA&D, ECA_blend_rr, ficheiro de 12/11/2026 (recalculado) |
| C19 | N36 | Londres (Heathrow) 632 mm em 115 dias; 1 em cada 3 | ✅ | 631,7; 115,3; 31,6 %. Quantidade confirmada também pelo Met Office: 631,6 mm. | ECA&D STAID 1860; Met Office, dados de Heathrow |
| C20 | N37, N38, N40 | Paris 632; Berlim 593; Amesterdão 854 (a única acima de Lisboa) | ✅ | 631,9; 592,8; 854,0 (134,9 dias). Viena, Copenhaga, Varsóvia, Estocolmo e Budapeste (todas abaixo de 670 no dossier) não as recalculei. | ECA&D STAID 11249, 41, 593 |
| C21 | A3 | Lisboa 26 % mais chuva do que Londres | ✅ | razão 1,262 | derivado |
| C22 | N35, N36 | Cada dia de chuva traz 10,9 mm, o dobro de Londres (5,5) | ⚠️ | 10,9 e 5,5 = chuva anual ÷ dias ≥ 1 mm. Só nos dias ≥ 1 mm: 10,5 e 5,2. Ver R4. | recalculado (ECA&D) |
| C23 | N41 | 2020–2025: Lisboa 659; Londres 645; Paris 651 | ✅ / ❓ | Londres 645,3 (Met Office e ECA&D) e Paris 651,3 (ECA&D) recalculados; Lisboa 658,8 confere com a soma dos seis totais do dossier; não reabri os boletins mensais (72 quadros) que lhe dão origem. | ECA&D; Met Office; CSV |
| C24 | N26–N31 | Normais 1991–2020: Porto 105 dias (29 %); Faro 49 (13 %); Bragança 784 mm e 86 dias; Lisboa 794 mm e 76 dias (75,5); julho: Faro 0,2, Porto 3 (3,1) | ✅ | Fichas do IPMA: Porto 1146,9 mm e 105,4 dias; Faro 455,1 e 48,9; Bragança 783,9 e 86,3; Lisboa 793,5 e 75,5; Coimbra 866,0 e 94,0; Beja 540,1 e 63,3. As seis fichas dizem «Série híbrida» (B4). | IPMA, Normais 1991–2020, fichas por estação |
| C25 | N62–N67, V5 | Percentagens mensais da grelha V5 | ✅ | Dias ≥ 1 mm por mês conferem nas seis fichas (por exemplo Porto janeiro 12,8, Faro julho 0,2, Beja agosto 0,5). A divisão pelos dias do mês é cálculo do dossier. | idem |
| C26 | N24, N23 | Lisboa: 81 → 74 dias (1941–1970 → 1990–2019); menos 1 dia por década, não se distingue de zero | ✅ | 80,7 → 74,1; −0,96 por década (IC95 aprox. −2,4 a +0,4) | ECA&D STAID 214 (recalculado) |
| C27 | ressalva 3 | As séries diárias acabam em 2010; a de Lisboa, no princípio de 2020 | ⚠️ | Certo para o ECA&D (Lisboa: IPMA/IGIDL até 11/3/2020; depois só mensagens SYNOP). «Públicas» generaliza: DataClima e SNIRH não foram vistos. Ver B3. | ECA&D, sources.txt |
| C28 | A («não permitem dizer») | «O IPMA publica só a quantidade»; não há série de dias de chuva para o continente | ⚠️ | Não provado. Os boletins climatológicos não trazem dias de chuva (confirmei nos cinco anuais), mas o DataClima lista «Days with precipitation > 1 mm». Ver B3. | IPMA, DataClima |
| C29 | E3 | Santos disse ao DN em 2017 que «Portugal perdeu cerca de 200 mm da sua precipitação anual» | ✅ / ❌ | Citação literal; data 21/11/2017. Profissão errada: «físico e especialista em alterações climáticas». Ver B2. | DN, 21/11/2017 (texto lido) |
| C30 | N16 | Reta desde 1961: −34 mm por década, cerca de −220 mm em 65 anos; 1967–2016: −24, não distinto de zero | ✅ | −34,3 (IC95 −59,6 a −9,0); −219,5 no período; −23,9 (IC95 −60,8 a +13,1; p = 0,20) | recalculado |
| C31 | N3, N9, N15, N16 | V3: −18, −46, +7, +62, −24, −34, −20 mm por década | ✅ | −18,4; −46,0; +7,2; +61,5; −23,9; −34,3; −19,6. Intervalos todos recalculados (t de Student); os do dossier coincidem. | recalculado |
| C32 | N3, N44 | «Desde 2000 desce 18 por década; IC −123 a +86»; «até 2024 desce 46» | ✅ | −18,4 (−123,2 a +86,4); −46,0 (−154,0 a +62,1) mm por década. 46 com duas medidas: R2. | recalculado |
| C33 | ressalva 7 | Lisboa: o pluviómetro desceu da torre para o nível do solo em 1941 | ✅ | «entre 1863 a 1940 a 100.9m na torre… Passou para o nível do solo em 1941»; nova alteração de posição em 1980 | IPMA, metadados da série 535 |
| C34 | ressalva 3 | Dia de chuva ≥ 1 mm, convenção da OMM usada nas normais do IPMA | ✅ | A ficha define «Dias de chuva» como precipitação ≥ 1 mm e cita a WMO-No. 1203. Nota: o DataClima usa «> 1 mm». | IPMA, fichas das normais |
| C35 | ressalva 4 | O ERA5 conta dias de chuva a mais; «nenhum número do artigo vem do ERA5» | ❓ / ⚠️ | Os valores N42–N43 do ERA5 não os recalculei (a chamada à API do ERA5 está fora do que me foi pedido). O «nenhum número vem do ERA5» é incompleto: B4. | dossier |
| C36 | N41 | Lisboa 2020–2025: Gago Coutinho até maio de 2025, Geofísico depois | ⚠️ | Falta um mês de 2021 de outra estação (Relógio, abril de 2021, N41 e CSV). Dizer «de três estações» no TabNote e no Método. | CSV `capitais-europeias.csv` |
| C37 | método | Sobreposição 2011–2020: diferenças de 0,1 a 1,8 mm em cinco meses | ❓ | Não recalculei (exigia os boletins mensais de 2011–2020). A frase é ambígua: parece que há diferença em todos os meses; diz-se que coincidem em todos exceto cinco. | dossier, ressalva 2 |
| C38 | método | Série homogeneizada de ~50 estações, 1931–2020; 2021–2025 provisórios na rede atual | ✅ | A página da série diz «aproximadamente 50 estações… homogeneização». Os boletins de 2021 indicam 92–95 estações (não reverifiquei). | IPMA, Séries longas |
| C39 | N1 | 14 dos 26 anos de 2000–2025 estão abaixo da normal (não usado no texto) | ✅ | 14 | recalculado |
| C40 | método | Um ano só conta com pelo menos 360 dias válidos | ✅ | Aplicado nas minhas contas do ECA&D, que reproduzem N35–N40 | ECA&D |

Contas minhas, fora do dossier, que o analista pode querer acrescentar: média de 1991–1999 (837,8 mm), 2000–2020 (811,4) e 2021–2025 (816,4); mm por dia de chuva só nos dias ≥ 1 mm (10,5 e 5,2).

## 3. Correções ao dossier

1. **E1 e secção 9.** «secas mais longas e mais abrangentes» está entre aspas ao lado da citação do IPMA. É paráfrase do DN (B1). Distinguir as duas.
2. **E3.** «climatologista Filipe Duarte Santos» → «físico e especialista em alterações climáticas» (B2).
3. **Ressalva nova (B4).** As seis normais são «série híbrida» (observações e modelo WRF), com a nota de cada ficha. Dizer que parte é modelada, se o IPMA o disser.
4. **Ressalva 3 e «O que os dados não permitem dizer» (B3).** «O IPMA publica a quantidade média do continente, mas não o número de dias» e «não há dados diários públicos» não estão provados: consultar o DataClima (dias de chuva modelados desde 1979 e vista «No. days» de estações observadas), o SNIRH (APA) e o E-OBS, e registar o que cada um dá para 2000–2025 e para as seis cidades.
5. **N35 e N36.** «mm por dia de chuva» é a chuva anual dividida pelos dias com pelo menos 1 mm; dizê-lo na coluna «O que mede» (ou calcular só nos dias de chuva: 10,5 e 5,2).
6. **N3 e N44.** Têm o mesmo número (46,0) com medidas diferentes (mm no total e mm por década). Acrescentar a nota para quem escreve.
7. **N41.** O CSV e o dossier mencionam Relógio (abril de 2021); o Método do rascunho diz só Gago Coutinho e Geofísico.

## 4. Revisão linguística

**Ortografia/AO90.** Sem erros. Meses em minúscula nas datas das fontes.

**Brasileirismos.** Nenhum. Sem gerúndio progressivo («a descer», «a começar» estão certos em PT-PT).

**Números e unidades.**
- Nenhum «bilião» ou «mil milhões» no artigo; escalas corretas.
- Quatro dígitos sem espaço (1098, 1079, 1065), de forma consistente; mantém.
- Percentagens: o texto usa «13 %» (com espaço), mas o formatador do site (`formatPct`) e as skills usam «13%» (sem espaço). Escolher um e usar nos gráficos e no texto.
- «o dobro de 2005» para 2,12 passou a «mais do dobro» (consistente com o 2,18 de antes).
- «mm» não é explicado a quem não é especialista: «cada milímetro é um litro por metro quadrado» (acrescentado ao Essencial e ao completo).
- «p.p.» não aparece. Unidades das tendências («mm por década») omitidas na secção 5 em «Até 2024, desce 46»: corrigido (R2).

**Gramática e estilo.**
- «Desenhá-la a descer faz sentido»: o pronome «-la» não tem antecedente claro (a chuva? a linha?) → «Desenhar uma descida faz sentido».
- «o IPMA falava à Lusa de»: ver B1.
- Primeira ocorrência de siglas: IPMA (expandido no texto revisto), DN (jornal; sem expansão, é nome próprio do jornal), ECA&D (só nas legendas e no Método, onde é explicada como «base europeia»). «O continente» → «Portugal continental» na primeira ocorrência (título e conclusão ficam).
- «o Geofísico» → «o Instituto Geofísico».
- «reta» (de tendência): explicada só no Método. No texto revisto, «reta de tendência» e, na secção 1, «que nem sequer se distingue de zero».

## 5. Legibilidade

As mudanças que mais valem:

1. **Esconder a resposta até ao palpite (B6).** Sem isto o artigo perde a sua razão de ser.
2. **Um só sentido por número.**
   - Antes: «desce só 46 mm no total … Até 2024, desce 46.»
   - Depois: «desce só 46 mm no total … Até 2024, desce 46 mm por década (por coincidência, o mesmo número, mas outra medida).»
3. **Uma frase de fecho que responda ao título.**
   - Antes: «Então, chove cada vez menos? Desde 2000, não: … Comparado com antes de 1990, sim.»
   - Depois: o mesmo, mais «E desde quando? Dos anos 1960 aos anos 1990 desceu; depois, estabilizou.»
4. **Dar escala a «mm» e a «continente».**
   - Antes: «O ano mais seco, 2005, teve 503 mm»; «a chuva no continente».
   - Depois: «teve 503 mm (cada milímetro é um litro por metro quadrado)»; «a chuva em Portugal continental».
5. **Partir a frase mais densa (secção 4).**
   - Antes (uma frase, 4 números, mais de 30 palavras): «Em Lisboa, a média de 30 anos passou de 81 dias de chuva por ano (1941–1970) para 74 (1990–2019): uma descida possível, mas não demonstrada, porque a tendência, menos 1 dia por década, não se distingue de zero.»
   - Depois: duas frases: a descida possível e, à parte, a razão (menos 1 dia por década, não distinto de zero).

Também: a estrutura equívoco → pergunta → resposta, com o resumo só no completo, está certa; o Essencial lê-se sozinho e não tem factos que o completo não tenha (verifiquei cada um: 184 mm, 2001, «nenhum dos dez mais chuvosos», anos 1960–1990 estão nos dois). A abertura não dá o achado antes do primeiro gráfico. O título «Chove menos do que antigamente. Desde quando?» é verdadeiro sozinho e não é de sim/não.

**Técnica Veritasium (verificação).** Título e subtítulo não dão o resultado do palpite (o subtítulo diz que «a resposta depende de onde se começa a contar»: não revela o sentido, mas anuncia a reviravolta; recomendo cortar, feito no texto revisto). Palpite antes de qualquer número que responda, sim: a vista de desenho de V1 mostra a normal (819 mm) como régua, e isso ancora o desenho perto da média (é parte do achado A1); mantém-se, mas o editor pode preferir mostrar a linha só na revelação. O método só vem depois da primeira revelação. O fecho responde à pergunta (com a frase acrescentada). Pendente: B6.

## 6. Texto revisto

Texto do artigo com as correções. As especificações dos marcadores [V1–V5], [Q1–Q3], [HeroCounter] e [SectionLinks] ficam como no rascunho, salvo onde indicado. Notas **[EDITOR: …]** marcam as mudanças de substância; as de língua estão aplicadas sem marca. Contagem de palavras do texto revisto (`count-words.py`): Essencial 393 / 500, completo 1017 / 1800. As adições não obrigam a cortar nada (as duas versões estão longe do teto).

## Título
Chove menos do que antigamente. Desde quando?

## Subtítulo (resumo)
Desenha quanto choveu em Portugal continental em cada ano desde 2000 e compara com o que caiu de facto. [EDITOR: cortei «A resposta depende de onde se começa a contar.»: diz de antemão que a resposta tem uma reviravolta, e o título já abre a pergunta. Recomendação, não bloqueante; se o editor a quiser manter, fica como estava.]

## Conclusão
Desde 2000, a chuva em Portugal continental não tem diminuído: sobe e desce à volta do normal, e a média de 2000–2025 (812 mm por ano) é quase a normal de 1991–2020 (819 mm). Comparado com 1931–1990, chove 13 % menos, e a maioria dos dez anos mais secos desde 1931 é deste século.

---

<!-- essencial -->

«Chove cada vez menos.» Ouve-se em cada seca, e não só na rua: em 2022, o Instituto Português do Mar e da Atmosfera (IPMA) alertava para secas mais longas e mais abrangentes. [EDITOR (B1): o texto entre aspas era uma paráfrase do DN, não palavras do IPMA; tirei as aspas e o «falava à Lusa». A citação literal do IPMA é outra («Em 14 dos últimos 20 anos registámos défice de precipitação em relação ao período 1970/2000», dita por «fonte oficial do IPMA» à Lusa) e não a uso porque o dossier não reproduz o «14» (ressalva 9).]

Desde 2000, a chuva em Portugal continental tem mesmo descido? Antes de veres os números, desenha o teu palpite.

[V1: RainDrawIt — sem alterações à especificação, exceto a regra de revelação. [EDITOR (B6): o texto que vem a seguir só aparece depois de o leitor carregar em «Ver a chuva real» ou «Ver sem desenhar»; até lá fica oculto. Sem isto, o parágrafo seguinte dá a resposta antes do palpite.]]

Desenhar uma descida faz sentido: 2005 e 2017, ainda recentes, estão entre os anos mais secos desde 1931.

Mas a chuva não desce: sobe e desce. O ano mais seco, 2005, teve 503 mm (cada milímetro é um litro por metro quadrado); o mais chuvoso, 2014, teve 1098 mm, mais do dobro. Num ano típico, a chuva muda 184 mm em relação ao anterior. A reta de tendência pelos 26 anos desce só 46 mm no total, e a margem de erro inclui subidas e descidas; a começar em 2001, a reta já sobe.

A média desde 2000, 812 mm por ano, é quase a de um ano normal: 819 mm, a média de 1991 a 2020 (que inclui 21 destes 26 anos). [EDITOR (R1): «no clima atual» saiu, e a nota entre parênteses avisa que a normal contém quase todo o período comparado; a comparação não é independente.]

A Inês (personagem fictícia) nasceu em 2000. Aos 5 anos, viveu o ano mais seco desde 1931; aos 14, o mais chuvoso deste século. No ano em que fez 25, em 2025, choveu 1065 mm, mais do dobro de 2005. Em média, a chuva da vida dela é a de um ano normal.

Mas a frase do início não está toda errada. Olhando mais para trás, chove menos: a média desde 2000 está 13 % abaixo da de 1931–1990, e a maioria dos dez anos mais secos desde 1931 é deste século. Dos dez mais chuvosos, nenhum. A descida deu-se antes, entre os anos 1960 e os anos 1990, e desde então o patamar quase não mexeu. [EDITOR (B5): saiu «mais em degrau do que em rampa»; as médias por década (1079, 939, 859, 824 mm) descem década a década, não de uma vez.]

Duas ressalvas. Os valores de 2021 a 2025 são provisórios. E estes números dizem quanto choveu, não porquê nem em quantos dias: não encontrámos uma série de dias de chuva observada para todo o continente. [EDITOR (B3): a frase «o IPMA não publica uma série de dias de chuva» não está provada; ver B3 no relatório.]

Então, chove cada vez menos? Desde 2000, não: chove aos solavancos, à volta do normal. Comparado com antes de 1990, sim. E desde quando? Dos anos 1960 aos anos 1990 desceu; depois, estabilizou. [EDITOR (R6): a última frase paga a pergunta do título, que o rascunho não fechava.]

No Artigo completo: os anos mais secos desde 1931, Lisboa contra Londres, o calendário da chuva em seis cidades e porque é que a tendência muda com o ano em que se começa a contar.

<!-- /essencial -->

---

<!-- completo -->

[SectionLinks: sem alterações.]

## 1. Chove cada vez menos?

«Chove cada vez menos.» Ouve-se em cada seca, e não só na rua: em 2022, o Instituto Português do Mar e da Atmosfera (IPMA) alertava para secas mais longas e mais abrangentes. Desde 2000, a chuva em Portugal continental tem mesmo descido?

Antes de veres os números, desenha.

[V1: RainDrawIt — sem alterações, com a mesma regra de revelação do Essencial (B6).]

Desenhar uma descida faz sentido: 2005 e 2017, ainda recentes, estão entre os anos mais secos desde 1931.

Mas a chuva não desce: sobe e desce. O ano mais seco, 2005, teve 503 mm (cada milímetro é um litro por metro quadrado); o mais chuvoso, 2014, teve 1098 mm, mais do dobro. A média desde 2000, 812 mm por ano, é quase a de um ano normal: 819 mm, a média de 1991 a 2020 (que inclui 21 destes 26 anos). Os valores de 2021 a 2025 são provisórios.

[HeroCounter: sem alterações.]

Num ano típico, a chuva muda 184 mm de um ano para o seguinte: quatro vezes a descida que uma reta de tendência atribui aos 26 anos inteiros, 46 mm, e que nem sequer se distingue de zero.

A Inês (personagem fictícia) nasceu em 2000. Aos 5 anos, viveu o ano mais seco desde 1931; aos 14, o mais chuvoso deste século. No ano em que fez 25, em 2025, choveu 1065 mm, mais do dobro de 2005. Em média, a chuva da vida dela é a de um ano normal.

## 2. E antes de 2000?

Se desde 2000 não desce, de onde vem a ideia? Recua até 1931.

[Q1: sem alterações. [EDITOR (B6): o texto abaixo só aparece depois de o leitor responder.]]

[V2: LongRainChart — sem alterações.]

Seis: 2005, 2007, 2017, 2004, 2015 e 2012. Se os anos secos caíssem ao acaso, seriam cerca de três. Dos dez mais chuvosos, nenhum é deste século.

A média desde 2000 está 126 mm abaixo da de 1931–1990: menos 13 %. Mas a queda não foi de agora. Os anos 1960 foram a década mais chuvosa da série, com 1079 mm por ano; desceram para 939 nos anos 1970, 859 nos anos 1980 e 824 nos anos 1990. Desde então, o patamar quase não mexeu: 798 mm nos anos 2000, 832 nos anos 2010. [EDITOR (B5): reescrito; saiu «Mas olha para os degraus: não é uma rampa.» Valores de N17.]

## 3. Lisboa ou Londres?

Agora, a Europa. A imagem é conhecida: Lisboa seca e soalheira, Londres sempre de guarda-chuva na mão.

[Q2: sem alterações. [EDITOR (B6): o texto abaixo só aparece depois da resposta.]]

[V4: CapitalsRainScatter — sem alterações.]

Em Lisboa (junto ao Instituto Geofísico): 797 mm por ano, contra 632 em Londres (junto a Heathrow), 26 % mais. Também mais do que em Paris (632) e em Berlim (593). Das capitais comparadas, só Amesterdão recebeu mais (854 mm). [EDITOR (R5): as estações entram no texto, não só na legenda: são uma estação por cidade.]

Mas o guarda-chuva tem razão. Contando como dia de chuva um dia com pelo menos 1 mm, quem vivia junto ao Instituto Geofísico, em Lisboa, teve 73 dias de chuva por ano: 1 em cada 5. Junto a Heathrow, 115: 1 em cada 3. Em Lisboa chove mais, em menos dias. Dividindo a chuva do ano pelos dias de chuva, saem 10,9 mm por dia em Lisboa, o dobro de Londres (5,5). [EDITOR (R4): «Cada dia de chuva traz, em média, 10,9 mm» não era exato: 10,9 e 5,5 são o total do ano a dividir pelos dias com pelo menos 1 mm. Médias só dos dias com pelo menos 1 mm: 10,5 e 5,2 (cálculo meu, ECA&D); a razão de 2 mantém-se. Também saiu «abriu-o»: a medição é de dias com pelo menos 1 mm, não de usos do guarda-chuva.]

De 2020 a 2025, Lisboa ficou ao nível de Londres e de Paris: 659 mm por ano, contra 645 e 651. Mas são só seis anos, e os valores de Lisboa vêm de outras estações, são provisórios e não trazem dias de chuva.

## 4. Onde e quando chove?

Dentro do país, o calendário da chuva muda muito de cidade para cidade.

[Q3: sem alterações. [EDITOR (B6): o texto abaixo só aparece depois da resposta.]]

[V5: RainCalendarGrid — sem alterações à especificação; na legenda, acrescentar «séries híbridas: observações completadas com o modelo WRF» (B4).]

Num julho normal, chove em Faro em 0,2 dias: um dia de chuva a cada cinco julhos. No Porto, em 3. No ano todo, chove em 105 dias no Porto (29 % dos dias) e em 49 em Faro (13 %). E Bragança recebe um pouco menos chuva do que Lisboa (784 mm contra 794), mas em mais dias (86 contra 76).

Isto são anos normais. Terá chovido em menos dias nos últimos anos? Não se sabe. Para o continente inteiro, não encontrámos uma série de dias de chuva observada: os boletins do IPMA dão só a quantidade. E as séries diárias das estações que encontrámos acabam em 2010 (a de Lisboa, no princípio de 2020). [EDITOR (B3): ver relatório; o «não se sabe» fica, mas o «não há» passou a «não encontrámos».]

Em Lisboa, a média de 30 anos passou de 81 dias de chuva por ano (1941–1970) para 74 (1990–2019). Uma descida possível, mas não demonstrada: a tendência, menos 1 dia por década, não se distingue de zero. Os 73 dias da secção anterior (2000–2019) e os 76 de cima (normal 1991–2020) são outros períodos e outras fontes. [EDITOR (R7): três valores de dias de chuva para Lisboa em duas páginas; a última frase evita que pareçam um erro.]

## 5. Porque é que a tendência muda tanto?

Em 2017, o físico e especialista em alterações climáticas Filipe Duarte Santos disse ao DN que «Portugal perdeu cerca de 200 mm da sua precipitação anual». Com dados até 2025, uma reta desde 1961 dá menos 34 mm por década, cerca de 220 mm em 65 anos. Mas 1961 cai na década mais chuvosa da série, e começar aí puxa a descida. Nos 50 anos até 2016, a reta desce 24 mm por década e não se distingue de zero. [EDITOR (B2): «climatologista» → «físico e especialista em alterações climáticas», como o DN o descreve.]

[V3: TrendWindowsChart — sem alterações.]

Desde 2000, a reta desce 18 mm por década, mas a margem de incerteza (o intervalo de confiança a 95 %) vai de menos 123 a mais 86: tanto pode descer muito como subir. Até 2024, desce 46 mm por década (por coincidência, o mesmo número dos 46 mm no total de antes, mas outra medida); a começar em 2001, sobe 7; a começar em 2005, sobe 62. Com anos tão diferentes uns dos outros, um ano a mais ou a menos muda o sinal. [EDITOR (R2): unidade explícita; o 46 aparece com dois sentidos no artigo.]

## 6. Então, chove cada vez menos?

Desde 2000, não: a chuva sobe e desce à volta do normal, e a tendência depende do ano em que se começa a contar. Comparado com antes de 1990, sim: chove menos, e seis dos dez anos mais secos desde 1931 são deste século.

Estes números dizem quanto choveu, não porquê. Vinte e seis anos são pouco para separar uma tendência das oscilações naturais, e não usámos estudos que atribuam causas.

Da próxima vez que um ano seco parecer a prova de que chove cada vez menos, ou um ano chuvoso a prova do contrário, lembra-te da Inês: um ano, sozinho, diz pouco.

### Em resumo
- Desde 2000, a chuva em Portugal continental oscila sem rumo: a média (812 mm por ano) é quase a normal de 1991–2020 (819 mm).
- Comparado com 1931–1990, chove 13 % menos, e seis dos dez anos mais secos desde 1931 são deste século.
- Em 2000–2019, Lisboa recebeu mais chuva por ano do que Londres, Paris ou Berlim, mas em muito menos dias.

<!-- /completo -->

## 7. Separador Método e Dados: alterações

Só os parágrafos que mudam; o resto fica como no rascunho.

**Dias de chuva.** Um dia de chuva é um dia com pelo menos 1 mm, a convenção da Organização Meteorológica Mundial que o IPMA usa nas normais. Não encontrámos uma série de dias de chuva observada para o continente. Para as cidades, usámos as normais 1991–2020 do IPMA e as séries diárias que o IPMA cedeu à base europeia ECA&D, que acabam em 2010 (Lisboa, em março de 2020). Um ano só conta se tiver pelo menos 360 dias válidos. Por isso não mostramos dias de chuva por cidade nos últimos anos. [EDITOR (B3): saiu «seria preciso pedir os dados ao IPMA» até o analista verificar o DataClima.] Testámos a reanálise ERA5, um modelo, para preencher a falta e rejeitámo-la: conta dias de chuva a mais nas capitais, e cada vez mais. Nenhum número do artigo vem diretamente do ERA5. [EDITOR (B4): «diretamente».]

**As normais das cidades.** [EDITOR (B4): parágrafo novo.] As normais de 1991–2020 do IPMA que usámos nas seis cidades são, segundo o próprio IPMA, «séries híbridas»: dados observados completados com dados modelados (modelo WRF, que o IPMA alimenta com o ERA5). Não sabemos que parte de cada série é modelada.

**As capitais.** (última frase) Em 2020–2025, Lisboa não está no ECA&D: usámos a soma dos valores mensais dos boletins do IPMA, de três estações (Gago Coutinho até maio de 2025, Geofísico depois e Relógio em abril de 2021), e não há dias de chuva. [EDITOR (C36): o mesmo no TabNote da tabela 5.]

**Créditos dos dados.** [EDITOR (B7): texto da política do ECA&D, tal como está no dossier, secção 9.] «We acknowledge the data providers in the ECA&D project. Klein Tank, A.M.G. and Coauthors, 2002. Daily dataset of 20th-century surface air temperature and precipitation series for the European Climate Assessment. Int. J. of Climatol., 22, 1441-1453. Data and metadata available at https://www.ecad.eu» Uso não comercial, nos termos da licença do ECA&D. A nota [EDITOR: confirmar…] do rascunho fica resolvida.

**Legenda de V5.** Acrescentar: «Séries híbridas (observações e modelo WRF), segundo o IPMA.»

**Nota para o implementador (B6).** Em V1, Q1, Q2 e Q3, o parágrafo que vem imediatamente a seguir (a resposta) só é renderizado depois de a pessoa responder, ou de usar «Ver sem desenhar» ou o equivalente; leitores de ecrã devem ser avisados quando o texto aparece (região viva ou foco).

## 8. Fontes consultadas

Todas consultadas a 8 de dezembro de 2026.

- IPMA, Séries longas, série «Portugal Continental» (PT100), dados embutidos na página (precipitação mensal e anual 1931–2020; atualização de 16/9/2021): https://www.ipma.pt/pt/oclima/series.longas/
- IPMA, Boletins Climáticos Anuais de 2021 (14 de janeiro de 2022), 2022 (março de 2023), 2023 (fevereiro de 2024), 2024 (fevereiro de 2025) e 2025 (fevereiro de 2026), ligações do `chuva-continente-anual.csv`, por exemplo https://www.ipma.pt/resources.www/docs/im.publicacoes/edicoes.online/20261109/gUGpDBOpwsfOzIULcCAJ/cli_20251229_20261231_pcl_aa_co_pt.pdf (2025: 1064,8 mm, 130 % da normal, «3º mais chuvoso desde 2000»).
- IPMA, Normais climatológicas 1991–2020, fichas de Porto/Pedras Rubras, Lisboa/Instituto Geofísico, Coimbra/Bencanta, Bragança, Beja e Faro: https://www.ipma.pt/pt/oclima/normais.clima/1991-2020/normalclimate9120.jsp (PDF em https://www.ipma.pt/opencms/bin/file.data/climate-normal/)
- IPMA, série mensal de Lisboa/Geofísico (535), com os metadados da estação: https://api.ipma.pt/open-data/observation/climate/monthly-long-series/535-tx-tn-prec.xlsx
- IPMA, DataClima (indicadores e descrição dos dados modelados e observados): https://dataclima.ipma.pt/en/about-project/ e https://dataclima.ipma.pt/ho?l=en
- ECA&D (KNMI), séries diárias combinadas de precipitação, `ECA_blend_rr.zip` (última modificação 12/11/2026): ficheiros das estações 214 (Lisboa), 1860 (Heathrow), 593 (Schiphol), 11249 (Orly), 41 (Berlim/Dahlem) e 230 (Madrid/Retiro), `stations.txt` e `sources.txt`: https://www.ecad.eu/dailydata/predefinedseries.php
- Met Office, dados de estação de Heathrow (chuva mensal, 1948–2025): https://www.metoffice.gov.uk/pub/data/weather/uk/climate/stationdata/heathrowdata.txt
- DN, 9 de agosto de 2022 (Lusa, fonte oficial do IPMA): https://www.dn.pt/sociedade/seca-14-dos-ultimos-20-anos-foram-de-pouca-chuva-15079858.html
- DN, 21 de novembro de 2017 (Filipe Duarte Santos): https://www.dn.pt/sociedade/interior/nos-proximos-meses-tera-de-chover-quase-tanto-como-a-media-anual-8931583.html
- SNIRH (APA), página inicial, apenas para verificar se há séries diárias públicas: https://snirh.apambiente.pt/ (a página não o diz nem o nega; ver B3).

**Não verificado por mim:** valores N42–N43 do ERA5; os 72 quadros mensais dos boletins (Lisboa 2020–2025) e a sobreposição 2011–2020 entre boletins e série; as séries de Viena, Copenhaga, Varsóvia, Estocolmo e Budapeste do ECA&D; as séries mensais por cidade (`chuva-cidades-anual.csv`), que o artigo não usa no texto; o texto do Renascença e dos blogues do equívoco E2 (usados só como prova de que a ideia é comum, não citados no artigo).
