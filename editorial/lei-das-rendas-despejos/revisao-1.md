# Revisão 1: lei-das-rendas-despejos (parte 2)

Etapa 3, revisão independente de `rascunho.md` v1 (título atualizado pelo editor a 2026-11-23: «Despejar não é rápido nem impossível. Quanto tempo demora, afinal?»), contra `dossier.md` e `mapa-numeros.md`. Data da revisão: 2026-11-23.

Como conferi: (a) rascunho vs dossier, número a número; (b) dossier vs CSV e script (`duracao-percentis-escaloes-2007-2025.csv`, `balcao-despejo-*.csv`, `acoes-despejo-*.csv`, `procedimento-despejo-fase-judicial-2013-2025.csv`, `scripts/build-lei-das-rendas-despejos.py`); (c) dossier vs fontes primárias que consegui abrir: relatório DGAJ de junho de 2018 (PDF, tabelas lidas como imagem, pp. 4–13), DN de 29/09/2026, DN de 26/02/2024, DN de 13/11/2024, CNN Portugal de 12/05/2026, ComparaJá de 04/11/2026. Não consegui abrir: idealista (403), Expresso (não consultado), Público/Jornal de Negócios, INE/PORDATA/DGPJ (dados abertos só pelo CSV do repositório, sem refazer o descarregamento).

## 1. Veredito: **Publicar com correções**

O artigo está sólido na arquitetura (pergunta antes da resposta, distinção clara entre percursos, limitações dentro do texto, personagens declaradas fictícias) e os números do rascunho batem com o dossier e, onde o consegui verificar, com as fontes. O título novo já não arredonda nada e está bem.

Os problemas estão na **forma como se fala de medianas, de interpolação e de causa**, que é exatamente onde o artigo promete rigor. Há **5 correções bloqueantes**: (B1) o subtítulo faz crer que a mediana dos dois tempos fica abaixo da média; (B2) «a pandemia esticou a cauda» é uma atribuição causal que o próprio texto desmente a seguir; (B3) «quase metade dos de 2015» não é o que os números dizem (2 530 é 55% de 4 589); (B4) o diagnóstico do método de interpolação («0,3 a 1,0 meses acima») não corresponde aos CSV, e os percentis são citados com mais precisão do que os escalões permitem; (B5) «o balcão é mais rápido do que o tribunal» contradiz a frase anterior do artigo e a própria comparação da DGAJ, e a divergência entre as duas séries oficiais de duração em tribunal só está no Método.

Nenhuma correção muda a tese (nem rápido, nem impossível; só há médias; os dois tempos não são comparáveis), mas B1 e B4 mudam o que o leitor leva do bloco de medianas.

## Correções bloqueantes

