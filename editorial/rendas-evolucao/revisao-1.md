# Revisão 1: rendas-evolucao (etapa 3, volta 1)

Revisão independente completa, a 2026-12-16, do rascunho v5 (`rascunho.md`), do dossier (N1–N346), do mapa de números v5 e da página construída (commit `0fb01e6`). Temas: economia (`analista-dados-economia`). Revisor: Sonnet 5.5, esforço alto. Data de publicação assumida: 2026-12-16 (a página diz «15 de dezembro de 2026»; ver recomendação R14).

## 1. Veredito

**Publicar com correções.** O artigo é exato nos números que consegui reconstruir (todas as percentagens, subidas e euros do texto batem com os CSV e com o dossier, salvo os pontos abaixo), cumpre a técnica Veritasium, tem 781 palavras (limite 1800) e os gráficos estão bem construídos: eixos a zero, mesma escala por painel, estimativas e inferência bem assinaladas, nome acessível e tabela nos Dados. Não encontrei nenhum valor errado num gráfico.

**Correções bloqueantes: 2** (ambas de uma linha):
- **B1.** «das casas arrendadas há 40 anos» (secção 1): número escrito à mão no JSX e que não está no dossier (🚩). Trocar por «há décadas».
- **B2.** Método, «a subida nunca baixa mais de 9 pontos» é falso por 0,3 pontos: o máximo é 9,3 (Faro). Dizer «cerca de 9 pontos».

**Recomendações com mais peso** (decisão do editor; nenhuma muda o título, os achados nem os gráficos):
- **R1.** A resposta «Sim, nos seis locais» (secção 4) não diz que o dossier classificou o equívoco E1 como **Incompleto** e deixou a contra-prova «tem de aparecer»: só medimos a média de todos os contratos e os contratos novos, não a renda de quem fica na mesma casa. Com os cortes do editor (v4 e v5) a contra-prova saiu toda. Proponho uma frase honesta, sem números novos.
- **R2.** «Então a renda de cada inquilino duplicou? Não.» responde com um facto que o artigo não sustenta (a prova, o índice de rendas do INE, saiu). Proponho reescrever.
- **R3.** «A renda por m² subiu 70%» é o topo de um intervalo (65% a 70%, conforme o ano em que se ligam as duas metodologias). Dizer «entre 65% e 70%».

**Sobre a dúvida do editor («é mesmo stock contra salários? parece demasiado alto»):** confirmei a conta. É a renda média de todos os contratos (Censos) a dividir pelo salário médio bruto mensal do concelho vezes 14/12: 334,18 / (1 289,5 × 14/12) = 22,2% no país em 2021. Não é erro de cálculo. Os números parecem altos porque (a) o salário é de uma pessoa, não de um agregado; (b) é bruto; (c) é o salário médio de quem trabalha a tempo completo nas empresas (fora grande parte do Estado), não o de quem arrenda. O artigo diz (b) e parte de (c), mas não (a) nem que o inquilino típico não ganha o salário médio. Proponho uma frase (R7).

**Pendentes antes de publicar (não são desta revisão, mas aparecem ao leitor):** a ligação no fim da secção 4 leva a `casa-em-anos-de-salario`, que ainda diz «A série dos contratos novos só começa em 2020» e promete uma «parte 2» (a Sara, arrendar a dois, só Lisboa, Porto e Coimbra) que este artigo não cumpre. As três correções estão em «Pendente» no `estado.md`.

## 2. Verificação de factos

Duas passagens: (a) artigo contra dossier e CSV, refeita por conta própria (recalculei os pesos, subidas e deflatores a partir dos CSV); (b) dossier contra fonte primária. **A passagem (b) ficou incompleta:** o servidor do INE (`ine.pt`, API JSON e páginas `xurl`) não respondeu (timeout de 30 a 40 s, três tentativas) e não pude reexecutar `scripts/build-rendas-evolucao.py` (descarrega do INE). O que confirmei na fonte ou em jornais que citam o INE está indicado. Os restantes valores do INE ficam ❓ por esse motivo, não por suspeita.

Estados: ✅ verificado, ⚠️ impreciso, 📎 falta fonte, 🚩 fora do dossier, ❓ não verificável (sem acesso à fonte primária).

