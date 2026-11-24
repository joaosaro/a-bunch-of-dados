# Revisão 2: lei-das-rendas-despejos (parte 2)

Etapa 3, 2.ª volta: revisão independente de `rascunho.md` v2 contra `dossier.md` revisto (N1–N55), `mapa-numeros.md` v2 e `revisao-1.md`. Data da revisão: 2026-11-23.

Como conferi: (a) rascunho vs dossier, número a número; (b) dossier vs CSV (`duracao-percentis-escaloes-2007-2025.csv`, `procedimento-despejo-fase-judicial-2013-2025.csv`, `balcao-despejo-*.csv`, `acoes-despejo-*.csv`, `leis-tempo-despejo-2012-2026.csv`, `escala-casas-arrendadas.csv`) com contas minhas em Python; (c) dossier vs fontes primárias que consegui abrir nesta volta: DN de 29/09/2026 e DN de 13/11/2024 (lidos a 23/11/2026), e `data/lei-das-rendas/artigos.json` (Código Civil, art. 1083.º, todas as versões). O relatório DGAJ 2018, a CNN e o DN de 2024 (26/02) foram lidos na 1.ª volta e não os reabri; o idealista continua inacessível (403) e o Expresso por ler.

## 1. Veredito: **Pronto a publicar** (0 bloqueantes novos; 12 recomendações, 6 delas pequenas e a fazer antes de publicar (★))

Os cinco bloqueantes da 1.ª volta estão resolvidos (B1 a B5, ver abaixo) e não encontrei nenhum erro de facto novo: todos os números que o rascunho cita para N37 a N41, N50 a N54 e as contas de ligação batem com os CSV. A regra de mostrar percentagens por escalão em vez de percentis foi cumprida no texto, nos títulos e nas descrições de V2; os percentis interpolados só aparecem na tabela do separador Dados e, uma vez, na legenda de V2 como prova de que o método sobrestima.

O que ficou são problemas de **escala e de leitura**, não de valor. Os mais importantes: (R1) o «só 7% a 8%» descreve as oposições, mas o que V2 mede (ação especial, «oposições e incidentes») foi 9% a 14% dos pedidos em 2014–2017 e 27% em 2025, e com o BAS o caso sem oposição também vai ao juiz; (R2) o artigo afirma que os 293 dias misturam «o balcão antigo e o novo» e dá a desistência como exemplo de outro fim, mas o DN só diz «BAS» e «outro motivo de extinção»; (R3) a comparação da falta de pagamento entre 2014–2017 e 2024–2025 atravessa a mudança da mora de 2 para 3 meses (Lei 43/2017) sem o dizer; (R5) o parágrafo «O balcão foi desenhado para ser mais rápido…» (§1) tem doze números e é o sítio onde mais falha a legibilidade.

## Estado dos bloqueantes da 1.ª volta

| # | Estado | Nota |
|---|---|---|
| B1 (subtítulo e mediana) | **Resolvido** | O subtítulo já não diz que a mediana fica «bem antes da média»; diz «as oposições que o balcão envia a tribunal» e usa percentagens. Confirmei: `pct_ate_3_meses` > 50 em 10 de 12 anos (2014–2019 e 2022–2025; 2020 = 40,6; 2021 = 49,5). Resta uma nota de cautela sobre o último parágrafo de §2 (R8) e o «ninguém publica» (R4). |
| B2 («a pandemia esticou a cauda») | **Resolvido** | §2 e Resumo dizem «coincide», «os dados não medem esse efeito» e explicam o efeito de composição dos findos. Sem causa atribuída. Sugestão menor em R9 (2021). |
| B3 («quase metade dos de 2015») | **Resolvido** | Subtítulo e Q2: «menos 45%»; 2015 é «o ano mais alto dos que têm dados» em §4. 2 530/4 589 − 1 = −44,9%. Resta a palavra «pico» no subtítulo (R7). |
| B4 (interpolação e precisão) | **Resolvido** | Conferência corrigida (+0,2 a +1,6 BNA; +0,6 e +0,7 BAS; −2,2 a +1,7 ações comuns; confirmei os 33 valores no CSV). O texto usa percentagens por escalão e «escalão da mediana». O p90 de 2021 e de 2025 já não aparecem como valores. Método: «20,3 quer dizer só entre 12 e 24». Pequenos acertos em R10. |
| B5 (balcão vs tribunal; séries) | **Resolvido** | Frase contraditória substituída; N52 (DGAJ 7,0 e 6,25 vs 7,23 e 8,36) no §1; segunda série e 2014–2015 em §3; na caixa e no Método. Ver R5 e R6 para a forma. |