| # | Onde | Problema | Categoria |
|---|---|---|---|
| B1 | Subtítulo; «Em resumo», 2.º ponto | «São médias: ninguém publica a mediana destes dois tempos. Onde a conseguimos calcular, metade dos processos acaba bem antes da média.» A frase seguinte à dos «dois tempos» lê-se como aplicável a eles; mas a mediana calculada é só da fase judicial das oposições (7% a 8% dos pedidos em 2014–2017; N10). Além disso, não é verdade em geral nos números do próprio artigo: no BAS 2025 a mediana interpolada (2,0) fica **acima** da média oficial (1,7) e nas autorizações (1,6 vs 0,9) também; em 2014 a diferença é de 0,5 meses (2,1 vs 2,6), não «bem antes». | **rascunho** (leitura enganadora) + **língua/legibilidade** |
| B2 | §2, «A pandemia esticou a cauda.»; «Em resumo», 2.º ponto («uma cauda longa, que a pandemia esticou») | Atribuição causal sem prova, e a frase seguinte («Os dados mostram a coincidência; não medem o efeito») contradiz-a. A origem está no **dossier** (achado A4: «A pandemia esticou a cauda»; ressalva «Pandemia»: «Os efeitos veem-se nos dados»). Há ainda um problema de leitura: a estatística é dos processos *findos* no ano; em 2020 entraram 130 (contra 289) e findaram 106 a 122, e com despejos suspensos só acabam os processos mais antigos, o que alonga a duração dos findos sem que o tempo de um caso típico tenha mudado. O dado correto é: «em 2020 e 2021 a média e a cauda dos processos findos foram maiores; coincide com a pandemia e com as suspensões; os dados não medem o efeito». | **dossier** (A4 e ressalva «Pandemia») + **rascunho** |
| B3 | Subtítulo; Q2 (resposta «Quase metade»); título de V4 já está bem | 2 530 é **55%** de 4 589, não «quase metade». É menos 45%. «Quase metade dos de 2015» lê-se como 45–49%. A opção «Quase metade» do quiz também é ambígua (quase metade *do total* ou menos quase metade?). Corrigir para «45% menos do que em 2015» ou «pouco mais de metade dos de 2015». Nota adicional: 2015 é o máximo da série de 2014–2017 e tem 45% de pedidos recusados; convém dizer que é o pico. | **rascunho** / **língua** |
| B4 | V2 (legenda e descrições); §2 («2,1», «3,1», «20 meses»); Método («como calculámos» e «conferência»); N41 | (i) **A conferência não é o que o texto diz.** O texto e o dossier dizem que a média pelos pontos médios fica «0,3 a 1,0 meses acima da oficial». No CSV (`media_dos_escaloes_meses` menos `media_oficial_meses`) a diferença vai de **−2,2** (ações comuns 2014) a **+1,7** (ações comuns 2022); só para a fase judicial do BNA, de +0,2 a **+1,6** (2020: 8,2 vs 6,6, 24% acima). Os três exemplos citados foram escolhidos dentro da gama; a gama verdadeira é maior e muda de sinal. Os valores negativos são o efeito do último escalão aberto (conta-se 96 meses). (ii) **Precisão a mais.** Escalões de largura 12 e 36 meses não suportam «20,3» nem «3,1». O p90 de 2021 (20,3) e o de 2025 (13,9) caem no escalão «1 a 2 anos» (12–24 meses); com 22 e 26 processos nesse escalão, o valor verdadeiro pode estar em qualquer ponto entre 12 e 24. «O percentil 90 chegou aos 20 meses» e «nove em cada dez em menos de 6 a 14 meses» passam a ideia de que se mediu. (iii) O diagnóstico «concentram-se no início dos escalões» vem da média, que é sobretudo sensível à cauda; não valida a mediana. O melhor teste é o do BAS autorizações: 96% em ≤3 meses e média oficial 0,9, mas mediana interpolada 1,6 (quase o dobro do que a média sugere). Para os anos do BNA, a mediana de «2 a 3 meses» pode estar sobrestimada de forma semelhante. Correção: dizer a gama real da conferência (−2 a +2 meses, com a nota do último escalão), trocar as medianas e percentis por **afirmações que não dependem da interpolação** (ver recomendação R1) e escrever o p50/p90 como «entre X e Y» quando caem num escalão largo. | **dossier** (N41 e ressalva «Método dos percentis») + **rascunho** (V2, §2, Método) |
| B5 | §1, «O balcão é mais rápido do que o tribunal, mas não é rápido [E1]»; §3 e caixa (falta a divergência entre séries) | (i) A frase contradiz a anterior («Os dois números não se somam nem se comparam a direito»). (ii) A única comparação *like for like* que existe é a da DGAJ (relatório de 2018, p. 11–13, mesma extração do IGFEJ, até ao título/decisão): balcão 7,0 meses em 2016 e 6,25 em 2017; tribunal 7,23 e 8,36. A DGAJ diz que o balcão é «inferior», mas a diferença é de 0,2 e 2,1 meses, e a própria DGAJ avisa que não identificou os casos com contestação nos tribunais. Só contra a série PORDATA (12 e 10 meses) o balcão parece claramente mais rápido. (iii) A divergência entre as duas séries oficiais de duração em tribunal (PORDATA 17, 17, 12, 10 vs DGAJ 10,0, 8,4, 7,2, 8,4 em 2011, 2012, 2016, 2017) está só no Método. O editor decidiu que as limitações devem estar no artigo: a série V3 (21 meses em 2008 para 8 em 2019) depende da escolha da série, e o leitor não é avisado. (iv) §3 só avisa que 2014 deve ser lido com cuidado; a DGAJ excluiu **2014 e 2015** por causa do Citius. Correção: reescrever a frase (ver §6 abaixo), acrescentar em §3 uma frase sobre a outra série e estender o aviso a 2014–2015. | **dossier** (E1, ressalva «Duas medidas de duração») + **rascunho** |

## 2. Verificação de factos

Legenda: ✅ verificado na fonte primária ou no CSV; ✅c = confere com o CSV/script mas a fonte primária não foi aberta (imprensa não lida, ou dados abertos não refeitos); ⚠️ impreciso; 🔀 diverge do dossier; 🚩 fora do dossier; ❓ não verificável.

