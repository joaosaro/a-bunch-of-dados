---
name: artigo-e2e
description: Produz um artigo do A Bunch of Dados de ponta a ponta neste repositório, da pauta ao PR, encadeando analista-dados, jornalista-redator com visualizacao-dados e o agente revisor (revisor-dados), sempre com as skills de tema e com paragens para o editor. Usar quando o utilizador pede um artigo novo, quer continuar um artigo em curso ou pergunta em que ponto está um artigo (estado, status, fase, o que falta, gaps).
metadata:
  version: '5.2'
---

# Artigo de ponta a ponta

Esta skill **só organiza o trabalho**: decide a ordem, onde ficam os ficheiros e quando parar para o editor. As regras de conteúdo estão noutras skills e não se repetem aqui:

| Etapa | Skills | O quê |
|---|---|---|
| 0. Pauta | esta skill | Ângulo, escolhido em conversa com o editor |
| 1. Investigação | `analista-dados` + skills de tema | Dossier v1, dados, contas |
| 2. Construção | `jornalista-redator` + `visualizacao-dados` + skills de tema | Texto, gráficos e página, numa só etapa |
| 3. Revisão independente | agente `revisor`: `revisor-dados` + skills de tema | Verificação de factos, raciocínio, gráficos, PT-PT, legibilidade |
| 4. Fecho | esta skill | Correções, testes, publicação, arquivo |

## Quem é quem

- **Editor:** é sempre a pessoa, o João. Lança o artigo, escolhe o ângulo, aprova e decide o que se publica. Nenhuma skill nem agente é «o editor».
- **Revisor:** é sempre o agente automático `revisor`, novo em cada volta, que não viu a investigação nem a construção. Recomenda; não decide.

Se uma destas skills ou o agente não estiver disponível na sessão, para e diz ao utilizador o que falta. Não improvises a etapa. Usa as skills deste repositório (nome sem prefixo), não cópias globais com nomes iguais.

## Temas

Cada tema tem uma skill com as suas fontes, regras de rigor e verificações de revisão. A skill de base dá o método; a de tema acrescenta.

| Tema | Skill de tema | Categorias do site onde é comum |
|---|---|---|
| Economia | `analista-dados-economia` | Habitação, Trabalho, Preços |
| Justiça e direito | `analista-dados-justica` | Qualquer uma, quando há leis ou tribunais |
| Desporto | `analista-dados-desporto` | Desporto |

Um artigo pode ter mais do que um tema (a lei das rendas é economia e justiça). Se nenhum se aplicar (por exemplo, em Cultura ou Sociedade), usa só a skill de base e diz ao editor, na pauta, que não há skill de tema; criar uma nova é decisão dele. Os temas ficam no `estado.md` e na linha «temas» do dossier, e quem investiga, constrói, corrige ou revê carrega as mesmas skills. O tema não é a categoria: a categoria do site é uma só e está em `apps/web/src/lib/catalog/categories.ts`.

## Um só artigo

Cada artigo tem uma só versão: a página do artigo, mais os separadores Dados e Método. Não há versão curta à parte. O artigo conta-se com gráficos: primeiro escolhem-se os gráficos, e o texto só faz a pergunta e explica o que cada gráfico mostra. Cada gráfico fica logo abaixo da pergunta que o introduz e nunca se esconde atrás de um palpite; os palpites do leitor são opcionais. As regras estão em `jornalista-redator` e `visualizacao-dados`.

O corpo tem no máximo 1800 palavras, verificadas por `python3 -I scripts/count-words.py editorial/<slug>/rascunho.md`: corre-o quando o texto fica pronto, depois de cada volta de correções, depois de qualquer mudança de texto pedida pelo editor e na verificação final. Se falhar, corta antes de avançar; não subas o limite.

Os artigos publicados com a versão 3.0 mantêm o Essencial e o Artigo completo e não são convertidos, nem quando são atualizados; os publicados antes da 3.0 também não.

## Versão do fluxo

