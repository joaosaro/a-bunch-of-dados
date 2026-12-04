# Revisão 1: temperatura-portugal (rascunho v1)

Revisor independente (skill `editor-dados`), 2026-12-04. Revisão integral. Temas: nenhum (o dossier não indica skill de tema; não carreguei nenhuma). Data de publicação não indicada: assumo 4 de dezembro de 2026.

## 1. Veredito

**Publicar com correções. 10 correções bloqueantes.** O título e o argumento mantêm-se. Os valores principais batem com o IPMA. Os problemas estão na forma como são ditos: o que se atribui ao Pplware, um método que as fontes não descrevem, dois números ou comparações imprecisos, a base em falta em 2026 e uma garantia no Método que só vale mês a mês.

Verificação feita de novo, e não a partir do dossier: descarreguei a série PT100, as normais das estações e 89 boletins do IPMA. Os 462 valores mensais transcritos (valores e anomalias) estão nos PDF (uma anomalia de 0,00 só aparece fora da zona de resumo). Corri o gerador numa cópia fora do repositório: os 7 CSV são idênticos e o `*-data.ts` é igual a menos da formatação. `count-words.py`: **435 / 500, passa**. A 4/12/2026, o boletim mais recente na lista do IPMA é o de outubro de 2026.

### Bloqueantes

| # | Onde | Problema | Correção |
|---|---|---|---|
| B1 | Antes de V2 | O Pplware diz expressamente «**no país norte-americano**, as temperaturas noturnas estão a subir mais depressa do que as diurnas». O rascunho dá a ideia de que o diz em geral ou sobre Portugal. | «Em julho de 2026, o Pplware citava um relatório climático dos Estados Unidos: nesse país, as temperaturas noturnas sobem mais depressa do que as diurnas em quase todo o território. E acrescentava: «Em Portugal, o retrato não é muito diferente.»» |
| B2 | «Como se mede» e legenda de V1 | «cerca de 50 estações [...], **cuja média** dá o valor do continente»: o IPMA não diz que é uma média. O próprio Método diz que não se sabe como pondera. | «A série histórica usa cerca de 50 estações; as páginas que consultámos não dizem como são combinadas.» Legenda de V1: «Valor do continente, calculado pelo IPMA; não é a temperatura de um lugar.» |
| B3 | Resposta a V1 | «0,28 °C acima de julho» é duplo arredondamento (22,91 − 22,63). Sem arredondar: 22,914 − 22,626 = 0,289, ou seja, 0,29. | «cerca de 0,3 °C» |
| B4 | Resposta a V1 | «quase o dobro de dezembro»: 13,96 / 8,32 = 1,68. | «Cerca de 14 °C, contra 8 °C em dezembro» |
| B5 | Depois de V2 | «**os** dois períodos oficiais de 30 anos»: há outros. A própria página do IPMA dá 1931–1960 como uma das normais de referência da OMM e publica ainda 1971–2000 e 1981–2010 (F11). | «entre duas normais de 30 anos, 1961–1990 e 1991–2020» |
| B6 | «E 2026?» | «1,3 °C acima do normal» sem dizer qual. O leitor acabou de ler 15,6 °C e fará 17,9 − 15,6 = 2,3. A base é a normal de janeiro–outubro, 16,5 °C (N29). | «mais 1,3 °C do que o normal do mesmo período, 16,5 °C» |
| B7 | «E 2026?» | «Todos os meses ficaram acima do normal» só é verdade para a temperatura média. A máxima de janeiro (−0,5 °C) e de agosto (−0,1 °C) e a mínima de outubro (−0,3 °C) ficaram abaixo, num artigo que separa máximas de mínimas. | «Na temperatura média, os dez meses ficaram todos acima do normal» |
| B8 | Método e contador | «difere menos de 0,01 °C do que o IPMA usa nos boletins» só vale mês a mês, nos boletins mensais. No ano, o boletim anual de 2025 implica uma normal 0,03–0,06 °C mais alta (média: 15,65 contra 15,62, o que pode arredondar para 15,7 em vez dos 15,6 do contador). | Dizer as duas coisas no Método (texto na secção 6); na fonte do contador, «IPMA; cálculo próprio» |
| B9 | Imagem de abertura | Pede um abrigo «branco, de ripas» e afirma «é dentro de abrigos como este que se mede». Não está no dossier. O IPMA descreve, para os sensores das estações automáticas, um abrigo **de plástico ou de fibra de vidro**. | Legenda: «Ilustração: um abrigo meteorológico, que protege o termómetro do sol e da chuva.» Tirar «de ripas» do pedido e do texto alternativo, ou desenhar um abrigo de plástico. |
| B10 | Subtítulo | «Desde 1931–1960, as máximas subiram 1,9 °C»: falta o fim do período (2016–2025, não «até hoje») e que são médias. | «Entre 1931–1960 e 2016–2025, a média das máximas subiu 1,9 °C e a das mínimas 0,7 °C.» |