| Nº | ID | Afirmação do rascunho | Estado | Nota | Fonte |
|---|---|---|---|---|---|
| C1 | N32 | 293 dias, do pedido ao fim; ≈ 9,6 meses | ✅ (⚠️ no uso) | DN: «duração média entre a entrada do pedido de despejo no BAS e o Termo de Desocupação do Locado» ou «outro motivo de extinção». O DN não diz que anos cobre nem se inclui recusas (o rascunho di-lo bem). O DN fala em BAS; o dossier/CSV dizem «2013 a 17/07/2026». Ver R3 (uso no Joaquim). 293/30,4 = 9,6 ✓ | DN 29/09/2026 |
| C2 | N33 | 292 dias, «levantamento do balcão citado pelo Expresso» | ⚠️ | A fonte é a ComparaJá (04/11/2026), que cita o Expresso de 30/10/2026; nenhum dos dois foi lido pelo dossier. Definição diferente («até à desocupação da casa», sem «outro motivo de extinção»). 292 vs 293 sugere os mesmos dados do IGFEJ/BAS; não é confirmação independente. Ver R4 | ComparaJá 04/11/2026 |
| C3 | N34 | Tribunal: 12 meses (2025); 11 (2021–2024); 8 (2019); 12 (2016); 21 (2008); 16–19 (anos 90); 10 (2020); 18 (2014) | ✅c | CSV bate; 2025 vem do MJ via CNN («tempo médio entre o início e o termo do processo»). PORDATA em meses inteiros: 11→12 pode ser arredondamento, mais mudança de fonte. A comparação com `pendentes/entradas` dá ordem de grandeza coerente (2023: 10,6; 2024: 11,3; 2025: 12,6 meses; conta minha, não para o texto) | CNN 12/05/2026; PORDATA |
| C4 | N35 | DGPJ mede da entrada à decisão final, sem execução | ✅c | Nota metodológica DGPJ/INE (F24), via dossier. A CNN não diz que o 12 de 2025 usa a mesma definição; é suposição razoável, convém dizê-lo no Método | F24 |
| C5 | N31 | Balcão 2014–2017: 2,7–4,0 sem oposição; 6,9–10,6 com oposição | ✅ | Tabela da p. 11: sem oposição 3,57 · 3,95 · 3,41 · 2,70; com oposição 6,85 · 7,88 · 10,59 · 9,8; global 5,21–7,00. É «entrada do requerimento até à emissão do título» | DGAJ 2018, p. 11 |
| C6 | N9 | Recusados «de vez» 34%–45% (2014–2017) | ✅ | Tabela p. 6: coluna «Recusados Definitivamente» 1 407 · 2 082 · 1 697 · 1 482 sobre 4 166 · 4 589 · 4 361 · 4 051. O texto da página fala em «primeira e segunda recusa», pelo que o mesmo pedido pode contar duas vezes; ver R6 | DGAJ 2018, p. 6 |
| C7 | N1, N10, N11 | Pedidos 2014–2017; oposições 7%–8%; títulos 41%–45% | ✅ | Pedidos e recusas p. 6; títulos p. 11 (1 868 · 1 860 · 1 931 · 1 677). Oposições (p. 8): não abri a página; ✅c | DGAJ 2018 |
| C8 | N15 | O balcão não sabe quantas casas foram entregues | ✅ | p. 11: «o BNA não dispõe destes elementos de forma estruturada» e agentes de execução «não efetuam a respetiva comunicação». DN 2026 repete o aviso da DGAJ | DGAJ 2018, p. 11; DN 29/09/2026 |
| C9 | E1 | «célere e eficaz» (DGAJ) | ✅ | Relatório p. 2, a resumir a Lei 31/2012 | DGAJ 2018 |
| C10 | N17 | Falta de pagamento 94% (2014); oposição à renovação 1,7% | ✅ | p. 13: 90,67% (n.º 3) + 3,39% (n.º 4) = 94,06%; oposição pelo senhorio 1,68% | DGAJ 2018, p. 13 |
| C11 | N18 | 2025: falta de pagamento 64%; oposição 26% | ✅ | DN 29/09/2026: ≥3 meses 1 482 + atrasos >8 dias mais de 4 vezes 143 = 1 625 = 64,2% de 2 530; oposição 666 = 26,3%. **Nota:** só os atrasos ≥3 meses são 58,6%; o 64% soma dois fundamentos. A legenda de V6 di-lo | DN 29/09/2026 |
| C12 | N18 (2023) | V6 usa 2023 com 67,7% «falta de pagamento» | ⚠️ | DN 13/11/2024 dá «resolução por incumprimento do contrato» (1 809), categoria mais larga que «falta de pagamento». Não é a mesma medida de 2024–2025. Ver D5 | DN 13/11/2024 |
| C13 | N5, N6, N13 | 2024: 2 478 pedidos; 2025: 2 530 (+2,1%); desocupações 1 013 e 1 393 (+37,5%) | ✅ | DN 29/09/2026. 1 393/1 013 − 1 = +37,5% ✓ | DN 29/09/2026 |
| C14 | N42 | −45% vs 2015; −18% a −22% vs 2019; +2,1% vs 2024 | ✅ | 2 530/4 589 − 1 = −44,9%; vs 3 229: −21,6%; vs 3 090: −18,1% | CSV, conta |
| C15 | N43 | Desocupações 2025 28% abaixo dos títulos de 2016 | ✅ (medida diferente) | 1 393/1 931 − 1 = −27,9%. O artigo já avisa | CSV |
| C16 | N20, N44 | 8 000 antes de 2007; ≈2 350 em 2025; 3,5 vezes | ✅c | CSV: 1994–2006 entre 7 384 e 8 912; 2025: 2 342–2 354. Atravessa a quebra de 2007 (8 197 → 5 134 num ano) | DGPJ (CSV) |
| C17 | N22 | Pendentes 2 306 (2022) → 2 670 (2025), +16%; findas MJ 2 439; entradas 2 548 | ✅ | CNN 12/05/2026 confirma 2 670/2 561/2 452/2 306/2 367, 2 548 e 2 439. «Sobem sem parar» só desde 2022: de 2021 (2 367) a 2022 desceram | CNN 12/05/2026 |
| C18 | N21 | Tribunais: «outro motivo» 17% (2007) → 33% (2025) | ✅c | CSV: 17,0%, 18,5% (2019), 33,4% (2025); a subida concentra-se depois de 2019 | CSV |
| C19 | N27/N50 | 2020: 130 entradas vs 289 (2019); média 6,6 | ✅ | `procedimento-despejo-fase-judicial-2013-2025.csv` | CSV |
| C20 | N37 | 2021: p50 3,1; média 7,1; 21% > 1 ano; p90 20,3. 2019: 2,1; 3,2; 4% | ✅c, mas ver B4 | Valores = CSV. 7,1/3,1 = 2,3 («mais do dobro») ✓. n = 144 (2021) e 290 (2019) | CSV |
| C21 | N38, N39 | BAS 2025: p50 2,0, p90 5,0; autorizações 96% ≤3 meses | ✅c, ver B4 | p90 5,0 cai no escalão 3–6 (96,8% ≤ 6 meses). «96% ≤ 3 meses» (95,7) não depende da interpolação | CSV |
| C22 | N40 | Ações comuns 2025: p50 8,4; média 13,1; 37% > 1 ano; 16% > 2 anos | ✅c | n = 57 238. «Dois terços da média» 8,4/13,1 = 0,64 ✓ | CSV |
| C23 | N28/N30 | 922 810 casas; 2,7 · 1,5 · 1,7 por 1000 | ✅ | 2 530/922 810 = 2,74; 1 393 → 1,51; 1 538 → 1,67 | CSV, conta |
| C24 | N47 | ALP: «três, quatro e cinco anos» (DN 2024); «dois ou três anos» (CNN 2026) | ✅ (⚠️ contexto) | DN 26/02/2024: Diana Ralha, «não confiam nestes processos, que demoram três, quatro e cinco anos»; o DN não diz «em tribunal» nessa frase (o contexto sugere-o). CNN: senhorios falam em «dois ou três anos»; a CNN nota que os dados do MJ mostram período mais curto | DN 26/02/2024; CNN |
| C25 | E3 | idealista 2026 «disparam mais de 40%» | ✅c | Só pelo excerto do motor de pesquisa (403). O «+44%» é de títulos 2025 vs 2024 (CSV, `titulos_alternativo`) | idealista (não lido) |
| C26 | N16 | DN «3 mil despejos por ano», soma registos | ✅ | DN: «38.834 despejos, numa média anual de pouco mais de três mil», desde janeiro de 2013 a 17/07/2026; com o aviso da DGAJ de que a comunicação «nem sempre é efetuada». «Pode contar o mesmo caso duas vezes» é inferência do dossier, não do DN | DN 29/09/2026 |
| C27 | N48/N49 | Lei 31/2012; BAS em 16/02/2024; Lei 56/2023; acordo PSD–Chega; PL 103/XVII | ✅c / herdado | Datas das leis do CSV de leis; acordo e proposta vêm da parte 1 (F23), não reverificados nesta revisão | parte 1 |
| C28 | 🚩 | Caixa: «há despejos sem contrato escrito que não passam por nenhum destes números» | 🚩 | O DN 26/02/2024 dá à associação de inquilinos «mercado ilegal», «falta de contratos» e «estas situações não entram nestas contas» (A. Machado). «Sem contrato escrito» e «despejos» vão um passo além; a nota [EDITOR] do rascunho já o prevê. Usar a versão curta proposta | DN 26/02/2024 |
| C29 | — | Nota sobre «os 3 a 5 anos» e Renascença | ✅ | F17 corretamente fora | — |
| C30 | N36/N26 | DGAJ 8,4 meses em 2017 vs PORDATA 10 | ✅ | pp. 12: 7,23 (2016), 8,36 (2017), 9,98 (2011), 8,37 (2012), «não foram considerados 2014 e 2015» | DGAJ 2018, p. 12 |