Este fluxo tem a versão indicada em `metadata.version`. Os artigos indicam essa versão, não o modelo. Antes de mudar qualquer skill ou o agente, ou de preencher a assinatura de um artigo, lê [references/versoes.md](references/versoes.md).

## Onde fica cada coisa

O repositório já tem convenções; o dossier aponta para elas em vez de criar pastas paralelas.

| O quê | Onde |
|---|---|
| Estado, pauta, dossier, rascunho, mapa de números, revisões | `editorial/<slug>/` (ver `editorial/README.md`) |
| Código que vai buscar e calcula os dados | `scripts/build-<slug>.py` |
| CSV para download | `apps/web/public/data/<slug>/*.csv` |
| Dados para a página (gerados pelo script) | `apps/web/src/app/(public)/publicacoes/<slug>/*-data.ts` |
| Lógica de domínio e testes | `apps/web/src/lib/<domínio>/` |
| Criadores de gráficos | `apps/web/src/lib/charts/create-*.ts` |
| Página, separadores Dados e Método, imagem social | `apps/web/src/app/(public)/publicacoes/<slug>/` |
| Registo do artigo | `apps/web/src/app/(public)/content.ts` |

O `<slug>` é curto, em português e sem acentos (ex.: `casa-em-anos-de-salario`). Escolhe-o na etapa 0 e não o mudes depois.

## O ficheiro de estado

Cada artigo tem `editorial/<slug>/estado.md` (modelo em `editorial/_modelo/estado.md`). É ele que permite parar e continuar noutra sessão.

- **Ao começar ou retomar:** lê o `estado.md` e continua da etapa indicada. Se o utilizador disser "continua o artigo da habitação", procura em `editorial/*/estado.md`.
- **Ao fechar cada etapa:** atualiza a etapa, as decisões tomadas e o que está pendente.
- **Artigo começado com a versão 4.0 ou anterior:** mantém a versão registada (se não houver nenhuma, pergunta ao editor) e continua pelo que falta fazer, não pelo nome da etapa. Sem página construída → 2. Página construída e texto ainda não revisto → paragem 2 e depois 3. Página construída e texto já revisto → 4, com uma revisão parcial à página e aos gráficos se a revisão só viu o texto. O que o editor já aprovou continua aprovado; sem SHA registado, compara com o commit da última decisão dele.
- Decisões do editor ficam escritas no estado com a data. Não voltes a perguntar o que já está decidido.

## Modelos e esforço

Valores por defeito. O editor pode mudá-los para um artigo; regista a mudança no estado.

| Etapa | Modelo | Esforço | Porquê |
|---|---|---|---|
| 0. Pauta | Opus | médio | Escolher o ângulo conta, mas é uma conversa com o editor |
| 1. Investigação | Opus | alto | É onde nascem os erros: estimar, emendar séries ou corrigir composição pede cuidado |
| 2. Construção: primeira versão | Opus | alto | Voz, título, PT-PT natural e gráficos interessantes, feitos por quem conhece a história |
| 2. Construção: rondas de mudanças | ver «Rondas de mudanças» | médio, salvo factos novos | Um ajuste pede rapidez; a revisão independente vem depois |
| 3. Revisão independente | **Diferente do que construiu**: Sonnet; Opus se a construção foi feita com outro modelo | alto | Modelo diferente + agente novo = verificação independente. Nunca baixar |
| 4. Fecho: verificação final | Sonnet | médio | Correr testes e comparar números exige cuidado, não raciocínio profundo |
| 4. Fecho: publicação e arquivo | Haiku ou Sonnet | baixo | Commit, PR, estado e índice |
| Atualizar artigo | Sonnet; volta a Opus se o achado principal mudar | médio | Correr o script e comparar CSV |

