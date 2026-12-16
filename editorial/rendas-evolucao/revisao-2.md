# Revisão 2: rendas-evolucao (etapa 3, volta 2, parcial)

Revisão independente, a 2026-12-16, só do que mudou desde a revisão 1 (`git diff 0fb01e6`) e das duas mudanças acrescentadas durante a revisão (itens 7 e 8). Temas: economia (`revisor-dados`, `analista-dados-economia`). Revisor: Sonnet 5.5, esforço alto. Data de publicação assumida: 2026-12-16.

## 1. Veredito

**Publicar com correções menores. Correções bloqueantes: 0.**

Todas as mudanças pedidas estão feitas e as frases novas são exatas contra os CSV do repositório: os intervalos (65% a 70%; 9,3 pontos), «desde 2012», os 61% de Lisboa na caixa de `casa-em-anos-de-salario` e a nova resposta da secção 4 (a renda pesa mais no salário nos seis locais, nas duas medidas). Não restam referências visíveis à «parte 2» em `casa-em-anos-de-salario`. O artigo tem 823 palavras (limite 1800), `npm run typecheck` sem erros e 262 testes a passar.

Há 7 recomendações, nenhuma muda título, achados ou gráficos. As que mais valem: (R1) a frase «Não é isso que a média diz» contradiz, à letra, o «subiu 99%» da frase anterior; (R2) o mapa de números ficou com linhas desatualizadas; (R4) a caixa nova de `casa-em-anos-de-salario` usa o salário estimado de 2025 sem o dizer.

**O que vi:** diff completo; texto renderizado de `/publicacoes/rendas-evolucao`, `/metodo`, `/publicacoes/casa-em-anos-de-salario` e `/metodo` (HTML do servidor local); os gráficos desenhados a 360 px (Chrome, captura de ecrã): barras de G5, G2 em «Contratos novos» e «Valores (€)» (sem scroll horizontal, `scrollWidth` 360); contas refeitas a partir dos CSV; `typecheck` e testes.
**O que ficou de fora:** a passagem (b) contra o INE (ver secção 6): o servidor do INE não respondeu. Também não revi de novo o que não mudou (secções 1 e 3 do texto, gráfico G1, Dados, língua do resto do artigo), nem corri `build` nem `lint`.

## 2. Verificação das mudanças

Estados: ✅ verificado nos CSV do repositório; ❓ INE não acessível (passagem b); ⚠️ impreciso.