Contas e números de ligação sem observações: 2 530 vs 2 562, 3 229 vs 3 090, 1 244 vs 1 228, +14,7% vs +17%, 2 439 vs 2 342–2 354 (+4,1%), 1,4 milhões (secundária, não usado), 38 834 = 21 459 + 17 375.

### Correções ao dossier

1. **N41 / ressalva «Método dos percentis».** A conferência «+0,3 a +1,0 meses» não resume o CSV: a gama é −2,2 a +1,7 (todas as espécies/anos) e +0,2 a +1,6 só para a fase judicial do BNA. Reescrever com a gama completa e a explicação do último escalão aberto (96 meses).
2. **A4 e ressalva «Pandemia».** «A pandemia esticou a cauda» / «Os efeitos veem-se nos dados»: trocar por «em 2020–2021 a média e a cauda dos findos foram maiores; coincide com a pandemia; os dados não isolam o efeito». Acrescentar o efeito de composição (só findam os mais antigos quando há suspensão e poucas entradas).
3. **E1, veredito e nota.** «O balcão é mais rápido do que o tribunal» só vale contra a série PORDATA. Com a comparação da própria DGAJ (mesma extração, 2016–2017) a diferença é de 0,2 a 2,1 meses. Acrescentar esta comparação ao dossier (N36 já tem os números; falta emparelhar com N31) e rever o veredito «Incompleto» para refletir que a rapidez relativa é incerta.
4. **Ressalva «Quebras de série».** A DGAJ excluiu 2014 **e** 2015; o dossier só manda ler 2014 com cuidado. Estender a 2014–2015 (a PORDATA marca 2015 como valor revisto, 15 meses).
5. **N18 (2023).** A categoria do DN de 2024 é «resolução por incumprimento do contrato» (1 809), mais larga do que a «falta de pagamento ≥3 meses» de 2024–2025; marcar como não comparável ou retirar 2023 de V6.
6. **N9.** Acrescentar que a DGAJ fala em «primeira e segunda recusa» no texto e «Recusados Definitivamente» na tabela; o mesmo pedido pode ter sido contado duas vezes se foi recusado, corrigido e voltou a ser recusado. Dizer se «pedidos entrados» conta reentradas.
7. **N37, n.** O número de processos nos escalões (por ex. 394 em 2014, 290 em 2019, 278 em 2025) é inferior ao de «findos» do movimento (548, 317, 297). A diferença vai de 5% a 28% (2014) e não está explicada. Documentar a razão (outro universo? células escondidas? processos sem duração registada?) ou assinalar no Método.
8. **N33.** Reconhecer que a fonte é a ComparaJá a citar o Expresso (não lido) e que o 292 pode ser o mesmo levantamento do 293; não usar como confirmação.
9. **Fio B (Joaquim).** O dossier junta «inquilino deixa de pagar em 2025», BAS e os 293 dias (média 2013–2026, mistura BNA e BAS, inclui desistências e outros finais). Acrescentar uma nota de que não é a duração esperada de um caso de 2025.
10. **N10 e ressalva «Fase judicial».** Dizer que a fase judicial das oposições é uma minoria dos pedidos (7%–8% em 2014–2017; em 2025, 482 + 206 entradas em BAS/BNA de 2 530 pedidos, ou seja, cerca de 27% se somarmos, mas a base não é a mesma coorte). É a escala que dá sentido à mediana «de 2 a 3 meses».

