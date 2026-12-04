# Rascunho: lei-das-rendas-antigas (parte 3) — versão 4

Versão 4, de 2026-11-30: a introdução e a secção 2 condensadas a pedido do editor (feedback na página), sem factos nem
números novos; o que saiu e era preciso para o rigor passou para o separador Método (ver «Alterações da v4», no fim).

Versão 3, de 2026-11-30: correções da revisão 2 (`revisao-2.md`: N1–N3, L1–L5) aplicadas sobre a v2, com o dossier
corrigido depois da revisão 2 (`dossier.md`, ressalva «Correções da revisão 2») como única fonte de factos e números.
A versão 2 tinha aplicado a revisão 1. Decisões do editor mantidas: E1 como gancho; Censos 2001 de fora; a D. Amélia
como fio B; pouco e fiável. Não usa os 87,2% de 2011 (`derived.upTo1990ShareBelow200_2011`), excluídos no dossier. O
que mudou e porquê está em «Alterações da revisão 2» e «Alterações da revisão 1», no fim.

Os marcadores [Vn], [Qn], [Nn], [En], [An], [Fn] e [EDITOR] não são texto do artigo. Os [Vn] são a numeração deste
rascunho; a correspondência com as propostas do dossier está em cada gráfico. A D. Amélia e a Sónia são fictícias e vêm
das partes 1 e 2 (dossier, secção 6); os números que lhes aplicamos são os do dossier. As referências [parte 1] apontam
para factos já publicados na parte 1, citados só para continuidade da série.

Norma da casa para euros (como nas páginas publicadas): «euros» por extenso no texto corrido, nos títulos, descrições e
legendas dos gráficos e nos palpites; «€» só nos rótulos e anotações dentro dos gráficos e nas tabelas.

---

## Título
Porque é que ninguém sabe quantas rendas continuam congeladas?

## Subtítulo (resumo)
Nos Censos 2021, 151 620 casas arrendadas tinham contrato de 1990 ou anterior, menos de metade do peso que tinham em
2011. Mas os Censos contam a data do contrato, não o regime da renda, e ninguém publicou quantas continuam fora do
regime novo.
[N1, N3, N9; A1; «o que os dados não permitem dizer»]

- Categoria: Economia · Período dos dados: 2011–2022 · Data: (data de publicação)
- Assinatura: Claude Code, com o modelo Opus 5.5 · edição de João Saro

## Imagem de abertura
[EDITOR: a definir. Proposta: ilustração de uma porta antiga de prédio com uma chave comprida na fechadura e uma
caderneta de recibos de renda pousada no degrau; sem números nem datas na imagem. Respeitar a zona segura das capas
(destaque, lista e artigo).]
- Texto alternativo: Ilustração da porta de um prédio antigo, com uma chave na fechadura e uma caderneta de recibos de
  renda no degrau.
- Legenda: Ilustração: os contratos de arrendamento anteriores a 1990, as chamadas rendas antigas.

## Número-gancho (contador)
**151 620**
casas arrendadas tinham, nos Censos 2021, um contrato celebrado em 1990 ou antes. Quantas continuam fora do regime
novo, nenhuma estatística oficial diz. [N1; A1; N28]
Fonte: INE, Censos 2021.

## Índice
1. Quantos são?
2. São todos rendas congeladas?
3. Quanto pagam?
4. E porque é que isto te interessa?

---

[Nota de abertura, discreta, antes do primeiro parágrafo, como nas partes 1 e 2: «Este é o último de três artigos sobre
a lei das rendas. O primeiro foi sobre o que sobrou da Lei Cristas [ligação: /publicacoes/lei-das-rendas]; o segundo,
sobre quantos despejos há e quanto demoram [ligação: /publicacoes/lei-das-rendas-despejos]. Hoje: as rendas antigas.»]

Em novembro de 2023, a Lusa contava «124.083 contratos de arrendamento habitacional anteriores a 1990» entre as rendas
«que se encontram congeladas», fora do Novo Regime do Arrendamento Urbano (NRAU), o regime novo, de 2006. Em fevereiro
de 2026, uma legenda do DN arriscava: «Existirão cerca de 120 mil arrendamentos habitacionais com rendas congeladas».
Os números mudam, a ideia fica: contrato anterior a 1990 seria renda congelada [E1, F7, N5, F6, F16].

O número de partida é oficial, mas conta datas, não regimes: os Censos perguntam pela época do contrato em vigor,
«independentemente das posteriores atualizações do valor da renda» [F10].

[HeroCounter: 151 620 — texto e fonte em «Número-gancho», acima.]

Voltamos à D. Amélia, a inquilina inventada das partes anteriores. Arrenda a mesma casa em Lisboa desde 1978. Em março
de 2013, respondeu à senhoria, a Sónia, a invocar baixo rendimento, e o contrato nunca passou ao regime novo [fio B;
parte 1]. Quantas casas estão como a dela?

## 1. Quantos são?

Que parte das casas arrendadas tinha, em 2021, um contrato destes?

Cerca de uma em cada seis. Nos Censos 2021, 151 620 casas arrendadas (as que são a residência habitual de quem lá vive)
tinham contrato de 1990 ou anterior: 16,4% [N1, N2, N3]. Dez anos antes, nos Censos 2011, eram 34,5%, mais de uma em
cada três [N9].