Como aplicar:
- **Cada etapa no modelo da tabela, automaticamente.** Não consegues mudar o modelo nem o esforço da tua própria sessão, e não peças ao editor que o faça. Quando o modelo ou o esforço recomendados para uma etapa forem diferentes dos da sessão, faz essa etapa num **sub-agente** lançado com `model` e `effort` explícitos, tirados da tabela; esta skill pede-o, por isso podes passar os dois parâmetros. Dá-lhe os caminhos dos ficheiros, o que tem de fazer, as skills a carregar (tabela do início, com as de tema) e as regras que se aplicam (o `AGENTS.md` na etapa 2; a lista da verificação final na etapa 4). A sessão principal coordena: confere o resultado, encaminha o que for preciso e atualiza o estado.
- **Paragens com a sessão principal.** As paragens e as conversas com o editor ficam na sessão principal, seja qual for o modelo dela.
- **Revisão (etapa 3):** usa sempre o agente `revisor` (`.claude/agents/revisor.md`), que já fixa Sonnet e esforço alto. Se o texto ou os gráficos foram feitos com Sonnet (está no estado), passa `model: opus`.
- **Registo:** no histórico do `estado.md`, indica o modelo e o esforço usados em cada etapa (e se foi num sub-agente). Ao fim de alguns artigos, os relatórios de revisão mostram onde aparecem os erros e onde vale a pena mudar o esforço.

## Avisos enquanto um sub-agente trabalha

Sempre que lançares um sub-agente numa etapa (investigação, construção, revisão, correções ou fecho), a sessão principal dá o estado ao editor **de 5 em 5 minutos**, sem ele pedir:
1. Ao lançar o sub-agente, diz a etapa, as skills, o modelo, o esforço e o tempo estimado, e agenda o aviso com `CronCreate` (`*/5 * * * *`, recorrente). Um só aviso por artigo: se já houver um, não cries outro. Se a ferramenta não existir, diz ao editor que não haverá avisos automáticos.
2. Cada aviso tem 3 a 6 linhas: etapa, skill, modelo e esforço; o que já está feito; o que falta; tempo estimado. Se nada mudou desde o anterior, basta uma linha.
3. Tira o estado dos ficheiros do artigo (`git status`, datas e conteúdo de `editorial/<slug>/`, página, capturas). Não leias a transcrição do sub-agente, não o interrompas e não dês resultados por certos antes do relatório dele.
4. Quando não houver sub-agentes a trabalhar no artigo, e sempre antes de uma paragem, apaga o aviso com `CronDelete`.

O texto do agendamento tem de se perceber sozinho: o slug, a pasta do repositório, estas regras e a ordem de se apagar quando já não houver sub-agentes.

## Rondas de mudanças

Depois da primeira versão, nas paragens 2 e 3, escolhe quem faz cada pedido do editor pelo tamanho da mudança, e não pela etapa:

| Mudança | Quem faz | Modelo e esforço |
|---|---|---|
| Pequena: uma frase, uma etiqueta, uma cor, tirar um elemento | Sessão principal, diretamente | Os da sessão |
| Média: redesenhar um gráfico, reescrever uma secção | Sub-agente novo | Opus, médio |
| Factos, dados ou regras de contagem novos | Sub-agente novo, com `analista-dados` e as skills de tema | Opus, alto |

- **Sub-agente novo, e não o da ronda anterior:** dá-lhe só os ficheiros e as decisões de que precisa. Um sub-agente reaproveitado traz todo o contexto das rondas anteriores e fica mais lento. Se o mesmo ainda estiver a trabalhar, junta-lhe o pedido em vez de lançares outro sobre os mesmos ficheiros.
- **Junta pedidos:** se o editor fizer vários seguidos, trata-os numa só ronda.
- **Verifica só o que mudou:** testes, `typecheck` e capturas do que foi tocado. Os testes, o lint, o typecheck, a contagem de palavras e as capturas completas correm uma vez, antes do commit que segue para a revisão, e outra na verificação final.
- **Não muda:** o texto passa primeiro pelo `rascunho.md`, um número novo passa pelo dossier, e as decisões ficam no `estado.md`.

## Quando o editor pede o estado

Quando o editor pergunta em que ponto está um artigo («estado», «status», «em que fase estamos?»), segue [references/pedido-de-estado.md](references/pedido-de-estado.md).

## Fluxo

