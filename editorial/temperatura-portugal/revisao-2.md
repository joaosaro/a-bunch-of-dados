# Revisão 2: temperatura-portugal (rascunho v2)

Revisor independente (skill `editor-dados`), 2026-12-04. Revisão parcial: o que mudou desde `revisao-1.md`. Temas: nenhum (o dossier não indica skill de tema; não carreguei nenhuma). Data de publicação: assumo 4 de dezembro de 2026.

## 1. Veredito

**Pronto a publicar. 0 correções bloqueantes.** As 10 correções da revisão 1 estão resolvidas, e não encontrei nenhum número errado no rascunho v2. Há recomendações pequenas de clareza (secções 3 a 5) e três decisões do editor antes de publicar.

**O que vi:** o que mudou no dossier (correções, N46–N48, ressalvas 16–17, E1), o rascunho v2 e o mapa de números. Como o texto foi muito mexido, reli o rascunho inteiro. Voltei a descarregar a série PT100 e as normais das estações e corri o gerador numa cópia fora do repositório: os 7 CSV são idênticos e o `*-data.ts` só difere na formatação. Recalculei à parte, a partir dos dados em bruto, as normais, as comparações, os declives, agosto contra julho e janeiro–outubro de 2026. Nos PDF, conferi os valores e anomalias dos 10 meses de 2026 e de 6 outros meses.

**O que ficou de fora:** não voltei a conferir nos PDF os restantes boletins transcritos (a revisão 1 diz ter conferido todos, e o gerador confirma a coerência com a série); os números do dossier que não entram no artigo (salvo o que está em «Correções ao dossier»); a tese da ULisboa; o guia da OMM, que saiu do artigo. Não há página implementada: os gráficos foram revistos só pela especificação.

`count-words.py`: **474 / 500, passa**. Só há Essencial. A 4/12/2026, o boletim mensal mais recente na lista do IPMA continua a ser o de outubro de 2026.

### Antes de publicar (decisões do editor, não são do redator)
- **Título.** O título novo é verdadeiro, mas assenta em A2. Na paragem 1, o achado principal foi A1 (o ano mês a mês). Confirmar.
- **Licença do IPMA.** Os boletins autorizam o uso gratuito «desde que dessa utilização não decorram finalidades lucrativas ou ofensivas». Pendente em `estado.md`.
- **Categoria.** O `publication-gate.md` exige exatamente uma.

### Resolução da revisão 1

| Ponto | Estado | Nota |
|---|---|---|
| B1 (Pplware) | Resolvido | A citação saiu; E1 fica só como pergunta |
| B2 («cuja média») | Resolvido | Texto e legenda de V1 |
| B3 (0,28) | Resolvido | «cerca de 0,3»; 0,288 sem arredondar (N47) |
| B4 («quase o dobro») | Resolvido | — |
| B5 («os dois períodos oficiais») | Resolvido | «duas normais de 30 anos» |
| B6 (base de 2026) | Resolvido | 16,5 °C |
| B7 («todos os meses») | Resolvido | Limitado à temperatura média |
| B8 (normal anual) | Resolvido | Método e fonte do contador |
| B9 (imagem) | Resolvido | Abrigo de plástico, sem afirmação sobre o passado |
| B10 (período no subtítulo) | Resolvido | — |
| R1, R3, R4, R6, R9 | Aplicadas | R6 fica à espera do editor |
| R2 | Parcial | Define «dia» e «noite», mas o texto também usa «tarde» (secção 5) |
| R5 | Parcial | O subtítulo já não dá os números, mas o título novo dá a direção (secção 3) |
| R7, R8 | Já não se aplicam ao artigo | Pplware e OMM saíram |
| Correções ao dossier 1–8 | Aplicadas | N46, N47, N48 e ressalva 16 confirmados; ver o reparo no fim |

## 2. Verificação de factos

