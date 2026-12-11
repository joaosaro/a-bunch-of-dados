---
name: artigo-e2e
description: Produz um artigo do A Bunch of Dados de ponta a ponta neste repositório, da pauta ao PR, encadeando analista-dados (com as skills de tema), jornalista-redator e o agente revisor (editor-dados), com paragens para o editor. Usar quando o utilizador pede um artigo novo, quer continuar um artigo em curso ou pergunta em que ponto está um artigo (estado, status, fase, o que falta, gaps).
metadata:
  version: '4.0'
---

# Artigo de ponta a ponta

Esta skill **só organiza o trabalho**: decide a ordem, onde ficam os ficheiros e quando parar para o editor (o João). As regras de conteúdo estão noutras skills e não se repetem aqui:

| Etapa | Quem faz | O quê |
|---|---|---|
| Investigação | `analista-dados` + skills de tema | Dossier v1, dados, contas |
| Escrita | `jornalista-redator` | Título, estrutura, fio B, escolha das visualizações, texto |
| Revisão | agente `revisor` (`editor-dados` + skills de tema) | Verificação de factos, raciocínio, PT-PT, legibilidade |
| Implementação | esta skill + `AGENTS.md` | Página Next.js, gráficos, testes |

Se uma destas skills ou o agente não estiver disponível na sessão, para e diz ao utilizador o que falta. Não improvises a etapa. Usa as skills deste repositório (nome sem prefixo), não cópias globais com nomes iguais.

## Temas

Cada tema tem uma skill com as suas fontes, regras de rigor e verificações de revisão. A skill de base dá o método; a de tema acrescenta.

| Tema | Skill de tema | Categorias do site onde é comum |
|---|---|---|
| Economia | `analista-dados-economia` | Habitação, Trabalho, Preços |
| Justiça e direito | `analista-dados-justica` | Qualquer uma, quando há leis ou tribunais |
| Desporto | `analista-dados-desporto` | Desporto |

Um artigo pode ter mais do que um tema (a lei das rendas é economia e justiça). Se nenhum se aplicar (por exemplo, em Cultura ou Sociedade), usa só a skill de base e diz ao editor, na paragem 1, que não há skill de tema; criar uma nova é decisão dele. Os temas ficam no `estado.md` e na linha «temas» do dossier, e quem investiga, corrige ou revê carrega as mesmas skills. O tema não é a categoria: a categoria do site é uma só e está em `apps/web/src/lib/catalog/categories.ts`.

## Um só artigo

Cada artigo tem uma só versão: a página do artigo, mais os separadores Dados e Método. Não há versão curta à parte. O artigo conta-se com gráficos: primeiro escolhem-se os gráficos, e o texto só faz a pergunta e explica o que cada gráfico mostra. Cada gráfico fica logo abaixo da pergunta que o introduz e nunca se esconde atrás de um palpite; os palpites do leitor são opcionais. As regras estão em `jornalista-redator`.

O corpo tem no máximo 1800 palavras, verificadas por `python3 -I scripts/count-words.py editorial/<slug>/rascunho.md`: corre-o no fim do rascunho, depois de cada volta de correções, depois de qualquer mudança de texto pedida pelo editor e na verificação final. Se falhar, corta antes de avançar; não subas o limite.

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
- Decisões do editor ficam escritas no estado com a data. Não voltes a perguntar o que já está decidido.

## Modelos e esforço

Valores por defeito. O editor pode mudá-los para um artigo; regista a mudança no estado.

