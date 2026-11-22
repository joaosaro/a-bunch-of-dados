# Revisão 3: lei-das-rendas (parte 1), volta parcial

- Revisto a 2026-11-21 por: editor-economico (terceira volta, parcial).
- Ficheiros: `rascunho.md` (versão 3, com as alterações por registar), `dossier.md` e `mapa-numeros.md`, comparados com o
  commit 1744b38 (`git diff 1744b38 -- …`). Usei a `revisao-2.md` só para a estrutura e para saber o que já estava decidido.
- Data de publicação: continua por indicar. Assumi 21 de novembro de 2026, como nas voltas 1 e 2.
- Âmbito desta volta: só o que mudou desde 1744b38. São cinco blocos: (1) o V2, que passou de cartões a um gráfico de
  pêndulo com quatro momentos, e a N88; (2) o V3, que passou a ter uma barra de tempo, mês a mês; (3) o V4 e o texto da
  renda real, com a base mudada para 2000 = 100 e a série a começar em 1976; (4) o acordo PSD–Chega na secção 5 (N89);
  (5) as fontes F27 e F28, os Dados e o Método. Não revi as passagens que não mudaram, a não ser quando uma alteração as
  deixou incoerentes (o nome do download da renda real e a frase «Antes de veres a lista»).
- Método: só comparei o rascunho com o dossier, porque o pedido limita esta volta aos três ficheiros. Não abri fontes
  primárias, CSV nem código. Os valores rebaseados da renda real foram conferidos por coerência interna: todos resultam
  dos valores verificados nas voltas 1 e 2 multiplicados pelo mesmo fator (ver C29).
- Os marcadores [Vn], [Qn] e [Nn] não são texto do artigo. As personagens são fictícias e assumidas como tal.

**A quem cabe cada correção:**
- **(a) Dossier:** número ou facto errado, ou em falta, no próprio dossier. Cabe ao analista.
- **(b) Números e factos do rascunho:** número, facto ou raciocínio do rascunho diferente do dossier, fora dele ou mal
  apoiado. Cabe ao jornalista (e ao analista quando depende de dados).
- **(c) Língua e legibilidade:** PT-PT, gramática, clareza, acessibilidade do texto. Cabe ao jornalista ou ao editor.

---

## 1. Veredito

**Publicar com correções.**

As alterações estão, no essencial, bem feitas. Todos os números novos batem com o dossier: as frases do V2 (4 / 3 / 7
hoje; 3 / 4 / 3 / 4 com a proposta), as duas frases de exemplo do V3 (8 meses; março de 2021; 34 meses) e os valores da
renda real em base 2000 (164, 62, 116, 97, 99). O rebaseamento é coerente: o fator é o mesmo em todas as linhas e as
variações não mudam. O acordo PSD–Chega está bem resumido e no tom certo. O título e o argumento principal não mudam.

Há três correções bloqueantes:
1. A N88 descreve a regra de hoje dos atrasos repetidos «com aviso depois do 3.º» atraso. Se esse aviso não existia em
   2012, a regra não está «como em 2012» e a contagem 4 / 7 / 3 (e os «10 de 14») mexe. É preciso confirmar.
2. O rascunho não diz o que mostra a barra de tempo do V3 a partir de junho de 2022. A suspensão não tem data de fim e
   não pode haver uma contagem de meses nesse período.
3. O download da renda real ainda diz «1948–2025».

O resto são recomendações. As mais úteis: tirar o «Sem mudança neste passo» do V2, que contradiz a secção 1 no despejo
no balcão; completar e clarificar o acordo PSD–Chega; evitar «62» e «62%» lado a lado na descrição do V4.

### Correções por ordem de prioridade