| Nº | ID | Mudança | Estado | Nota |
|---|---|---|---|---|
| 1 | — | S1: «há 40 anos» → «há décadas» | ✅ | Fecha o 🚩 da revisão 1 (B1). A casa mais antiga do Censo 2021 é «antes de 1987», logo «décadas» é verdade. Página e rascunho iguais. |
| 2a | N80, N251, E4 | S2: «Então a renda de cada inquilino duplicou? Não é isso que a média diz: em cada data, compara casas diferentes.» | ⚠️ redação | Já não afirma o que o artigo não prova (resolve R2 da revisão 1), mas a frase anterior diz que a renda média subiu 99% (de 198 para 394, ou seja, quase duplicou). Ver R1. |
| 2b | N80, N251 | Rótulo do HeroCounter: «contrato assinado desde 2012» (era «depois do Censo de 2011») | ✅ | É mais exato do que antes: as épocas do INE (Censos 2021) são «Entre 2012 e 2016» e «Entre 2017 e 2021» (`build-rendas-evolucao.py`, `recent_2021`), e 64,9% é a soma destas duas. O Censo de 2011 foi em março; a época «2006 a 2011» inclui contratos posteriores a ele, por isso «depois do Censo de 2011» estava impreciso. O dossier ainda tem a redação antiga (R3). 487 € e 223 € = 486,5 e 222,7 no CSV. |
| 2c | — | «arrendada à mediana por m²» | ✅ | Língua correta. |
| 2d | N305, N306 | «com o salário de 2025 estimado» | ✅ | Resolve R4 da revisão 1: o aviso aparece onde estão os números de 2025 (33,45% e 45,16% em `peso-contrato-novo-70m2.csv`). |
| 2e | N269, N281, N141, N142 | «a renda por m² subiu entre 65% e 70% no país, conforme o ano em que se passa de um método para o outro, e o salário médio 22%» | ✅ | 64,62% (ligação 2024) a 69,51% (ligação 2020) em `quebra-de-metodologia-2020-2024.csv`, e `rents-wages-data.ts` (0,6462 e 0,6951). Salário médio real 2017→2025: +21,8% (+21,83% recalculado). Resolve R3. |
| 2f | N141, N142 | «Uma parte pequena da diferença vem de o INE ter mudado o método» | ✅ (com nota) | A nova série fica 3,2% (2020) a 6,3% (2024) acima da antiga no país, 0,7% a 2,4% em Lisboa (`quebra-de-metodologia-2020-2024.csv`). Em pontos do peso: 33,45% ÷ 1,032 = 32,4 e ÷ 1,063 = 31,5, ou seja, 1 a 2 dos 10 pontos de subida (10% a 20%); em Lisboa, cerca de 1 de 8,6. «Pequena» é defensável. A conta não está escrita no mapa (R2). |
| 3a | N224 | «aumentámo-los em 5,7%» | ✅ vs dossier; ❓ INE | Língua correta. Ver secção 6 sobre 5,6% contra 5,7%. |
| 3b | — | «São os de quem trabalha no concelho… e contam uma só pessoa: numa casa pode entrar mais do que um salário» | ✅ | Responde à R7 da revisão 1 e ao dossier («O que os dados não permitem dizer»). Redação: R5. |
| 3c | N299, N300 | Título G5: «Em Lisboa, um contrato novo de 70 m² leva cerca de 61% do salário mediano bruto» | ✅ | 60,96% no CSV. Mais exato do que «uma renda nova». Título, rascunho e `chart-text.ts` iguais; o número vem de `burdenOf('Lisboa','median')`. Gráfico visto a 360 px: título a 4 linhas, barras desde 0, eixo 0/25/50%, rótulos legíveis, traço branco de 2021 visível. |
| 4a | — | «a subida da média pode não ser a da tua renda: vem sobretudo dos contratos novos» | ✅ | «Pode» é o grau certo: os Censos não medem a mesma casa (E4). «Vem sobretudo dos contratos novos» é apoiado por `porque-sobe-a-renda-media.csv`: em 2011–2021 os contratos novos contribuem +80,4 € acima do índice das rendas, os antigos −35,1 €. |
| 4b | E1 | S4 (item 7): «Sim, nos dois retratos que medimos e nos seis locais: nos contratos novos, desde 2017, e na média de todos os contratos, até 2021. Não medimos a renda de quem fica na mesma casa.» | ✅ | Resolve a R1 da revisão 1. Verificado: peso da renda no salário médio, contratos novos 2017→2025: país 23,3→33,5, Lisboa 36,6→45,2, Porto 30,4→41,6, Coimbra 27,0→34,1, Braga 21,9→30,8, Faro 26,7→37,0; todos os contratos 2001→2021: país 13,7→22,2, Lisboa 8,6→23,0, Porto 8,8→17,5, Coimbra 17,4→23,9, Braga 18,1→23,7, Faro 18,1→25,4. Sobe nos seis, nas duas medidas. A afirmação não passa de «sobe a renda mais do que o salário» para «a renda de cada inquilino», que é o que faltava. |
| 5a | N269 | Legenda «Contratos novos»: «A mesma escala em todos os painéis, maior do que a do separador «Todos os contratos»» | ✅ | O teto do eixo é calculado (`yMax` em `create-rent-effort-charts.ts`: máximo + 6, arredondado a 5): cerca de 55% nos novos contra 35% nos antigos. A redação já não depende de números escritos à mão (melhor do que «até 50%… até 30%»). Visto desenhado a 360 px: eixo até 50% com margem. |
| 5b | N269–N274 | Método: «a subida baixa no máximo 9,3 pontos» (era «nunca baixa mais de 9 pontos») | ✅ | Máximo: Faro, 55,03% (ligação 2020) contra 45,70% (2023) = 9,33 pontos. Braga, 79,4 a 74,8 = 4,6; Lisboa, 2,4. Resolve B2. A ordem dos locais e «Braga fica à frente» valem em todos os anos de ligação (Braga ≥ 74,8%, país ≤ 69,5%, Faro ≤ 55,0%). «A renda sobe mais do que o salário nos seis locais» também: menor subida da renda por local contra subida do salário médio real: país 64,6/21,8; Lisboa 41,7/17,4; Porto 64,3/26,2; Coimbra 40,5/21,6; Braga 74,8/30,0; Faro 45,7/16,6. |
| 6a | N251 | Dossier: 486 → 487 | ✅ | 486,5 no CSV; a página já dizia 487. Já não há «486» no dossier. |
| 6b | N253–N255 | Dossier: fonte passou para `indices-2001-100.csv` e `salario-minimo-mediana-media` | ✅ valores; ⚠️ fonte de N255 | Refiz as contas: renda real 117,7 ÷ 99,7 = +18,1% (N253); ganho médio real 134,0 ÷ 102,2 = +31,1% (N254); nominal +103,9%. N253 nominal sai +83,6% com o índice a uma casa decimal contra +83,7% no dossier (arredondamento do índice, irrelevante). **N255** (ganho mediano, continente, +113,8% nominal e +37,5% real) bate (589,0 → 1 259,31; IPC 161,1 ÷ 103,6), mas o CSV `salario-minimo-mediana-media/smn-ganho-mediano-medio-2000-2024.csv` acaba em 2024 e não tem o valor estimado de 2025. A fonte certa do 1 259,31 é `salarios-por-local.csv` (coluna `ganho_mediano_continente_eur_mes`). Nenhum destes números está no artigo. |
| 6c | — | Mapa de números v6 | ⚠️ | Ver R2. |
| 7 | E1 | S4: ver 4b | ✅ | O rascunho tem o mesmo texto que a página. O `2017` e o `2021` vêm de `flow.first` e `census.last`. |
| 8 | N300 | `casa-em-anos-de-salario`, caixa «E quem arrenda?» | ✅ número; ver R4 | Texto: «Fomos buscar o salário de quem trabalha em cada cidade. Em Lisboa, em 2025, um contrato novo de 70 m² levava cerca de 61% do salário mediano bruto. A comparação com o Porto, Coimbra, Braga e Faro está aqui: [título]». O 61% é `rentFigures.burden.lisbon.shareOfMedian` (0,6096), formatado por `pct`; o 70 é `rentFigures.burden.area`; o ano é `rentWeight.last`; o título e a ligação são `rentsPost.title` e `rentsPost.slug` (`/publicacoes/rendas-evolucao`, já registado em `content.ts`; a página respondeu 200 e a ligação aparece). Sem números escritos à mão. Os outros quatro locais citados existem no artigo ligado. |
| 9a | — | `casa-em-anos-de-salario/page.tsx`: «A série dos contratos novos que usamos aqui só começa em 2020 (com o método antigo do INE, há dados desde 2017)» | ✅ | O próprio Método de `casa-em-anos-de-salario` diz «de 2020 ao 2.º trimestre de 2026… Há uma série mais antiga, desde 2017, com outra metodologia». Em `fluxo-renda-mediana-m2-anual.csv` a Metodologia 2021 começa em 2017. A conclusão («por isso não sabemos se em 1990 era pior») continua certa. |
| 9b | N148–N161 | `casa-em-anos-de-salario/metodo/page.tsx`: «O INE também publica o salário mediano por concelho, mas só de 2021 a 2024: a comparação por concelho está no artigo sobre as rendas e os salários» | ✅ CSV; ❓ INE | `salarios-por-local.csv`: o ganho mediano por concelho só existe, observado, de 2021 a 2024 (2025 estimado), da 0013008. A ligação (`rentsPost.slug`) funciona. Não consegui abrir o INE para confirmar que a série não começa antes. |
| 10 | — | Referências visíveis à «parte 2» em `casa-em-anos-de-salario` | ✅ | Nada na página, no Método (HTML renderizado), nem em `content.ts`. A única ocorrência de «parte 2» no texto da página é a do rodapé, da série «Lei das rendas», sem relação. Sobram só comentários no código (R6). |