## Recomendações da 1.ª volta (R1 a R12)

R1 (percentagens em vez de percentis): aplicada. R2 (conferência do método): aplicada, com o teste das autorizações do BAS. R3 (Joaquim e os 293 dias): aplicada em parte; ver R2 desta volta. R4 (292 dias): aplicada, só no separador Dados e com «provavelmente o mesmo levantamento». R5 (Fernanda e findos): aplicada. R6 (recusas): aplicada no Método; no corpo diz «recusou definitivamente», aceitável. R7 (V5 «entre 2 e 3»): ver abaixo. R8 («não é rápido»): ver abaixo. R9 (fonte do 12 de 2025): aplicada em §3 e no Método. R10 (atribuições de imprensa): aplicada só em «Fontes»; ver R12 desta volta. R11 (n dos escalões): aplicada («Quantos processos têm escalão»). R12 («a nosso ver»): aplicada.

## «Correções não aplicadas»: concordo com todas as justificações

1. **«Mora igual ou superior a três meses» (Joaquim).** Concordo; o erro era do revisor. Li as sete versões do art. 1083.º no `artigos.json`: a versão atual (Lei 13/2019, igual à da Lei 43/2017) diz «mora igual ou superior a três meses»; a «superior a três meses» é a redação de 2006. Nota: a versão de 2012–2017 dizia «dois meses», o que importa para R3.
2. **V2 «7 em 10».** Concordo: só 2014 (70,2) e 2019 (71,7) chegam a 70%; 2015–2018 ficam em 65,0–68,5. «Cerca de dois em cada três» (65,0–71,7) é correto.
3. **«21 meses em 2008 para 8 em 2019 depende da série».** Concordo: a DGAJ só tem 2011, 2012, 2016, 2017. A frase «a descida entre 2011 e 2017 é muito menor» confere (PORDATA 17→10, −7 meses; DGAJ 10,0→8,4, −1,6). Ver R6 sobre o título de V3.
4. **R7 «entre 2 e 3 por 1000».** Concordo: exigiria aplicar a 2025 a fatia de habitação de 2014–2017, que não está no dossier. «Menos de 3» com a ressalva é seguro (o numerador está sobrestimado).
5. **«Fora de 2020 e 2021…» (2025 = 11,5%).** Concordo: 11,5% > 11,3% (2020). O texto trata 2025 como ano residual do BNA; N54 confirma (findos por trimestre 176 · 86 · 21 · 14 = 297; entradas 196 · 5 · 5 · 1–2).

## Recomendações

Categoria entre parênteses: **dossier**, **rascunho** ou **língua/legibilidade**. As marcadas ★ são pequenas e convém fazê-las antes de publicar.