| # | A quem cabe | Onde | Correção | Bloqueante ou recomendação |
|---|---|---|---|---|
| 1 | (a) dossier, com efeito em (b) | N24 e N88; V2 (frase de hoje); secções 2 e 5; Em resumo | A N88 diz que hoje os atrasos repetidos dão despejo «com aviso depois do 3.º» (CC 1083.º, n.º 6). Se esse aviso foi acrescentado depois de 2012 (julgo que pela Lei n.º 13/2019, mas não o confirmei nesta volta), a regra não está «como em 2012». Há duas saídas. **(i)** Reclassificá-la como «caiu em parte» («só mudou um dos seus elementos», como diz o Método). Isso dá 3 / 7 / 4 e 11 de 14, e a proposta passa a mexer em 9 de 11; muda o texto da secção 2, a frase de hoje do V2, a secção 5, o Em resumo e a A1/A4. **(ii)** Manter «ficou» e explicar no dossier porque é que o aviso não conta. Nesse caso, a linha do V2 não pode dizer «Sem mudança neste passo» (ver a 5) | **Bloqueante** (confirmar antes de publicar) |
| 2 | (b) números e factos | V3, barra de tempo | O rascunho só descreve dois meses. Falta dizer o que aparece (rótulo, traço e frase em `aria-live`) **de junho de 2022 a setembro de 2023**, com a contagem suspensa e sem data para recomeçar (N39, N83; restrição do V3 no dossier: «a suspensão de 2022 não tem data de fim»; o Método diz «não a convertemos numa data»), e **de outubro de 2023 até hoje**, depois de o Mais Habitação decidir que estes contratos não transitam (N40). Nesses meses não pode haver «faltam n meses»: em janeiro de 2023, por exemplo, «falta 1 mês» seria falso. Escrever no rascunho as frases destes estados, para poderem ser revistas (proposta na secção 6) | **Bloqueante** |
| 3 | (b) números e factos | Separador Dados, downloads | «Renda real (IPC das rendas e IPC total), 1948–2025» → «1976–2025». O CSV é agora `renda-real-1976-2025.csv` e a série começa em 1976 (ressalva do dossier) | **Bloqueante** |
| 4 | (b) + (c) | V3, rótulo e frase de abril de 2020 | «O contrato passa ao regime novo em março de 2023» afirma o que nunca aconteceu (a resposta do texto é «Nunca»). Proposta: «Prazo em vigor: março de 2023. Faltam 34 meses.», em paralelo com «Novo prazo: março de 2021.». No rótulo, «em vigor: Lei n.º 43/2017» → «prazo da Lei n.º 43/2017»: a Lei n.º 31/2012 continua em vigor e o que a Lei n.º 43/2017 traz é o prazo. Na primeira frase, «sai…, quando faltavam» → «sai…, quando faltam» (o resto da frase está no presente) | Recomendação |
| 5 | (b) + (c) | V2, «Sem mudança neste passo» | Para as quatro regras que ficaram, o rótulo contradiz a secção 1, que diz que o Mais Habitação «reescreveu boa parte» do procedimento de despejo e revogou quatro dos seus artigos (N86, N10). É também redundante com «Ficou como em 2012» (Hoje) e «Não mexe» (Proposta). Proposta: as regras sem mudança recuam na mesma, mas mostram só o seu rótulo | Recomendação |
| 6 | (b) números e factos | Secção 5, acordo PSD–Chega | (i) A lista lê-se como completa, mas a N89 tem quatro compromissos e falta «reforçar a resposta social ao inquilino e o fundo de emergência habitacional». (ii) «Limitar as cauções e as rendas antecipadas» perde «face à extensão proposta pelo Governo». Sem isso, o leitor lê, um parágrafo depois, que a proposta «propõe acabar com os limites à caução» e julga que há contradição. (iii) A frase tem cerca de 45 palavras: partir em duas. Proposta na secção 5 | Recomendação |
| 7 | (b) números e factos | V2, legenda | «"Uma parte" quer dizer que a regra ficou entre a versão de 2012 e a anterior» não cobre a oposição à renovação (ficaram os avisos de 2012 e juntou-se a regra dos 3 anos). O Método já diz «ou que só mudou um dos seus elementos»: alinhar a legenda com o Método | Recomendação |
| 8 | (b) números e factos | V2, legenda (posição «Nada») | Uma regra que «caiu» fica na mesma posição que em 2006. Isso lê-se como «voltou a ser a de 2006», o que pode não ser verdade. Nas rendas antigas, desde 2023 a renda dos inquilinos com 65 anos ou mais e dos de rendimentos baixos só sobe com o coeficiente, e o NRAU de 2006 tinha uma «atualização faseada» (ressalva do dossier «Retirado das notas»). Hoje pode proteger mais do que em 2006. Juntar à legenda: «"nada" quer dizer que a mudança de 2012 já não se aplica, não que a regra voltou a ser a de 2006». O analista que confirme | Recomendação |
| 9 | (b) números e factos | V2, legenda | A restrição do dossier para o V2 é «marcar a proposta como não estando em vigor». «Ainda pode mudar no Parlamento» → «A proposta do Governo não está em vigor e ainda pode mudar no Parlamento.» | Recomendação |
| 10 | (c) língua e legibilidade | V4, descrição | «Em 1985, em 62: menos 62% do que em 1976.» O índice e a queda dão o mesmo número (coincidência criada pela base nova), e o leitor pode julgar que é gralha. O título já dá os 62%. Proposta: «Em 1976, a renda real estava em 164 (2000 = 100). Em 1985, tinha caído para 62. Em 2025, estava em 116, ainda abaixo de 1976.» | Recomendação |
| 11 | (c) língua e legibilidade | V4, legenda; secção 4, texto | «deixámo-la de fora» e «deixámo-lo de fora»: os pronomes apontam para «base» e para «índice», mas o que fica de fora são os anos antes de 1976. Escrever «deixámos esses anos de fora» (a revisão 2 corrigiu o mesmo problema em «tratamo-la»). No texto, «o índice do INE tem outra base, de cobertura que não documenta» põe o índice como sujeito de «documenta». Escrever: «o índice tem outra base, cuja cobertura o INE não documenta» | Recomendação |
| 12 | (c) língua e legibilidade | V3, legenda | Cinco elementos gráficos, dois deles «círculo vazio» que só se distinguem pelo tamanho. Distingui-los pela forma, ou tirar o pequeno (repete o fim da barra anterior). «O tempo que faltava» → «o tempo que falta, na data escolhida, até ao fim do prazo em vigor» | Recomendação |
| 13 | (c) língua e legibilidade | V2, introdução e legenda | «vê as regras mexer» → «vê como as regras mudam». «Toca numa regra» → «Toca ou clica numa regra» (o V1 diz «Passa o rato ou o dedo»). «passo» e «momento» para a mesma coisa: ficar por «momento», que é a palavra da introdução. «dá a ordem, não a distância» → «as quatro posições são uma ordem, não uma medida». Sem vírgula antes de «ou mais do que isso» | Recomendação |
| 14 | (b) + (c) | V3, reprodução automática | O commit b28a402 diz que a linha do tempo avança sozinha, mas o rascunho não o descreve. Se avança: botão para pausar, respeitar `prefers-reduced-motion` e não anunciar cada mês em `aria-live` durante a reprodução (seriam mais de 150 frases). O nome acessível da barra deve estar em PT-PT («Data»), nunca «slider» | Recomendação |
| 15 | (c) língua e legibilidade | Dados, tabela 5 | A descrição mistura as duas bases numa frase difícil. Proposta: «IPC total e IPC das rendas efetivamente pagas pela habitação (INE, base 2025) e renda real (rendas ÷ total, 2000 = 100), de 1976 a 2025. Antes de 1976, o INE usa outra base (1948 = 100), cuja cobertura não documenta, e esses anos ficam de fora.» | Recomendação |
| 16 | (c) língua e legibilidade | Secção 2, antes do V2 | «Antes de veres a lista» → «Antes de veres as regras»: o V2 deixou de ser uma lista de cartões | Recomendação |
| 17 | (c) língua e legibilidade | Fontes | Falta uma vírgula: «…quem atribui o congelamento a Salazar) F22 (…» → «…a Salazar), F22 (…» | Recomendação |
| 18 | (b) números e factos | Método | Opcional, para o leitor atento. Em «O prazo da D. Amélia»: «Na barra de tempo, contamos os meses inteiros entre o mês escolhido e o do fim do prazo.» (Assim se lê «34 meses» de abril de 2020 a março de 2023, e não 35.) Em «Regra a regra», uma frase sobre as quatro posições e sobre a classificação da proposta (3 / 4 / 3 / 4, N88) | Recomendação |

---

## 2. Verificação de factos

Estados: ✅ Verificado · 🕒 Desatualizado · ⚠️ Impreciso · ❌ Errado · ❓ Não verificável · 📎 Falta fonte · 🔀 Diverge do
dossier · 🚩 Fora do dossier. Nesta volta, «verificado» quer dizer que bate com o dossier. Não reabri as fontes
primárias (ver «Método», no início).

### 2.1 V2: o pêndulo regra a regra

| Nº | ID | Afirmação | Estado | Valor correto / nota | Fonte | Tipo |
|---|---|---|---|---|---|---|
| C1 | N23 | «Antes da Lei Cristas: as catorze regras como estavam no NRAU de 2006.» | ✅ | | N23 | |
| C2 | N23 | «Em 2012, a Lei Cristas mudou as catorze regras.» | ✅ | Verdade por construção: as 14 são regras da Lei Cristas | N23 | |
| C3 | N24–N26 | «Hoje, quatro estão como em 2012, três caíram em parte e sete caíram.» | ✅ dossier / ❓ | Bate com N24–N26. Mas a N88 descreve a regra de hoje dos atrasos repetidos com «aviso depois do 3.º», e a N24 diz que essa regra está como em 2012. Se o aviso é posterior a 2012, a contagem muda (correção 1) | N24–N26, N88 | (a) |
| C4 | N88 | «três voltariam a ser como em 2012» | ✅ | Renovação, oposição, mora | N88, N28 | |
| C5 | N88 | «quatro ficariam entre a regra de hoje e a de 2012» | ✅ | Denúncia, obras, 35.º, 36.º. As quatro «caíram» hoje (N25), por isso «entre a de hoje e a de 2012» é o mesmo que «repõe em parte» | N88, N25 | |
| C6 | N88 | «três iriam além de 2012» | ✅ | Morte (N28) e duas das que ficaram: atrasos repetidos (mais de 3 vezes em 12 meses ou de 4 em 18, aviso depois do 2.º) e despejo no balcão (simplificado) | N88 | |
| C7 | N88 | «quatro ficariam como estão» | ✅ / ⚠️ dossier | Prazo mínimo, contrato sem prazo, purga da mora, habitação própria. O dossier justifica só a purga («o art. 1084.º não está na lista dos artigos alterados»). Falta dizer que artigos se conferiram para a habitação própria (Correções ao dossier, 7) | N88 | (a) |
| C8 | N88 = N28 + N24 | 3 / 4 / 3 / 4 | ✅ | Repõe 3; em parte 4; além 1 + 2 = 3; não mexe 2 + 2 = 4; total 14 | N28, N24, N88 | |
| C9 | N24–N26 | Posições no trilho: Ficou = Tudo; Caiu em parte = Uma parte; Caiu = Nada; proposta que não mexe = fica onde está | ✅ / ⚠️ | O mapeamento é coerente com o dossier. «Nada» coincide com a posição de 2006 e sugere um regresso a 2006 que o dossier não afirma (correção 8) | N24–N26, N88 | (b) |
| C10 | Método | Legenda: «"uma parte" quer dizer que a regra ficou entre a versão de 2012 e a anterior» | ⚠️ | O Método junta «ou que só mudou um dos seus elementos». Sem isso, a oposição à renovação (N33) não cabe na definição (correção 7) | Método; N26, N33 | (b) |
| C11 | N24, N86, N10 | «Sem mudança neste passo» nas regras que ficaram | ⚠️ | No despejo no balcão contradiz a secção 1 (o Mais Habitação reescreveu boa parte do procedimento e revogou quatro artigos). Nos atrasos repetidos, depende da correção 1 (correção 5) | N24, N86, N10 | (b) |
| C12 | N65 | «A proposta do Governo ainda pode mudar no Parlamento.» | ✅ / ⚠️ | Certo, mas a restrição do V2 no dossier pede que se diga que a proposta não está em vigor (correção 9) | N65; dossier §7 (V2) | (b) |

### 2.2 V3: a barra de tempo

| Nº | ID | Afirmação | Estado | Valor correto / nota | Fonte | Tipo |
|---|---|---|---|---|---|---|
| C13 | N37 | «Junho de 2017: sai a Lei n.º 43/2017, quando faltavam 8 meses para o fim do prazo.» | ✅ | De 14/06/2017 a 01/03/2018 | N37 | |
| C14 | N35; fio B | «Novo prazo: março de 2021.» | ✅ | 8 anos desde março de 2013 (01/03/2021) | N35; dossier §6 | |
| C15 | N36; fio B | «Abril de 2020: está em vigor a Lei n.º 2/2020. O contrato passa ao regime novo em março de 2023: faltam 34 meses.» | ✅ número / ⚠️ redação | 34 são os meses inteiros entre abril de 2020 e março de 2023 (de maio de 2020 a fevereiro de 2023). É a mesma regra que dá 8, 11 e 8 nos meses das leis (N37–N39). Um leitor que conte de abril a março chega a 35: dizê-lo no Método (correção 18). «O contrato passa» afirma o que nunca aconteceu (correção 4) | N36, N37–N39; dossier §6 | (b) + (c) |
| C16 | N35 | Rótulo «2017 · junho · em vigor: Lei n.º 43/2017» | ⚠️ | A Lei n.º 31/2012 não deixou de vigorar. O que vale é o prazo da Lei n.º 43/2017 (correção 4) | N34, N35 | (c) |
| C17 | N39, N83, N40 | O que a barra mostra a partir de junho de 2022 | ❓ | Não está no rascunho e não se pode verificar. A restrição do dossier e o Método excluem uma data de fim para a suspensão (correção 2) | N39, N83, N40; dossier §7 (V3) | (b) |
| C18 | fio B | Barra «de março de 2013 a hoje», a começar na resposta da D. Amélia | ✅ | | dossier §6 | |
| C19 | N34–N40 | Título e descrição do V3 («três leis adiaram… e a quarta acabou com ela»; «A última acabou com ele.») | ✅ | O título não mudou. A descrição nova bate com a N40 | N40 | |

### 2.3 V4 e texto da renda real

| Nº | ID | Afirmação | Estado | Valor correto / nota | Fonte | Tipo |
|---|---|---|---|---|---|---|
| C20 | N43 | «Em 1976, a renda real estava em 164 (2000 = 100).» | ✅ | 163,8 | N43 | |
| C21 | N44 | «Em 1985, em 62» / «para 62 em 1985» | ✅ | 61,9 | N44 | |
| C22 | N45 | «menos 62% do que em 1976» | ✅ | 61,9 / 163,8 − 1 = −62,2%. Igual ao valor antigo (53,4 / 141,3 − 1). Na descrição, o «62» e o «62%» lado a lado confundem (correção 10) | N45 | (c) |
| C23 | N50, N43 | «Em 2025, em 116»; «abaixo do nível de 1976» | ✅ | 116 < 164 | N50, N43 | |
| C24 | ressalvas | «A série começa em 1976: antes, o INE usa outra base (1948 = 100), de cobertura que não documenta» | ✅ | Ressalvas «A série da renda real começa em 1976» e «O IPC antes de 1976 tem outra base» | dossier §5 | |
| C25 | N43, N44; E2 | «Depois do congelamento de 1974, a queda é clara: de 164 em 1976 para 62 em 1985» | ✅ | O DL n.º 445/74 estendeu a todo o país o congelamento de Lisboa e do Porto. A secção 4 explica-o, por isso «congelamento de 1974» serve | N43, N44; E2 | |
| C26 | N78 | «recuperaram até meados dos anos 90» | ✅ | 100 em 1995 (2000 = 100) | N78 | |
| C27 | N47, N48 | «de 97 em 2006 para 99 em 2011» | ✅ | 97,2 e 99,3 | N47, N48 | |
| C28 | N49 | «mais 11% entre 2012 e 2019» | ✅ | 99 → 110; a variação não muda com a base | N49 | |
| C29 | N43–N50, N78 | O rebaseamento para 2000 = 100 | ✅ | Fator constante entre os valores novos e os antigos: 163,8 / 141,3 e 61,9 / 53,4 dão 1,159, e 116 / 100 bate com ele; os outros (81 / 70, 100 / 86, 97,2 / 83,8, 99,3 / 85,7) ficam dentro do arredondamento. Em base 2025, o ano 2000 valeria 86,3, dentro do intervalo antigo de N78 (84–88). As variações N45, N49 e N77 não mudam | N43–N50, N78 (versões antiga e nova) | |
| C30 | ressalvas | Método: «pusemos 2000 = 100»; «Por isso a série começa em 1976» | ✅ | | dossier §5, §8 | |
| C31 | ressalva | Dados, tabela 5: «2000 = 100; os índices do INE em base 2025, desde 1976» | ✅ / ⚠️ redação | Os factos estão certos, mas a frase lê-se mal (correção 15) | dossier §5 | (c) |
| C32 | ressalva | Downloads: «Renda real (IPC das rendas e IPC total), 1948–2025» | ❌ | → 1976–2025. O CSV é `renda-real-1976-2025.csv` (correção 3) | dossier §5 | (b) |

### 2.4 Secção 5: o acordo PSD–Chega

| Nº | ID | Afirmação | Estado | Valor correto / nota | Fonte | Tipo |
|---|---|---|---|---|---|---|
| C33 | N89, N65 | «O Chega absteve-se depois de assinar com o PSD um acordo escrito» | ✅ | A N89 diz que foi assinado antes da votação na generalidade, por Hugo Soares e André Ventura. A N65 liga a abstenção ao acordo | N89, N65 | |
| C34 | N89 | «o PSD promete limitar as cauções e as rendas antecipadas» | ✅ / ⚠️ | A N89 diz: limitar «a exigência de pagamentos antecipados e cauções, face à extensão proposta pelo Governo». Falta «face ao que a proposta deixa pedir» (correção 6) | N89 | (b) |
| C35 | N89 | «proteger os idosos com contratos anteriores a 1990» | ✅ | A N89 junta «sobretudo os mais carenciados»; pode ficar de fora | N89 | |
| C36 | N89 | «nos despejos, distinguir quem não paga de propósito de quem não consegue pagar» | ✅ | A N89 diz «incumprimento reiterado e propositado». Pode juntar-se «repetidamente» | N89 | |
| C37 | N89 | A lista de três compromissos | ⚠️ | São quatro: falta reforçar a resposta social ao inquilino e o fundo de emergência habitacional (correção 6) | N89 | (b) |
| C38 | N89 | «O acordo não tem números nem artigos» | ✅ | «Sem números nem artigos» | N89 | |
| C39 | N65 | «Está agora em discussão na especialidade» | ✅ | Reconfirmado a 21/11: a AR não regista nenhuma fase depois da baixa à comissão | N65 | |

### 2.5 Fontes, Dados e Método

| Nº | ID | Afirmação | Estado | Valor correto / nota | Fonte | Tipo |
|---|---|---|---|---|---|---|
| C40 | §9 | «A lista da secção 9 do dossier (F1–F28)»; «F23–F26 (Imojuris, DECO e KPMG…)»; «F27–F28 (RTP e Observador: acordo PSD–Chega)» | ✅ | Bate com a secção 9. Falta uma vírgula (correção 17) | dossier §9 | (c) |
| C41 | mapa | Linhas novas do mapa (V2, V3, V4, N89) | ✅ | Batem com o rascunho e o dossier. Pormenor: na linha «V2, linhas», a posição no trilho depende também de N24–N26 | mapa-numeros.md | |

---

## Correções ao dossier

Para o analista (tipo **a**). Só a primeira pode mudar números do texto.

1. **N24 e N88, atrasos repetidos (bloqueante, a confirmar).** A N88 diz que hoje o despejo por atrasos repetidos exige
   «aviso depois do 3.º» atraso (CC 1083.º, n.º 6). A N24 diz que esta regra está como em 2012. Confirmar na PGDL (F1,
   versões do art. 1083.º) se o n.º 6 já estava na versão da Lei n.º 31/2012. Julgo que foi a Lei n.º 13/2019 a
   acrescentá-lo, mas não o confirmei nesta volta. Se for posterior a 2012, há duas saídas: reclassificar a regra como
   «caiu em parte» (N24 = 3, N26 = 4, N27 = 11, N28 = 9 de 11; muda A1, A4, E1 e o texto) ou justificar na N24 porque é que
   o aviso não conta. Ver a correção 1.
2. **Achado «Contexto (renda real)».** «Números: N41–N51» → «N43–N51». A N41 e a N42 foram retiradas.
3. **Secção 4, cabeçalho.** «Fontes: ver a secção 9 (F1…F26)» → «(F1…F28)».
4. **Ressalva «O IPC antes de 1976 tem outra base».** Tirar «A coluna do CSV chama-se agora `base_desde_1976`». Contradiz
   a ressalva nova, que diz que o CSV já não tem essa coluna.
5. **Ressalva «Base da renda real: 2000 = 100».** Tirar «o pico» de «As variações…, o pico, o mínimo… não mudam». O pico
   era o de 1973, que saiu da série.
6. **N43, fonte.** O nome do CSV estava na N41, que foi retirada, e as linhas seguintes dizem «idem». Escrever na N43
   «F11; `renda-real-1976-2025.csv`».
7. **N88, «não mexe».** Para a purga da mora, o dossier diz que o art. 1084.º não está entre os alterados. Fazer o mesmo
   para a denúncia para habitação própria (CC 1101.º, al. a), 1102.º e 1103.º) e para o prazo mínimo e o contrato sem
   prazo, indicando os artigos conferidos.