Sem erros de unidade: «pontos» e «%» corretos; sem «mil milhões».

## 3. Rigor

- Sem problemas novos de raciocínio. O aviso do salário de 2025 estimado e o de «uma só pessoa» fecham os dois pontos abertos da revisão 1 (R4 e R7).
- **O intervalo 65–70% mede a renda por m² com os métodos ligados; os 23% → 33% do peso não.** O peso de 2025 usa o valor do método novo sem ajuste (33,45%); ligado, daria cerca de 32%. O texto cobre isto com «uma parte pequena da diferença vem de o INE ter mudado o método». Não é erro.
- A dependência de `casa-em-anos-de-salario` do artigo novo cria uma ligação nova (R4 e R7).

## 4. Recomendações

**R1. «Não é isso que a média diz» (secção 2).**
- Local: S2, 3.º parágrafo; rascunho e `page.tsx`.
- Problema: a frase anterior, no 1.º parágrafo de «Em todos os contratos», diz que a renda média subiu 99%. «Duplicou» é, quase à letra, o que a média diz; o que a média não diz é que a renda de cada inquilino duplicou. Lido depressa, «Não é isso que a média diz» parece uma correção ao número.
- Prova: «a renda subiu 99%, de 198 para 394 euros» (CSV `stock-renda-media-censos.csv`, N192).
- Correção: «Então a renda de cada inquilino duplicou? Não necessariamente: a média compara, em cada data, casas diferentes. O que a puxa para cima são os contratos novos, mais caros do que os antigos.» Não acrescenta palavras. Atualizar a linha do mapa («duplicou? Não»).