**R1 ★ (rascunho + dossier). Escala da fase judicial.** §2 diz «é uma minoria dos casos. Entre 2014 e 2017, só 7% a 8% dos pedidos tiveram oposição [N10]». Mas V2 mede os processos «ação especial de despejo (oposições e incidentes)» da DGPJ, e esses foram, sobre os pedidos do mesmo ano, 14,4% (601/4 166), 11,8%, 8,7% e 9,5% em 2014–2017 (CSV `procedimento-despejo-fase-judicial`; conta minha). As oposições (7,0–7,8%) são só uma parte. Em 2025 são 27,2% (688/2 530; N53) e, desde o BAS, o caso sem oposição também passa pelo juiz: 769 autorizações de entrada em 2025 e 2 179 encaminhamentos para tribunal (86% dos pedidos; N14). «Minoria» continua verdadeiro para 2014–2017 (BNA) e para 2019, 2021 e 2024, mas não se pode escrever sem data para os processos de hoje. Correção: «em 2014–2017, 7% a 8% dos pedidos tiveram oposição; com os incidentes, os processos que chegavam a tribunal foram 9% a 14%», e no Resumo e na legenda de V2 escrever «na altura uma minoria dos pedidos». Acrescentar o derivado ao dossier (ressalva «Fase judicial» e N10).

**R2 ★ (rascunho + dossier). Os 293 dias: duas inferências escritas como factos.** (i) §1: «um levantamento que cobre de 2013 a julho de 2026, com o balcão antigo e o novo; a fonte não diz a que anos se refere a média». O DN (lido hoje) escreve: «a duração média entre a entrada do pedido de despejo no BAS e o Termo de Desocupação do Locado» (ou outro motivo de extinção), sem período. O «2013» é do título do DN e da soma de 38 834; que a média cubra BNA e BAS é inferência. Se for só BAS, os 293 dias seriam mais relevantes para o Joaquim, não menos. (ii) «como a desistência» (§1), «ou uma desistência» (contador), «por exemplo uma desistência» (V1): o DN não menciona desistências nessa frase; só «outro motivo de extinção do procedimento». Sugestão: «O DN fala do BAS e não diz a que anos se refere a média; o levantamento de onde vem cobre desde 2013. O fim pode ser a desocupação ou outro motivo de extinção do procedimento (por exemplo, uma desistência, que o mesmo levantamento regista à parte).» Corrigir N32 e o fio B no dossier («BNA e BAS» passa a «possivelmente BNA e BAS»).

**R3 (rascunho + dossier). V6 e §5: o conceito «falta de pagamento» mudou em 2017.** A Lei 31/2012 (em vigor em 2014–2016) permitia resolver o contrato com mora igual ou superior a **dois** meses; a Lei 43/2017 voltou a **três** (`leis-tempo-despejo-2012-2026.csv`; `artigos.json`). Os 94%, 93% e 92,9% de 2014–2016 estão sob a regra de dois meses; os 64–65% de 2024–2025, sob a de três. Isto não invalida a comparação, mas o título de V6 («pesa cada vez menos… cada vez mais») e a frase «as leis de 2017 e 2019 mexeram nas rendas em atraso e na renovação» não dizem ao leitor que a definição legal mudou, e «cada vez» sugere uma tendência contínua com 2018–2023 sem dados. Propostas: título «Entre 2014–2017 e 2024–2025, a falta de pagamento passou de 9 em cada 10 pedidos para menos de 2 em cada 3; a oposição à renovação, de 1 em 20 para 1 em 4»; e uma frase: «Em 2017, a lei voltou a exigir três meses de atraso (antes eram dois), e em 2019 mudou os prazos dos contratos.» A legenda de V6 diz «inclui, desde 2024, os atrasos de três meses ou mais e os atrasos de mais de oito dias repetidos…»: as duas categorias (n.º 3 e n.º 4 do art. 1083.º) já estavam nos 94% de 2014 (DGAJ, p. 13: 90,67% + 3,39%), pelo que «desde 2024» induz em erro; tirar. Acrescentar ao dossier (A3, N17/N18) a mudança de 2 para 3 meses.

**R4 ★ (língua/legibilidade + rascunho). «Ninguém publica a mediana» e «só há médias».** Subtítulo, contador, §2, caixa e §7 afirmam uma ausência como facto absoluto. O que o dossier tem é «não encontrámos» (e o pedido à DGPJ está pendente em `estado.md`). Sugestão: «Não encontrámos nenhuma fonte oficial que publique a mediana destes dois tempos». Dá ao editor o ensejo de atualizar se a DGPJ ou a DGAJ responderem.