| Nº | ID do dossier | Afirmação (secção) | Estado | Valor correto ou nota | Fonte |
|---|---|---|---|---|---|
| C1 | E1 | «As rendas sobem sempre muito mais do que os salários» (1) | ✅ | Crença; sem atribuição a ninguém | — |
| C2 | E1 | ECO, julho de 2025: desde 2020, «mediana das rendas escalou acima do crescimento dos salários» (1) | ✅ | Frase encontrada no artigo do ECO de 2 de julho de 2025; o período 2020–2025 é o da comparação do artigo, não está dentro da frase | [ECO, 2025-07-02](https://eco.sapo.pt/2025/07/02/rendas-aumentaram-ate-76-em-cinco-anos-veja-aqui-a-sua-regiao/), lido 2026-12-16 |
| C3 | N245, N287 | 2021, país: renda média 394 €; contrato novo de 70 m² 521 € (1) | ✅ CSV; ❓ INE | 334,18 € × 1,1789 (IPC 2021→2025) = 394; 441,7 × 1,1789 = 521. O valor nacional de 334 € e a subida de 42,1% estão confirmados em jornais que citam o INE | `stock-renda-media-censos.csv`, `peso-contrato-novo-70m2.csv`; [Doutor Finanças, 2022-11-24](https://www.doutorfinancas.pt/vida-e-familia/censos-2021-rendas-mensais-aumentaram-421-numa-decada/) |
| C4 | N246, N288 | Lisboa 2021: 555 e 936 € (1) | ✅ CSV; ❓ INE | 470,87 × 1,1789 = 555; 793,8 × 1,1789 = 936 | idem |
| C5 | N293, N294 | 2025: 650 € no país e 1 182 € em Lisboa (1) | ✅ | 9,29 €/m² × 70 = 650,3; 16,88 × 70 = 1 181,6. Os dois €/m² estão confirmados (INE, via Postal e The Portugal News) | [Postal, rendas por m²](https://postal.pt/economia/rendas-voltam-a-subir-em-portugal-estes-sao-os-locais-onde-ja-se-paga-mais-de-15-euros-por-metro-quadrado/) (citado pela pesquisa), [The Portugal News, 2026-07-17](https://www.theportugalnews.com/es/noticias/2026-07-17/el-alquiler-medio-de-la-vivienda-aumenta-en-2025-hasta-los-929-m-en-portugal/1056881) |
| C6 | N311, N312 | Inferência: 490 € no país (400 a 560), 690 € em Lisboa (550 a 870) (1) | ✅ | Bate com `stock-2025-inferencia.csv` (493,8 e 692,7, arredondados às dezenas); dito na frase que é conta nossa | CSV da página |
| C7 | N51, N52 | País: 14% → 22% do salário médio (2) | ✅ | 13,66% e 22,21% | recalculado |
| C8 | N192, N239, N245 | Renda +99% (198 → 394 €); salário +22% (2) | ✅ | 98,8% e 22,2% reais | recalculado |
| C9 | N27, N45 | Sem descontar a inflação, +172% e +67% (2) | ✅ | 171,7% e 67,1% | recalculado |
| C10 | N53, N54 | Lisboa 9% → 23% (2) | ✅ | 8,58% e 23,04% | recalculado |
| C11 | N240, N239, A2 | Lisboa 2001: 190 €, abaixo do país (198 €), por mais contratos antigos (2) | ✅ | 69,6% dos contratos de Lisboa eram anteriores a 1987 contra 53,5% no país (CSV dos escalões) | `censos-casas-por-escalao-e-epoca.csv` |
| C12 | N246 | Lisboa 2021 é a renda média mais alta dos seis (555 €) (2) | ✅ | Coimbra 415, Faro 439, Porto 375, Braga 403, país 394 | CSV |
| C13 | N51–N62 | «A maior mudança é a de Lisboa» (2) | ✅ | +14,4 pontos contra +5,6 a +8,7 nos outros | recalculado |
| C14 | N80, N251, N252 | 65% dos contratos posteriores ao Censo de 2011; 487 € contra 223 € (2) | ✅ (ver nota) | 64,9%; 486,5 e 222,7 €. **Dossier N251 diz 486; o CSV e a página dizem 487 (486,5)** | `porque-sobe-a-renda-media.csv` |
| C15 | N341, N342, N305, N306 | Contrato novo de 70 m²: 23% e 37% em 2017; cerca de 33% e 45% em 2025 (2) | ✅ | 23,29%, 36,55%, 33,45% (arredonda para 33), 45,16% | `peso-contrato-novo-70m2.csv` |
| C16 | N141–N146 | «Uma parte pequena da diferença vem de o INE ter mudado o método» (2) | 📎 | Plausível: a nova série fica 6,3% acima no país e 2,4% em Lisboa em 2024, cerca de 1 a 2 pontos dos 10 de subida. **Não está no mapa de números** | dossier N141–N146 |
| C17 | N269, N281 | Renda por m² +70% no país; salário médio +22% (2) | ⚠️ | 69,5% é o **topo** do intervalo 64,6% a 69,5% (N269). Salário médio +21,8% ✅. Ver R3 | `fluxo-subida-2017-2025-encadeada.csv` |
| C18 | N299–N304 | Em 2025: 61% (Lisboa), 55% (Porto), 39% a 47% nos outros (3) | ✅ | 60,96; 55,08; 39,27 a 46,87 | CSV |
| C19 | N172–N182, N299–N304 | «Desde 2021, o peso subiu nos seis locais» (3) | ✅ | Menor subida: Faro, 41,6 → 46,9; resiste ao maior erro do salário de 2025 (código `claims`) | CSV |
| C20 | N216, N217, N300, N301 | Lisboa e Porto «quase não mexe desde 2023» (3) | ✅ | Lisboa 62,7 → 61,0; Porto 54,9 → 55,1 | CSV |
| C21 | N224 | Salário de 2025: +5,7%, a subida do país (3) | ❓ | O INE 0011137 não abriu. Os jornais dão 1 602 a 1 604 € para 2024 e, em fevereiro de 2026, 1 694 € (+5,6%) para 2025; o dossier usa o valor revisto a 2026-11-13 (1 696 €, +5,7%), que não consegui ver. A diferença (0,1 ponto) é irrelevante para as conclusões e está explicada no Método | [ECO, 2026-02-13](https://eco.sapo.pt/2026/02/13/salario-medio-em-portugal-sobe-para-1-694-euros-brutos-por-mes/), [DN](https://www.dn.pt/economia/salário-médio-por-trabalhador-sobe-38-em-termos-reais-para-1602-euros-em-2024) |
| C22 | E1, N253–N255 | «Sim, nos seis locais» (4) | ⚠️ | Verdade para as duas medidas mostradas. O dossier deu E1 como **Incompleto**. Ver R1 | — |
| C23 | — | «das casas arrendadas há 40 anos» (1) | 🚩 | Não está no dossier e o 40 é escrito no JSX. A casa mais antiga do Censo 2021 é «antes de 1987» (≥ 34 anos). Ver B1 | — |
| C24 | E4, N65, N68 | «Então a renda de cada inquilino duplicou? Não.» (2) | 📎 | Verdade (índice de rendas: +57% nominal, +15% real, 2001–2021), mas o artigo não o diz e o dossier avisa que os Censos não medem a mesma casa. Ver R2 | dossier N65, N68 |
| C25 | N299, N300, N305, N306 | Resumo: 14% → 22% e 9% → 23%; 33% e 45%; 44% e 61% | ✅ | Igual ao corpo | — |
| C26 | N191 e ressalva «Salários» | «São brutos: do que chega à conta, a fatia é maior» (3) | ✅ | Dossier: «Em líquido o peso é maior». Redação: ver L3 | dossier §5 |
| C27 | ressalva «Salários» | «São os de quem trabalha no concelho, não os de quem lá vive» (3) | ✅ | | dossier §5 |
| C28 | ressalva «70 m²» | Contrato novo = mediana por m² × 70 (1, legenda) | ✅ | Dito na legenda de G1 e no Método | dossier §5 |
| C29 | N269–N274 | Método: «nunca baixa mais de 9 pontos» | ⚠️ | Máximo 9,33 pontos (Faro: 55,0 contra 45,7). Ver B2 | `fluxo-subida-2017-2025-encadeada.csv` |
| C30 | N269–N274 | Método: ligar em 2024 dá +65% (país), +75% (Braga), +42% (Lisboa) | ✅ | 64,6; 74,8; 41,7 | idem |
| C31 | N329–N340 | Método: teste da inferência, −7% a +2% (2021) e −20% a −2% (2011); só com o índice −30% a −6% | ✅ | −7,5 a +2,1; −19,9 a −2,1; −30,0 a −5,5 | `stock-2025-teste-da-inferencia.csv` |
| C32 | N190, N225, N226 | Método: erros do salário de 2001 (0,9% e 3,0%) e de 2025 (0,9% e 4,1%; 1,5% e 3,0%) | ✅ vs dossier; ❓ cálculo | Bate com o dossier; não reexecutei o script | dossier |

Sem erros de unidade: a página usa «pontos» e «%» corretamente; «mil milhões» não aparece.

## 3. Rigor

1. **R1 (prioritária). A resposta final omite a contra-prova que o dossier mandou manter.** O dossier (§3, «O que contraria a tese, e tem de aparecer») lista quatro pontos: contratos recentes dos Censos abaixo do salário em Braga, Faro e Coimbra (2001–2021), o mesmo no país em 2011–2021, o índice de rendas (+74% contra +102% do salário mediano, 2002–2024) e o peso a deixar de subir em Lisboa e Porto. O editor cortou os três primeiros (v4 e v5), por decisão sua; só o quarto ficou. O resultado é «Sim, nos seis locais», sem dizer que a renda de quem fica na mesma casa não está medida. A skill `jornalista-redator` diz: «Se o achado diz "depende", o artigo diz "depende"». Sem repor números, basta qualificar a frase (ver texto revisto). Se o editor quiser a contra-prova com número, N253 e N254 (reais, 2002–2025: índice de rendas +18%, salário médio +31%) estão no dossier; implica repor a ideia do índice, que o editor disse ser irrelevante para a comparação, por isso deixo a escolha a ele.
2. **R2. «Não» sem prova no artigo.** Ver C24. Proposta no texto revisto: responder com o que a média é («compara casas diferentes»), que é o que o dossier sustenta (E4), em vez de afirmar o que aconteceu à renda de cada inquilino.
3. **R3. Topo do intervalo apresentado como valor.** O dossier dá +64,6% a +69,5% para o país conforme o ano de ligação das duas metodologias do INE; o texto diz «70%» e o mapa de números marca-o como «Arred.». Dizer «entre 65% e 70%» é mais fiel e igualmente curto. Em Faro o intervalo é de 46% a 55% (não aparece no texto).
4. **Definições diferentes comparadas (aviso já dado, aceitável).** G1 compara uma renda média por casa com uma mediana por m² × 70, e a secção 2 diz «Nos contratos novos, o peso é maior». A legenda e o texto avisam («ordem de grandeza»). O resultado resiste: no mesmo Censo de 2021, os contratos posteriores a 2011 pagam em média 487 € (real) contra 394 € de todos (N251, N245), logo o contrato novo custa mais do que a média mesmo sem o 70 m². Seria um argumento mais sólido do que a ordem de grandeza (ver L7).
5. **Salário de 2025 estimado, dito tarde.** A frase «Em 2025, já ia em cerca de 33% e 45%» (secção 2) usa o salário estimado de 2025; o aviso só chega na secção 3 e na legenda do gráfico. O «cerca de» ajuda, mas deve haver um remete (R4).
6. **Leitura individual do peso (R7).** A pergunta «Que parte do salário médio leva a renda?» pode ser lida como «a parte do meu salário». O dossier (§3, «O que os dados não permitem dizer») exclui isso: casas contra salários de quem trabalha no concelho, e um agregado pode ter vários salários. O Método di-lo; o corpo só diz «bruto» e «quem trabalha no concelho». É a causa mais provável de o número «22%» parecer alto.
7. **Mistura mediana/média na secção 2 (aceitável).** Todos os contratos: renda média ÷ salário médio. Contratos novos: renda mediana por m² × 70 ÷ salário médio. A secção 3 usa mediana com mediana. Está dito nas legendas; não pede correção.
8. **Datas escolhidas.** Os dois períodos (2001–2021 e 2017–2025) são os que os dados permitem, não escolhas a dedo; o artigo di-lo implicitamente («último Censo», «desde 2017»). Para todos os contratos, 2021–2025 é só inferência, dita e fora das conclusões («Nenhuma conclusão do artigo depende desta conta», no Método).
9. **Efeito de base:** tratado (Lisboa 2001; usa pesos e não subidas percentuais). ✅
10. **Causalidade:** o artigo evita-a («dizem quanto subiram as rendas, não porquê»). A frase «O que puxa a média para cima são os contratos novos» é apoiada pelo dossier (todo o excesso sobre o índice vem dos contratos assinados entre Censos). ✅
11. **Inflação:** deflator IPC total, médias anuais, base 2025; percentagens do salário são iguais com ou sem inflação, e o texto di-lo. Recalculei o deflator 2025/2021 (1,1789) e a cadeia 2017→2025 (nominal ×2,050; real ×1,695). ✅
12. **Coincidência a confirmar (dossier):** a mediana por m² de Coimbra é igual à do país em 2021 (6,31) e em 2024 (8,47) na série de 2026. Possível (Coimbra anda perto da mediana), mas não consegui ver o INE 0014698; vale uma confirmação do analista.
13. **Fonte alternativa para testar a inferência (sugestão, não verificada):** o Inquérito às Despesas das Famílias 2022/23 ou o EU-SILC dão a renda paga pelos inquilinos a nível nacional e permitiam testar os 490 €. Não procurei os valores.

## 4. Página e gráficos

- **Texto:** o corpo da página (`page.tsx`) é o do rascunho, frase a frase, com os mesmos marcadores nos mesmos sítios (índice, G1, G2, HeroCounter, G5, resumo, fontes). Confirmei contra o HTML servido em `localhost:3000`.
- **Números vêm dos módulos:** `article-data.ts`, `rents-wages-data.ts` (cabeçalho «Do not edit by hand») e `lib/rents/rents.ts`. Exceções escritas à mão no JSX: **«há 40 anos»** (B1). Na legenda de G2 (separador Contratos novos) «até 50%» e «até 30%» estão escritos à mão e deviam sair de `tens` do criador (R12). O artigo tem 12 verificações em `claims` que fazem falhar o build se o texto deixar de bater com os dados: boa prática.
- **Gráficos vistos desenhados:** sim, em Chrome sem interface, a 1280 px (G1 em reais e nominais, G2 nos três separadores, G5) e a 390 px (G1 e G2, separador Todos os contratos; G5 em 390 px capturado mas não visto). Não vi o separador «Valores» a 390 px.
- **G1** (`create-stock-flow-chart.ts`): eixo a zero, topo comum a todos os painéis (1 300 €) e igual nas duas vistas; linha fina para a metodologia antiga e grossa para a atual, sem emenda; inferência com faixa, pontos e marcador vazio, distinta do tracejado das estimativas e do ponto cheio dos Censos; legenda com forma, não só cor. Título honesto para o que mostra. ✅
- **G2** (`create-stock-rents-chart.ts`, `create-lease-share-chart.ts`, `create-stock-flow-chart.ts` com salário): a % do salário começa em zero, mesma escala em todos os painéis, títulos com a conclusão e verdadeiros. O separador «Valores (€)» repete as linhas de G1 com a linha do salário: duplicação deliberada (pedido do editor), sem problema. ✅
- **G5** (`create-rent-burden-chart.ts`): barras desde zero, ordenadas, 2021 como traço branco (explicado na descrição, não na legenda), «estimativa» no tooltip. O título diz «uma renda nova», mas o gráfico é de **70 m²** e **estimativa**: ver L8. ✅ no resto.
- **Acessibilidade:** `aria-label` e `aria-description` com todos os valores em cada gráfico; `ModeToggle` com rótulo; tabela de cada gráfico no separador Dados; o contador tem o valor em texto para leitores de ecrã. ✅
- **Dados e Método:** tabelas e 16 descargas coerentes com os CSV. O rascunho, abaixo de `<!-- /artigo -->`, ainda diz «17 CSV» e «o país desde 2002» (R13).
- **Testes:** não os corri (o `vitest` do `apps/web` exige o projeto certo e o estado dá 262 a passar). Não corri `build`.

## 5. Revisão linguística

**Ortografia/AO90:** sem erros (*setor*, *económico* não ocorrem; «ação» não ocorre).

**Brasileirismos:** nenhum.

**Números e unidades:**
- «mil milhões»: não ocorre. Formato: vírgula decimal («5,7%»), milhares com espaço («1 182»), «%» sem espaço, «m²» ✅.
- Texto: «euros»; símbolo € só em gráficos e tabelas ✅.
- Método: «9 pontos» (B2).

**Gramática e estilo (aplicadas no texto revisto, sem marcas):**
- L1. «arrendada pela mediana por m² de cada local» → «arrendada à mediana por m² de cada local».
- L2. «levava em 2017 23% do salário médio» → «levava, em 2017, 23% do salário médio».
- L3. «do que chega à conta, a fatia é maior» → «sobre o salário líquido, a fatia seria maior».
- L4. «aumentámo-los 5,7%» → «aumentámo-los em 5,7%».
- L5. HeroCounter: «assinado depois do Censo de 2011» → «assinado desde 2012» (a categoria do Censo 2021 é «entre 2012 e 2016» e «entre 2017 e 2021»; os contratos de março a dezembro de 2011 ficam na categoria «2006–2011»).
- L6. Repetição de «nos seis locais» (7 vezes) e «seis locais» inclui o país: aceitável; na primeira ocorrência da secção 2 pode dizer-se «no país e nas cinco cidades».

## 6. Legibilidade

As cinco mudanças que mais valem:

1. **Secção 4, cortar a repetição** (compensa as frases novas):
   - Antes: «Sim, nos seis locais. Nos contratos novos, a renda passou de 23% para cerca de 33% do salário médio no país, entre 2017 e 2025. Na média de todos os contratos, de 14% para 22%, entre 2001 e 2021.» (os mesmos números estão em 2 e no resumo)
   - Depois: «Sim, nos dois retratos que medimos e nos seis locais: nos contratos novos desde 2017 e na média de todos os contratos até 2021. Não medimos a renda de quem fica na mesma casa.» (R1)
2. **Secção 2, aviso do salário estimado junto ao número:**
   - Antes: «Em 2025, já ia em cerca de 33% e 45%.»
   - Depois: «Em 2025, já ia em cerca de 33% e 45% (com o salário de 2025 estimado, como se explica na secção 3).» (R4)
3. **Secção 3, uma frase sobre o peso por pessoa** (R7):
   - Depois: «São os de uma pessoa: um agregado com dois salários paga a mesma renda com metade do peso.» Ou, mais prudente com o dossier, «um agregado pode ter vários salários.»
4. **Título de G5 honesto** (L8):
   - Antes: «Em Lisboa, uma renda nova leva cerca de 61% do salário mediano bruto»
   - Depois: «Em Lisboa, um contrato novo de 70 m² leva cerca de 61% do salário mediano bruto»
5. **Secção 1, usar a prova do mesmo Censo** (L7): o parágrafo de 394/521 euros fica mais sólido com «no mesmo Censo, os contratos assinados desde 2012 pagavam em média 487 euros, contra 394 de todos». O 487 está no dossier (N251), mas hoje só aparece no contador mais abaixo. Opcional.

**Técnica Veritasium:** cumpre. O título e o subtítulo abrem a pergunta; a secção 1 põe o equívoco («As rendas sobem sempre muito mais...») e a pergunta («Que distância vai de uma renda à outra?») antes do gráfico G1, que está logo abaixo e sempre visível. A secção 2 faz o mesmo para G2 e a 3 para G5. Sem palpites (nunca é problema). Sem personagens (✅; «Sara» só aparece no outro artigo). **«Os gráficos primeiro»:** não há achado só em texto. Há repetição em prosa do que o gráfico mostra: o parágrafo «Em todos os contratos» (14% → 22%, 9% → 23%) repete G2; o 14% → 22% e o 23% → 33% aparecem três vezes (secção 2, secção 4, resumo). Sugestão: cortar a repetição na secção 4 (mudança 1).

**Título:** «Quanto subiram as rendas e os salários, de Braga a Faro?» é verdadeiro sozinho e aprovado pelo editor. Nota, sem pedir mudança: o corpo dá a subida dos salários só para o país (+22%) e nunca menciona Braga ou Faro no texto (só nos gráficos); o leitor que chega pelo título espera subidas por cidade. O subtítulo («em todos os contratos e só nos novos») compensa.

**Extensão:** 781 palavras (`count-words.py`). As frases novas (R1, R4, R7) somam cerca de 55 palavras; o corte da mudança 1 tira cerca de 35.

## 7. Texto revisto

O artigo inteiro, com as alterações de língua aplicadas e as de substância marcadas. As marcações [Gn] e outros são os do rascunho.

<!-- artigo -->

[SectionLinks: Duas rendas diferentes · Quanto do salário leva a renda? · E para quem ganha o salário mediano? · Então, as rendas sobem mais do que os salários?]

## 1. Duas rendas diferentes

«As rendas sobem sempre muito mais do que os salários.» Os números parecem dar razão à frase: em julho de 2025, [o ECO escrevia](https://eco.sapo.pt/2025/07/02/rendas-aumentaram-ate-76-em-cinco-anos-veja-aqui-a-sua-regiao/) que, desde 2020, a «mediana das rendas escalou acima do crescimento dos salários». Mas quanto, e é assim em todas as cidades?

Primeiro, uma distinção. **Todos os contratos** são as rendas que se pagam num dado momento, das casas arrendadas há décadas às arrendadas ontem (os economistas chamam-lhe *stock*). **Contratos novos** são só os assinados em cada ano e declarados às Finanças, não os preços dos anúncios (o *fluxo*). **[REVISOR: «há 40 anos» → «há décadas» (B1): o número não está no dossier nem devia estar escrito no JSX.]**

Os valores deste artigo estão em euros de 2025, descontada a inflação. Que distância vai de uma renda à outra?

[G1: StockFlowChart — sem alterações]

Em 2021, o último ano com as duas medidas, a renda média do país era de 394 euros, e um contrato novo de 70 m² custava 521. Em Lisboa, 555 e 936. É uma ordem de grandeza: uma medida é a média por casa, a outra é a mediana por m² vezes 70.

Em 2025, o contrato novo já ia em 650 euros no país e 1 182 em Lisboa. Da renda média não há dados depois do Censo de 2021. Inferimos que ande pelos 490 euros no país (entre 400 e 560) e pelos 690 em Lisboa (entre 550 e 870). É uma conta nossa, não um dado do INE.

## 2. Quanto do salário leva a renda?

Que parte do salário médio leva a renda, e quanto mudou? O gráfico começa por todos os contratos; os separadores mostram só os novos e os valores em euros.

[G2: RentWageChart — sem alterações]

**Em todos os contratos,** a renda média pesa mais do que pesava nos seis locais. No país, passou de 14% para 22% do salário médio: a renda subiu 99%, de 198 para 394 euros, e o salário 22%. Sem descontar a inflação, seriam +172% e +67%: descontá-la encolhe as duas subidas, mas não muda qual subiu mais.

A maior mudança é a de Lisboa: de 9% para 23% do salário médio de quem trabalha no concelho. Em 2001, a renda média (190 euros) era mais baixa do que a do país, porque havia lá mais contratos antigos, de rendas muito baixas. Com um ponto de partida tão baixo, a subida em percentagem dispara. Em 2021 era a mais alta dos seis locais (555 euros).

Então a renda de cada inquilino duplicou? Não: a média compara casas diferentes em cada data. O que a puxa para cima são os contratos novos, mais caros do que os antigos. **[REVISOR: R2. O «Não» seco afirmava o que aconteceu à renda de cada inquilino, que os Censos não medem (dossier, E4 e «O que os dados não permitem dizer»). A versão nova diz o que a média é, que o dossier sustenta.]**

[HeroCounter: 65% — das casas arrendadas em 2021 tinham um contrato assinado desde 2012. Pagavam, em média, 487 euros por mês, em euros de 2025; as outras, 223.] **[REVISOR: «depois do Censo de 2011» → «desde 2012» (L5), porque é essa a categoria do Censo de 2021. O dossier (N251) diz 486: o valor exato é 486,5, que arredonda para 487; corrigir o dossier.]**

**Nos contratos novos,** o peso é maior e também subiu nos seis locais. Uma casa de 70 m², arrendada à mediana por m² de cada local, levava, em 2017, 23% do salário médio no país e 37% em Lisboa. Em 2025, já ia em cerca de 33% e 45% (com o salário de 2025 estimado, como se explica na secção 3). Uma parte pequena da diferença vem de o INE ter mudado o método. Descontada a inflação, a renda por m² subiu entre 65% e 70% no país, e o salário médio 22%. **[REVISOR: R3 e R4. «70%» era o topo do intervalo 64,6% a 69,5% (N269, conforme o ano em que se ligam as duas metodologias; Método e CSV já o dizem). O aviso do salário estimado vem agora junto ao número. A frase sobre o método não está no mapa de números: acrescentar N141–N146.]**

## 3. E para quem ganha o salário mediano?

O salário médio é puxado para cima por quem ganha muito. O mediano é o de quem está a meio: metade ganha menos, metade ganha mais. Com esse salário, quanto pesa uma renda nova?

[G5: RentBurdenChart — título: «Em Lisboa, um contrato novo de 70 m² leva cerca de 61% do salário mediano bruto»] **[REVISOR: L8. O título dizia «uma renda nova»; o gráfico é de 70 m² e usa um salário estimado. Fica a «estimativa» na descrição do gráfico.]**

Em 2025, levava cerca de 61% do salário mediano em Lisboa e 55% no Porto. Nos outros locais, entre 39% e 47%. Desde 2021, o peso subiu nos seis locais, mas em Lisboa e no Porto quase não mexe desde 2023.

Os salários de 2025 são uma estimativa: os últimos publicados por concelho são de 2024, e aumentámo-los em 5,7%, a subida do país. São brutos: sobre o salário líquido, a fatia seria maior. São os de quem trabalha no concelho, não os de quem lá vive, e os de uma só pessoa: um agregado pode ter vários salários. **[REVISOR: R7. A última oração vem do dossier («um agregado pode ter vários salários»). Responde à dúvida do editor sobre o «22%» parecer alto: é a renda de uma casa sobre o salário de uma pessoa.]**

## 4. Então, as rendas sobem mais do que os salários?

Sim, nos dois retratos que medimos e nos seis locais: nos contratos novos, desde 2017, e na média de todos os contratos, até 2021. Não medimos a renda de quem fica na mesma casa. **[REVISOR: R1. Qualifica a resposta com o que o dossier diz que os dados não permitem dizer; sem números novos. Os números ficam em 2 e no resumo. Se o editor preferir repor a contra-prova com número, N253 e N254 estão no dossier.]**

**E isto mexe contigo porquê?** Se arrendas a mesma casa há muito tempo, a subida da média não é a da tua renda: vem sobretudo dos contratos novos. Se vais assinar agora, olha para os contratos novos.

Estes números dizem quanto subiram as rendas, não porquê. E se pensas em comprar, também comparámos o preço das casas com os salários: [Como é que a casa passou de 6 para quase 11 anos de salário em 12 anos?](/publicacoes/casa-em-anos-de-salario)

### Em resumo

- **Todos os contratos:** de 2001 a 2021, a renda média passou de 14% para 22% do salário médio no país, e de 9% para 23% em Lisboa.
- **Contratos novos:** em 2025, uma casa de 70 m² levava cerca de 33% do salário médio no país e 45% em Lisboa.
- **Com o salário mediano:** cerca de 44% no país e 61% em Lisboa.

<!-- /artigo -->

### Método (correção B2)

«... Qualquer que seja o ano de ligação, entre 2020 e 2024, a subida baixa no máximo cerca de 9 pontos (Faro), Braga fica à frente e a renda sobe mais do que o salário nos seis locais.» **[REVISOR: B2. O máximo é 9,33 pontos; «nunca baixa mais de 9» é falso. O código usa `formatInteger(linkSpread × 100)`: usar uma casa decimal («9,3 pontos») ou «cerca de».]**

## 8. Correções ao dossier

Para o analista corrigir na origem (nenhuma muda o artigo):
- **N251:** 486 → 487 (valor exato 486,5; a página usa 487).
- **N253–N255:** citam `pais-indice-de-rendas-e-salarios-2002-2025.csv`, que já não existe na pasta de dados (a comparação com o índice saiu na v5). Marcar como retirados do artigo.
- **§5 «Fluxo 2017→2025» e mapa de números, linha «ligar em 2024»:** «diferença máxima de 9 pontos (Faro)» é 9,3.
- **N210:** «publicada: +42,2%». O INE e a imprensa dão +42,1%, calculado com os valores arredondados (334 e 235). Com os valores exatos (334,18 e 234,99) dá 42,2%. Dizer que a diferença é de arredondamento.
- **N141–N146:** falta uma linha no mapa de números para «uma parte pequena da diferença vem de o INE ter mudado o método» (secção 2).
- **§3 A2 e A3** continuam em euros correntes (118 €, 471 €; 413 € e 189 €) e o artigo usa euros de 2025; a «Atualização» não os cobre.
- **Confirmar no INE 0014698:** mediana por m² de Coimbra igual à do país em 2021 (6,31) e 2024 (8,47).
- **Rascunho:** a secção «Separador Dados» diz «17 CSV» e «o país desde 2002»; são 16 e já não há tabela do índice.

## 9. Fontes consultadas

Acesso a 2026-12-16 (a data de consulta dos dados do dossier é 2026-12-15).

- [ECO, «Rendas aumentaram até 76% em cinco anos», 2025-07-02](https://eco.sapo.pt/2025/07/02/rendas-aumentaram-ate-76-em-cinco-anos-veja-aqui-a-sua-regiao/): a frase citada.
- [Doutor Finanças, 2022-11-24](https://www.doutorfinancas.pt/vida-e-familia/censos-2021-rendas-mensais-aumentaram-421-numa-decada/) e as pesquisas sobre o Censo 2021: 334 € de renda média e +42,1% (confirma N3 e E4). O valor de Lisboa (471 €) não apareceu em nenhuma fonte acessível; só 403 € para a Área Metropolitana de Lisboa, que é outro âmbito.
- [Postal](https://postal.pt/economia/rendas-voltam-a-subir-em-portugal-estes-sao-os-locais-onde-ja-se-paga-mais-de-15-euros-por-metro-quadrado/) e [The Portugal News, 2026-07-17](https://www.theportugalnews.com/es/noticias/2026-07-17/el-alquiler-medio-de-la-vivienda-aumenta-en-2025-hasta-los-929-m-en-portugal/1056881), a citar o INE: 9,29 €/m² no país e 16,88 €/m² em Lisboa em 2025 (confirmam N293, N294).
- Pesquisas sobre a nova série do INE (junho de 2026: contratos de 100 a 6 000 €, mediana «quase sem alteração»): confirmam a descrição do dossier; não abri o destaque do INE.
- [ECO, 2026-02-13](https://eco.sapo.pt/2026/02/13/salario-medio-em-portugal-sobe-para-1-694-euros-brutos-por-mes/) e [DN](https://www.dn.pt/economia/salário-médio-por-trabalhador-sobe-38-em-termos-reais-para-1602-euros-em-2024): remuneração bruta mensal média por trabalhador, 2024 (1 602 a 1 604 €) e 2025 (1 694 €, +5,6%, valor anterior à revisão usada no dossier).
- [PORDATA, quadro 282](https://www.pordata.pt/municipios/ganho+medio+mensal+dos+trabalhadores+por+conta+de+outrem+total+e+por+sexo-282): confirmei que existe com os anos 1991, 2002 e 2010; não li os valores.
- Ficheiros do repositório: `apps/web/public/data/rendas-evolucao/*.csv`, `lei-das-rendas/renda-real-1976-2025.csv` (IPC total e de rendas, base 2025: 2024→2025 = +2,34% e +5,30%), `scripts/build-rendas-evolucao.py` (lido, não executado).

## 10. O que não consegui verificar

- Nenhum valor diretamente no INE (`ine.pt` sem resposta em três tentativas, API JSON e `xurl`). Isto cobre os Censos 2001/2011/2021, os €/m² 2017–2025, os Quadros de Pessoal (0001982, 0009047, 0012656, 0013008) e o 0011137. Confirmações indiretas estão na tabela.
- Os valores de PORDATA (1991, 2002, 2010) e as transcrições dos Censos de 1991 e 1981 (PDF digitalizados): não os reli.
- O script não foi reexecutado (precisa de rede ao INE); verifiquei só as contas a jusante, a partir dos CSV e do módulo gerado.
- Testes e `build`: o `build` não foi corrido (instrução do pedido); os testes do `apps/web` não arrancaram com o filtro que usei e não repeti. O `estado.md` regista 262 a passar.
- G5 a 390 px e o separador «Valores (€)» a 390 px: capturados/não capturados, não vistos.
- Dados mais recentes: a pauta indica nova atualização do INE a 8 de janeiro de 2027 (fonte do ECO, não confirmada no INE); não afeta uma publicação em dezembro de 2026.

## Resumo das ações pedidas

| # | Tipo | Onde | Ação |
|---|---|---|---|
| B1 | **Bloqueante** | `page.tsx`, secção 1; rascunho | «há 40 anos» → «há décadas» |
| B2 | **Bloqueante** | `metodo/page.tsx` (linha do `linkSpread`) | «nunca baixa mais de 9 pontos» → «no máximo cerca de 9 pontos» ou «9,3 pontos» |
| R1 | Recomendação forte | secção 4 | Qualificar o «Sim» (texto revisto) |
| R2 | Recomendação forte | secção 2 | Reescrever o «Não» |
| R3 | Recomendação | secção 2 | «70%» → «entre 65% e 70%» |
| R4 | Recomendação | secção 2 | Aviso de «salário estimado» junto a 33% e 45% |
| R7 | Recomendação | secção 3 | Frase sobre «uma só pessoa» |
| L8 | Recomendação | título de G5 (`chart-text.ts`) | Dizer «contrato novo de 70 m²» |
| R12 | Recomendação | `chart-text.ts` | Derivar «até 50%» e «até 30%» dos dados |
| R13 | Recomendação | rascunho | Atualizar «17 CSV» e «o país desde 2002» |
| R14 | No fecho | `article-data.ts`, `casa-em-anos-de-salario` | Data da publicação; decidir as três correções pendentes do outro artigo, que o leitor encontra na ligação da secção 4 |