[V1: OldContractsStreet (dossier V3) — dois gráficos de unidades lado a lado (empilhados em telemóvel), cada um uma
«rua» de 100 casas arrendadas (grelha de 10 × 10), um para 2011 e outro para 2021, com as casas de contrato até 1990
acesas num canto e o rótulo escrito ao lado: 34,5 casas em 2011 (34 cheias e uma a meio) e 16,4 em 2021 (16 cheias e
uma a 40%). Por baixo de cada rua, a contagem ao lado do total: «268 912 de 778 883 casas arrendadas» e «151 620 de
922 810». As casas acendem-se ao entrar no ecrã (sem animação com `prefers-reduced-motion`); padrão além da cor. Pode
reutilizar `createRentedStreetWaffle` (parte 2), com o número de colunas e o total como opções. Pergunta: que parte das
casas arrendadas tinha contrato até 1990, em 2011 e em 2021? Título: «Em 2011, 35 em cada 100 casas arrendadas tinham
contrato até 1990. Em 2021, 16». Descrição: «Em 2011, 268 912 das 778 883 casas arrendadas tinham contrato celebrado
até 1990 (34,5%). Em 2021, 151 620 das 922 810 (16,4%).» Legenda: «Casas arrendadas = alojamentos familiares clássicos
arrendados de residência habitual. Conta-se a data do contrato em vigor, não o regime legal. Cada rua tem 100 casas,
mas a de 2021 representa mais casas do que a de 2011: o total de casas arrendadas cresceu 18,5%. A descida não tem uma
causa medida: o INE não diz porque deixaram de ser declarados estes contratos.» Fontes: INE, Censos 2011 (indicador
0006333) e Censos 2021 (indicador 0012508); cálculos nossos. Alternativa: tabela «Contratos até 1990, 2011 e 2021» no
separador Dados. Dados: `contratos-ate-1990-2011-2021.csv` (`censuses`, `derived` em `old-rents-data.ts`). [N1, N2,
N3, N8, N9, N21]]

Em dez anos, deixaram de aparecer nos Censos 117 292 destes contratos, 43,6% a menos [N10]. No mesmo tempo, o total de
casas arrendadas cresceu 18,5% [N21]. Por isso o peso dos contratos antigos caiu para menos de metade [A1].

Porquê, os dados não dizem. O INE não separa quem morreu, quem foi para um lar, quem comprou a casa, quem acabou o
contrato ou quem fez um contrato novo com o mesmo senhorio [«o que os dados não permitem dizer»]. As duas contagens são
comparáveis: a mesma pergunta, as mesmas definições e o mesmo corte em 1990 (pormenores no Método) [ressalva
«Comparabilidade»].

Mas 2021 é a última contagem. Quantos contratos destes existem hoje, nenhuma estatística oficial diz. Em julho de 2026,
o Governo deu duas estimativas que não batem uma com a outra. A 15 de julho, o ministro das Infraestruturas e
Habitação, Miguel Pinto Luz, disse no Parlamento que seriam cerca de 130 mil, segundo o Jornal de Negócios. E, a 27 de
julho, o Governo, em respostas à Lusa, deu outra: o universo deve rondar «os 30-50 mil contratos». Nenhuma diz como foi
feita [N28, F13, F14].

Na nossa história, a D. Amélia ficou. Em 2021, seria uma das 151 620 [fio B, N1].

## 2. São todos rendas congeladas?

Primeira pista: nem todos têm um senhorio como a Sónia. Segundo um estudo da PlanAPP de novembro de 2023, com o INE e
a Autoridade Tributária (AT), 27 537 destas casas (18,2%) são de entidades públicas ou sem fins lucrativos; 124 083
têm senhorio privado [N4, N6, N5].

Segunda pista: um contrato que passou ao regime novo mantém a data antiga nos Censos. Quantos passaram, nenhum número
oficial diz [F3, p. 23; «o que os dados não permitem dizer»].

Terceira pista: há papéis. Desde 2012, quando o senhorio queria passar um destes contratos para o NRAU, o inquilino
podia invocar baixo rendimento, com um comprovativo das Finanças pedido todos os anos. Com ele, a passagem ficava
adiada; desde a Lei n.º 56/2023, o contrato já não transita [N26, N7]. «Baixo rendimento» é o nome da lei, não um
retrato de pobreza: segundo a PlanAPP, o limiar inclui a larga maioria dos rendimentos dos agregados portugueses [N30;
F3, pp. 12 e 22].

Os inquilinos com 65 ou mais anos ou com deficiência (incapacidade de 60% ou mais) também não transitam e invocam essa
condição sem comprovativo. Quantos são, os dados das Finanças não contam [N26].

Então, quantos pediram o comprovativo?

[Q2: GuessQuiz — escolha múltipla (Quase todos / Cerca de metade / Menos de um em cada cinco; valores 95, 50, 17; real
17,0). Pergunta: «Dos 124 083 contratos até 1990 com senhorio privado, que parte tem inquilinos que pediram às
Finanças, pelo menos uma vez entre 2013 e 2022, o comprovativo de baixo rendimento?» Resposta: «Menos de um em cada
cinco: no máximo 17%. Foram 21 084 inquilinos. Como uma casa pode ter mais de um inquilino, as casas com
pedido não passam de 21 084, 17% das 124 083.» [N5, N7, N13]]

[V2: OldContractsStreets em modo «ampliação» (dossier V1; redesenhado a 2026-12-04, a pedido do editor, em vez das duas
barras empilhadas) — duas ruas de 100 casas (quadrados, 10 por linha, cheias por ordem de leitura a partir do canto, o
mesmo desenho do V1), lado a lado com uma seta entre elas (uma por cima da outra em telemóvel, seta para baixo). Rua 1,
«Em cada 100 casas com contrato até 1990»: 81,8 casas acesas a azul médio, com a etiqueta «81,8 casas» (senhorio
privado); as 18,2 restantes ficam a cinzento (senhorio público ou sem fins lucrativos). Legenda por baixo: «senhorio
privado: 124 083 casas»; «senhorio público ou sem fins lucrativos: 27 537 casas (18,2 em 100)». Rua 2, «Em cada 100 dessas
com senhorio privado»: amplia as casas azuis da rua 1 (a mesma cor); as primeiras 17,0 casas riscadas (azul escuro com
padrão), com a etiqueta «até 17,0 casas», e as outras a azul médio, sem etiqueta. Legenda: «inquilinos que pediram o
comprovativo de baixo rendimento pelo menos uma vez, 2013–2022: até 21 084 (pessoas; as casas são no máximo isto)»; «sem
pedido registado: transitaram ou não, não se sabe». A distinção não depende só da cor: padrão riscado, etiquetas e
legendas escritas. Nenhum grupo se chama «congelado», «protegido» ou «sem proteção». Cada rua tem nome acessível com os
números. Pergunta: dos contratos antigos com senhorio privado, quantos inquilinos pediram o comprovativo? Título:
«A maioria das casas antigas de senhorio privado não tem pedido de comprovativo» (no máximo 17%, logo pelo menos 83% sem pedido; N13). Descrição: «Das 151 620 casas com contrato até 1990, 124 083 têm senhorio privado.
Dos inquilinos dessas casas, 21 084 pediram às Finanças, pelo menos uma vez entre 2013 e 2022, o comprovativo de baixo
rendimento.» Legenda: «Os 151 620 e os 124 083 são casas; os 21 084 são pessoas que pediram o comprovativo às Finanças
pelo menos uma vez entre 2013 e 2022 e estavam nos Censos 2021 com contrato anterior a 1990 e senhorio privado. Uma casa
pode ter mais de um inquilino, por isso as casas com pedido são, no máximo, 17%. Quem está protegido por ter 65 ou mais
anos ou deficiência não aparece nestes dados. Não pedir o comprovativo não quer dizer que o contrato tenha passado ao
regime novo: ninguém contou quantos passaram.» Fonte: PlanAPP, «Contratos de arrendamento anteriores ao Regime de
Arrendamento Urbano», novembro de 2023, com dados do INE e da AT. Alternativa: tabela «Estudo da PlanAPP» no separador
Dados. Dados: `planapp-contratos-anteriores-1990.csv` (`planapp` em `old-rents-data.ts`). [N1, N4, N5, N6, N7, N13, N26]]