**R2. Mapa de números desatualizado.**
- Local: `mapa-numeros.md` v6.
- Problemas: (a) a linha «a renda de cada inquilino duplicou? Não» não bate com o texto novo; (b) a linha do Método diz «diferença máxima de 9 pontos (Faro)» e a página diz 9,3; (c) faltam linhas para o rótulo do HeroCounter («desde 2012», com as épocas «2012 a 2016» e «2017 a 2021»), para a nova resposta da secção 4 (anos 2017 e 2021, sem números novos) e para a caixa de `casa-em-anos-de-salario` (61%, N300); (d) falta a conta de «uma parte pequena» (33,45% ÷ 1,032 a ÷ 1,063: 1 a 2 pontos de 10); (e) o cabeçalho do rascunho v6 ainda diz «A R1 espera pelo editor» e não há entrada v7.
- Correção: atualizar essas linhas e o cabeçalho.

**R3. Dossier: três pontos.**
- N80 e N251 dizem «depois do Censo anterior/de 2011»; a página já diz «desde 2012». Mudar para «entre 2012 e 2021 (épocas do INE «2012 a 2016» e «2017 a 2021»)».
- N253–N255: dizer que o 2025 de N255 vem de `salarios-por-local.csv` (`ganho_mediano_continente_eur_mes`, 1 259,31, estimado) e não do CSV de `salario-minimo-mediana-media`, que acaba em 2024.
- N253: nominal +83,6% (índice a uma casa decimal), ou manter 83,7 com nota de que vem do valor não arredondado.

**R4. Caixa «E quem arrenda?» (`casa-em-anos-de-salario`): o 61% usa salário estimado.**
- Local: `casa-em-anos-de-salario/page.tsx`, caixa «E quem arrenda?».
- Problema: o salário mediano de Lisboa em 2025 é a estimativa (+5,7% sobre 2024); a caixa não o diz, e o resto do artigo marca sempre o 2025 como estimativa. A caixa também mistura anos: o artigo fala de 2024 e de 12 meses até 2026, e a caixa de 2025.
- Prova: `salarios-por-local.csv`, Lisboa 2025, `tipo_mediano = estimativa`.
- Correção: «…levava cerca de 61% do salário mediano bruto (estimado)». Mesmo comprimento.