8. **N89, F27 e F28.** As duas notícias foram lidas por leitura automática e os títulos tirados do endereço. Como é o
   único facto novo no corpo do texto, o analista deve lê-las diretamente antes de publicar, ou encontrar o texto do
   acordo. Não é provável que mude a frase: as duas fontes são independentes e coincidem.
9. **V3, secção 7.** Juntar à restrição «a suspensão de 2022 não tem data de fim»: «na barra de tempo, sem contagem de
   meses durante a suspensão nem depois de outubro de 2023».

---

## 3. Rigor económico e jurídico

- **(b) Um trilho com quatro posições diz mais do que três etiquetas.** Passar de «caiu» a «nada da mudança de 2012» é
  razoável. Mas pôr o ponto na mesma posição de 2006 sugere que a regra voltou a ser a de 2006. Nas rendas antigas, a
  regra de hoje (desde 2023, só o coeficiente para os inquilinos com 65 anos ou mais e para os de rendimentos baixos) pode
  proteger mais do que a de 2006, que tinha uma atualização faseada. A escala tem «vai além» do lado de 2012, mas não tem
  posição para o outro lado. A frase proposta na correção 8 resolve isto sem mexer no gráfico.
- **(b) A contagem das regras assenta numa classificação que a N88 põe em causa** (correção 1). Não é um erro provado, é
  uma incoerência interna do dossier, que se resolve abrindo uma página da PGDL.