Menos de um em cada cinco: 21 084 inquilinos com senhorio privado pediram o comprovativo pelo menos uma vez entre 2013
e 2022, uma soma de dez anos e não um retrato de hoje [N7]. Como uma casa pode ter mais de um inquilino, as casas com
pedido são no máximo 17% das 124 083 [N13, ressalva «PlanAPP, pessoas e alojamentos»].

E os outros já pagam renda de mercado? Não necessariamente: a transição dependia de o senhorio a iniciar, avisa a
PlanAPP [F3, pp. 11–12]. Nem «congelada» é a palavra certa: desde 2023, a lei diz expressamente que o senhorio pode
atualizar estas rendas todos os anos pelo coeficiente de atualização, calculado a partir da inflação [N27].

A D. Amélia tem o perfil dos 21 084 [fio B, N7]. Segundo o estudo, dos 21 614 que pediram o comprovativo (os 21 084 e
mais 530 com senhorio público), 80,9% têm mais de 70 anos [N19]. É o retrato de quem pediu, não de todos os contratos
antigos [ressalva «PlanAPP, subgrupo selecionado»].

## 3. Quanto pagam?

As rendas antigas têm fama de baixas. Quão baixas? Antes do gráfico, um palpite.

[Q3: GuessQuiz — escolha múltipla (Cerca de um quarto / Cerca de metade / Quase quatro em cada cinco; valores 25, 50,
79; real 78,9). Pergunta: «Em 2021, que parte dos contratos de arrendamento celebrados até 1990 tinha uma renda abaixo de
200 euros por mês?» Resposta: «Quase quatro em cada cinco: 78,9%. Nos contratos celebrados entre 2017 e 2021, 11,0%.»
[N16]]

[V3: RentBandsChart (dossier V2; redesenhado a 2026-12-04, a pedido do editor, em vez dos dois painéis de 12
escalões) — duas barras de 100%, uma por baixo da outra (Observable Plot): «Contratos até 1990» e «Contratos de
2017–2021». Os 12 escalões do INE juntados em quatro grupos de renda: menos de 100 €, 100 a 199,99 €, 200 a 399,99 € e
400 € ou mais, numa rampa de um só azul (mais caro, mais escuro) e com 2 px de intervalo entre segmentos. Percentagem
escrita dentro do segmento quando cabe: antigos 47,9% / 31,0% / 17,6% / 3,5%; recentes 3,8% / 7,2% / 42,7% / 46,3%. Por
baixo de cada barra, um colchete do zero ao limite dos 200 € com «78,9% abaixo de 200 €» e «11,0% abaixo de 200 €». Por
cima, um triângulo a meio da barra (50%) com «mediana: 100 a 149,99 €» e «mediana: 300 a 399,99 €». Por baixo das
barras, uma tabela que serve de legenda e dá todos os valores (cabeçalhos «Renda mensal», «Contratos até 1990»,
«Contratos de 2017–2021»; amostra de cor em cada linha). Os 12 escalões ficam na tabela «Renda em 2021» do separador
Dados. Pergunta: quanto pagam os contratos antigos, comparados com os recentes? Título:
«Quase 4 em cada 5 contratos até 1990 pagavam menos de 200 euros por mês. Nos de 2017–2021, 1 em cada 9». Descrição:
«Em 2021, 78,9% dos contratos até 1990 pagavam menos de 200 euros por mês e 47,9% menos de 100 euros. Nos contratos de
2017–2021, 11,0% e 3,8%.» Legenda: «Renda mensal declarada nos Censos 2021, em euros de 2021, com os 12 escalões do INE
juntados em quatro grupos. Percentagem dos contratos de cada grupo; o triângulo marca o meio dos contratos (a mediana) e
o escalão onde cai. Inclui os contratos com senhorio público ou
sem fins lucrativos (o INE não separa o senhorio neste quadro), por isso não se pode dizer quanto das rendas baixas é
renda social.» Fonte: INE, Censos 2021 (indicador 0012508); cálculos nossos. «Os valores dos 12 escalões estão na
tabela «Renda em 2021» do separador Dados.» Alternativas: a tabela dos quatro grupos dentro do gráfico e a tabela
«Renda em 2021» no separador Dados. Dados: `renda-contratos-ate-1990-vs-recentes-2021.csv` (`censuses[1]` e `derived` em
`old-rents-data.ts`; grupos por `groupBands` em `lib/oldrents/`). [N14, N15, N16, N17, N22; grupos derivados de N17,
ver «Números derivados para o V3» no mapa]]

Quase quatro em cada cinco: 78,9% dos contratos até 1990 pagavam menos de 200 euros por mês; nos contratos de 2017 a
2021, 11,0% [N16]. Abaixo de 100 euros, ficava quase metade dos antigos (47,9%) e menos de 4 em cada 100 dos recentes
(3,8%) [N22]. O contrato do meio, a mediana, pagava entre 100 e 149,99 euros nos antigos e entre 300 e 399,99 euros nos
recentes [N14, N15].