## 3. Rigor económico e estatístico

- **Média vs mediana, percurso por percurso.** O rascunho cumpre o essencial: cada número diz se é média e o que mede (293 dias: pedido → termo ou outro fim; 11–12 meses: entrada → sentença, sem execução; 2,7–4,0 e 6,9–10,6: requerimento → título, 2014–2017). Pontos a apertar: (i) o contador tem «293 dias» em grande com «até ao fim» só no corpo; (ii) V1 põe lado a lado a barra de 293 dias (2013–2026, mistura de anos e de regimes) e as de 2014–2017; a legenda já avisa; (iii) §7 diz «o número que interessa é o dia em que volta a ter a chave» e a seguir dá os 293 dias, que não são isso (incluem desistências e não garantem a entrega).
- **Título.** O título novo já não arredonda e a pergunta é honesta. «Não é rápido» é um juízo de valor sem referência: o artigo só tem tempos absolutos e a promessa de 2012 para o sustentar. Aceitável como posição do autor; convém que o texto diga porquê («nem as fontes oficiais conseguem dizer que é rápido: o balcão leva meses até ao título e a entrega vem depois»).
- **Interpolação (ver B4).** Método, linguagem de incerteza e uso: o método está explicado e a legenda de V2 já diz «provavelmente um pouco acima dos reais». Falta (a) a gama real do teste; (b) a distinção entre afirmações robustas (percentagem ≤ 3 meses, > 1 ano, > 2 anos, que vêm direto dos escalões) e afirmações interpoladas (p50, p90), usando só as primeiras no texto e no título de V2; (c) dizer que p50/p90 num escalão largo são «entre».
- **Comparações entre anos e séries.** (i) Pedidos 2015 → 2025: séries de fontes diferentes (relatório DGAJ, não consolidado, vs imprensa), anos em falta (2013, 2018, 2020, 2021), BNA → BAS em 2024; o rascunho diz tudo isto, mas escolhe o pico (2015) para o subtítulo. (ii) Tribunais 2006 → 2025: o artigo diz que atravessa a quebra de 2007, mas **não diz que a queda a partir de 2012–2013 coincide com o balcão ter absorvido os casos sem oposição** (Lei 31/2012): menos ações em tribunal não é o mesmo que menos despejos. Sugestão: uma frase, sem causa («desde 2013, os casos sem oposição passaram para o balcão; por isso as duas séries não se somam nem se comparam sem cuidado»). (iii) Desocupações (2024–2025) vs títulos (2014–2023): o artigo avisa; mas «2024 foi um mínimo, o ano da passagem para o novo balcão» sugere causa e compara medidas diferentes; suavizar para «coincide». (iv) «Pendentes sobem sem parar» só desde 2022; dizer a série completa (2 367 em 2021).
- **Causalidade.** Fora o B2, o texto é cuidadoso: §3 («coincidem… os dados não permitem dizer qual pesou o quê»), §5 («não permitem dizer que foram elas a causá-la») e a caixa. Reforçar a V3: as anotações «2012: Lei Cristas» e «2023: Mais Habitação» não devem aparecer onde o gráfico não tem variação visível.
- **Estatística dos findos.** «Se a Fernanda tivesse ido a tribunal em 2019, a média seria de 8 meses» trata uma média de processos *findos* em 2019 como previsão para um processo *entrado* em 2019. Reescrever (ver R5). Pelo mesmo motivo, as comparações entre anos medem o que terminou, não a rapidez de um caso novo.
- **Denominador (V5).** O numerador de «cerca de 3 pedidos» inclui arrendamentos não habitacionais (≈¼ em 2014–2017; 2025 desconhecido); só para habitação seria ≈2. A legenda di-lo; no texto e no título de V5, escrever «entre 2 e 3». O denominador é de 2021 (casas, não contratos).
- **Opinião vs facto.** §7 («para saber se uma lei nova encurta os despejos, é preciso medir…») é posição do autor, razoável e útil; marcar como tal («a nosso ver»).
- **Contexto que falta e não está no dossier** (não é bloqueante): no DN de 13/11/2024 as associações de senhorios dizem que muitos senhorios vão direto a tribunal para evitar o balcão (ALP) e que os números do BAS «não são nada ilustrativos» (ANP). É relevante para a ideia de que o balcão e o tribunal são dois percursos que os mesmos senhorios escolhem; pedir ao analista que o avalie.

## 4. Revisão linguística (PT-PT, AO90)

**Ortografia/AO90.** Sem erros encontrados (ação, direção, económico, facto, desocupação).

**Brasileirismos.** Nenhum. Gerúndios: nenhum progressivo.

**Números e unidades.**
- «três ou cinco anos» (§1) deve ser «três a cinco anos».
- «nove em cada dez em menos de 6 a 14 meses» é ambíguo e, ver B4, tem mais precisão do que os dados. Sugestão: «em todos esses anos, mais de metade acabou em menos de 3 meses e nove em cada dez em menos de 15 meses, exceto em 2020 e 2021» (verificável com `pct_ate_3_meses` ≥ 52,6% e p90 ≤ 13,9; mas ver R1 para uma versão sem interpolação).
- «Em 2021 ... cerca de 3 meses»: ok; no V2 «3,1 meses» → «cerca de 3 meses».
- Formato: vírgula decimal e espaço de milhares consistentes («2 530», «1 393», «37,5%»). Sem «bilião/bilhão».
- «0,3 a 1,0 meses acima» (V2 e Método) tem de mudar (B4).