Acesso a todas as fontes: 2026-12-04. «Rev.» = cálculo meu sobre os dados do IPMA. Siglas F1–F9 na secção 7.

| Nº | ID | Afirmação | Estado | Valor correto ou nota | Fonte |
|---|---|---|---|---|---|
| C1 | N20, N21, N23, N48 | Título: aqueceu mais de dia do que de noite | Verificado | Também nos declives 1931–2025, 1961–2025 e 1976–2025 | F1, F3; Rev. |
| C2 | N11, N4 | Subtítulo: máximas de agosto cerca de 30 °C; mínimas de janeiro abaixo de 5 °C | Verificado | 29,89; 4,73 | F1; Rev. |
| C3 | N15, N11 | Conclusão: mínima 8 a 14 °C abaixo da máxima | Verificado | 8,32 a 13,96 nos 12 meses | F1; Rev. |
| C4 | N20, N21 | Conclusão: 1,9 contra 0,7 °C | Verificado | 1,94; 0,66 | F1, F3; Rev. |
| C5 | N2 | 15,6 °C num ano normal (1991–2020) | Verificado | 15,615; o limite está no Método | F1, F4 |
| C6 | N39 | Calculado pelo IPMA; cerca de 50 estações; combinação não descrita | Verificado | Nada sobre a combinação na página das séries, na Monitorização nem nos boletins que abri | F1, F2, F3 |
| C7 | N40, N46 | Estações automáticas: 1,5 m e abrigo contra sol e chuva | Verificado | «abrigo de plástico ou de fibra de vidro» | F5, F6 |
| C8 | N42 | 00–24 UTC; na hora de verão, 1h à 1h | Verificado | Notas do boletim | F3 |
| C9 | N43 | Temperatura média = meio entre as duas | Verificado nos dados | A definição escrita não foi encontrada (como diz o dossier) | F1 |
| C10 | N11, N15 | Cerca de 14 °C em agosto, 8 °C em dezembro | Verificado | — | F1; Rev. |
| C11 | N4, N11 | Máx. 13,4 a 29,9; mín. 4,7 a 15,9 | Verificado | — | F1; Rev. |
| C12 | N47, N16 | Agosto cerca de 0,3 °C acima de julho; mais quente em 18 de 30 anos | Verificado | 0,288; 18 | F1; Rev. |
| C13 | N38 | Bragança 29,6 / 14,0; Faro 29,2 / 19,9 | Verificado | Normais das estações | F7 |
| C14 | N20, N21 | Quiz: +1,9 e +0,7 | Verificado | — | F1, F3; Rev. |
| C15 | N25, N26 | Máximas subiram em todos os meses, 1,2 a 2,8; mínimas menos; março −0,3 | Verificado | Em todos os meses as máximas subiram mais | F1, F3; Rev. |
| C16 | N23 | Entre duas normais: +0,9 e +0,4 | Verificado | 0,896; 0,398 | F1; Rev. |
| C17 | N29 | Jan.–out. 2026: 17,9, a mais alta desde 1931; +1,3 sobre 16,5 | Verificado | 17,865 contra 16,530; segue-se 2025 (17,545) | F1, F3; Rev. |
| C18 | N45 | Os dez meses acima do normal na temperatura média | Verificado | +0,16 a +2,91 | F3; Rev. |
| C19 | N25, N26, N23 | Especificação de V2: maio +2,8, março −0,3; fevereiro −0,5 na vista 2 | Verificado | Os valores mensais da vista 2 não têm ID (ver «Correções ao dossier») | `comparacao-periodos.csv`; Rev. |
| C20 | N18, ressalva 3 | Método: normal usada desde 2025; difere menos de 0,01 °C mês a mês | Verificado | Máximo 0,008 em 66 comparações | F3 |
| C21 | N19 | Método: normal anual implícita 0,03 a 0,06 °C mais alta; 15,65 contra 15,62 | Verificado | 16,48 − 0,83 = 15,65 (edição de 9/11/2026) | F4 |
| C22 | N48, ressalva 16 | Método: entre 1971 e 2000 as mínimas subiram um pouco mais depressa | Verificado, ver Rigor 2 | 0,54 contra 0,50 °C por década. Não é o único subperíodo | F1; Rev. |
| C23 | N39, ressalvas 4 e 12 | Método: homogeneização das séries; boletins provisórios; falhas das normais preenchidas por modelo | Verificado | Modelo WRF | F1, F3, F8 |
| C24 | N1–N3 | Separador Dados: 21,08 / 15,62 / 10,15; 19 estações | Verificado | — | F1, F7 |
| C25 | — | Fontes: ligações e datas | Verificado | As páginas respondem | F1–F8 |