| Etapa | Modelo | Esforço | Porquê |
|---|---|---|---|
| 0. Pauta | Opus | médio | Escolher o ângulo conta, mas é curto e o editor decide na paragem |
| 1. Investigação | Opus | alto | É onde nascem os erros: estimar, emendar séries ou corrigir composição pede cuidado |
| 2. Rascunho | Opus | alto | Voz, título, fio B e PT-PT natural |
| 3. Revisão | **Diferente do que escreveu o rascunho**: Sonnet; Opus se o rascunho foi feito com outro modelo | alto | Modelo diferente + agente novo = verificação independente. Nunca baixar |
| 4. Implementação | Sonnet; Opus para gráficos D3 à medida | alto | React e Plot seguindo os padrões do repositório; beeswarm, sankey e afins pedem Opus |
| 5. Verificação final | Sonnet | médio | Correr testes e comparar números exige cuidado, não raciocínio profundo |
| 6. Publicação | Haiku ou Sonnet | baixo | Commit e PR |
| 7. Arquivo | Haiku | baixo | Estado e índice |
| Atualizar artigo | Sonnet; volta a Opus se o achado principal mudar | médio | Correr o script e comparar CSV |

Como aplicar:
- **Cada etapa no modelo da tabela, automaticamente.** Não consegues mudar o modelo nem o esforço da tua própria sessão, e não peças ao editor que o faça. Quando o modelo ou o esforço recomendados para uma etapa forem diferentes dos da sessão, faz essa etapa num **sub-agente** lançado com `model` e `effort` explícitos, tirados da tabela; esta skill pede-o, por isso podes passar os dois parâmetros. Dá-lhe os caminhos dos ficheiros, o que tem de fazer e as regras que se aplicam (o `AGENTS.md` na etapa 4; a lista da etapa 5). A sessão principal coordena: confere o resultado, encaminha o que for preciso e atualiza o estado. O mesmo vale para uma parte de uma etapa (por exemplo, gráficos D3 à medida em Opus dentro da etapa 4).
- **Paragens com a sessão principal.** As três paragens e as conversas com o editor ficam na sessão principal, seja qual for o modelo dela.
- **Revisão (etapa 3):** usa sempre o agente `revisor` (`.claude/agents/revisor.md`), que já fixa Sonnet e esforço alto. Se o rascunho foi escrito com Sonnet (está no estado), passa `model: opus`.
- **Registo:** no histórico do `estado.md`, indica o modelo e o esforço usados em cada etapa (e se foi num sub-agente). Ao fim de alguns artigos, os relatórios de revisão mostram onde aparecem os erros e onde vale a pena mudar o esforço.

## Quando o editor pede o estado

Quando o editor pergunta em que ponto está um artigo («estado», «status», «em que fase estamos?»), segue [references/pedido-de-estado.md](references/pedido-de-estado.md).

## Fluxo

```
0. Pauta          → ⏸ o editor escolhe o ângulo
1. Investigação   → ⏸ o editor aprova os achados
2. Rascunho
3. Revisão        (agente separado; até 2 voltas)
4. Implementação
5. Verificação final
6. Publicação     → ⏸ o editor diz "publica"
7. Arquivo
```

Só há três paragens. Entre elas, trabalha sem pedir confirmação. Se o utilizador disser que está ausente, para nas paragens e deixa no estado o que precisa de decidir.

### 0. Pauta
1. Cria `editorial/<slug>/` a partir de `editorial/_modelo/` e regista no estado a versão do fluxo.
2. Preenche `pauta.md`: o assunto, os temas (ver "Temas"), a pergunta do leitor, 2–3 ângulos possíveis (cada um com a pergunta, o equívoco provável e os dados que seriam precisos) e se já existem dados no repositório que sirvam (`apps/web/public/data/`, `scripts/`).
3. Uma pesquisa rápida para confirmar que os dados existem é permitida; a investigação a sério é na etapa 1.
4. **⏸ Paragem 1:** apresenta os ângulos e pergunta qual seguir. Regista a escolha no estado.