**R5 (língua/legibilidade). §1, parágrafo «O balcão foi desenhado para ser mais rápido…».** Tem 12 números (2,7; 4,0; 6,9; 10,6; 7,0; 6,3; 7,2; 8,4; 12; 10; 34%; 45%) e quatro ideias. V1 já mostra os dois primeiros pares. Propostas: (i) deixar as quatro médias de 2014–2017 em V1 e no texto só «2,7 a 4,0 meses sem oposição, 6,9 a 10,6 com oposição»; (ii) numa frase à parte, a comparação da DGAJ: «Em 2016 e 2017, a própria DGAJ comparou: 7,0 e 6,3 meses no balcão até ao título, 7,2 e 8,4 em tribunal até à decisão; o balcão aparece abaixo nos dois anos, por 0,2 e 2,1 meses, e a DGAJ avisa que não separou os casos com contestação»; (iii) passar os 12 e 10 da PORDATA para §3, onde já está a discussão das duas séries. Razão do (ii): hoje o texto diz «os dados não o provam» e não diz que a DGAJ concluiu o contrário (o dossier N52 di-lo); o leitor merece ver os dois lados.

**R6 ★ (rascunho). Título de V3.** «A duração média caiu de 21 meses em 2008 para 8 em 2019» não leva o qualificativo que B5 pediu e que o dossier («a descida depende da série escolhida») impõe; só a legenda e §3 o dizem. Sugestão: «Na série longa da PORDATA, a duração média caiu de 21 meses em 2008 para 8 em 2019; uma segunda medida oficial dá uma descida muito menor».

**R7 ★ (rascunho). «Pico de 2015» e títulos de 2016.** O subtítulo diz «o pico de 2015». Faltam 2013, 2018, 2020 e 2021, pelo que 2015 é só o ano mais alto **com dados**. Usar «o ano mais alto com dados, 2015». Em §4, «28% abaixo dos títulos de desocupação de 2016»: 2016 (1 931) é o máximo dos títulos; dizê-lo («o ano com mais títulos»). A comparação entre medidas diferentes já está avisada.

**R8 (rascunho). Último parágrafo de §2: de ações comuns para despejos.** «Isto sugere que, também nos despejos em tribunal, metade dos casos acaba antes dos 11 a 12 meses de média, mas não o demonstra». A hipótese vem de uma população diferente (todas as ações declarativas comuns) e a própria revisão 1 mostrou que a mediana pode ficar acima da média no BAS (2,0 vs 1,7). O «sugere, mas não demonstra» salva a frase, mas o leitor fica com «metade acaba em menos de 11–12 meses». Proposta: «Nas ações comuns, a média fica acima do processo do meio. Se as ações de despejo forem parecidas, o mesmo vale para elas; mas a DGPJ não publica a distribuição, e não o podemos confirmar.»

**R9 (rascunho + dossier). Efeito de composição em 2021.** O texto só dá as entradas de 2020 (130 contra 289 em 2019). A fase judicial teve também só 178 entradas em 2021 (CSV; 2022: 353), e é 2021 que tem a cauda maior (20,6%). Acrescentar «e 178 em 2021». Fica N27 do dossier incompleto.

**R10 (língua/legibilidade + rascunho). Legenda de V2 e Método.** A legenda diz que os valores calculados «tendem a ficar acima dos reais» e, a seguir, que a média calculada fica «entre cerca de 2 meses abaixo e 2 meses acima da oficial»; as duas frases parecem contradizer-se, e a comparação «a mediana calculada (1,6) é quase o dobro da média oficial (0,9)» é difícil para o leitor (uma mediana acima da média). Simplificar: «Os valores aproximados, só na tabela, tendem a ficar acima dos reais: nas autorizações do BAS, a mediana que calculámos (1,6 meses) ficou acima da própria média oficial (0,9), o que não pode acontecer na realidade. Os pormenores estão no Método.» No Método, «os desvios negativos vêm do último escalão, aberto» deve levar «provavelmente»: o desvio de −2,2 é de 2014 nas ações comuns, onde só 41% dos findos têm escalão (N54: 59% de diferença), e isso também pode pesar.