- **(b) Uma contagem de meses só faz sentido com um prazo.** Durante a suspensão de 2022 não havia prazo. Se a barra
  continuar a contar até março de 2023, o gráfico diz o contrário do texto e do Método (correção 2).
- **(b) O acordo PSD–Chega e a caução.** Sem «face ao que a proposta deixa pedir», o leitor lê «o PSD promete limitar as
  cauções» e logo a seguir «propõe acabar com os limites à caução», e não percebe que o acordo trava parte da proposta.
  Com a nuance, a secção ganha: mostra que o texto final deve ser diferente do que entrou.
- **Renda real: bem feito.** Começar em 1976 tira do gráfico os anos de cobertura desconhecida, sem perder o argumento: a
  queda de 1976 a 1985 e o nível de 2025 abaixo de 1976 não dependem desses anos. O rebaseamento para 2000 é neutro e não
  muda nenhuma variação. O texto continua a dizer que o índice não mostra se a evolução foi por causa das leis.

---

## 4. Revisão linguística

**Ortografia / AO90**
- Sem erros nas passagens novas.

**Brasileirismos e anglicismos**
- «slider» só aparece nas notas de desenho, e está bem. No texto visível e no nome acessível da barra, usar «data» ou
  «barra de tempo».

**Números e unidades**
- «2000 = 100» está igual em todo o lado. A descrição do V4 junta o índice 62 e a queda de 62% (correção 10).
- V3: «faltam 34 meses» está certo com a regra dos meses inteiros. Dizê-lo no Método (correção 18).