### Recomendadas (não bloqueiam)
- **R1.** «Ninguém a sentiu na pele» é absoluto e discutível (há horas a 15,6 °C). Usar «Não é a leitura de um termómetro: é o resultado de contas.»
- **R2.** «Tarde», «noite», «dias» e «noites» são atalhos para máxima e mínima diárias. O dossier não diz a que horas ocorrem. Dizê-lo uma vez; no título de V1, «a mínima fica 14 °C abaixo da máxima».
- **R3.** «no verão, da 1h à 1h» → «na hora de verão» (vai além do verão).
- **R4.** Método: dizer que o IPMA não indica se os valores dos boletins estão homogeneizados (ressalva 4 do dossier). «Confirmámos que seguem a mesma série» → «batem certo com a série nos testes que fizemos».
- **R5.** Subtítulo (e título) dão a resposta antes do GuessQuiz. Opção: «Entre 1931–1960 e 2016–2025, os dias aqueceram mais do que as noites», sem os números.
- **R6.** O título assenta em A2, mas a decisão da paragem 1 fez de A1 o achado principal. É uma escolha do editor; confirmar. «Sobretudo à tarde» é mais específico do que os dados; a alternativa «O continente aqueceu mais de dia do que de noite» é melhor.
- **R7.** Anotação da fonte «Pplware (a crença sobre as noites)» → «(sobre as noites nos Estados Unidos)».
- **R8.** Citar uma edição mais recente do guia da OMM: a usada é a preliminar de 2018 e há pelo menos a de 2024. Não verifiquei o texto novo.
- **R9.** Língua: ver secção 4 (inclui o erro de concordância «normais [...] publicados», a corrigir).

### Antes de publicar (pendentes do editor, não são do redator)
- Licença do IPMA: o boletim anual diz que a utilização gratuita exige que não vise «fins lucrativos ou ofensivos» (pendente em `estado.md`).
- Categoria: o `publication-gate.md` exige exatamente uma.
- O `publication-gate.md` exige «conclusion». O Essencial termina em «E 2026?», sem conclusão assinalada; confirmar na implementação que campo a cumpre.

## 2. Verificação de factos

Acesso a todas as fontes: 2026-12-04. Siglas das fontes na secção 7. «Rev.» = cálculo do revisor sobre os dados do IPMA.