Não há afirmações fora do dossier que mudem o sentido do texto. «Quando falamos de dia e de noite» é uma convenção de linguagem, declarada como tal no mapa.

## 3. Rigor

1. **O título entrega o quiz (recomendada).** Quem leu «aqueceu mais de dia» sabe que as mínimas subiram menos de 1,9. As opções +1,9 e +3,0 caem sozinhas. Sugestão, sem mexer no título: opções **+0,3 / +0,7 / +1,5** (resposta +0,7). As erradas não são dados; atualizar o mapa.
2. **A exceção de 1971–2000 parece ser a única (recomendada).** Também na tendência de 1961–1990 as mínimas subiram um pouco mais depressa (0,24 contra 0,22 °C por década; cálculo meu). Escrever «por exemplo, entre 1971 e 2000» e dizer que os declives são cálculo nosso.
3. **Medição de hoje contra comparação com 1931 (recomendada).** O Método só diz que o abrigo é o das estações atuais. A altura e o horário também são descritos a partir de textos atuais. Sugestão: «A altura, o abrigo e o horário descritos são os de hoje; não verificámos como se media em 1931.»
4. **Contas de cabeça (recomendada).** O leitor faz 17,9 − 16,5 = 1,4 e lê 1,3. O valor está certo (17,87 − 16,53). Acrescentar ao Método: «As diferenças são calculadas antes de arredondar.»
5. **V2, vista 2 (recomendada, para a implementação).**
   - A legenda «2016–2025 tem só 10 anos…» não serve a vista 1961–1990 → 1991–2020. Legenda própria: «Duas normais de 30 anos; novembro e dezembro de 2020 são provisórios.»
   - Os rótulos «maio» e «março» são da vista 1 (na vista 2, março sobe nas mínimas). Não os manter ao mudar de vista.
   - «Calculadas a partir de `periods`» parte de valores já arredondados. Em agosto, nas máximas, 29,89 − 28,64 = 1,25, no limite do arredondamento; sem arredondar dá 1,255. Melhor o gerador produzir estas diferenças.
6. **Causalidade, base e janela:** sem problemas novos. Nenhuma causa é afirmada, 2026 compara os mesmos meses, e os períodos estão nomeados no corpo.

## 4. Revisão linguística

**Ortografia / AO90:** sem erros.

**Brasileirismos:** nenhum.

**Números e unidades:** vírgula decimal e «°C» coerentes.

**Gramática e clareza (recomendadas):**
- «separam, em agosto, a tarde da noite?»: «tarde da noite» pode ler-se como «a altas horas». Usar «quantos graus achas que há, em agosto, entre a tarde e a noite?».
- «Contas feitas: […] foi a máxima que mais subiu»: pode soar a recorde de um dia. Usar «a média das máximas subiu mais do que a das mínimas», como no campo «Conclusão».

## 5. Legibilidade (as mudanças que mais valem)