**Gramática**
- «deixámo-la de fora» (V4) e «deixámo-lo de fora» (texto): pronomes ambíguos → «deixámos esses anos de fora».
- «o índice do INE tem outra base, de cobertura que não documenta»: o sujeito de «documenta» passa a ser o índice →
  «cuja cobertura o INE não documenta».
- «vê as regras mexer» → «vê como as regras mudam» (ou «vê as regras a mudar»).
- «nada, uma parte, tudo, ou mais do que isso» → sem vírgula antes de «ou».
- «sai a Lei n.º 43/2017, quando faltavam 8 meses» → «quando faltam» (presente, como o resto da frase).
- Fontes: falta uma vírgula depois de «Salazar)».

---

## 5. Legibilidade

1. **A descrição do V4 sem dois «62» seguidos.**
   - Antes: «Em 1976, a renda real estava em 164 (2000 = 100). Em 1985, em 62: menos 62% do que em 1976. Em 2025, em 116.»
   - Depois: «Em 1976, a renda real estava em 164 (2000 = 100). Em 1985, tinha caído para 62. Em 2025, estava em 116,
     ainda abaixo de 1976.»
2. **O acordo PSD–Chega em duas frases, completo.**
   - Antes: «O Chega absteve-se depois de assinar com o PSD um acordo escrito: o PSD promete limitar as cauções e as rendas
     antecipadas, proteger os idosos com contratos anteriores a 1990 e, nos despejos, distinguir quem não paga de
     propósito de quem não consegue pagar.»
   - Depois: «O Chega absteve-se depois de assinar com o PSD um acordo escrito. Nele, o PSD promete limitar as cauções e as
     rendas pagas adiantadas, face ao que a proposta deixa pedir, e proteger os idosos com contratos anteriores a 1990.
     Promete também reforçar a resposta social aos inquilinos e o fundo de emergência habitacional e, nos despejos,
     distinguir quem não paga, repetidamente e de propósito, de quem não consegue pagar.»