**R11 (língua/legibilidade). Frases a acertar.**
- §4: «Mas partiram de um valor baixo, em 2024, que coincide com a passagem para o novo balcão» é mal construída (um valor não coincide). Proposta: «Mas partiram de um valor baixo, o de 2024, ano em que o novo balcão começou a funcionar.»
- §4: «E desde 2013 os casos sem oposição podem ir ao balcão em vez de ao tribunal [N48]; e, segundo as associações de proprietários, muitos senhorios preferem ir diretamente a tribunal para evitar o balcão [N55]. Por isso…» tem dois «e» e o «Por isso» liga duas premissas que puxam em sentidos opostos. Proposta: «Desde 2013, os casos sem oposição podem ir ao balcão; e, segundo as associações de proprietários, muitos senhorios optam por ir direto a tribunal. Por isso, as duas contagens não se somam, e menos ações em tribunal não quer dizer menos despejos.» («Optam» é o verbo do DN de 13/11/2024, que atribui a frase a representantes de associações sem os nomear; a ALP, citada à parte, diz que o senhorio «é obrigado a ir para tribunal». «Preferem… para evitar o balcão» carrega o fim que o DN não cita à letra; não é erro, mas é mais fraco como atribuição.)
- §7: «o número que interessa é o dia em que volta a ter a chave, e esse ninguém o mede» contradiz a frase seguinte (os 293 dias vão até à desocupação). «Nenhuma fonte o isola» é exato.
- Subtítulo: cinco frases e nove números (2 500, 45%, 2015, 2007, 293, 11, 12…). Cortar «outras tantas ações… antes de 2007» do subtítulo e deixar para V4 (ver Legibilidade).

**R12 ★ (rascunho). idealista citado entre aspas.** «Despejos de inquilinos em casas arrendadas disparam mais de 40%» (§4) vem de um excerto de motor de pesquisa; a página deu 403 nas duas voltas. Citar entre aspas um título que ninguém leu na íntegra é o risco maior que resta. Antes de publicar: confirmar o título (arquivo, captura, ou o editor abre a página) ou parafrasear («o idealista noticiou um aumento de mais de 40%»). O «+44%» do CSV (títulos 2025 vs 2024) é outra medida.

## 3. Rigor económico e estatístico (o que verifiquei de novo)

- **Média e mediana, percurso a percurso.** Cada número diz se é média e o que mede. Contador, subtítulo, V1 e Resumo têm «média» e o ponto final do relógio. A frase «A Fernanda não pode contar com nenhum dos dois: são médias de processos que já acabaram» corrige o problema da 1.ª volta.
- **Percentagens por escalão (regra nova).** Confirmei no CSV todas as percentagens do texto: 2019 (71,7 ≤ 3 meses; 3,8 > 1 ano; média 3,2), 2021 (49,5; 20,6; 7,1), 2024 (55,2; 4,0; 3,9), ações comuns 2025 (24,6; 37,0; 15,6; média 13,1), BAS 2025 (76,6; 96,8) e autorizações (95,7). «Mais de metade ≤ 3 meses» é verdade nos dez anos referidos (mínimo 52,6 em 2023); «nunca mais de 7% passou de um ano» (máximo 6,5). «Um em cada cinco» (20,6) e «cerca de dois em cada três» (65,0–71,7) estão certos.
- **Faixa da mediana em V2.** Os escalões da mediana (0–3 em 2019 e 2024; 3–6 em 2021; 6–12 nas ações comuns) conferem com `p50_escalao_de/ate`. Boa decisão não desenhar pontos.
- **Escala (R1).** Ver acima: a base «7% a 8%» não é a população de V2.
- **Composição dos findos.** A explicação é razoável e está bem hedged. Ver R9 para 2021.
- **BAS 2025.** O texto avisa que é o primeiro ano e que os mais demorados ainda não acabaram. Mantém-se correto. Nota menor: a frase «96% dessas autorizações ficaram decididas em 3 meses ou menos» não diz «da entrada em tribunal» (a seguinte diz); repetir.
- **Causalidade.** Sem causa atribuída em nenhum sítio (B2 resolvido; §3 e §5 com «os dados não permitem dizer»). Sugestão: na V6, o título deve ser igualmente neutro (R3).
- **Denominador (V5).** «Menos de 3 pedidos por 1000 casas» está certo e seguro (2 530/922 810 = 2,74; 1 393 → 1,51; 1 538 → 1,67); o numerador inclui não habitação, o que só inflaciona a razão.
- **Cherry-picking.** Subtítulo e §4 comparam com os máximos da série (2015, 2016) sem o dizer (R7).
- **Opinião.** §7 «A nosso ver» está marcado. O título «não é rápido» é opinião do autor (ver abaixo).

