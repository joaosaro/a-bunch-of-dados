# Lei das rendas — dossier de investigação (1910–2026)

> **Aviso (2026-11-21).** Para a parte 1 («O que sobrou da Lei Cristas»), estas notas foram substituídas pelo dossier
> verificado em `editorial/lei-das-rendas/dossier.md`. Ficam aqui como ponto de partida para as partes 2 (tribunais e
> despejos) e 3 (rendas antigas). Correções já feitas no dossier, assinaladas abaixo:
> - a atribuição ao Banco de Portugal sobre o índice de 1976 foi retirada (sem fonte);
> - a corrida de subidas iguais de 6,7% vai de 1979 a 1983, não de 1978 (N85);
> - a renda real publicada começa em 1976 e tem 2000 = 100; os anos da base de 1948 saíram (N41 e N42 retirados);
> - a sensibilidade com limiar de 97% dá 31 de 64 e 15/14/12/2, não 30 de 64 e 14/15/12/2 (N61).

Notas de trabalho para a série «Lei das rendas». Cada facto tem fonte. Consulta: 14 de novembro de 2026.
Diplomas citados pelo número; o texto de cada versão de cada artigo está em `data/lei-das-rendas/artigos.json`
(gerado por `scripts/fetch-legislacao-arrendamento.py` a partir do PGDL).

## Fontes principais

| Fonte | Para quê | Notas |
|---|---|---|
| PGDL, Legislação (pgdlisboa.pt/leis) | Texto consolidado e todas as versões anteriores de cada artigo do Código Civil (arts. 1022.º–1120.º), RAU, NRAU, Lei 56/2023, DL 157/2006 | Não é o Diário da República. As normas centrais foram conferidas com o texto da PL 103/XVII e com as normas transcritas no Acórdão do TC 499/2026; o site do DR só mostra o texto com JavaScript. |
| Assembleia da República, Proposta de Lei 103/XVII (BID=377135) | Reforma de 2026: texto da proposta de autorização legislativa e anteprojeto de decreto-lei | Texto descarregado do site da AR. |
| INE, IPC base 2025, indicador 0014641 | IPC total e «04.1 Rendas efetivamente pagas pela habitação», anual, 1948–2025 | Séries encadeadas pelo INE: bases 1948, 1976, 1983, 1991, 1997, 2002, 2008, 2012 (ficheiro da série longa de 2014). |
| Portal da Habitação (IHRU), «Coeficientes de atualização de rendas» | Coeficientes anuais 1982–2027 e diploma que os fixou | Até 1991 há três colunas: renda livre, renda condicionada, não habitacional. |
| F. Pereira Coelho, *Arrendamento. Direito substantivo e processual* (reed. RED, 2016) | Regime 1948–1985 com artigos citados | cij.up.pt |
| C. Nunes Silva, «Mercado e políticas públicas em Portugal: a questão da habitação na primeira metade do século XX», *Análise Social* 127 (1994) | 1910–1948 | revistas.rcaap.pt |
| Provedor de Justiça, «O Provedor de Justiça, o arrendamento urbano e as situações de degradação do património habitacional edificado» | DL 445/74 (arrendamento compulsivo) | provedor-jus.pt |

## Cronologia (habitação)

### Antes de 1974
- **1910 (1.ª República):** primeira lei das rendas — renda ao mês, **congelamento** com atualização só de 10 em 10 anos e até 10%, despejos condicionados (Nunes Silva, 1994, p. 657).
- **1928, Decreto n.º 15 289:** possibilidade de rendas livres e despejo imediato; atualização das rendas congeladas pela República (Nunes Silva, quadro).
- **Lei n.º 2030, de 22 de junho de 1948:** «descongelou e reintroduziu a contratação livre e atualização periódica das rendas, à exceção dos municípios de Lisboa e Porto» (Nunes Silva, p. 671). O art. 47.º, n.º 2 proíbe o senhorio de pedir avaliação fiscal para atualizar rendas de habitação — de início só nos concelhos de Lisboa e Porto (Pereira Coelho, p. 48, nota 68).
- **Código Civil de 1966 (DL 47344/66)** — a última grande lei do Estado Novo sobre arrendamento:
  - art. 1095.º (versão original): «o senhorio não goza do direito de denúncia, considerando-se o contrato renovado se não for denunciado pelo arrendatário» — **renovação obrigatória** (vinculismo);
  - o art. 10.º da lei preambular mantém o regime excecional da Lei 2030 em Lisboa e Porto (Pereira Coelho, p. 50, nota 75).