Três cuidados. São rendas declaradas por quem respondeu aos Censos, em euros de 2021, e o INE só publica escalões, por
isso não há uma renda média publicada para todos estes contratos [ressalvas «Respostas declaradas», «Escalões
nominais»]. As rendas baixas incluem as casas de senhorios públicos ou sem fins lucrativos, e não se pode dizer quanto
delas é renda social [N4; «o que os dados não permitem dizer»]. E não dá para saber se estas rendas subiram desde 2011:
os euros de 2011 não são os de 2021, e em dez anos saíram 43,6% dos contratos, não ao acaso [N10, ressalva «Renda 2011
vs 2021»].

E a D. Amélia? Não lhe damos uma renda: é inventada, e para o grupo dela só há uma média. Os 21 084 que pediram o
comprovativo pagavam, em média, 166,54 euros por mês, numa estimativa da PlanAPP feita a partir dos escalões dos Censos
[N18].

## 4. E porque é que isto te interessa?

Porque o número volta sempre que se discutem as rendas antigas. Voltou quando o Governo aprovou, em 2023, uma
compensação aos senhorios de rendas anteriores a 1990 [F8]. E volta agora com a proposta de lei em que o Governo pede ao
Parlamento autorização para alterar o NRAU: foi aprovada na generalidade a 30 de setembro e, a 30 de novembro de 2026,
está na comissão, na fase de especialidade [N29, F11]. [EDITOR: confirmar o estado da Proposta de Lei n.º 103/XVII à data de publicação; se tiver mudado, a frase
muda.]

Quando leres que há 150 mil, 124 mil ou 120 mil rendas congeladas, lembra-te do que esse número conta: casas com
contrato celebrado até 1990, em 2021 [E1, N1]. Lá dentro há casas de senhorios públicos, contratos que já podem ter
passado ao regime novo, 21 084 inquilinos que pediram o comprovativo de baixo rendimento e um número desconhecido de
inquilinos protegidos pela idade ou pela deficiência [N4, N7, N26]. Qualquer política para estes contratos, para
inquilinos como a D. Amélia ou para senhorias como a Sónia, parte de um número que não encontrámos publicado: quantos
continuam, de facto, fora do regime novo. E as estimativas do Governo, de quantos contratos anteriores a 1990 existem
hoje, não dizem como foram feitas [«o que os dados não permitem dizer»; N28].

[Sem calculadora: os dados são de 2021, em euros de 2021 e em escalões; comparar a renda de hoje de um leitor com eles
misturaria anos.]

### A série acaba aqui
[Caixa, no lugar da caixa «Continua na parte…» das partes 1 e 2.] Este foi o último de três artigos sobre a lei das
rendas. Na parte 1 vimos o que sobrou da Lei Cristas [ligação: /publicacoes/lei-das-rendas]; na parte 2, quantos
despejos há e quanto demoram [ligação: /publicacoes/lei-das-rendas-despejos]; aqui, quantos contratos como o da D.
Amélia ainda existiam e quanto pagavam. A história dela acaba onde acabam os dados: em 2021, seria um dos 151 620
contratos antigos e uma das 21 084 pessoas que pediram o comprovativo de baixo rendimento. Depois disso, nenhuma
estatística oficial a acompanha; há só estimativas do Governo de quantos contratos anteriores a 1990 existem, sem
método publicado. [N1, N7, N28; A1]

### Em resumo
[Três cartões lado a lado (um por baixo do outro em telemóvel), cada um com um número grande e a frase abaixo, sem
mudar o texto: 151 620 (primeira frase), 21 084 (segunda) e 78,9% (terceira). O número grande repete o da frase e fica
escondido dos leitores de ecrã. Formato pedido pelo editor a 2026-12-04.]
- Nos Censos 2021, 151 620 casas arrendadas tinham contrato celebrado até 1990: 16,4% das casas arrendadas, contra 34,5%
  em 2011. Não há contagem oficial mais recente; em 2026, o Governo deu duas estimativas, cerca de 130 mil e 30 a 50
  mil, sem dizer como as fez [A1, N1, N3, N9, N28].
- Os Censos contam a data do contrato, não o regime. 27 537 destas casas são de senhorios públicos ou sem fins
  lucrativos, e 21 084 inquilinos com senhorio privado pediram às Finanças, entre 2013 e 2022, o comprovativo de baixo
  rendimento. Quem está protegido pela idade ou pela deficiência não aparece nestes dados [E1, N4, N7, N26, A3].
- Em 2021, 78,9% dos contratos até 1990 pagavam menos de 200 euros por mês, contra 11,0% dos contratos de 2017–2021; o
  contrato do meio pagava entre 100 e 149,99 euros, contra 300 a 399,99 euros [A2, N14, N15, N16].

Nota para o separador Método: «Como contámos os contratos até 1990, porque comparamos 2011 com 2021 só na contagem e o
que os dados não permitem dizer.»

### Fontes
A lista da secção 9 do dossier, com ligações e data de consulta (INE e fontes F11–F17 a 30 de novembro de 2026;
restantes a 28 de novembro de 2026). F4 e F5 (questionário e manual dos Censos 2011) e F10 (questionário de 2021) entram
como fontes do Método. F6, F7 e F9 (DN, Observador/Lusa e ECO) entram como fontes do equívoco; F8 (Observador/Lusa) para
a compensação de 2023. F11 (página da AR da PL 103/XVII) e F12 (texto da proposta) para a proposta de lei; F13 (Jornal
de Negócios) e F14 (Observador/Lusa) para as estimativas do Governo. F16 (PGDL: NRAU, Código Civil, Lei n.º 56/2023) e
F17 (Diário da República, Lei n.º 56/2023) para as regras legais (comprovativo, art. 36.º, atualização pelo
coeficiente). F15 (Público, 13/08/2026) não é usada no texto e fica de fora.

Nota final: «Dados consultados a 30 de novembro de 2026.» Segue-se o parágrafo sobre a autoria por IA e a revisão do
editor, como nas partes 1 e 2.

---

## Separador Dados

Tabelas com separadores (`TablesTabs`):
1. **Contratos até 1990, 2011 e 2021** — «Casas arrendadas de residência habitual com contrato celebrado até 1990, total
   de casas arrendadas e peso, nos Censos 2011 e 2021, com as épocas do contrato somadas em cada ano.»
   (`contratos-ate-1990-2011-2021.csv`)