**Gramática e estilo.**
- «Mais de um em cada quatro.» (§5) é fragmento ligado ao gráfico; se o gráfico falhar, perde o antecedente. Ligar à pergunta: «Mais de um em cada quatro pedidos, em 2025, é como o da Ana.»
- «A mudança coincide com as leis de 2017 e 2019 […] e com a pandemia»: sujeito vago; dizer «a subida dos pedidos por oposição à renovação».
- «Um levantamento do balcão citado pelo Expresso» → «O Expresso, citado pela ComparaJá, noticiou 292 dias».
- Registo: a segunda pessoa do singular («achas», «vais») é coerente com a parte 1.

## 5. Legibilidade (as mudanças mais valiosas)

1. **Subtítulo mais curto e sem a frase da mediana.** Antes: «…São médias: ninguém publica a mediana destes dois tempos. Onde a conseguimos calcular, metade dos processos acaba bem antes da média.» → Depois: «…São médias: ninguém publica a mediana destes dois tempos. Numa parte do caminho, as oposições levadas a tribunal, os dados permitem ver mais: a maioria acaba em menos de 3 meses, mas uma minoria arrasta-se.»
2. **Uma frase por número, com três números no máximo.** O parágrafo «E o Joaquim? No balcão…» tem 293, 9,6, 292 e três ressalvas; passar o 292 para a caixa «O que estes números não dizem» ou apagá-lo (R4).
3. **Dizer cedo que a mediana calculada abrange só uma minoria.** Em §2, depois de «Se o inquilino do Joaquim se opuser…», acrescentar «Em 2014–2017, só 7% a 8% dos pedidos tiveram oposição».
4. **V2 com percentagens em vez de meses interpolados.** Título: «Em 7 de cada 10 destes processos, o tribunal decidia em menos de 3 meses; em 2021 foram menos de metade». Os dados: 2019: 71,7% ≤ 3 meses; 2021: 49,5%; 2025: 57,7%; comuns 2025: 24,6%. Mantém a lição «média engana» (média 7,1 vs 49,5% ≤ 3 meses em 2021) sem recorrer ao p50.
5. **Frase de ligação entre §1 e §2** («Os dois números não se somam nem se comparam a direito») é boa e deve manter-se; remover a frase seguinte («O balcão é mais rápido…») ou substituí-la (§6).

## 6. Alterações propostas ao texto (substituições, não reescrita integral)

Não repito o artigo todo: o rascunho passa a ser o texto de partida e as passagens abaixo substituem as indicadas. Marcações **[EDITOR: …]** para o redator.

**Subtítulo**
«Há cerca de 2 500 pedidos de despejo por ano no balcão, menos 45% do que em 2015, e outras tantas ações de despejo nos tribunais, muito menos do que antes de 2007. No balcão, o procedimento demora em média 293 dias, do pedido ao fim. Em tribunal, a média é de 11 a 12 meses, só até à sentença. São médias: ninguém publica a mediana destes dois tempos. Numa parte do caminho, as oposições que o balcão envia a tribunal, os dados permitem ver mais: a maioria acaba em menos de 3 meses, mas uma minoria arrasta-se.»
**[EDITOR: B1 e B3.]**

**Q2, resposta**
«Quase metade a menos: 2 530, menos 45% do que em 2015 (o pico da série). Face a 2024, foram mais 2,1%.» Opções do quiz: «Quase o dobro / Mais ou menos os mesmos / Quase metade a menos».

**§1, parágrafo «O balcão é mais rápido…»**
«O balcão foi desenhado para ser mais rápido, mas os dados não o provam. Entre 2014 e 2017, quando o inquilino não se opunha, o título de desocupação saía em média em 2,7 a 4,0 meses; quando se opunha, em 6,9 a 10,6. E o título ainda não é a entrega da casa. Em 2016 e 2017, a própria DGAJ comparou o balcão com os tribunais: 7,0 e 6,3 meses até ao título, contra 7,2 e 8,4 até à decisão. A série longa da PORDATA dá mais, 12 e 10 meses, para os mesmos anos de tribunal; as duas medidas oficiais divergem e não sabemos qual reflete melhor a realidade. E isto para os pedidos que chegavam lá: nesses anos, o balcão recusou definitivamente entre 34% e 45% dos pedidos por falhas formais.»
**[EDITOR: B5; 6,3 = 6,25 arredondado; confirmar com o analista que a DGAJ e a PORDATA são ambas «média da entrada à decisão» e que a extração DGAJ exclui comércio e prédio rústico.]**

**§2, depois de «A DGPJ publica quantos destes processos acabam em cada escalão…»**
Substituir «calculámos medianas e percentis aproximados» por «calculámos a mediana e outros percentis, por aproximação». Acrescentar: «Isto é uma minoria: em 2014–2017, só 7% a 8% dos pedidos tiveram oposição.»

**§2, parágrafo «Ficaram longe.» (substituir)**
«Ficaram longe. Em 2021, em plena pandemia, menos de metade destes processos (49,5%) acabou em 3 meses; um em cada cinco passou de um ano e a média foi de 7,1 meses, mais do dobro da mediana. Em 2019, antes da pandemia, 72% acabaram em 3 meses, a média foi de 3,2 e só 4% passou de um ano. Fora de 2020 e 2021, mais de metade acabou em menos de 3 meses, todos os anos. A cauda dos que demoram mais de um ano foi maior em 2020 e 2021: coincide com as suspensões da pandemia e com poucas entradas (130 em 2020, contra 289 em 2019), mas os dados não medem o efeito; num ano com poucas entradas, os processos que terminam são sobretudo os mais antigos.»
**[EDITOR: B2 e B4. Valores: `pct_ate_3_meses` 71,7 e 49,5; `pct_mais_de_1_ano` 3,8 e 20,6.]**