1. «Quando falamos de dia e de noite, referimo-nos à máxima e à mínima.» → «Quando falamos do dia ou da tarde, referimo-nos à máxima; da noite, à mínima.»
2. «quantos graus achas que separam, em agosto, a tarde da noite?» → «quantos graus achas que há, em agosto, entre a tarde e a noite?»
3. «24 horas UTC (na hora de verão…)» → «24 horas UTC, a hora universal (na hora de verão…)»
4. «duas normais de 30 anos» → «dois períodos de 30 anos» («normal» como substantivo não é explicado no corpo).
5. Na implementação, separar visualmente a conclusão da secção «E 2026?»: o parágrafo resume o artigo todo e fica debaixo desse intertítulo.

## 6. Texto revisto

Inclui só recomendações; nada aqui é obrigatório. Corpo do Essencial contado numa cópia com `count-words.py`: **485 / 500**.

### Título
Portugal continental aqueceu mais de dia do que de noite

### Subtítulo
Sem alterações.

### Corpo (Essencial)

Quanto calor faz numa tarde de agosto em Portugal continental? E numa noite de janeiro? Faz mais calor do que antigamente? Primeiro, de onde vêm os números.

[HeroCounter: sem alterações.]

**15,6 °C** é a temperatura média de um ano normal no continente, ou seja, a média de 1991 a 2020. Não é a leitura de um termómetro: é o resultado de contas.

#### Como se mede

O valor do continente é calculado pelo Instituto Português do Mar e da Atmosfera (IPMA). A série histórica usa cerca de 50 estações; as páginas que consultámos não dizem como são combinadas. Hoje, nas estações automáticas do IPMA, a temperatura do ar é medida a 1,5 metros do chão, num abrigo que protege o sensor do sol e da chuva.

De cada dia, das 0 às 24 horas UTC, a hora universal (na hora de verão, da 1h à 1h), guarda-se a máxima e a mínima. A média das máximas de um mês é a média dessas máximas diárias; o mesmo para as mínimas. A «temperatura média» é o ponto a meio entre as duas. Quando falamos do dia ou da tarde, referimo-nos à máxima; da noite, à mínima. **[EDITOR: «tarde» passa a estar definida.]**

#### Quanto arrefece de noite?

Num ano normal, quantos graus achas que há, em agosto, entre a tarde e a noite?

[V1: sem alterações.]

Cerca de 14 °C, contra 8 °C em dezembro. A média das máximas vai de 13,4 °C em janeiro a 29,9 °C em agosto; a das mínimas, de 4,7 °C a 15,9 °C. Agosto é o mês mais quente, mas por pouco: fica cerca de 0,3 °C acima de julho na temperatura média e foi mais quente do que julho em 18 dos 30 anos.

Mas ninguém mora na média do continente. Num agosto normal, as tardes de Bragança e de Faro quase empatam (29,6 °C e 29,2 °C de média das máximas), mas as noites não: 14,0 °C contra 19,9 °C.

#### Aqueceram mais os dias ou as noites?

Comparemos os primeiros 30 anos da série, 1931–1960, com a última década, 2016–2025.

[Q1: opções +0,3 / +0,7 / +1,5; resposta +0,7. **[EDITOR: o título já não elimina as opções erradas.]** Resto sem alterações.]

[V2: legenda por vista e rótulos mensais só na vista 1 (Rigor 5).]

A média das máximas subiu 1,9 °C e a das mínimas 0,7 °C. As máximas subiram em todos os meses, entre 1,2 °C (novembro e março) e 2,8 °C (maio). As mínimas subiram menos e, em março, até desceram 0,3 °C.

Dez anos são pouco, e há valores provisórios desde novembro de 2020. Mas entre dois períodos de 30 anos, 1961–1990 e 1991–2020, o padrão repete-se: +0,9 °C nas máximas, +0,4 °C nas mínimas. Estes números mostram quanto aqueceu, não porquê.

#### E 2026?

De janeiro a outubro de 2026, a temperatura média foi 17,9 °C, a mais alta desde 1931 nesses dez meses: mais 1,3 °C do que o normal do mesmo período, 16,5 °C. Na temperatura média, os dez meses ficaram todos acima do normal. São valores provisórios, e faltam novembro e dezembro.