**R5. «e contam uma só pessoa» (secção 3).**
- Problema: o sujeito de «contam» é «os salários», mas a frase vem em cadeia («São os de… e contam…»); lê-se como se «contassem» fosse o verbo da contagem.
- Correção: «São os de quem trabalha no concelho, não os de quem lá vive, e são de uma só pessoa: numa casa pode entrar mais do que um salário.»

**R6. Código de `casa-em-anos-de-salario`: comentários «PARTE 2» obsoletos, e ficheiro gerado reformatado.**
- Local: `page.tsx` (linhas 22, 28, 30, 87, 114, 115 e os blocos de ~405 a ~475) e `affordability-data.ts`.
- Problema: (a) o comentário diz «Falta trocar o salário mediano nacional pelo de cada concelho… Não está nos indicadores 0011000–0015000»; hoje é falso (a série está na 0013008 e no artigo novo) e convida a retomar uma promessa que já não existe. Não é visível ao leitor. (b) `affordability-data.ts` tem o cabeçalho «Gerado por `scripts/build-casa-salarios.py`… Não editar à mão» e agora tem 1 270 linhas alteradas só de formatação (confirmei, normalizando espaços, aspas e vírgulas: os valores são idênticos). O próximo `python3 -I scripts/build-casa-salarios.py` volta a gerar a linha única e o diff reaparece.
- Correção: (a) apagar os blocos e comentários «PARTE 2», ou reescrevê-los a dizer que o arrendamento por concelho está em `rendas-evolucao`; (b) repor o ficheiro (`git checkout 0fb01e6 -- <ficheiro>`) para o PR ficar só com as frases.

**R7. Artigo publicado alterado.**
- Problema: `casa-em-anos-de-salario` saiu a 27 de outubro de 2026 e passou a ter uma caixa nova e dois textos alterados, sem indicação de atualização. Não encontrei regra a este respeito em `docs/editorial/publication-gate.md`, nem campo de «atualizado» em `lib/article/post.ts`.
- Correção: decisão do editor. Se quiser registar, a nota «Dados consultados e cálculos verificados em 9 de novembro de 2026» no fim do artigo ficou sem cobrir a caixa nova (consultado a 15 de dezembro de 2026, no artigo ligado).

## 5. Linguística (só o que mudou)

- Ortografia, AO90, brasileirismos, números e unidades: sem problemas. Vírgula decimal, «5,7%», «9,3 pontos», «euros de 2025» corretos.
- Gramática: R5. O resto das frases alteradas está correto: «aumentámo-los em 5,7%», «arrendada à mediana por m²», «desde 2012».
- `casa-em-anos-de-salario`: «A série dos contratos novos que usamos aqui só começa em 2020» é correto; lê-se melhor se se evitar a oração relativa colada ao sujeito («A série de contratos novos que usamos aqui…»); facultativo.

## 6. O que não consegui verificar

**INE (passagem b), indicadores 0014698, 0013008, 0012522 e 0011137: não consegui abrir nenhum.** Tentei, a 2026-12-16, `https://www.ine.pt/ine/json_indicador/pindica.jsp?op=2&varcd=<CÓDIGO>&Dim1=T&lang=PT` para os quatro códigos, com `curl` (4 pedidos em paralelo, 40 s), depois a página inicial `https://www.ine.pt/` e `https://www.ine.pt/xurl/indx/0014698/PT` (25 s), e a API via WebFetch (30 s). Todos deram *timeout*, sem resposta HTTP; o mesmo que na revisão 1. O servidor não respondeu a nenhum pedido; não sei se o bloqueio é do INE ou da rede da sessão.

Estado de cada um, com o que a pesquisa na web permitiu (fontes secundárias, não substituem o INE):