| Nº | ID | Afirmação | Estado | Valor correto ou nota | Fonte |
|---|---|---|---|---|---|
| C1 | N22, N23 | Título: está mais quente, sobretudo à tarde | ✅ (ver R2, R6) | Máx. +1,94 / mín. +0,66; 1961–90 → 1991–2020: +0,90 / +0,40 | F1, F3; Rev. |
| C2 | N11 | Máximas de agosto rondam 30 °C | ✅ | 29,89 | F1; Rev. |
| C3 | N4 | Mínimas de janeiro abaixo de 5 °C | ✅ | 4,73 | F1; Rev. |
| C4 | N20, N21 | «Desde 1931–1960», +1,9 / +0,7 | ⚠️ | Valores certos; período incompleto (B10) | F1, F3; Rev. |
| C5 | — | Legenda: é dentro de abrigos como este (de ripas) que se mede | 🚩 | B9 | F8 |
| C6 | N2 | 15,6 °C, temperatura média de um ano normal 1991–2020 | ✅ (ver B8) | 15,615 calculado; o IPMA implica 15,65–15,66 no boletim anual de 2025 | F1, F4 |
| C7 | A1, N43 | «Ninguém a sentiu na pele» | ⚠️ | R1 | — |
| C8 | N39 | Cerca de 50 estações do IPMA | ✅ para a série até 10/2020 | O IPMA não indica o número para os boletins posteriores | F1, F2 |
| C9 | — | A média das estações dá o valor do continente | 🚩 / ❓ | B2. Procurei na página das séries, na Monitorização e nas notas dos boletins | F1, F2, F3 |
| C10 | N40 | Medição a 1,5 m | ✅ | Texto da rede atual; não descreve toda a série desde 1931 | F6 |
| C11 | N41 | A norma manda um abrigo contra sol e chuva | ✅ | 🕒 quanto à edição (R8) | F9 |
| C12 | N42 | 00–24 UTC; no verão 1h–1h | ⚠️ ligeiro | Certo na hora de verão (R3). Documentado para os boletins | F3 |
| C13 | N43 | Média = ponto a meio; média mensal das máximas diárias | ✅ | Meia soma confirmada pelo gerador nos 1078 meses (≤ 0,005); a definição escrita não foi encontrada | F1 |
| C14 | N11, N15 | Cerca de 14 °C em agosto; 8,3 °C em dezembro | ✅ | 13,96; 8,32 | F1; Rev. |
| C15 | A1 | «quase o dobro» | ⚠️ | 1,68 vezes (B4) | Rev. |
| C16 | N4, N11 | Máx. 13,4 → 29,9; mín. 4,7 → 15,9 | ✅ | Janeiro e agosto são os extremos | F1; Rev. |
| C17 | N10, N11 | 0,28 °C acima de julho | ❌ | 0,29 (B3) | F1; Rev. |
| C18 | N16 | Agosto mais quente que julho em 18 dos 30 anos | ✅ | 18, sem empates | F1; Rev. |
| C19 | N38 | Bragança 29,6 / 14,0; Faro 29,2 / 19,9 | ✅ | Normais 1991–2020 das estações | F5 |
| C20 | E1 | Pplware: as noites sobem mais depressa; frase vem de relatório sobre os EUA | ⚠️ | O Pplware limita a frase aos EUA e acrescenta «Em Portugal, o retrato não é muito diferente» (B1). Publicado a 3/7/2026 | F10 |
| C21 | N20, N21 | GuessQuiz: dias; +1,9 / +0,7 | ✅ | 19,96 → 21,90; 9,70 → 10,36 | F1, F3; Rev. |
| C22 | N25 | Máximas subiram em todos os meses, 1,2 (nov., mar.) a 2,8 (maio) | ✅ | +1,16, +1,20, +2,76 | F1, F3; Rev. |
| C23 | N26 | Mínimas subiram menos; março −0,3 | ✅ | Menos em todos os meses; março −0,30 | F1, F3; Rev. |
| C24 | ressalvas 4, 9 | Dez anos; provisórios desde 11/2020 | ✅ | — | F3 |
| C25 | N23 | «Os dois períodos oficiais»: +0,9 / +0,4 | ⚠️ | Valores certos; redação errada (B5). Máximas sobem mais do que mínimas nos 12 meses | F1; Rev. |
| C26 | — | Os dados mostram quanto, não porquê | ✅ (limite do dossier) | Ver secção 3 | — |
| C27 | N29 | Jan.–out. 2026: 17,9; a mais alta desde 1931 | ✅ | 17,87; seguintes: 2025 (17,55), 2023 (17,53) | F1, F3; Rev. |
| C28 | N29 | 1,3 °C acima do normal | ⚠️ | Falta a base: 16,53 (B6) | Rev. |
| C29 | N45 | Todos os meses acima do normal | ⚠️ | Só na média (B7) | F3; Rev. |
| C30 | ressalva 8 | Provisórios; faltam novembro e dezembro | ✅ | Boletim de novembro ainda não listado | F7 |
| C31 | N39 | Método: «estações tratadas, validadas e homogeneizadas (nas palavras do IPMA)» | ⚠️ ligeiro | O IPMA diz que foram as **séries** das estações | F1 |
| C32 | N18, ressalva 3 | Normal usada desde 2025; difere < 0,01 °C | ⚠️ | «Desde 2025» ✅; diferença só mensal (B8) | F3, F4 |
| C33 | ressalva 12 | Normais de estação com falhas preenchidas por modelo | ✅ | Modelo WRF; também homogeneizadas. A página não está na lista de fontes | F11 |
| C34 | — | Separadores: 21,08 / 15,62 / 10,15; 19 estações; 2016–2025 | ✅ | CSV reproduzidos | F1, F5 |
| C35 | — | Fontes: ligações e datas | ✅ | As ligações descarregadas respondem; falta a das normais (método) | F1–F11 |