Contas feitas: num ano normal, a mínima fica 8 a 14 °C abaixo da máxima, conforme o mês. E, entre 1931–1960 e 2016–2025, a média das máximas subiu mais do que a das mínimas.

### Imagem, fontes e separador Dados
Sem alterações.

### Separador Método
Sem alterações, exceto:
- **Fontes**, última frase: «A altura, o abrigo e o horário descritos são os de hoje; não verificámos como se media em 1931.» **[EDITOR: limite alargado à altura e ao horário.]**
- **Comparações**: «As máximas sobem mais nesses períodos e nas tendências longas (declives calculados por nós), mas não em todos os subperíodos: por exemplo, entre 1971 e 2000, as mínimas subiram um pouco mais depressa.» **[EDITOR: a exceção é um exemplo, não a única.]**
- **Comparações**, no fim: «As diferenças são calculadas antes de arredondar.»

## Correções ao dossier (para o analista)

Nenhuma muda um número do artigo.

1. **Ressalva 16, E1 e A2:** a lista de exceções está incompleta. Na tendência de 1961–1990 as mínimas também sobem mais depressa (0,235 contra 0,224 °C por década; cálculo meu sobre as médias anuais). Escrever «por exemplo» ou acrescentar a janela a `TREND_WINDOWS` e a N48.
2. **N23 e V2:** os valores mensais de 1961–1990 → 1991–2020 aparecem na especificação e no gráfico, mas não têm ID (o mapa assinala-o). Acrescentá-los ao dossier e ao gerador, calculados sem arredondar (fevereiro nas mínimas: −0,48).
3. **N36:** a reedição do boletim anual de 2025 contradiz-se. O resumo diz que a mínima foi a «7ª mais alta desde 1931»; o texto da página 8 diz «6º valor mais elevado». O número não entra no artigo.

## 7. Fontes consultadas

Todas a 2026-12-04.
- F1. IPMA, Séries longas, série «Portugal Continental»: https://www.ipma.pt/pt/oclima/series.longas/
- F2. IPMA, Monitorização Continente: https://www.ipma.pt/pt/oclima/
- F3. IPMA, boletins mensais (lista: https://www.ipma.pt/pt/publicacoes/boletins.jsp?cmbDep=cli&cmbTema=pcl&idDep=cli&idTema=pcl). PDF abertos: 11/2020, 07/2022, 03/2023, 09/2024, 01/2025, 12/2025 e 01–10/2026, pelas ligações de `scripts/build-temperatura-portugal.py`
- F4. IPMA, boletim anual de 2025: [edição de 7/1/2026](https://www.ipma.pt/resources.www/docs/im.publicacoes/edicoes.online/20260107/bYIapfotvfBekUtpAuud/cli_20251201_20251231_pcl_aa_co_pt.pdf) e [edição de 9/11/2026](https://www.ipma.pt/resources.www/docs/im.publicacoes/edicoes.online/20261109/gUGpDBOpwsfOzIULcCAJ/cli_20251229_20261231_pcl_aa_co_pt.pdf)
- F5. IPMA, observação de superfície, valores diários: https://www.ipma.pt/pt/otempo/obs.superficie/index-map-dia-chart.jsp
- F6. IPMA, Área educativa, temperatura e humidade: https://www.ipma.pt/pt/educativa/observar.tempo/index.jsp?page=ema.temp.humid.xml
- F7. IPMA, Normais 1991-2020: https://www.ipma.pt/pt/oclima/normais.clima/1991-2020/
- F8. IPMA, Normais climatológicas, método: https://www.ipma.pt/pt/oclima/normais.clima/index.jsp
- F9. Pplware, 3/7/2026 (só para confirmar E1 no dossier; a citação está agora completa): https://pplware.sapo.pt/ciencia/onda-de-calor-por-que-motivo-os-especialistas-estao-preocupados-com-as-noites/