### 1974–1989
- **DL 445/74, de 12 de setembro («Lei do Arrendamento» de 1974):**
  - art. 1.º: estende **a todo o país** a proibição de pedir avaliação fiscal para atualizar rendas de habitação;
  - fixa rendas máximas na reocupação de fogos já arrendados;
  - art. 5.º, n.º 1: **obrigação de arrendar** fogos devolutos (o arrendamento não pode ser recusado mais de 120 dias);
  - controlo do mercado pelas câmaras (Pereira Coelho, pp. 48 e 52; Provedor de Justiça, §171).
- **DL 198-A/75** («Lei das Ocupações»); **DL 293/77**; **Lei 63/77** (direito de preferência do inquilino); **Lei 55/79** (denúncia) (Pereira Coelho, pp. 52–53).
- **DL 148/81, de 4 de junho:** revoga o DL 445/74 no continente (art. 16.º) mas mantém a proibição de avaliação fiscal (art. 14.º).
- **DL 328/81:** regime de renda condicionada, facultativo e com pouca adesão (Pereira Coelho, p. 50).
- **Lei 46/85, de 20 de setembro («Lei das Rendas» de 1985):**
  - **atualização anual** de todas as rendas de habitação, por coeficiente fixado por portaria;
  - correção extraordinária das rendas de contratos anteriores a 1980;
  - regimes de renda livre, condicionada e apoiada; subsídio de renda (DL 68/86).

### 1990–2005: RAU
- **DL 321-B/90, de 15 de outubro (RAU):** o arrendamento urbano sai do Código Civil. Contratos de **duração efetiva** (prazo mínimo de 5 anos) para novos contratos (art. 98.º do RAU); os contratos antigos mantêm a renovação obrigatória.
- Onze versões do RAU até 2001 (PGDL): Declaração de 30/11/1990, DL 278/93, Lei 13/94, DL 163/95, DL 257/95 (não habitacional), Lei 135/99, DL 64-A/2000, DL 329-B/2000, Lei 6/2001, Lei 7/2001.

### 2006: NRAU
- **Lei 6/2006, de 27 de fevereiro (NRAU):** o arrendamento volta ao Código Civil.
  - Prazo certo mínimo de 5 anos (art. 1095.º); renovações por períodos mínimos de 3 anos (1096.º).
  - Oposição do senhorio à renovação com 1 ano de antecedência (1097.º).
  - Denúncia sem motivo dos contratos de duração indeterminada com 5 anos de pré-aviso (1101.º, al. c)).
  - Resolução por mora superior a 3 meses (1083.º, n.º 3).
  - Rendas antigas atualizáveis até 4% do valor patrimonial, se houver avaliação pelo CIMI e nível de conservação ≥ 3 (NRAU, arts. 30.º–35.º, versão original).
- DL 157/2006: obras em prédios arrendados.

### 2012: Lei Cristas (Lei 31/2012, de 14 de agosto; com a Lei 30/2012, obras, e o DL 1/2013, BNA)
Mecanismo a mecanismo, versão de 2012 → o que lhe aconteceu depois:

| Mecanismo | Antes (NRAU 2006) | Lei 31/2012 | Depois | Hoje (nov. 2026) | PL 103/XVII (em comissão) |
|---|---|---|---|---|---|
| Prazo mínimo do contrato (1095.º) | 5 anos | sem mínimo | Lei 13/2019: 1 ano | 1 ano | sem alteração no texto analisado |
| Contrato sem prazo escrito (1094.º, n.º 3) | duração indeterminada | prazo certo de 2 anos | Lei 43/2017: 5 anos | 5 anos | — |
| Renovação automática (1096.º) | períodos mínimos de 3 anos | períodos iguais ao contrato | Lei 13/2019: igual, ou 3 anos se inferior | mínimo 3 anos | elimina mínimos |
| Oposição do senhorio à renovação (1097.º) | 1 ano de antecedência | 240/120/60 dias ou 1/3, consoante o prazo | Lei 13/2019: a 1.ª oposição só produz efeitos ao fim de 3 anos | regra dos 3 anos | revoga a regra dos 3 anos |
| Denúncia sem motivo, duração indeterminada (1101.º c)) | 5 anos de pré-aviso | 2 anos | Lei 13/2019: 5 anos | 5 anos | 3 anos (anteprojeto, art. 1101.º) |
| Resolução por mora (1083.º, n.º 3) | > 3 meses | ≥ 2 meses | Lei 43/2017: ≥ 3 meses | ≥ 3 meses | ≥ 2 meses (anteprojeto, art. 1083.º) |
| Rendas antecipadas e caução (1076.º) | até 3 meses; caução livre | igual | Lei 24-D/2022: até 2 meses; caução até 2 rendas | 2 meses; 2 rendas | 3 meses; caução sem limite |
| Purga da mora (1084.º) | 3 meses | 1 mês, uma só vez por contrato | mantém-se (Lei 43/2017 só mexe no n.º 5) | 1 mês, uma vez | — |
| Atrasos repetidos (1083.º, n.º 4) | — | > 8 dias, mais de 4 vezes em 12 meses | Lei 13/2019: exige aviso após o 3.º atraso | idem | > 3 vezes em 12 meses ou > 4 em 18 |
| Despejo extrajudicial | ação judicial / título executivo | BNA, procedimento especial de despejo (NRAU 15.º-15.º-S; DL 1/2013) | Lei 13/2019 e DL 34/2021: BNA → BAS; Lei 56/2023 integra a tramitação | BAS | simplifica o PED |
| Transição dos contratos pré-1990, inquilino com RABC < 5 RMNA (NRAU 35.º) | atualização faseada até 4% do VPT | 5 anos de renda limitada (1/15 do VPT e 10/17/25% do RABC), depois NRAU | Lei 43/2017: 8 anos; Lei 2/2020: 10 anos; **Lei 56/2023: nunca transita** | não transita; renda só com o coeficiente anual | transita com prazo de 5 anos, mesma renda + coeficiente |
| Pré-1990, inquilino ≥ 65 anos ou incapacidade ≥ 60% (NRAU 36.º) | — | só transita por acordo; renda limitada a 1/15 do VPT | Lei 56/2023: não transita | não transita | continua sem transitar sem acordo; renda até 1/15 do VPT salvo RABC < 5 RMNA |
| Denúncia para habitação própria (1102.º) | senhorio há mais de 5 anos | há mais de 2 anos | mantém-se | 2 anos | — |
| Denúncia para obras profundas (1103.º) | indemnização ≥ 2 anos de renda | 1 ano de renda ou realojamento | Lei 43/2017: 2 anos de renda, ≥ 2×1/15 do VPT, ou realojamento ≥ 3 anos | idem | 2 anos de renda sem mínimo do VPT, ou realojamento |
| Transmissão por morte (1106.º) | união de facto/economia comum > 1 ano | exige residência no locado há > 1 ano | Lei 13/2019: revoga essa exigência | sem exigência | união de facto > 2 anos; lista fechada de familiares; exige residência comprovada; pré-1990: transita para o NRAU se cônjuge < 65 anos |

### 2013–2023
- **Lei 79/2014:** primeira revisão da Lei Cristas (47 versões de artigos).
- **Lei 42/2017:** lojas históricas. **Lei 43/2017:** mora de novo ≥ 3 meses; período transitório de 5 → 8 anos; contrato sem prazo → 5 anos.
- **Lei 30/2018:** regime transitório de proteção de inquilinos idosos/deficientes (confirmar).
- **Lei 12/2019 e Lei 13/2019, de 12 de fevereiro:** assédio no arrendamento; mínimo de 1 ano; renovação de 3 anos; regra dos 3 anos na 1.ª oposição; denúncia sem motivo de novo a 5 anos.
- **Lei 2/2020 (OE 2020):** período transitório de 8 → 10 anos.
- **Moratórias covid (Lei 1-A/2020 e seguintes):** suspensão de despejos (confirmar datas).
- **Lei 19/2022, de 21 de outubro:** coeficiente de 2023 limitado a 1,02 (o coeficiente legal seria 1,0543).
- **Lei 24-D/2022 (OE 2023):** antecipação de rendas até 2 meses (antes 3); caução até 2 rendas (art. 1076.º).
- **Lei 56/2023, de 6 de outubro (Mais Habitação):**
  - art. 34.º: renda inicial de novos contratos limitada à última renda × 1,02, se houve contrato nos 5 anos anteriores;
  - art. 35.º: contratos pré-1990 abrangidos pelos arts. 35.º e 36.º do NRAU **não transitam**; compensação ao senhorio (DL de novembro de 2023; IHRU);
  - art. 24.º: aditou o art. 108.º-C ao RJUE (**arrendamento forçado** de habitações devolutas).