## 3. Rigor

1. **Causalidade:** nenhuma afirmada. «Os dados mostram quanto aqueceu, não porquê» pode ler-se como «não se sabe porquê». Sugestão: «Estes números mostram quanto aqueceu, não porquê.»
2. **Janela de comparação:** não vejo escolha a dedo que mude a resposta nos períodos usados. Testei 1951–1980, 1961–1990, 1971–2000, 1981–2010 e várias décadas contra 2016–2025: as máximas sobem sempre mais. Há uma exceção a conhecer: nas **tendências** de 1971–2000 e 1976–2000 as mínimas subiram ligeiramente mais depressa (0,54 contra 0,51 e 0,43 contra 0,39 °C por década; cálculo meu, fora do dossier). O artigo é verdadeiro porque nomeia os períodos; não generalizar para «sempre» nem «em qualquer período». Vale uma ressalva no dossier.
3. **10 contra 30 anos:** bem assinalado e acompanhado da comparação normal contra normal.
4. **Homogeneidade:** 2016–2025 e 2026 juntam a série homogeneizada a boletins cujo tratamento o IPMA não descreve (R4).
5. **Continente contra lugar:** o fio B está certo. «Num agosto normal» deixa claro que são normais e não um agosto concreto.
6. **Equívoco E1:** prova fraca de que é uma crença comum (uma peça, sobre os EUA, com extrapolação vaga para Portugal). Usá-lo como pergunta, sem lhe chamar mito.
7. **Estrutura:** o subtítulo antecipa a resposta do GuessQuiz (R5). A Essencial leva A2 e A3 além de A1, por decisão do editor.

## 4. Revisão linguística

**Ortografia / AO90:** sem erros.

**Brasileirismos:** nenhum.

**Números e unidades:** vírgula decimal e «°C» coerentes. Ver B3.

**Gramática e clareza:**
- Método: «normais das estações publicados pelo IPMA» → «**publicadas**».
- Método: «**O normal.**» → «**A normal.**» (é «a normal climatológica»; o texto mistura os dois géneros). «acima do normal», no corrido, pode ficar.
- «Começa em cerca de 50 estações»: fica sem sujeito depois do intertítulo.
- «O continente, porém, não mora em lado nenhum» → «Mas ninguém mora na média do continente.»
- «A última década tem só dez anos» é redundante → «Dez anos são pouco».
- Método: «Tudo vem do IPMA» → «Os números vêm do IPMA» (há também OMM e Pplware).

## 5. Legibilidade (as mudanças que mais valem)

1. «1,3 °C acima do normal» → «mais 1,3 °C do que o normal do mesmo período, 16,5 °C».
2. «Começa em cerca de 50 estações [...], cuja média dá o valor do continente» → «O valor do continente é calculado pelo IPMA. A série histórica usa cerca de 50 estações».
3. (nada) → «Quando falamos em «tarde» e «noite», referimo-nos à máxima e à mínima.»
4. «O continente, porém, não mora em lado nenhum» → «Mas ninguém mora na média do continente.»
5. «A média das máximas vai de [...]; a das mínimas, de [...]» tem quatro números numa frase. Pode ficar se o espaço apertar; o gráfico e a tabela já os mostram.

## 6. Texto revisto

Corpo do Essencial contado com `count-words.py`: **484 / 500** (sem as notas de editor). Sobram 16 palavras.

### Título
Portugal continental está mais quente, sobretudo à tarde
(Alternativa recomendada: «O continente aqueceu mais de dia do que de noite».)

### Subtítulo
Num ano normal, a média das máximas de agosto ronda os 30 °C e a das mínimas de janeiro fica abaixo dos 5 °C. Entre 1931–1960 e 2016–2025, a média das máximas subiu 1,9 °C e a das mínimas 0,7 °C. Explicamos como se mede. **[EDITOR: período completo.]**

- Categoria: pendente · Período dos dados: 1931 – outubro de 2026 · Data: (data de publicação)
- Assinatura: versão 3.0 do fluxo · edição de João Saro

### Imagem de abertura
- Pedido: um abrigo meteorológico sobre relva, ao fim da tarde, com a sombra comprida; sem números. Respeitar a zona segura das capas.
- Texto alternativo: Ilustração de um abrigo meteorológico sobre relva.
- Legenda: Ilustração: um abrigo meteorológico, que protege o termómetro do sol e da chuva. **[EDITOR: saiu a afirmação sobre abrigos «como este».]**