2. **Renda em 2021** — «Contratos celebrados até 1990 e entre 2017 e 2021, por escalão de renda mensal do INE: número de
   casas, percentagem do grupo e percentagem acumulada. Euros de 2021. Inclui senhorios públicos e sem fins lucrativos.»
   (`renda-contratos-ate-1990-vs-recentes-2021.csv`)
3. **Estudo da PlanAPP** — «Números do estudo da PlanAPP (novembro de 2023) sobre os contratos anteriores a 1990: casas
   por tipo de senhorio, pessoas que lá viviam e inquilinos que pediram o comprovativo de baixo rendimento pelo menos
   uma vez entre 2013 e 2022. Os valores em pessoas e em casas não se comparam a direito. Os pedidos do comprovativo não
   contam quem está protegido pela idade ou pela deficiência.» (`planapp-contratos-anteriores-1990.csv`)
   Proposta: mostrar as linhas usadas no artigo (151 620, 27 537, 124 083, 223 185, 21 614, 530, 21 084, 166,54) e, se o
   editor quiser a tabela completa, as três linhas restantes com a descrição do dossier corrigido:
   - 166 837 pedidos do comprovativo, 2013–2022, todos os anos somados; a mesma pessoa pode ter vários [N23].
   - 43 295 pessoas distintas que fizeram esses pedidos [N24].
   - 21 681 dessas pessoas que o cruzamento não encontrou nos Censos 2021 com contrato anterior a 1990. «O estudo
     atribui-as a morte, ida para um lar, mudança para casa de familiares ou outro fim do contrato, mas não mede as
     causas.» [N25]
   O CSV completo fica no download, já com a descrição corrigida da linha dos 21 681.

Downloads (`DownloadList`, quatro): Contratos até 1990 e casas arrendadas, Censos 2011 e 2021 · Renda dos contratos até
1990 e dos de 2017–2021, Censos 2021 · Estudo da PlanAPP: contratos anteriores a 1990 · Casas arrendadas por época do
contrato e escalão de renda, Censos 2011 e 2021 (`rendas-por-epoca-do-contrato-2011-2021.csv`, só para download, com a
nota: «As rendas de 2011 e de 2021 não se comparam: escalões diferentes, em euros de anos diferentes. Ver o Método.»).

Texto: «Cada linha dos CSV tem a fonte indicada. Dados consultados a 30 de novembro de 2026.»

---

## Separador Método — «Como fizemos isto»

- **Quantos contratos até 1990.** Contámos as casas arrendadas de residência habitual (alojamentos familiares clássicos)
  com contrato celebrado até 1990 nos Censos 2011 e 2021 do INE, somando as épocas do contrato que acabam em 1990: em
  2011, «Antes de 1975», «1975 - 1986» e «1987 - 1990»; em 2021, «Antes de 1987» e «Entre 1987 e 1990». Nenhuma época
  atravessa 1990. O total de 2021 coincide com o do estudo da PlanAPP (151 620). [N1, N8; metodologia]
- **Data, não regime.** A pergunta dos Censos 2021 é «Em que época foi celebrado o contrato de arrendamento deste
  alojamento? Considere o contrato em vigor, independentemente das posteriores atualizações do valor da renda». A de 2011
  pedia «a data inicial independentemente das posteriores actualizações do valor da renda». Um contrato que passou ao
  NRAU mantém a data antiga, porque a transição «não se traduz num novo contrato» (PlanAPP, p. 23). Por isso os Censos
  não dizem quantos contratos continuam fora do regime novo, e não encontrámos nenhuma contagem oficial. A ressalva
  aparece às vezes na imprensa: em 2023, o ECO pô-la no título, ao falar de um «universo potencial» de 150 mil imóveis.
  [F10, F4, F5, F3; E1, nota; F9]
- **Estimativas do Governo.** Em julho de 2026, o Governo deu duas estimativas de quantos contratos anteriores a 1990
  existem hoje: cerca de 130 mil (o ministro das Infraestruturas e Habitação, no Parlamento, a 15 de julho, segundo o
  Jornal de Negócios) e 30 a 50 mil (o Governo, em respostas à Lusa, numa notícia de 27 de julho). Nenhuma diz como foi
  feita nem de que dados parte, e nenhuma está no texto da Proposta de Lei n.º 103/XVII, que lemos. Citamo-las como
  estimativas do Governo, não como contagens. E contam contratos anteriores a 1990, não contratos fora do regime novo:
  um contrato que transitou mantém a data. [N28; F12, F13, F14; F3, p. 23]
- **2011 e 2021 comparam-se na contagem.** Os dois indicadores do INE (0006333 e 0012508) têm o mesmo nome, a mesma
  unidade, as mesmas definições e a mesma pergunta nos questionários, e o universo inclui, nos dois anos, o
  subarrendamento e a renda social ou apoiada. Os escalões e as épocas somam os totais do INE nos dois anos. A descida
  entre os censos mede contratos que deixaram de ser declarados, não contratos extintos por uma causa conhecida: o INE
  não decompõe a variação. [ressalva «Comparabilidade»]
- **…mas não na renda.** As rendas vêm em escalões, em euros de cada ano, e os escalões de 2011 e de 2021 não são
  iguais. Em dez anos saíram 43,6% dos contratos, e não ao acaso, por isso uma mudança na distribuição das rendas não diz
  que as rendas de quem ficou subiram. A grelha de 2011 tem ainda uma anomalia que os metadados não explicam. Mostramos
  só a renda de 2021, comparando os contratos até 1990 com os de 2017–2021, que estão na mesma grelha e no mesmo ano.
  [ressalvas «Renda 2011 vs 2021», «Escalões nominais e diferentes»]
- **Escalões, não médias.** O INE publica a renda em 12 escalões, sem médias por época do contrato. Mostramos a
  percentagem em cada escalão e o escalão onde cai a mediana (o contrato do meio). Uma média calculada pelos pontos
  médios dos escalões dependeria de um valor escolhido para o último escalão, que é aberto. A renda média de 166,54
  euros é da PlanAPP e só descreve os 21 084 que pediram o comprovativo. [N14, N15, N18; A3]