```
0. Pauta                   → ⏸ 1: conversa com o editor até o ângulo ficar fechado
1. Investigação              (só para se houver um problema nos dados)
2. Construção              → ⏸ 2: o editor vê o artigo feito, aprova os achados e escolhe os gráficos
3. Revisão independente      (agente separado; até 2 voltas)
4. Fecho                   → ⏸ 3: o editor vê o que mudou e diz "publica"
```

Há três paragens. Entre elas, trabalha sem pedir confirmação, salvo um problema nos dados (etapa 1) ou uma revisão que não fecha (etapa 3). Se o utilizador disser que está ausente, para nas paragens e deixa no estado o que precisa de decidir.

### 0. Pauta
1. Cria `editorial/<slug>/` a partir de `editorial/_modelo/` e regista no estado a versão do fluxo.
2. Preenche `pauta.md`: o assunto, os temas (ver "Temas"), a pergunta do leitor, 2–3 ângulos possíveis (cada um com a pergunta, o equívoco provável e os dados que seriam precisos) e se já existem dados no repositório que sirvam (`apps/web/public/data/`, `scripts/`).
3. Faz uma pesquisa rápida para confirmar que os dados de cada ângulo existem; a investigação a sério é na etapa 1.
4. **⏸ Paragem 1:** apresenta os ângulos e itera com o editor: muda, junta ou troca ângulos e volta a confirmar dados as vezes que forem precisas. A pauta fecha quando o editor escolhe um ângulo. Regista a escolha no estado.

### 1. Investigação
1. Usa a skill `analista-dados` com o ângulo escolhido e carrega as skills dos temas registados no estado. Num sub-agente, indica no pedido todas essas skills.
2. Lê o dossier e segue logo para a construção, **exceto** se acontecer uma destas coisas:
   - não há dados para responder à pergunta do leitor, ou a uma coisa que o editor pediu na pauta;
   - nenhum achado surpreende, ou o achado principal contraria o ângulo escolhido;
   - para responder é preciso outra abordagem (outra pergunta, outro período, outra definição).

   Nesse caso, para e mostra ao editor o que se procurou, o que se encontrou e 2–3 saídas (mudar de ângulo, investigar mais, seguir com a limitação dita no artigo). Regista a decisão no estado.

### 2. Construção
O texto, os gráficos e a página são uma só etapa, com a mesma pessoa a conduzir: `jornalista-redator`, com `visualizacao-dados` e as skills de tema.
1. Escreve `rascunho.md` e `mapa-numeros.md` em `editorial/<slug>/` e corre a contagem de palavras (ver «Um só artigo»). Se faltar um número, `analista-dados` acrescenta-o ao dossier. Se a resposta não existir nos dados e isso mudar o artigo, para como na etapa 1.
2. Passa logo à página, sem paragem, segundo [references/construcao.md](references/construcao.md) e o `AGENTS.md`. O `rascunho.md` continua a ser a fonte do texto: uma frase muda primeiro lá e só depois na página.
3. **⏸ Paragem 2:** dá ao editor o endereço local da página a funcionar e, no chat, um resumo curto:
   - o título e duas alternativas de formas diferentes, a pergunta, o veredito de cada equívoco, o achado principal e os secundários, e "o que os dados não permitem dizer";
   - os gráficos do artigo, por ordem, com a pergunta a que cada um responde, e as propostas do dossier que ficaram de fora e porquê;
   - o que ainda não foi revisto: diz que a revisão independente vem a seguir.

   Pergunta, com a ferramenta `AskUserQuestion` (só em texto se não existir), se aprova o título e os achados e que gráficos ficam; a primeira opção é o conjunto que está na página.
4. Itera com o editor até ele aprovar: texto, gráficos, ordem, achados. Um facto novo passa sempre por `analista-dados` e pelo dossier. Regista as decisões no estado e, em «Lições sobre gráficos», o que se aprendeu (ver `visualizacao-dados`).
5. Com a aprovação, faz um commit local no ramo `joaosaro/<slug>` (cria-o se não existir; sem push) e regista o SHA no estado, em «Aprovado pelo editor». É com ele que se mostra, na paragem 3, o que mudou.