## Verificação de factos (novos números e passagens reescritas)

Legenda: ✅ verificado no CSV ou na fonte aberta nesta volta; ✅c confere com CSV/dossier, fonte primária não reaberta; ⚠️ impreciso; 🚩 inferência fora do dossier.

| Nº | ID | Afirmação | Estado | Nota |
|---|---|---|---|---|
| C1 | N52 | DGAJ: 7,0 e 6,3 (balcão) vs 7,2 e 8,4 (tribunal), 2016–2017 | ✅c | CSV: 7,0 · 6,25; 7,23 · 8,36; arredondamentos corretos; N52 lido na 1.ª volta (DGAJ, pp. 11–12). Ver R5 |
| C2 | N53 | 688 = 482 + 206; 27,2% de 2 530 (Método) | ✅ | CSV; «não é a mesma coorte» dito. Ver R1 |
| C3 | N54 | Escalões cobrem 72% (2014) a 96%; 3.º trim. 2014; BNA 2025 residual | ✅ | CSV: 72,0 a 95,6 (96,8 no BAS ação) |
| C4 | N55 | Associações: senhorios «optam» por ir direto a 1.ª instância | ✅ (⚠️ no uso) | DN 13/11/2024: «muitos senhorios optam por ir diretamente para 1ª instância»; ALP: «obrigado». Ver R11 |
| C5 | N37 | % ≤ 3 meses e > 1 ano, 2014–2025; escalões p50 e p90 | ✅ | Todos conferem com o CSV |
| C6 | N38, N39 | BAS 2025: 77% e 97%; 96% | ✅ | 76,6; 96,8; 95,7 |
| C7 | N40 | Ações comuns 2025 | ✅ | 24,6; 37,0; 15,6; média 13,1; mediana 6–12 |
| C8 | N41 | Conferência −2,2 a +1,7; +0,2 a +1,6; BAS +0,6 e +0,7 | ✅ | Todos os 33 valores no CSV; BAS 2,0 vs 1,7 e 1,6 vs 0,9 ✅ |
| C9 | A4, N50 | Média 6,6 (2020), 7,1 (2021); entradas 130 vs 289 | ✅ | CSV; 2021: 178 entradas (R9) |
| C10 | N32 | 293 dias, 9,6 meses; «balcão antigo e novo»; «desistência» | ✅ valor / 🚩 inferências | DN 29/09/2026: pedido no BAS → termo de desocupação ou outro motivo de extinção; sem período. Ver R2 |
| C11 | N6, N13 | 2 530, 1 393, +37,5% | ✅ | DN 29/09/2026 |
| C12 | N42, N43 | −45%, −18% a −22%, +2,1%, −28% | ✅ | Contas confirmadas; −27,9% é contra o máximo (R7) |
| C13 | N17, N18 | 94% e 1,7% (2014); 64% e 26% (2025) | ✅ (⚠️ definição) | CSV; mudança da mora de 2 para 3 meses não dita (R3) |
| C14 | N34, N36 | Série PORDATA, 12 e 10 vs 10, 8, 7, 8 | ✅c | CSV |
| C15 | N48 | Datas das leis e BAS | ✅c | CSV de leis; Lei 56/2023 (2023-10-06); BAS (2024-02-16) |
| C16 | E1 | «célere e eficaz» | ✅ | 1.ª volta |
| C17 | N10 | Oposição 7%–8% | ✅ (⚠️ escala) | CSV 7,0–7,8; ver R1 |
| C18 | — | Joaquim, art. 1083.º, n.º 3: «igual ou superior a três meses» | ✅ | `artigos.json`, versões 2017 e 2019 |
| C19 | E3 | idealista «disparam mais de 40%» | ❓ | Excerto; ver R12 |
| C20 | N1, N9, N11 | 4 589 (2015); 34%–45%; 41%–45% | ✅ | CSV |
| C21 | N20–N22, N44 | 8 000 antes de 2007; 2 350; pendentes 2 367 → 2 670 | ✅c | CSV e CNN (1.ª volta) |