3. **A frase de abril de 2020 sem afirmar o que não aconteceu.**
   - Antes: «Abril de 2020: está em vigor a Lei n.º 2/2020. O contrato passa ao regime novo em março de 2023: faltam 34
     meses.»
   - Depois: «Abril de 2020: vale o prazo da Lei n.º 2/2020, a Lei do Orçamento para 2020. Prazo em vigor: março de 2023.
     Faltam 34 meses.»
4. **O que fica de fora antes de 1976.**
   - Antes: «Começa em 1976: antes, o índice do INE tem outra base, de cobertura que não documenta, e deixámo-lo de fora.»
   - Depois: «Começa em 1976: antes, o índice tem outra base, cuja cobertura o INE não documenta, e deixámos esses anos de
     fora.»
5. **A legenda do V2 com a escala explicada.**
   - Antes: «A classificação é nossa, regra a regra, e dá a ordem, não a distância: «uma parte» quer dizer que a regra
     ficou entre a versão de 2012 e a anterior.»
   - Depois: «A classificação é nossa, regra a regra. As quatro posições são uma ordem, não uma medida: «uma parte» quer
     dizer que a regra ficou entre a versão de 2012 e a anterior, ou que só mudou um dos seus elementos; «nada» quer dizer
     que a mudança de 2012 já não se aplica, não que a regra voltou a ser a de 2006.»

---

## 6. Texto revisto

Só as passagens que mudaram desde 1744b38. As correções de língua estão aplicadas sem marca. As alterações de facto,
número ou sentido estão marcadas com **[EDITOR: …]**. Mantive os [Nn] e as notas de desenho onde eram precisas. O resto do
rascunho fica como está.

### Secção 2, antes do V2

… Antes de veres as regras, pensa na Sónia: com a Lei Cristas, que regras mudavam para ela e para a D. Amélia?

### V2 (texto visível e frases)