**§2, parágrafo BAS**
«Com o BAS… Em 2025, 96% dessas autorizações ficaram decididas em 3 meses ou menos [N39]. Se o inquilino do Joaquim se opuser, em 2025 77% destes processos fecharam em 3 meses ou menos e 97% em 6 meses ou menos, contados da entrada em tribunal [N38].»
**[EDITOR: substitui «metade em cerca de 2 meses e nove em cada dez em cerca de 5» por valores que não dependem da interpolação; N38 dá 76,6% e 96,8%.]**

**§3, parágrafo «Nos anos 1990…» (acrescentar no fim)**
«Os números de 2014 e 2015 devem ser lidos com cuidado: a DGAJ excluiu-os das suas contas por problemas no sistema informático dos tribunais na reorganização de 2014. E há uma segunda medida oficial: a extração da DGAJ para 2011, 2012, 2016 e 2017 dá 10, 8, 7 e 8 meses, abaixo dos 17, 17, 12 e 10 da PORDATA. A queda de 21 meses em 2008 para 8 em 2019 depende da série que se escolhe.»
**[EDITOR: B5. Remover do texto atual «baralhou os registos».]**

**§3, parágrafo «Se a Fernanda tivesse ido…» (substituir)**
«Nas ações que terminaram em 2019, a duração média foi de 8 meses; nas de 2025, de 12. A Fernanda não pode contar com nenhum dos dois: são médias de processos que já acabaram, não uma previsão para um caso novo.»
**[EDITOR: R5.]**

**§4, parágrafo dos tribunais (acrescentar)**
«Desde 2013, os casos sem oposição passaram a poder ir ao balcão em vez de ao tribunal; por isso, ter menos ações em tribunal não quer dizer que haja menos despejos.»
**[EDITOR: confirmar com a Lei 31/2012 (N48); sem causa nem número.]**

**§4, pendentes**
«As ações pendentes, as que ficam por decidir no fim do ano, estavam em 2 367 em 2021, desceram para 2 306 em 2022 e têm subido desde então, até 2 670 em 2025 (mais 16% do que em 2022).»

**§4, balcão, ligação**
«E muitos pedidos nunca chegam a título.» (em vez de «nunca chegam ao fim»).

**Caixa «O que estes números não dizem»: substituir o último ponto e acrescentar dois**
- «**O arrendamento informal fica de fora.** As associações de inquilinos dizem que há um mercado ilegal e contratos em falta, e que esses casos não entram nestes números; não há dados sobre isso.»
- «**Há duas medidas oficiais da duração em tribunal e dão valores diferentes para os mesmos anos** (por exemplo, 12 meses ou 7 em 2016). Usamos a série longa, da PORDATA.»
- «**As medianas deste artigo são cálculos nossos e prováveis sobrestimativas.** Só valem para as oposições levadas a tribunal e, na dúvida, usamos percentagens que não dependem do cálculo.»

**V2, legenda, trocar a frase final**
«…Esse método tende a sobrestimar: noutras comparações, a média calculada por este caminho fica entre 2 meses abaixo e 2 meses acima da oficial, e nas autorizações do BAS a mediana calculada (1,6 meses) é quase o dobro da média oficial (0,9).»

**Método, ponto «A conferência contra a média oficial»**
Substituir «A nossa fica 0,3 a 1,0 meses acima» por «A nossa fica entre 0,2 e 1,6 meses acima na fase judicial do BNA (2014–2025), entre 0,6 e 0,7 no BAS e, nas ações comuns, entre 2,2 meses abaixo (2014) e 1,7 acima (2022); os desvios negativos vêm do último escalão, aberto (contámos 96 meses)».

**Em resumo, 2.º ponto**
«Numa parte do caminho, as oposições que vão a tribunal (uma minoria dos pedidos), a maioria dos processos acaba em menos de 3 meses, mas em 2020 e 2021 a cauda dos que passam de um ano foi maior; os dados não dizem porquê [A4, N37].»

## Recomendações numeradas (não bloqueantes)