Sem aprovação do editor, não avances para a revisão.

### 3. Revisão independente
1. Lança o agente `revisor`, novo em cada volta (ver "Modelos e esforço"). Dá-lhe apenas os caminhos de `rascunho.md`, `dossier.md`, `mapa-numeros.md`, da pasta da página e dos criadores dos gráficos, o endereço local se estiver a correr, e o caminho do relatório, `editorial/<slug>/revisao-<n>.md`. Numa revisão parcial, junta a lista do que mudou desde a anterior, sem a justificar. Não lhe contes as opiniões do editor nem as tuas dúvidas.
2. Encaminha cada correção para quem a deve fazer:
   - número errado **no dossier** → etapa 1 (corrige o script e o dossier; outros artigos podem usar os mesmos dados) e depois texto e gráficos;
   - número, facto, língua, legibilidade ou gráfico → etapa 2, primeiro no `rascunho.md` e depois na página.
3. Decide o que fazer com cada ponto do relatório:

   | Ponto do relatório | O que fazer |
   |---|---|
   | Bloqueante que deita abaixo um achado aprovado ou obriga a tirar um gráfico aprovado | Para e fala com o editor |
   | Outra correção bloqueante, mesmo no título | Aplica e mostra na paragem 3 |
   | Recomendação que muda o título, um achado ou a escolha dos gráficos | Não apliques; fica em «Pendente» para a paragem 3 |
   | Outra recomendação (língua, legibilidade, cortes) | Aplica, ou regista porque não |

4. Se alguma correção mudou um número, um facto ou um gráfico, ou se o veredito foi *Precisa de revisão profunda*, faz nova revisão (`revisao-2.md`). Se o veredito ainda for *Precisa de revisão profunda* ao fim de **2 voltas**, para e expõe o problema ao editor em vez de continuar.
5. Com *Pronto a publicar*, ou *Publicar com correções* já aplicadas e sem nova revisão pendente pelo ponto 4, segue.

### 4. Fecho
1. **Verificação final:** segue a secção «Verificação final» de [references/construcao.md](references/construcao.md). Nada passa à publicação sem isto, e o resultado fica no estado.
2. **⏸ Paragem 3:** nova revisão com o editor, com a página a funcionar. Mostra:
   - o veredito da revisão e **o que mudou desde a aprovação dele** (compara com o SHA registado): cada mudança de substância com antes → depois e porquê; as de língua, só quantas;
   - as recomendações por decidir, uma a uma;
   - o título, o resumo, o número de palavras e os gráficos que vão ser publicados.

   Itera até ele dizer "publica". Se pedir uma mudança num número, num facto ou num gráfico, faz uma revisão parcial (etapa 3) só ao que mudou. Depois de qualquer mudança, repete a verificação final. Um "publica" dado junto com uma mudança vale se a revisão parcial não trouxer bloqueantes nem outras mudanças de substância; se trouxer, volta a mostrar-lhe.
3. **Publicação,** com o "publica": faz commit com uma mensagem no estilo dos anteriores (o que o artigo mostra e uma lista das peças técnicas) e prepara o PR. Na paragem 3, pergunta de uma vez se publica e se podes fazer push e abrir o PR; sem autorização explícita para isso, fica no commit local. Quem faz o merge é o editor; o deploy segue a configuração Vercel do projeto.
4. **Arquivo:** no `estado.md`, etapa `publicado`, data e ligação do PR. Acrescenta uma linha à tabela de `editorial/README.md` com o slug, a data, as fontes principais e quando sai a próxima atualização dos dados (ex.: "INE, Quadros de Pessoal — próxima publicação prevista em …"). Propõe ao editor as lições sobre gráficos que servem para outros artigos.

## Atualizar um artigo publicado
Quando as fontes publicam dados novos ou revistos: atualiza `CONSULTED` e corre o script de novo, compara os CSV antigos e novos, atualiza o dossier, o texto e a página, e passa pelas etapas 3 e 4 só com o que mudou. Se o achado principal mudar, trata-o como um artigo novo a partir da etapa 1. A página indica a data da atualização.