### O prazo que fugia (transição dos contratos pré-1990)
Fonte primária: Acórdão do Tribunal Constitucional n.º 499/2026, de 27 de maio (3.ª Secção, proc. 464/2025), §14, que
transcreve as normas.
- Lei 31/2012: período de 5 anos (NRAU, art. 35.º, n.º 1; art. 36.º, n.º 7).
- Lei 79/2014, art. 3.º: redação do art. 36.º, n.º 1 (65+ ou incapacidade ≥ 60% só transita por acordo).
- Lei 43/2017, art. 1.º: art. 35.º → 8 anos; art. 36.º, n.º 7, al. b) → 10 anos.
- Lei 30/2018, de 16 de julho: regime extraordinário e transitório para inquilinos idosos ou com deficiência a residir no locado há mais de 15 anos.
- Lei 13/2019, art. 4.º: art. 36.º, n.ºs 1 e 10–13 (proteção de quem reside há mais de 15 anos e tem 65+).
- Lei 2/2020 (OE 2020): art. 35.º → 10 anos.
- Lei 12/2022 (OE 2022), art. 228.º, n.º 1: «os prazos previstos no n.º 1 do artigo 35.º e no n.º 7 do artigo 36.º […] são suspensos no ano de 2022 ou, se posterior, após publicação […] do relatório»; n.º 4: durante a suspensão a renda pode ser de novo atualizada (1/15 do VPT).
- Lei 56/2023, arts. 36.º e 53.º, al. c): os contratos «não transitam para o NRAU»; renda atualizada só pelo coeficiente (art. 24.º do NRAU).
- **Acórdão do TC 499/2026:** julga inconstitucionais (art. 2.º da Constituição: confiança) os arts. 228.º, n.ºs 1 e 4, da Lei 12/2022 e 36.º e 53.º, al. c), da Lei 56/2023, **quando interpretados** no sentido de permitirem atualizar a renda de inquilinos com 65+ e RABC < 5 RMNA antes dos 10 anos da Lei 43/2017. Fiscalização concreta: vale para o caso, não tem força obrigatória geral.

### 2024–2026 (governo AD)
- **DL 43/2024, de 2 de julho:** revoga o art. 108.º-C do RJUE (arrendamento forçado). Não foi encontrado nenhum número oficial de aplicações do regime.
- **DL 57/2024, de 10 de setembro:** revoga a contribuição extraordinária sobre o alojamento local (Lei 56/2023, art. 22.º).
- **DL 76/2024, de 23 de outubro:** revoga as normas de alojamento local da Lei 56/2023 (arts. 18.º–21.º, 52.º).
- Ficam em vigor o art. 34.º (limite de 2%) e o art. 35.º (pré-1990 não transitam) da Lei 56/2023.
- **DL 97/2026, de 20 de maio:** medidas fiscais para a habitação; Regime Simplificado de Arrendamento Acessível e Contratos de Investimento para Arrendamento.
- **Proposta de Lei 103/XVII** (Governo; entrada a 12 de agosto de 2026, admitida a 1 de setembro):
  - autorização legislativa por 180 dias para alterar o NRAU, o Código Civil, o Código de Processo Civil e o DL 157/2006;
  - **generalidade a 30 de setembro de 2026**: a favor PSD, IL, CDS-PP; abstenção CH; contra PS, L, PCP, BE, PAN, JPP;
  - em especialidade na Comissão de Infraestruturas, Mobilidade e Habitação (estado em 14/11/2026: **não está em vigor**);
  - conteúdo (texto da proposta): revoga o art. 34.º da Lei 56/2023 (limite de 2%) e o n.º 1 do art. 35.º (não transição dos pré-1990); elimina mínimos de renovação; elimina a regra dos 3 anos na 1.ª oposição; caução sem limite e mais rendas antecipadas; transição dos pré-1990 com prazo certo de 5 anos, com exceções (≥ 65 anos, incapacidade ≥ 60%, RABC < 5 RMNA).
  - Divergência entre fontes resolvida pelo texto: a KPMG diz que a regra dos 3 anos fica; a proposta (art. 2.º, al. sobre o art. 1097.º) elimina-a e o anteprojeto revoga os n.ºs 4 e 5 do art. 1097.º.

## Dados