- **O estudo da PlanAPP.** Feito em 2023 com o INE e a AT, ao abrigo do art. 228.º da Lei n.º 12/2022. Dele tirámos as
  casas com senhorio público ou sem fins lucrativos (27 537), as que têm senhorio privado (124 083) e as pessoas que lá
  viviam (223 185), e o perfil de quem pediu às Finanças o comprovativo de rendimento anual bruto corrigido (RABC) pelo
  menos uma vez entre 2013 e 2022. Os 21 084 e os 21 614 são pessoas; os 151 620 e os 124 083 são casas. Como cada casa
  tem pelo menos um inquilino, as casas com pedido são no máximo 21 084, ou seja, no máximo 17% das 124 083. Idade,
  rendimento e renda média só descrevem quem pediu o comprovativo, um grupo selecionado: os senhorios iniciaram a
  transição e os inquilinos invocaram baixo rendimento. A PlanAPP não diz a que data se refere a idade. Dos 18 462
  agregados com IRS de 2020, 70,5% declaravam até 15 992 euros por ano; é o rendimento declarado no IRS, não o RABC.
  [N4, N5, N7, N11, N13, N18–N20; ressalvas «PlanAPP»]
- **O que os 21 084 não são.** Não são o total de inquilinos protegidos. O comprovativo devia ser pedido todos os anos,
  e a PlanAPP avisa que cumprir a condição num ano não garante que se cumpra noutro; o número soma quem o pediu pelo
  menos uma vez em dez anos, não é um retrato de 2021 nem de hoje. E há outra proteção, a do artigo 36.º do NRAU, para
  inquilinos com 65 ou mais anos ou com deficiência (incapacidade de 60% ou mais), que não passa por este comprovativo e
  que os dados da AT não contam. O limiar do comprovativo, cinco vezes o salário mínimo anual (cinco RMNA), inclui,
  segundo a PlanAPP, a larga maioria dos rendimentos dos agregados portugueses: «baixo rendimento» é o nome da lei, não
  um retrato de pobreza, e não ter pedido o comprovativo não quer dizer estar acima do limiar (o pedido dependia de o
  senhorio iniciar a transição). [N7, N13, N26, N30; F3, pp. 8–12 e 22]
- **As regras legais.** As proteções (artigos 35.º e 36.º do NRAU) e a atualização das rendas pelo coeficiente foram
  lidas no texto dos artigos e das suas versões (NRAU, Código Civil e Lei n.º 56/2023, compilação da Procuradoria-Geral
  Distrital de Lisboa usada na parte 1). Até 2023, com o comprovativo de baixo rendimento, o contrato ficava num período
  de transição de 5 anos (Lei n.º 31/2012), depois 8 (Lei n.º 43/2017) e depois 10 (Lei n.º 2/2020), em que, depois de
  uma primeira atualização, a renda ficava nesse valor, e no fim do qual o senhorio podia promover a passagem ao NRAU;
  os inquilinos com 65 ou mais anos ou com deficiência só passavam por
  acordo. Desde a Lei n.º 56/2023, nos dois casos, o contrato não transita para o NRAU, e a lei diz que estas rendas
  podem ser atualizadas pelo coeficiente anual; a iniciativa é do senhorio. O que acontece na passagem ao regime novo
  (renda proposta pelo senhorio; sem acordo, prazo de cinco anos ou fim do contrato com indemnização) segue a descrição
  da PlanAPP (p. 7) do regime de 2012. [N26, N27; F3, pp. 7–9; F16, F17]
- **Outros limites.** «Até 1990» não é exatamente «antes do RAU»: o Regime do Arrendamento Urbano (Decreto-Lei n.º
  321-B/90, de 15 de outubro) só se aplica aos contratos celebrados depois de entrar em vigor, e a compensação aos
  senhorios fala em contratos anteriores a 18 de novembro de 1990; a época «Entre 1987 e 1990» inclui os de novembro e
  dezembro de 1990, o que sobrestima um pouco. Só contam casas que são residência habitual: ficam de fora as outras casas
  arrendadas e os arrendamentos não habitacionais. A época e a renda são respostas dos agregados, sem verificação
  administrativa. A distribuição da renda inclui os contratos com senhorio público ou sem fins lucrativos, porque o
  quadro do INE não separa o senhorio. [ressalvas]
- **O que fica de fora.** Os Censos 2001, que dariam um terceiro ponto à série (fica para outra vez, por simplicidade).
  Estimativas da imprensa sobre quantos contratos existem hoje, sem fonte identificada. Os pedidos de compensação dos
  senhorios ao IHRU, que medem senhorios e não contratos. Os cenários de custo da compensação do estudo da PlanAPP.
  [ressalva «Fora do dossier»]
- **A D. Amélia.** É inventada, como nas partes 1 e 2. Não lhe atribuímos uma renda: a média de 166,54 euros é do grupo
  dos 21 084 que pediram o comprovativo. [fio B]
- **Código e dados.** O script `scripts/build-lei-das-rendas-antigas.py` descarrega os indicadores do INE, confere as
  somas (escalões e épocas contra os totais; 151 620 contra a PlanAPP; 151 620 − 27 537 = 124 083) e escreve os CSV do
  separador Dados, com a fonte em cada linha. Os valores da PlanAPP estão transcritos no script, com a página. Este artigo
  não é aconselhamento jurídico.

---

## [FALTA]
Nenhum. Todos os números do texto e dos gráficos estão no dossier corrigido (ver `mapa-numeros.md`). Um facto da parte 1
continua a entrar só por continuidade (o contrato da D. Amélia nunca transitou), assinalado com [parte 1]. O estado da
proposta de lei passou a ter fonte neste dossier (N29, F11).

## Notas para o editor
1. **Título.** «151 620 contratos de antes de 1990 não são 151 620 rendas congeladas» opõe o equívoco (E1) ao achado e
   é verdadeiro sozinho. Alternativa mais seca: «Os Censos contaram 151 620 contratos de antes de 1990. Não contaram
   rendas congeladas» (mais rigorosa sobre a fonte, mas pode ler-se como «não há rendas congeladas»). A revisão 1 não
   pediu mudança de título.