### Corpo (Essencial)

Quanto calor faz numa tarde de agosto em Portugal continental? E numa noite de janeiro? Faz mais calor do que
antigamente? Primeiro, de onde vêm os números.

[HeroCounter: `value` 15,6 (°C), de `annualNormal.tmed`. Linha por baixo: «a temperatura média de um ano normal no
continente (1991–2020)». Fonte: IPMA; cálculo próprio; consultado a 4 de dezembro de 2026. (N2)]

**15,6 °C** é a temperatura média de um ano normal no continente, ou seja, a média de 1991 a 2020 [N2]. Não é a leitura
de um termómetro: é o resultado de contas.

#### Como se mede

O valor do continente é calculado pelo Instituto Português do Mar e da Atmosfera (IPMA). A série histórica usa cerca de
50 estações [N39]; as páginas que consultámos não dizem como são combinadas. Nas estações, a temperatura do ar é medida
a 1,5 metros do chão [N40]. A norma internacional manda pôr o termómetro num abrigo que o protege do sol e da chuva
[N41].

De cada dia, das 0 às 24 horas UTC (na hora de verão, da 1h à 1h em Portugal continental), guarda-se a máxima e a
mínima [N42]. A média das máximas de um mês é a média dessas máximas diárias; o mesmo para as mínimas. A «temperatura
média» é o ponto a meio entre as duas [N43]. Quando falamos em «tarde» e «noite», referimo-nos à máxima e à mínima.

#### Quanto arrefece de noite?

Num ano normal, quantos graus achas que separam, em agosto, a tarde da noite?

[V1: como no rascunho. Título: «Em agosto, a mínima fica 14 °C abaixo da máxima; em dezembro, 8 °C». Legenda: «Valor do
continente, calculado pelo IPMA; não é a temperatura de um lugar.» **[EDITOR: a legenda deixa de dizer «média de cerca
de 50 estações».]**]

Cerca de 14 °C, contra 8 °C em dezembro [N11, N15]. **[EDITOR: saiu «quase o dobro».]** A média das máximas vai de
13,4 °C em janeiro a 29,9 °C em agosto; a das mínimas, de 4,7 °C a 15,9 °C [N4, N11]. Agosto é o mês mais quente, mas
por pouco: fica cerca de 0,3 °C acima de julho na temperatura média **[EDITOR: era 0,28]** e foi mais quente do que
julho em 18 dos 30 anos [N10, N11, N16].

Mas ninguém mora na média do continente. Num agosto normal, as tardes de Bragança e de Faro quase empatam (29,6 °C e
29,2 °C de média das máximas), mas as noites não: 14,0 °C contra 19,9 °C [N38].

#### Aqueceram mais os dias ou as noites?

Em julho de 2026, o Pplware citava um relatório climático dos Estados Unidos: nesse país, as temperaturas noturnas sobem
mais depressa do que as diurnas em quase todo o território. E acrescentava: «Em Portugal, o retrato não é muito
diferente.» [E1] **[EDITOR: a frase do Pplware refere-se aos EUA; ver Correções ao dossier.]**

[Q1: como no rascunho.]

[V2: como no rascunho. Na vista 2, o eixo tem de mostrar o valor negativo de fevereiro nas mínimas (−0,5 °C).]

Entre 1931–1960 e a última década, 2016–2025, a média das máximas subiu 1,9 °C e a das mínimas 0,7 °C [N20, N21]. As
máximas subiram em todos os meses, entre 1,2 °C (novembro e março) e 2,8 °C (maio) [N25]. As mínimas subiram menos e,
em março, até desceram 0,3 °C [N26].

Dez anos são pouco, e há valores provisórios desde novembro de 2020. Mas entre duas normais de 30 anos, 1961–1990 e
1991–2020, o padrão repete-se: +0,9 °C nas máximas, +0,4 °C nas mínimas [N23]. **[EDITOR: saiu «os dois períodos
oficiais».]** Estes números mostram quanto aqueceu, não porquê.

#### E 2026?