### Renda real (IPC rendas ÷ IPC total, 2025 = 100), INE 0014641
- 1948: 76; pico em **1973: 155**; 1976: 141; **1985: 53** (mínimo); 1990: 70; 1995: 86; 2000–2013: 84–88; 2019: 94,5; 2025: 100.
- Queda real de 1976 a 1985: −62% (já com o IPC do Continente, que existe desde 1976).
- Limitações:
  - antes de 1976 o índice tem outra base (1948 = 100), de cobertura não documentada no ficheiro do INE; ~~o Banco de Portugal indica que o primeiro índice representativo do continente é de 1976~~ *(retirado: sem fonte)*;
  - ~~de 1978 a 1983~~ de 1979 a 1983 *(corrigido, N85)* as rendas sobem exatamente 6,7% por ano, o que sugere imputação.
- O IPC das rendas mede a variação do preço das casas já arrendadas (com contratos antigos e novos), não a renda de quem procura casa hoje.

### Coeficientes de atualização (Portal da Habitação)
1986: 1,13 (livre) / 1,14 (condicionada) · 1990: 1,10 · 1992: 1,115 · 1995: 1,045 · 2000: 1,028 · 2010: 1,000 · 2015: 0,9969 · 2021: 0,9997 · 2023: 1,02 (Lei 19/2022) · 2024: 1,0694 · 2026: 1,0224 · 2027: 1,0256.

### Quantas vezes a lei mudou (versões de artigos escritas por cada diploma, PGDL)
Código Civil 1022.º–1120.º, RAU, NRAU, Lei 56/2023 e DL 157/2006:
- Núcleo (Código Civil, RAU, NRAU), desde 1990: DL 321-B/90: 158 (+20 da Declaração de 30/11/1990); Lei 6/2006: 258;
  Lei 31/2012: 79 (64 textos + 15 revogações, corrigido com o Diário da República); Lei 79/2014: 20; Lei 13/2019: 21;
  Lei 56/2023: 23; Lei 43/2017: 10. Ver apps/web/public/data/lei-das-rendas/versoes-de-artigos-por-diploma.csv.

### O que sobrou da Lei Cristas (texto oficial de 2012 contra o de hoje)
- A Lei 31/2012 deu texto a 64 artigos (21 do Código Civil, 43 do NRAU, incluindo os 19 do procedimento especial de
  despejo, 15.º-A a 15.º-S) e revogou 15 (art. 13.º da lei).
- O PGDL não guarda a versão de 2012 de 21 desses artigos (rotula-os com a Lei 79/2014) e atribui à Lei 31/2012 o
  art. 21.º do NRAU, que ela não alterou (art. 4.º da lei: arts. 9.º, 10.º, 14.º, 15.º, 25.º, 26.º, 28.º a 37.º, 50.º
  a 54.º, 57.º e 58.º). Por isso o texto de 2012 vem dos anexos I e II da lei (republicação), no PDF do DR.
- Resultado: 31 de 64 com 90% ou mais do texto; 23 alterados; 6 muito alterados; 4 revogados (15.º-L, N, O, P, pelo
  Mais Habitação). Dos 45 que mudaram, o primeiro a mexer foi: Lei 79/2014 em 18; Lei 56/2023 em 14 (quase todos do
  procedimento de despejo); Lei 13/2019 em 9; Lei 43/2017 em 4.
- Sensibilidade *(não se reproduz; ver N61 no dossier: 31 de 64 e 15/14/12/2)*: com um limiar único de 97% para contar
  uma alteração, a contagem passa a 30 de 64 e a 79/2014/56/2023/13/2019/43/2017 = 14/15/12/2. Os governos de António Costa ficam sempre com cerca de 60% das primeiras alterações.

### Tribunais e BAS (Parte 2)
- Portal de estatísticas da DGPJ (estatisticas.justica.gov.pt): relatórios Power BI, sem descarga automática. **Pedir ao utilizador a exportação** das ações de despejo (entradas, findas, pendentes, duração média).
- Ministério da Justiça via CNN Portugal (12/05/2026): ações de despejo na 1.ª instância — entradas 2.452 (2023), 2.561 (2024), 2.548 (2025); findas 2.439 (2025); pendentes 2.670 (fim de 2025); duração média 11 meses (2021–2024), 12 meses (2025).
- DGAJ via imprensa: tempo médio entre a entrada no PED e a comunicação do despejo ao BAS = 292 dias.
- DGSI: pesquisa por palavra com descritores; máximo de 1000 resultados por pesquisa (partir por ano e tribunal).