Em «Contas de ligação» nada a assinalar: 2 530 vs 2 562; 3 229 vs 3 090; 1 244 vs 1 228; +14,7% vs +17%; 2 439 vs 2 342–2 354 (+4,1%); 1,4 milhões não usado.

### Correções ao dossier

1. **N10 e ressalva «Fase judicial».** Acrescentar o rácio dos processos de ação especial (oposições e incidentes) sobre os pedidos: 14,4 · 11,8 · 8,7 · 9,5% em 2014–2017 (e 27,2% em 2025, já em N53), além dos 7,0–7,8% de oposições. Acrescentar que, com o BAS, o caso sem oposição também vai ao juiz (autorizações: 769 entradas em 2025; 2 179 encaminhamentos = 86% dos pedidos, N14), pelo que «minoria dos pedidos» só se aplica ao BNA.
2. **N32 e fio B (Joaquim).** O DN refere «BAS» e não dá período nem menciona desistências; «BNA e BAS» e «desistências» são inferências. Marcar como tal.
3. **A3, N17 e N18.** Acrescentar a mudança da mora de 2 para 3 meses (Lei 43/2017; já no CSV de leis) e que a categoria «falta de pagamento» de 2014–2016 corresponde ao regime de 2 meses; corrigir «desde 2024» para as categorias n.º 3 e n.º 4, que já valiam em 2014–2017.
4. **N27.** Acrescentar 178 entradas em 2021 (e 353 em 2022).
5. **N55.** Dizer que a ALP fala em «obrigado» e as associações não nomeadas em «optam».

## 4. Revisão linguística (PT-PT, AO90)

**Ortografia/AO90.** Sem erros (ação, direção, desocupação, económico, facto, receção).

**Brasileirismos e gerúndios.** Nenhum.

**Números e unidades.** Vírgula decimal e espaço de milhares consistentes; «mil milhões» não aparece; «p.p.» não é preciso. «3 a 5 anos» na opção de Q1 e «três a cinco anos» no texto estão corretos. 6,25 → 6,3 e 7,23 → 7,2 corretos. «Dois em cada três», «um em cada cinco», «um em cada quatro» consistentes com os valores.

**Gramática e estilo.** Ver R11. Duas notas extra: (a) §4, parágrafo «Em 2025 entraram 2 530 pedidos…» e parágrafo seguinte têm quebras de linha anómalas no ficheiro (`... Faltam anos à série (2013, 2018,...` numa linha longa); verificar na implementação; (b) §5 «Mais de um em cada quatro pedidos, em 2025, é como o da Ana. Em 2014, …» tem duas ideias na mesma linha; separar.

## 5. Legibilidade (as mudanças mais valiosas)