R1. **Substituir medianas e percentis por percentagens de escalão** onde der (≤ 3 meses, > 1 ano, > 2 anos) no texto, no título de V2 e na descrição dinâmica; manter p50/p90 só na tabela do separador Dados, com «≈». *(rascunho / língua e legibilidade)*
R2. **Estender a conferência do método ao teste que faz sentido para a mediana**: comparar, para os anos em que o escalão «até 3 meses» tem muitos processos, a mediana interpolada com a média oficial (BAS: 1,6 vs 0,9; 2,0 vs 1,7). Ver correção 1 do dossier. *(dossier)*
R3. **Joaquim e os 293 dias.** Dizer que os 293 dias são uma média 2013–2026 (provavelmente BNA e BAS, mistura de finais) e não a duração esperada de um caso de 2025; remover a ligação direta «Em 2025 o inquilino deixa de pagar… 293 dias». *(rascunho; dossier, fio B)*
R4. **Retirar ou atribuir bem os 292 dias.** «O Expresso, via ComparaJá, noticiou 292 dias»; não apresentar como confirmação. *(rascunho / dossier)*
R5. **Fernanda e as médias de findos.** Reescrever a frase de 2019 vs 2025 como estatística de processos terminados. *(rascunho)*
R6. **Recusas.** No texto, dizer «recusados definitivamente (a DGAJ conta primeira e segunda recusa)»; confirmar com o analista se há dupla contagem. *(dossier / rascunho)*
R7. **V5: «entre 2 e 3 pedidos por 1000 casas»** no título e no texto, e explicar no corpo que o numerador inclui não habitação. *(rascunho)*
R8. **Fraseado «não é rápido» do título:** apoiar no corpo com a frase da promessa de 2012 e os tempos absolutos, ou aceitar como posição do autor (decisão do editor). *(língua / legibilidade)*
R9. **Fonte do 12 de 2025:** o Método deve dizer que a definição da DGPJ é a do INE e que o valor de 2025 vem do MJ à CNN sem a definição repetida; a mudança 11→12 pode ser arredondamento (meses inteiros) e mudança de fonte. Em V3, não escrever «voltou a subir» sem este aviso. *(dossier / rascunho)*
R10. **Atribuições de imprensa.** O idealista e o Expresso foram lidos só por excerto ou via ComparaJá; assinalar no texto da fonte («citado a partir de excerto»), como já está previsto no rascunho. *(rascunho)*
R11. **N37, n.** Esclarecer a diferença entre o número de processos nos escalões e os findos do movimento (correção 7 do dossier) antes de publicar V2. *(dossier)*
R12. **Posição do autor em §7:** marcar «para saber se uma lei nova encurta os despejos, é preciso…» como opinião («a nosso ver»). *(língua)*

## Personagens do fio B

Joaquim, Fernanda e Ana estão claramente apresentados como inventados («São inventados; os tempos que lhes aplicamos são os dos dados»; «também inventada»), a rua de 1000 casas como exemplo («imagina»). Reservas: (a) os números atribuídos à Fernanda e ao Joaquim são médias de outros processos e de outros anos, o que R3 e R5 tratam; (b) «Ao fim de três meses de rendas em atraso, Joaquim pode pôr fim ao contrato» está no dossier (fio B, N18) mas a lei fala em mora *superior* a três meses (art. 1083.º, n.º 3 do Código Civil, que o relatório DGAJ cita); trocar por «mais de três meses» ou dizer «depois de três meses de atraso». Confirmar no texto de lei da parte 1 antes de publicar.

## Verificação de pontos pedidos

- **Média vs mediana:** cada número diz qual é; o percurso está explícito em todos. A exceção é o contador (293 dias sem «até ao fim» na linha grande) e §7 («a chave»). Título novo sem exagero.
- **Percentis interpolados:** método bem descrito; linguagem de incerteza presente na legenda e no Método mas falta na descrição de V2 e no corpo (p50/p90 sem «cerca de»); uso excessivo em B4 (p90 em escalão de 12 meses; BAS 2025).
- **Anos em falta e quebras:** 2013, 2018, 2020 e 2021 no balcão e 2007 e 2014 em tribunal estão avisados; falta 2015 (DGAJ) e a série DGAJ vs PORDATA no corpo (B5), e a absorção de casos pelo balcão (§3 rigor).
- **Causa:** só B2; o resto é prudente.
- **Limitações no próprio artigo:** caixa e frases junto dos números cumprem o pedido do editor; faltam três pontos (série DGAJ, mediana como sobrestimativa, minoria das oposições) já propostos.
- **Fora do dossier:** 🚩 só a frase do arrendamento informal (C28); o resto é do dossier ou da parte 1 (acordo PSD–Chega, PL 103/XVII, herdados e não reverificados).
- **Personagens:** ver acima.

## Fontes consultadas (acesso em 2026-11-23)

- DGAJ/DSAJ/DPO, «Relatório 2018 — Balcão Nacional do Arrendamento», junho de 2018 (tabelas lidas pp. 6, 11, 13; texto pp. 2, 4–13): https://www.helenaroseta.pt/documentos/1537723392X8wLY7as9Gj99ZU4.pdf
- DN, «Balcão do arrendamento regista 3 mil despejos por ano, em média, desde 2013» (29/09/2026): https://dn.pt/economia/balco-do-arrendamento-regista-3-mil-despejos-por-ano-em-mdia-desde-2013
- DN/Dinheiro Vivo, «Pedidos de despejo aumentam 17%, a maioria por incumprimento» (26/02/2024): https://www.dn.pt/1011466542/pedidos-de-despejo-aumentam-17-a-maioria-por-incumprimento
- DN, «Há 1950 pedidos de despejo num universo de 900 mil contratos» (13/11/2024): https://www.dn.pt/5690571949/ha-1950-pedidos-de-despejo-num-universo-de-900-mil-contratos
- CNN Portugal, «Ficaram pendentes 2.670 processos de despejo nos tribunais em 2025» (12/05/2026): https://cnnportugal.iol.pt/despejos/tribunais/ficaram-pendentes-2-670-processos-de-despejo-nos-tribunais-em-2025-numero-esta-a-aumentar-nos-ultimos-anos/20260512/6a020844d34e28842c83e5ec
- ComparaJá, «Pedidos de despejo em Portugal demoram em média dez meses» (04/11/2026): https://www.comparaja.pt/credito-habitacao/noticias/pedidos-despejo-portugal-media-dez-meses-2026
- Repositório: CSV em `apps/web/public/data/lei-das-rendas-despejos/` e `scripts/build-lei-das-rendas-despejos.py` (funções `band_mean`, percentis por escalões).
- Não consultados: DGPJ dados abertos e PORDATA/INE diretamente (dependo do CSV e do dossier); idealista (403); Expresso; Público e Jornal de Negócios.