De janeiro a outubro de 2026, a temperatura média foi 17,9 °C, a mais alta desde 1931 nesses dez meses. São mais 1,3 °C
do que o normal do mesmo período, 16,5 °C [N29]. **[EDITOR: base da comparação acrescentada.]** Na temperatura média,
os dez meses ficaram todos acima do normal [N45]. **[EDITOR: não vale para todas as máximas e mínimas.]** São valores
provisórios, e faltam novembro e dezembro.


### Fontes
- IPMA, Séries longas, série «Portugal Continental»: https://www.ipma.pt/pt/oclima/series.longas/ (consultado a 4 de dezembro de 2026)
- IPMA, Boletins climatológicos mensais, novembro de 2020 a outubro de 2026, e boletim anual de 2025: https://www.ipma.pt/pt/publicacoes/boletins.jsp?cmbDep=cli&cmbTema=pcl&idDep=cli&idTema=pcl (consultado a 4 de dezembro de 2026)
- IPMA, Normais climatológicas 1991-2020 (Bragança e Faro): https://www.ipma.pt/pt/oclima/normais.clima/1991-2020/ ; método: https://www.ipma.pt/pt/oclima/normais.clima/index.jsp (consultado a 4 de dezembro de 2026)
- IPMA, Observação de superfície, valores diários (altura de medição): https://www.ipma.pt/pt/otempo/obs.superficie/index-map-dia-chart.jsp (consultado a 4 de dezembro de 2026)
- Organização Meteorológica Mundial, Guide to Instruments and Methods of Observation (WMO-No. 8), vol. I, cap. 2, edição preliminar de 2018: https://old.wmo.int/extranet/pages/prog/www/IMOP/publications/CIMO-Guide/Prelim_2018_ed/8_I_2_en_MR_clean.pdf (consultado a 4 de dezembro de 2026)
- Pplware, 3 de julho de 2026 (sobre as noites nos Estados Unidos): https://pplware.sapo.pt/ciencia/onda-de-calor-por-que-motivo-os-especialistas-estao-preocupados-com-as-noites/

### Separador Dados
Sem alterações ao rascunho. Na vista 1961–1990 → 1991–2020 e na tabela 2, calcular as diferenças a partir dos dados do módulo, mostradas com uma casa decimal.

### Separador Método
**Fontes.** Os números vêm do IPMA. Até outubro de 2020, da série mensal «Portugal Continental», feita com dados de cerca de 50 estações, cujas séries o IPMA diz ter tratado, validado e homogeneizado. Depois, do valor do continente em cada boletim climatológico mensal, até outubro de 2026: valores provisórios, transcritos dos PDF. Batem certo com a série nos testes que fizemos, mas o IPMA não diz se estão homogeneizados. Não sabemos como o IPMA pondera as estações.

**A normal.** É a média de 1991 a 2020, o período que o IPMA usa desde 2025. Calculámo-la a partir da série. Mês a mês, difere menos de 0,01 °C da que o IPMA usa nos boletins mensais. No valor do ano, o boletim anual de 2025 implica uma normal 0,03 a 0,06 °C mais alta (na temperatura média, cerca de 15,65 °C, contra os nossos 15,62 °C). A temperatura média é a meia soma das médias das máximas e das mínimas. **[EDITOR: limite da concordância com o IPMA.]**

**Comparações.** Comparamos médias de períodos; não calculamos tendências. Como 2016–2025 tem só 10 anos, mostramos também 1961–1990 contra 1991–2020. 2026 só se compara com os mesmos dez meses dos outros anos. Bragança e Faro: normais das estações publicadas pelo IPMA, com falhas preenchidas por um modelo.

**O que não dizemos.** Os dados mostram quanto aqueceu, não porquê. Extremos diários e ondas de calor ficam de fora.

Código: `scripts/build-temperatura-portugal.py`. Fontes consultadas a 4 de dezembro de 2026.

O mapa de números precisa de acompanhar B3 («cerca de 0,3»; N10/N11 sem arredondamento intermédio), B4, B6 (16,5; N29) e B8 (N19).

## Correções ao dossier (para o analista)