1. **Subtítulo mais curto.** Antes: cinco frases com cerca de nove números. Depois, por exemplo: «Há cerca de 2 500 pedidos de despejo por ano no balcão, menos 45% do que em 2015, o ano mais alto com dados. No balcão, o procedimento demora em média 293 dias, do pedido ao fim; em tribunal, 11 a 12 meses, só até à sentença. São médias e não encontrámos nenhuma fonte oficial que publique a mediana. Nas oposições que o balcão envia a tribunal, na maioria dos anos mais de metade acaba em 3 meses, mas uma minoria arrasta-se por mais de um ano.» (as ações em tribunal ficam para V4 e §4).
2. **§1: partir o parágrafo do balcão** (R5): ideia 1, tempos até ao título; ideia 2, a comparação da DGAJ com os dois sentidos; ideia 3, as recusas.
3. **§3: sete números numa frase** («10, 8, 7 e 8 meses para 2011, 2012, 2016 e 2017, abaixo dos 17, 17, 12 e 10 da PORDATA»). V3 já mostra os losangos; no texto, «cerca de 8 a 10 meses, contra 10 a 17 meses na PORDATA, nos mesmos anos».
4. **V2: legenda mais curta** (R10) e uma frase só sobre a prudência dos escalões.
5. **§2: pôr a escala antes do gráfico** (R1): quem lê «só 7% a 8%» antes de «Quantos achas…» fica com a ordem de grandeza certa.

## 6. Texto revisto

Não reescrevo o artigo. O rascunho v2 é o texto de partida; as passagens a mudar são as de R1 a R12 (substituições propostas em cada recomendação). Não houve outros factos a alterar.

## O título (decisão do editor)

«Despejar não é rápido nem impossível. Quanto tempo demora, afinal?» Só comento se «não é rápido» se apoia nos dados. **Apoia-se, com ressalvas.** A favor: 293 dias de média até ao fim no balcão (cerca de 10 meses), 11 a 12 meses até à sentença em tribunal, e a promessa de 2012 («célere e eficaz»). Contra: o artigo não define uma referência para «rápido», e os seus próprios números mostram que, quando o inquilino não se opunha, o título saía em média em 2,7 a 4,0 meses (2014–2017) e que 96% das autorizações do BAS fecharam em 3 meses ou menos (2025, primeiro ano). Um leitor pode ler isto como «bastante depressa». «Nem impossível» está bem sustentado (1 393 desocupações em 2025). Se o editor mantiver «não é rápido», convém uma frase em §1 que diga contra quê («comparado com a promessa de uma desocupação "célere"» ou «com o que um senhorio espera»). Não é bloqueante.

## 7. Fontes consultadas (acesso em 2026-11-23)

- DN, «Há 1950 pedidos de despejo num universo de 900 mil contratos» (13/11/2024), lido nesta volta (N55): https://www.dn.pt/5690571949/ha-1950-pedidos-de-despejo-num-universo-de-900-mil-contratos
- DN, «Balcão do arrendamento regista 3 mil despejos por ano, em média, desde 2013» (29/09/2026), lido nesta volta (293 dias; 2 530; 1 393; 114 e 152 desistências): https://dn.pt/economia/balco-do-arrendamento-regista-3-mil-despejos-por-ano-em-mdia-desde-2013
- Código Civil, art. 1083.º, versões 2006, 2012, 2017 e 2019 (PGDL, via `data/lei-das-rendas/artigos.json`).
- Repositório: CSV em `apps/web/public/data/lei-das-rendas-despejos/` (todos os usados pelo texto) e `scripts/build-lei-das-rendas-despejos.py`. Contas minhas em Python (rácios de ação especial/pedidos; verificação das 33 linhas de `duracao-percentis-escaloes-2007-2025.csv`).
- Lidos na 1.ª volta e não reabertos: DGAJ, «Relatório 2018 – BNA» (https://www.helenaroseta.pt/documentos/1537723392X8wLY7as9Gj99ZU4.pdf); CNN Portugal de 12/05/2026; DN/Dinheiro Vivo de 26/02/2024; ComparaJá de 04/11/2026.
- Não consultados: idealista (403); Expresso (30/10/2026); Público e Jornal de Negócios; DGPJ e PORDATA diretamente (dependo do CSV e do dossier).