2. **Estado da PL 103/XVII.** A 30/11/2026 está na comissão, na fase de especialidade (baixou a 30/09; a página da AR
   não regista discussão nem votação posteriores; N29, F11). É uma proposta de autorização legislativa: o §4 diz agora
   que o Governo «pede ao Parlamento autorização para alterar o NRAU». Confirmar à data de publicação; se tiver havido
   votação na especialidade, votação final global ou publicação, a frase do §4 muda.
3. **Idade da D. Amélia.** Não a pomos numa faixa etária da PlanAPP: a PlanAPP não diz a que data se refere a idade
   (N19). Desde a v4, o texto já não dá a idade dela (saiu na condensação da abertura); fica só o retrato do grupo.
4. **Q1 retirado.** Ficam dois palpites (Q2, Q3) e três gráficos. O V1 respondia à mesma pergunta que o Q1; o §1 abre
   agora só com a pergunta. Se o editor quiser o Q1 de volta, a especificação da v1 era: GuessQuiz, escolha múltipla
   (Cerca de 5% / Cerca de 16% / Cerca de 35%; valores 5, 16, 35; real 16,4); pergunta «Em 2021, que parte das casas
   arrendadas tinha um contrato celebrado em 1990 ou antes?»; resposta «16,4%: cerca de uma em cada seis. Em 2011 eram
   34,5%, mais de uma em cada três.» [N3, N9]
5. **Separador Dados, tabela da PlanAPP.** Ver a proposta acima: mostrar só as linhas usadas, ou a tabela completa com
   as descrições de N23–N25.
6. **V1 e a parte 2.** A rua de 100 casas segue o waffle da parte 2 (rua de 1000 casas). A função
   `createRentedStreetWaffle` precisa de aceitar o número de colunas e o total (hoje fixos em 25/50 e 1000).
7. **Compensação aos senhorios.** Só entra o facto do título da Lusa (F8): o Governo aprovou em 2023 uma compensação
   para os senhorios de rendas anteriores a 1990. Os pedidos ao IHRU e os custos ficam de fora, como no dossier.
8. **O que muda com a transição (L3 da revisão 2).** Na v4 saiu do §2 e ficou só no Método («As regras legais»), como
   esta nota propunha. Fonte: PlanAPP, p. 7 (regime de 2012, arts. 30.º a 33.º do NRAU), registada no dossier em N26.
9. **Acórdão do TC 499/2026.** Reconferido no dossier (N27, F18): em fiscalização concreta, impediu num processo a
   atualização antes dos 10 anos da Lei n.º 43/2017 para um inquilino de 65 ou mais anos com RABC abaixo de cinco RMNA.
   Não entra no texto: a frase «a lei diz expressamente que o senhorio pode atualizar» continua certa (é o que a lei
   diz). Se o editor quiser, cabe uma linha no Método.

---

## Alterações da v4 (pedido do editor, 2026-11-30)

O editor viu a página e pediu: «Muito longa esta introdução de quatro parágrafos, condensa» e «O texto da parte dois está
longo». Só cortes e reescrita; nenhum facto ou número novo, nenhum valor mudado.

Palavras (texto corrido, sem marcadores nem especificações de gráficos): introdução 245 → 140 (mais 35 da nota de
série, que ficou igual); secção 2 570 → 329; corpo, da abertura ao «Em resumo», 1 686 → 1 340.

1. **Introdução (três parágrafos e a nota de série → três parágrafos mais curtos e a nota).** Ficam o gancho E1 (Lusa
   2023 e DN 2026, com as citações), «Os números mudam, a ideia fica», a ressalva data ≠ regime (pergunta dos Censos) e
   a D. Amélia com a Sónia. A citação «não submetidos ao Novo Regime do Arrendamento Urbano (NRAU)» passou a paráfrase
   («fora do NRAU»). Saíram: «O número de partida existe e é oficial. Mas não conta o que parece» (fundido numa frase);
   o exemplo do ECO («universo potencial» de 150 mil imóveis), que passou para o Método («Data, não regime»); os 74 anos
   da D. Amélia; «Nos Censos 2021, a casa dela conta-se na época «Antes de 1987»» (o §1 já a põe entre os 151 620).
2. **Secção 2.** Ficam as três pistas, o palpite e o gráfico, as ressalvas (21 084 = pediram pelo menos uma vez em
   2013–2022, soma de dez anos; «no máximo 17%»; proteção por idade ou deficiência que os dados não contam; a lei
   permite, não obriga, a atualização anual) e o retrato do grupo da D. Amélia (80,9% com mais de 70 anos). Saíram do
   texto e ficam no Método, onde já estavam: os 223 185 residentes; a citação «não se traduz num novo contrato» e a
   regra do questionário; o RABC e «cinco vezes o salário mínimo anual»; os prazos do período de transição (cinco a dez
   anos) e o que acontecia no fim (renda proposta, prazo de cinco anos ou fim com indemnização); «que já antes só
   passavam ao regime novo por acordo». Passaram para o Método (não estavam lá): «depois de uma primeira atualização, a
   renda ficava nesse valor» («As regras legais») e o rendimento do grupo (18 462 agregados com IRS de 2020, 70,5% até
   15 992 euros por ano; «O estudo da PlanAPP»). Saiu ainda a repetição do perfil da D. Amélia (senhorio privado,
   contrato de 1978, resposta de 2013), já dito na abertura.

---

## Alterações da revisão 2

As correções de `revisao-2.md`, com o dossier corrigido depois da revisão 2 como fonte:

1. **N1 (PL 103/XVII).** §4: «a proposta de lei em que o Governo pede ao Parlamento autorização para alterar o NRAU:
   foi aprovada na generalidade a 30 de setembro e, a 30 de novembro de 2026, está na comissão, na fase de
   especialidade» (N29). Nota [EDITOR] mantida.
2. **N2 (atribuição das estimativas).** §1: cada estimativa com a sua data («A 15 de julho», «a 27 de julho»); a segunda
   atribuída a «o Governo, em respostas à Lusa», com o fragmento literal «os 30-50 mil contratos». Saiu «12 dias
   depois» (era intervalo entre datas de publicação). O mesmo no Método.