1. **E1, citação truncada (grave).** O Pplware escreve «A Fifth National Climate Assessment dos Estados Unidos nota que, **no país norte-americano**, as temperaturas noturnas estão a subir mais depressa do que as diurnas em quase todo o território». O dossier cortou «no país norte-americano» e diz que a frase surge «sem ressalva ao leitor português». É falso. A frase seguinte da peça é «Em Portugal, o retrato não é muito diferente», apoiada em dias de onda de calor. Reescrever a prova e a nota; rever a ressalva 15.
2. **N10/N11, A1:** agosto − julho = 0,29 (não 0,28), calculado sem arredondar.
3. **A1:** «quase duplica» → 1,68 vezes.
4. **A1 e restrição de V1:** «médias de cerca de 50 estações» não está nas fontes e contradiz o limite (3) da secção 3. Trocar por «valor do continente calculado pelo IPMA com cerca de 50 estações».
5. **A2:** «as duas normais oficiais mais recentes (1961–1990 e 1991–2020)» está errado: 1981–2010 é mais recente que 1961–1990. São duas normais de 30 anos consecutivas e sem sobreposição, não «as mais recentes» (F11).
6. **Abrigo (resolve o pendente de `estado.md`):** o IPMA confirma que, nas estações automáticas, os sensores de temperatura são protegidos do sol e da chuva por «um abrigo de plástico ou de fibra de vidro» ([Área educativa](https://www.ipma.pt/pt/educativa/observar.tempo/index.jsp?page=ema.temp.humid.xml), consultado a 4/12/2026). Acrescentar como número novo; só depois o redator o pode atribuir ao IPMA. Não prova como se media em 1931.
7. **N41:** edição preliminar de 2018 desatualizada.
8. **Ressalva a acrescentar:** a ordem máximas/mínimas inverte-se ligeiramente nas tendências de 1971–2000 e 1976–2000 (secção 3, ponto 2).

## 7. Fontes consultadas

Todas a 2026-12-04.
- F1. IPMA, Séries longas, PT100 (atualizada a 2021-09-16): https://www.ipma.pt/pt/oclima/series.longas/
- F2. IPMA, Monitorização Continente: https://www.ipma.pt/pt/oclima/
- F3. IPMA, boletins mensais 01/2020–10/2026 (82 PDF; ligações em `scripts/build-temperatura-portugal.py`), por exemplo [agosto de 2025](https://www.ipma.pt/resources.www/docs/im.publicacoes/edicoes.online/20250918/ZcafqRKykNSKqDFJmsEK/cli_20250801_20250831_pcl_mm_co_pt.pdf), [setembro de 2026](https://www.ipma.pt/resources.www/docs/im.publicacoes/edicoes.online/20261109/OxJVncgVJFPbfTRovZeP/cli_20260901_20270930_pcl_mm_co_pt.pdf) e [outubro de 2026](https://www.ipma.pt/resources.www/docs/im.publicacoes/edicoes.online/20261116/yENqanrsEpRbOaTQhmUa/cli_20261001_20261031_pcl_mm_co_pt.pdf)
- F4. IPMA, boletins anuais 2020–2025 (7 PDF), em especial [2025, edição de 9/11/2026](https://www.ipma.pt/resources.www/docs/im.publicacoes/edicoes.online/20261109/gUGpDBOpwsfOzIULcCAJ/cli_20251229_20261231_pcl_aa_co_pt.pdf)
- F5. IPMA, Normais 1991-2020: https://www.ipma.pt/pt/oclima/normais.clima/1991-2020/
- F6. IPMA, Observação de superfície, valores diários: https://www.ipma.pt/pt/otempo/obs.superficie/index-map-dia-chart.jsp
- F7. IPMA, lista de boletins: https://www.ipma.pt/pt/publicacoes/boletins.jsp?cmbDep=cli&cmbTema=pcl&idDep=cli&idTema=pcl
- F8. IPMA, Área educativa, temperatura e humidade: https://www.ipma.pt/pt/educativa/observar.tempo/index.jsp?page=ema.temp.humid.xml
- F9. OMM, WMO-No. 8, vol. I, cap. 2 (preliminar 2018): https://old.wmo.int/extranet/pages/prog/www/IMOP/publications/CIMO-Guide/Prelim_2018_ed/8_I_2_en_MR_clean.pdf
- F10. Pplware, 3/7/2026: https://pplware.sapo.pt/ciencia/onda-de-calor-por-que-motivo-os-especialistas-estao-preocupados-com-as-noites/
- F11. IPMA, Normais climatológicas, método: https://www.ipma.pt/pt/oclima/normais.clima/index.jsp

Não verifiquei: números do dossier que não entram no artigo (N17, N30, N32–N37, N44, E2), salvo os que o gerador recalcula; a tese da ULisboa; o texto das edições recentes do guia da OMM.