- **Título:** «A Lei Cristas, regra a regra».
- **Introdução:** «O que dizia a lei antes (NRAU de 2006), o que a Lei Cristas mudou em 2012, o que lhe aconteceu depois e
  o que faria a proposta do Governo que está no Parlamento. Escolhe um momento e vê como as regras mudam.»
- **Botões:** 2006 / 2012 / Hoje / Proposta (abre em Hoje).
- **Rótulos:** em Hoje, Ficou como em 2012 / Caiu em parte / Caiu; na Proposta, Repõe a regra de 2012 / Volta a mexer, a
  meio caminho / Não mexe / Vai além de 2012. **[EDITOR: sem «Sem mudança neste passo». As regras que não mudam recuam na
  mesma e mostram o seu rótulo. No despejo no balcão, o rótulo genérico contradiz a secção 1 (N86, N10).]**
- **Frases por momento (`aria-live`):** «Antes da Lei Cristas: as catorze regras como estavam no NRAU de 2006.» / «Em
  2012, a Lei Cristas mudou as catorze regras.» / «Hoje, quatro estão como em 2012, três caíram em parte e sete caíram.»
  **[EDITOR: depende da confirmação dos atrasos repetidos (Correções ao dossier, 1).]** / «Com a proposta do Governo, três
  voltariam a ser como em 2012, quatro ficariam entre a regra de hoje e a de 2012, três iriam além de 2012 e quatro
  ficariam como estão.»
- **Legenda:** «Cada linha é uma regra. O ponto mostra quanto da mudança feita pela Lei Cristas se aplica em cada momento:
  nada, uma parte, tudo ou mais do que isso. O círculo vazio mostra onde a regra estava no momento anterior. A
  classificação é nossa, regra a regra. As quatro posições são uma ordem, não uma medida: «uma parte» quer dizer que a
  regra ficou entre a versão de 2012 e a anterior, ou que só mudou um dos seus elementos; «nada» quer dizer que a mudança
  de 2012 já não se aplica, não que a regra voltou a ser a de 2006. **[EDITOR: definição alinhada com o Método; a frase
  sobre «nada» evita ler um regresso a 2006 que o dossier não afirma.]** Toca ou clica numa regra para ler as quatro
  versões e o artigo da lei; a tabela completa está no separador Dados. A proposta do Governo não está em vigor e ainda
  pode mudar no Parlamento. **[EDITOR: restrição do V2 no dossier.]** Fontes: Código Civil e NRAU, nas versões de cada
  data; Lei n.º 31/2012 e as leis que a alteraram, indicadas em cada regra; Proposta de Lei n.º 103/XVII.»

### V3 (texto visível e frases)

- **Rótulo por baixo do gráfico:** «2017 · junho · prazo da Lei n.º 43/2017». **[EDITOR: «em vigor» → «prazo da»; a Lei
  n.º 31/2012 continua em vigor.]**
- **Botões:** «‹ Lei anterior» / «Lei seguinte ›».
- **Frases em `aria-live`, exemplos:**
  - «Junho de 2017: sai a Lei n.º 43/2017, quando faltam 8 meses para o fim do prazo. Novo prazo: março de 2021.»
  - «Abril de 2020: vale o prazo da Lei n.º 2/2020, a Lei do Orçamento para 2020. Prazo em vigor: março de 2023. Faltam
    34 meses.» **[EDITOR: sem «o contrato passa ao regime novo», que nunca aconteceu.]**
  - **[EDITOR: acrescentar e rever as frases dos outros estados. Propostas, a conferir com N39, N40 e N83:]**
    - De junho de 2022 a setembro de 2023, sem traço nem contagem: «Julho de 2022: a contagem do prazo está suspensa pela
      Lei n.º 12/2022, sem data para recomeçar.»
    - De outubro de 2023 em diante: «Outubro de 2023: o Mais Habitação (Lei n.º 56/2023) decide que estes contratos não
      passam ao regime novo.»
- **Título:** «O prazo que nunca chegou: três leis adiaram a passagem das rendas antigas ao regime novo e a quarta acabou
  com ela».
- **Descrição:** «Arrasta a data e vê o prazo fugir: cada vez que se aproximava, saía uma lei que o empurrava. A última
  acabou com ele.»
- **Legenda:** «Exemplo de uma inquilina fictícia (a D. Amélia) com contrato anterior a 1990 e rendimentos abaixo de cinco
  salários mínimos anuais, que respondeu à carta da senhoria em março de 2013. Arrasta a data ou salta de lei em lei.
  Linha vertical: a data escolhida. Ponto preto: data da lei. Barra: até quando ia o período de transição com essa lei.
  Traço: o tempo que falta, na data escolhida, até ao fim do prazo em vigor, marcado com um círculo vazio. **[EDITOR:
  distinguir pela forma, e não só pelo tamanho, a marca do «prazo que estava em vigor quando a lei saiu», ou tirá-la; o
  fim da barra anterior já o mostra.]** Fontes: …» (como está).
- **[EDITOR: se a barra avança sozinha, descrevê-lo aqui: botão para pausar, `prefers-reduced-motion` e sem anúncios em
  `aria-live` durante a reprodução.]**

### V4

- **Título:** como está.
- **Descrição:** «Em 1976, a renda real estava em 164 (2000 = 100). Em 1985, tinha caído para 62. Em 2025, estava em 116,
  ainda abaixo de 1976.» **[EDITOR: sem «menos 62%» ao lado do índice 62; os 62% estão no título.]**