3. **N3 (comprovativo e art. 36.º desde 2023).** §2 reescrito: até 2023, com o comprovativo, período de transição de
   cinco a dez anos, depois do qual o senhorio podia promover a passagem; desde a Lei n.º 56/2023, estes contratos não
   transitam (art. 35.º, n.º 1); «o mesmo vale» para os 65+ ou deficiência, que já antes só passavam por acordo (N26).
   Saiu «Desde 2023, os contratos destes inquilinos já não transitam», que sugeria um contraste que a lei não faz.
   Método atualizado (5, 8 e 10 anos).
4. **L1.** «No máximo cerca de 17%» → «no máximo 17%» (Q2 e §2; o V2 e o Método já diziam «no máximo»).
5. **L2.** «Cinco salários mínimos anuais» → «cinco vezes o salário mínimo anual», com a escala do limiar (N30: segundo
   a PlanAPP, inclui a larga maioria dos rendimentos dos agregados portugueses) e «Não é um retrato de pobreza.» Citamos
   a forma da p. 22 («inclui»), parafraseada; a p. 12 diz «abranja». Título do V2 sem «só». Método com a mesma nota.
6. **L3.** Uma frase no §2 sobre o que muda com a passagem ao regime novo (ver nota 8 para o editor).
7. **L4.** §4 e caixa final: as estimativas do Governo são «de quantos contratos anteriores a 1990 existem hoje»; o
   Método acrescenta que contam contratos anteriores a 1990, não contratos fora do regime novo.
8. **L5.** (c) etiqueta do segmento do V2: «até 21 084 (pessoas; as casas são no máximo isto)». (a), (b) e (d) aceites
   pela revisão, sem mudança. Acrescentado também, no §2, que a transição depende de o senhorio a iniciar (F3, p. 12),
   para que os 83% sem pedido não se leiam como rendimentos altos.

---

## Alterações da revisão 1

As correções de `revisao-1.md` (pontos 1–5 e texto revisto da secção 6), com o dossier corrigido como fonte:

1. **«Proteção» (C31, ponto 3).** Subtítulo, palpite Q2, gráfico V2 (título, rótulos, legenda), §2, §4, caixa final,
   «Em resumo» e Método dizem agora «pediram o comprovativo pelo menos uma vez entre 2013 e 2022», nunca «têm a
   proteção». Acrescentada a proteção do art. 36.º (65 ou mais anos ou deficiência ≥ 60%), que os dados não contam
   (N26), e que o pedido era anual e o número é cumulativo (N7). Q2 e V2 dizem «no máximo cerca de 17%» (N13). Nenhuma
   barra se chama «protegidos», «sem proteção» ou «congelada»; o resto é «sem pedido registado» (restrição do dossier
   V1). O componente passou de `ProtectionBarsChart` a `OldContractsBreakdownChart`.
2. **ECO (C24).** Deixou de ser a prova da crença. A abertura cita agora a Lusa no Observador de 21/11/2023 (F7),
   indicada no dossier como prova sem ressalva; o ECO fica no 2.º parágrafo como exemplo de quem pôs a ressalva no
   título («universo potencial»).
3. **DN (C25).** Citado com «Existirão», e apresentado como conjetura («arriscava»). No §4, «150 mil», «124 mil» e
   «120 mil» deixaram de estar entre aspas, porque não são citações literais.
4. **Atualização anual (C28).** «Desde 2023, a lei manda atualizar» cortado. Agora: «desde 2023, a lei diz
   expressamente que o senhorio pode atualizar estas rendas todos os anos pelo coeficiente» (N27: o que é de 2023 é a
   remissão expressa dos arts. 35.º e 36.º para o coeficiente; a iniciativa é do senhorio).
5. **«Nenhuma estatística oficial» (C30).** Mantido, porque o dossier confirma que não há contagem oficial. Acrescentadas
   as duas estimativas do Governo de julho de 2026, contraditórias e sem método, e que não estão no texto da PL (N28):
   desenvolvidas no §1, resumidas no §4, na caixa final, no «Em resumo» e no Método. O contador ficou com «nenhuma
   estatística oficial diz» e passou a falar do regime («quantas continuam fora do regime novo») em vez de «congelada».
   A revisão sugeria «do INE» em vez de «oficial» até C30 estar fechado; com N28 fechado, volta «oficial».
6. **PL 103/XVII (C27).** «Aprovada na generalidade em setembro e, a 30 de novembro de 2026, em discussão na
   especialidade no Parlamento», com fonte F11/N29 (não F8). Mantida a nota [EDITOR] para confirmar à publicação.
7. **N19 (C32).** «Têm mais de 70 anos, segundo o estudo», sem data (a PlanAPP não a dá). O dossier sugere acrescentar
   «(novembro de 2023)»; seguimos o pedido do editor-chefe de não pôr data.
8. **Citação PlanAPP (F3).** «Não se traduz num novo contrato» atribuída à p. 23 (literal); «continua a responder»
   suavizado para «pela regra do questionário, … deve continuar a responder».
9. **Termos explicados (legibilidade 1–2).** NRAU (Novo Regime do Arrendamento Urbano, de 2006) na abertura;
   comprovativo, RABC e período de transição num parágrafo novo no §2 («Terceira pista»), antes do Q2, só com factos do
   dossier (N26, N27, N7). A frase sugerida pela revisão «o contrato não pode terminar» não está no dossier e não entrou;
   ficou «depois de uma primeira atualização, a renda ficava nesse valor» (N27, versões de 2012 do art. 35.º, n.º 4).
10. **Média contra mediana (ponto 3).** Cortada a comparação dos 166,54 euros com o escalão «300 a 399,99 euros»; fica só
    a média do grupo. O V3 mostra a comparação como-com-como.
11. **Língua e legibilidade (pontos 4 e 5).** Subtítulo com dois números em vez de seis; parágrafo de números do §1
    aliviado (só 151 620, 16,4% e 34,5%; as contagens ficam no V1); Q1 retirado; «euros» por extenso no texto corrido,
    «€» só dentro dos gráficos (norma das páginas publicadas); «−43,6%» saiu do «Em resumo» (fica «43,6% a menos» no §1); vírgula antes de «e»
    no parágrafo da D. Amélia trocada por ponto; título do §4 «E porque é que isto te interessa?»; «Postos ao lado» →
    «Em relação aos»; «Dos 21 614 inquilinos que pediram».