### 1. Investigação
1. Usa a skill `analista-dados` com o ângulo escolhido e carrega as skills dos temas registados no estado. Num sub-agente, indica no pedido todas essas skills.
2. **⏸ Paragem 2:** mostra ao editor o principal do dossier — a pergunta, o veredito de cada equívoco, o achado principal e os secundários, e "o que os dados não permitem dizer". Pergunta se aprova ou o que quer mudar. Antes de perguntar, pede à skill `jornalista-redator` uma sugestão de gráficos a partir do dossier (ver «Sugestão antes da paragem 2»), com o modelo e o esforço da etapa 2. Faz depois, com a ferramenta `AskUserQuestion` (opções para escolher; só em texto se a ferramenta não existir), uma só pergunta, com a opção sugerida pelo redator em primeiro lugar, marcada «(sugestão do redator)», e a razão numa frase:
   - **Gráficos:** quantos (3–5) e quais. Cada opção é um conjunto de gráficos, pelos IDs das propostas do dossier, com a pergunta a que cada um responde (ex.: «3 gráficos: V1, V2, V4» ou «4 gráficos: V1–V4»).

   Regista a resposta no `estado.md`. Sem resposta sobre os gráficos, não avances para o rascunho. Se quiser, mostra o plano de secções com as palavras previstas em cada uma. Se o achado principal for fraco, é agora que se muda de ângulo (volta à etapa 0 ou 1).

### 2. Rascunho
1. Usa a skill `jornalista-redator` com o dossier aprovado e diz-lhe que gráficos o editor escolheu. Entrega `rascunho.md` e `mapa-numeros.md` em `editorial/<slug>/`.
2. Se o redator devolver perguntas, volta a `analista-dados` para as acrescentar ao dossier.
3. Corre a contagem de palavras (ver «Um só artigo»).

### 3. Revisão
1. Lança o agente `revisor`, novo em cada volta (ver "Modelos e esforço"). Dá-lhe apenas os caminhos de `rascunho.md`, `dossier.md` e `mapa-numeros.md` e o caminho do relatório, `editorial/<slug>/revisao-<n>.md`.
2. Encaminha cada correção para quem a deve fazer:
   - número errado **no dossier** → volta à etapa 1 (corrige o script e o dossier; outros artigos podem usar os mesmos dados);
   - número **no rascunho** diferente do dossier, ou facto fora do dossier → etapa 2;
   - língua e legibilidade → etapa 2.
3. Depois das correções, nova revisão (`revisao-2.md`). Se o veredito ainda for *Precisa de revisão profunda* ao fim de **2 voltas**, para e expõe o problema ao editor em vez de continuar.
4. Com *Pronto a publicar* ou *Publicar com correções* (já aplicadas), segue.

### 4. Implementação
Segue [references/implementacao.md](references/implementacao.md) e o `AGENTS.md`. Antes de criar gráficos, carrega a skill `dataviz`, se estiver disponível. O texto da página é o do rascunho aprovado: se uma frase tiver de mudar, muda primeiro o `rascunho.md`; se a mudança tocar num número ou num facto, volta à etapa 3.

### 5. Verificação final
Segue a secção 5 de [references/implementacao.md](references/implementacao.md). Nada passa à publicação sem isto, e o resultado fica no estado.

### 6. Publicação
1. **⏸ Paragem 3:** resume ao editor o que vai ser publicado (título, resumo, número de palavras, visualizações, o veredito da revisão) e pergunta se pode publicar.
2. Com o "sim": cria o ramo `joaosaro/<slug>` (se ainda não existir), faz commit com uma mensagem no estilo dos anteriores (o que o artigo mostra e uma lista das peças técnicas) e prepara o PR. Fazer push e abrir o PR só com autorização explícita do editor.
3. Quem faz o merge é o editor. O deploy segue a configuração Vercel do projeto.

### 7. Arquivo
1. No `estado.md`: etapa `publicado`, data e ligação do PR.
2. Acrescenta uma linha à tabela de `editorial/README.md` com o slug, a data, as fontes principais e quando sai a próxima atualização dos dados (ex.: "INE, Quadros de Pessoal — próxima publicação prevista em …").

## Atualizar um artigo publicado
Quando as fontes publicam dados novos ou revistos: atualiza `CONSULTED` e corre o script de novo, compara os CSV antigos e novos, atualiza o dossier e passa pelas etapas 3–6 só com o que mudou. Se o achado principal mudar, trata-o como um artigo novo a partir da etapa 1. A página indica a data da atualização.