- **Legenda:** «Renda real = índice de preços das rendas efetivamente pagas pela habitação ÷ índice de preços no
  consumidor total, 2000 = 100. Mede quanto subiu o preço de arrendar as casas já arrendadas (contratos antigos e novos)
  face aos outros preços; não é a renda de quem procura casa hoje. A série começa em 1976: antes, o INE usa outra base
  (1948 = 100), cuja cobertura não documenta, e deixámos esses anos de fora. De 1979 a 1983 as rendas sobem exatamente
  6,7% por ano, o que sugere valores estimados.» Fonte: INE, IPC base 2025 (indicador 0014641).

### Secção 4, texto da renda real

A linha mede a renda das casas já arrendadas, contratos antigos incluídos, comparada com os outros preços. Começa em
1976: antes, o índice tem outra base, cuja cobertura o INE não documenta, e deixámos esses anos de fora. Depois do
congelamento de 1974, a queda é clara: de 164 em 1976 para 62 em 1985 [N43, N44].

Com a Lei n.º 46/85 e o Regime do Arrendamento Urbano de 1990 (RAU), as rendas recuperaram até meados dos anos 90 [N78].
Depois andaram devagar: com o NRAU, de 97 em 2006 para 99 em 2011 [N47, N48]; com a Lei Cristas em vigor, mais 11% entre
2012 e 2019 [N49]. O índice não mostra se foi por causa das leis. Em 2025 estavam em 116, abaixo do nível de 1976 [N50,
N43]. Quem procura casa hoje enfrenta outra realidade, a das rendas dos contratos novos, que já mostrámos noutro artigo.

### Secção 5, primeiro parágrafo

A 12 de agosto de 2026, o Governo de Luís Montenegro entregou na Assembleia da República a Proposta de Lei n.º 103/XVII,
que pede autorização para o Governo mudar por decreto-lei o NRAU, o Código Civil, o Código de Processo Civil e o regime das
obras em prédios arrendados. Foi aprovada na generalidade, a primeira votação, a 30 de setembro, com os votos a favor do
PSD, da IL e do CDS-PP, a abstenção do Chega e os votos contra do PS, do Livre, do PCP, do BE, do PAN e do JPP [N65]. O
Chega absteve-se depois de assinar com o PSD um acordo escrito. Nele, o PSD promete limitar as cauções e as rendas pagas
adiantadas, face ao que a proposta deixa pedir, e proteger os idosos com contratos anteriores a 1990. Promete também
reforçar a resposta social aos inquilinos e o fundo de emergência habitacional e, nos despejos, distinguir quem não paga,
repetidamente e de propósito, de quem não consegue pagar. **[EDITOR: entra o quarto compromisso e a nuance «face à
extensão proposta pelo Governo», ambos da N89.]** O acordo não tem números nem artigos [N89]. Está agora em discussão na
especialidade, artigo a artigo, e ainda pode mudar. Nada disto está em vigor.

### Fontes

A lista da secção 9 do dossier (F1–F28). Face à página atual, acrescentar: F19 (Observador, 2014: proposta do Governo
PSD/CDS), F20 (posse dos XXI e XXIV Governos: oito anos de governos PS), F21 (Sarsfield Cabral, Renascença, 2016: quem
atribui o congelamento a Salazar), F22 (Declaração de Retificação n.º 59-A/2012), F23–F26 (Imojuris, DECO e KPMG, resumos
da proposta) e F27–F28 (RTP e Observador: acordo PSD–Chega).

### Separador Dados

- **Tabela 5, Renda real:** «IPC total e IPC das rendas efetivamente pagas pela habitação (INE, base 2025) e renda real
  (rendas ÷ total, 2000 = 100), de 1976 a 2025. Antes de 1976, o INE usa outra base (1948 = 100), cuja cobertura não
  documenta, e esses anos ficam de fora.»
- **Downloads:** «… · Renda real (IPC das rendas e IPC total), 1976–2025 · …» **[EDITOR: era «1948–2025»; o CSV é
  `renda-real-1976-2025.csv`.]**

### Separador Método

- **Renda real:** como está.
- **O prazo da D. Amélia (opcional):** juntar no fim «Na barra de tempo, contamos os meses inteiros entre o mês escolhido e
  o do fim do prazo; durante a suspensão de 2022 não há contagem.»
- **Regra a regra (opcional):** juntar «No gráfico, cada regra ocupa uma de quatro posições: nada, uma parte, tudo ou mais
  do que a mudança de 2012. Com a proposta, três voltariam a 2012, quatro ficariam entre a regra de hoje e a de 2012, três
  iriam além de 2012 e quatro ficariam como estão [N88].»

---

## 7. Fontes consultadas

Consultadas a 21 de novembro de 2026.

- `editorial/lei-das-rendas/rascunho.md`, `dossier.md` e `mapa-numeros.md`, na árvore de trabalho atual e no commit
  1744b38 (`git diff 1744b38 -- …`).
- `editorial/lei-das-rendas/revisao-2.md`, para a estrutura e para as decisões já tomadas.

Não abri fontes primárias, CSV nem código: esta volta limita-se aos três ficheiros. Por isso ficam por confirmar pelo
analista, na fonte: o n.º 6 do art. 1083.º do Código Civil na versão de 2012 (PGDL, F1; Correções ao dossier, 1); as
notícias F27 e F28 (Correções ao dossier, 8); e as frases da barra de tempo para os meses depois de junho de 2022, no
código (`describeTransitionAt`), quando estiverem no rascunho.