| Indicador | Números em causa | Estado |
|---|---|---|
| 0014698 (renda por m², Metodologia 2026) | 5,79 → 9,29 €/m² no país; 11,54 → 16,88 em Lisboa; Coimbra igual ao país em 2021 (6,31) e 2024 (8,47) | ❓ **9,29 €/m² em 2025 no país** confirmado pelo [Idealista (via INE)](https://www.idealista.pt/news/node/76237), tal como na revisão 1 (Postal, The Portugal News). **16,88 € em Lisboa**: não o encontrei em nenhuma fonte; encontrei valores trimestrais de 2026 (17,42 e 17,79) que são outra série. **Coimbra = país em 2021 e 2024**: não consegui reconfirmar; o `estado.md` diz que a sessão principal o confirmou a 2026-12-15, e o CSV tem 6,31 e 6,31, 8,47 e 8,47. Uma coincidência dupla é invulgar mas possível. |
| 0013008 (ganho por quartis; mediana) | Ganho mediano por concelho só de 2021 a 2024 (N148–N161) | ❓ O CSV é consistente (observado 2021–2024). A frase nova do Método de `casa-em-anos-de-salario` («só de 2021 a 2024») depende desta série, que não pude abrir. |
| 0012522 (renda média, Censos 2021) | 334,18 € no país; 470,87 em Lisboa; etc. | ❓ Já confirmado na revisão 1 o valor nacional e a subida de 42,1% (Doutor Finanças, a citar o INE). Nesta volta, nada de novo. |
| 0011137 (remuneração média, 2024 e 2025) | 1 604 → 1 696 €, +5,7% (valor «atualizado a 2026-11-13») | ❓ **Diverge do que encontrei.** A pesquisa dá, para 2025, [1 694 € e +5,6% nominal (INE, fevereiro de 2026)](https://eco.sapo.pt/2026/02/13/salario-medio-em-portugal-sobe-para-1-694-euros-brutos-por-mes/) e confirma 3,2% em termos reais. Não achei nenhuma fonte para os 1 696 € e +5,7% do dossier. O dossier e o Método explicam a diferença como uma revisão do INE de 13 de novembro de 2026 (e o artigo `casa-em-anos-de-salario` usou os 5,6% de fevereiro). É plausível, mas **não consegui confirmar a revisão**. Efeito: 0,1 ponto no salário de 2025, sem consequência para as conclusões (já testado no Método: erro típico de 0,9% a 1,5%). Se o editor quiser a certeza, basta abrir a 0011137 no portal e ver o valor de 2025. |

Também por verificar: nada foi comparado com o ficheiro do INE; `scripts/build-rendas-evolucao.py` (descarrega do INE) não foi reexecutado.

## 7. Fontes consultadas (acesso em 2026-12-16)

- Dados do repositório (`apps/web/public/data/rendas-evolucao/*.csv`, `salarios-por-local.csv`, `peso-contrato-novo-70m2.csv`, `quebra-de-metodologia-2020-2024.csv`, `fluxo-subida-2017-2025-encadeada.csv`, `porque-sobe-a-renda-media.csv`, `censos-casas-por-escalao-e-epoca.csv`, `indices-2001-100.csv`, `stock-renda-media-censos.csv`; `salario-minimo-mediana-media/smn-ganho-mediano-medio-2000-2024.csv`).
- Página renderizada em `http://localhost:3000` (artigo, Método, `casa-em-anos-de-salario` e o seu Método).
- [ECO, 2026-02-13, salário médio de 1 694 euros em 2025](https://eco.sapo.pt/2026/02/13/salario-medio-em-portugal-sobe-para-1-694-euros-brutos-por-mes/) (via resultado de pesquisa).
- [Idealista, INE volta a divulgar dados de rendas](https://www.idealista.pt/news/node/76237) (só no resultado de pesquisa; a página deu 403).
- [dados.gov.pt, Metodologia 2021 (0012600), atualizado a 2026-02-11](https://dados.gov.pt/en/datasets/valor-mediano-das-rendas-por-m2-de-novos-contratos-de-arrendamento-de-alojamentos-familiares-eur-5).
- INE (`ine.pt`): sem resposta (ver secção 6).

Ficheiros temporários (capturas a 360 px e HTML) em `/private/tmp/claude-501/s/426997078841/scratchpad/revisao-2/`.
