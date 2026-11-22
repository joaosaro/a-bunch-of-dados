---
name: artigo-e2e
description: Produzir um artigo do A Bunch of Dados de ponta a ponta neste repositório — da pauta ao PR — encadeando analista-dados, jornalista-redator e editor-economico, com pontos de paragem para o editor. Usar quando o utilizador pede um artigo novo, quer continuar um artigo em curso ou pergunta em que ponto está um artigo (estado, status, fase, o que falta, gaps).
---

# Artigo de ponta a ponta

Esta skill **só organiza o trabalho**: decide a ordem, onde ficam os ficheiros e quando parar para o editor (o João). As regras de conteúdo estão noutras skills e não se repetem aqui:

| Etapa | Quem faz | O quê |
|---|---|---|
| Investigação | `analista-dados` | Dossier v1, dados, contas |
| Escrita | `jornalista-redator` | Título, estrutura, fio B, escolha das visualizações, texto |
| Revisão | `editor-economico` | Verificação de factos, raciocínio, PT-PT, legibilidade |
| Implementação | esta skill + `AGENTS.md` | Página Next.js, gráficos, testes |

Se uma destas skills não estiver disponível na sessão, para e diz ao utilizador qual falta. Não improvises a etapa dela.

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
| 1. Investigação | Opus; **Fable** se a metodologia for difícil | alto (Fable: muito alto) | É onde nascem os erros. Fable quando é preciso estimar, emendar séries ou corrigir composição |
| 2. Rascunho | Opus | alto | Voz, título, fio B e PT-PT natural |
| 3. Revisão | **Diferente do que escreveu o rascunho**: Fable; Opus se o rascunho foi feito com Fable | alto | Modelo diferente + agente novo = verificação independente. Nunca baixar |
| 4. Implementação | Sonnet; Opus para gráficos D3 à medida | alto | React e Plot seguindo os padrões do repositório; you-draw-it, beeswarm e afins pedem Opus |
| 5. Verificação final | Sonnet | médio | Correr testes e comparar números exige cuidado, não raciocínio profundo |
| 6. Publicação | Haiku ou Sonnet | baixo | Commit e PR |
| 7. Arquivo | Haiku | baixo | Estado e índice |
| Atualizar artigo | Sonnet; volta a Opus/Fable se o achado principal mudar | médio | Correr o script e comparar CSV |

Como aplicar:
- **Cada etapa no modelo da tabela, automaticamente.** Não consegues mudar o modelo nem o esforço da tua própria sessão, e não peças ao editor que o faça. Quando o modelo ou o esforço recomendados para uma etapa forem diferentes dos da sessão, faz essa etapa num **sub-agente** lançado com `model` e `effort` explícitos, tirados da tabela; esta skill pede-o, por isso podes passar os dois parâmetros. Dá-lhe os caminhos dos ficheiros, o que tem de fazer e as regras que se aplicam (o `AGENTS.md` na etapa 4; a lista da etapa 5). A sessão principal coordena: confere o resultado, encaminha o que for preciso e atualiza o estado. O mesmo vale para uma parte de uma etapa (por exemplo, gráficos D3 à medida em Opus dentro da etapa 4).
- **Paragens com a sessão principal.** As três paragens e as conversas com o editor ficam na sessão principal, seja qual for o modelo dela.
- **Revisão (etapa 3):** lança sempre o sub-agente com o modelo explícito, diferente do que escreveu o rascunho (está no estado), e com esforço alto.
- **Investigação com Fable:** se a metodologia for difícil, faz o cálculo difícil num sub-agente com `model: fable` e esforço muito alto, passando-lhe os ficheiros e a pergunta concreta.
- **Sem Fable:** se o editor disser para não usar Fable, usa Opus onde a tabela diz Fable. Na revisão, o modelo diferente de um rascunho escrito em Opus passa a ser o Sonnet, com esforço alto.
- **Registo:** no histórico do `estado.md`, indica o modelo e o esforço usados em cada etapa (e se foi num sub-agente). Ao fim de alguns artigos, os relatórios de revisão mostram onde aparecem os erros e onde vale a pena mudar o esforço.

## Quando o editor pede o estado

Quando o editor pergunta em que ponto está um artigo («estado», «status», «em que fase estamos?»), responde a duas
perguntas: **em que fase estamos** e **se há gaps para trás**. Não te fies só no `estado.md`: confere-o com os ficheiros
de `editorial/<slug>/`, a página e o `git log`.

1. **Fase atual:** a etapa do fluxo (0 a 7) e, se for uma paragem, o que o editor tem de decidir.
2. **Gaps para trás:** para cada etapa anterior, se ficou completa ou o que lhe falta. Procura sobretudo:
   - uma etapa dada como feita sem o ficheiro que a prova (`pauta.md`, `dossier.md`, `rascunho.md`, `mapa-numeros.md`,
     `revisao-<n>.md`, a secção «Verificação final» do estado);
   - números, factos ou texto mudados depois da última revisão sem nova revisão (compara o `git log` do rascunho, do
     dossier e da página com a data da revisão mais recente);
   - correções da revisão por aplicar, ou recomendações sem decisão;
   - números «provisórios» ou «a confirmar» no dossier e no mapa de números;
   - números escritos à mão no JSX sem decisão do editor que o permita;
   - uma verificação final desatualizada (feita antes da última mudança à página) ou com passos por fazer;
   - etapas feitas com outro modelo que não o recomendado em «Modelos e esforço» sem decisão do editor, sobretudo uma
     revisão feita pelo mesmo modelo que escreveu o rascunho;
   - pendentes e decisões do editor em aberto no `estado.md`;
   - alterações por fazer commit.
3. **A seguir:** o próximo passo e quem o faz.

Formato da resposta, no chat: primeiro a fase atual numa frase; depois uma tabela com uma linha por etapa (0 a 7), com
✅ completa, ⚠️ com gaps ou ⏳ por fazer; por baixo, só os gaps, cada um com o ficheiro onde está; no fim, o próximo passo.
O pedido de estado é uma pergunta: não corrijas os gaps nesta resposta. A única exceção é o `estado.md`: se encontrares um
gap que lá não está, acrescenta-o à secção «Pendente» e diz que o fizeste.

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
1. Cria `editorial/<slug>/` a partir de `editorial/_modelo/`.
2. Preenche `pauta.md`: o tema, a pergunta do leitor, 2–3 ângulos possíveis (cada um com a pergunta, o equívoco provável e os dados que seriam precisos) e se já existem dados no repositório que sirvam (`apps/web/public/data/`, `scripts/`).
3. Uma pesquisa rápida para confirmar que os dados existem é permitida; a investigação a sério é na etapa 1.
4. **⏸ Paragem 1:** apresenta os ângulos e pergunta qual seguir. Regista a escolha no estado.

### 1. Investigação
1. Usa a skill `analista-dados` com o ângulo escolhido.
2. Adaptações a este repositório:
   - o código vai para `scripts/build-<slug>.py`, no estilo dos existentes: só biblioteca padrão, opção `--cache DIR`, docstring com *Inputs* e *Outputs*, constante `CONSULTED` com a data de consulta;
   - o script escreve os CSV em `apps/web/public/data/<slug>/` (cada linha com a fonte) e o `*-data.ts` da página;
   - corre-o com `python3 -I scripts/build-<slug>.py --cache <pasta temporária>`;
   - o dossier fica em `editorial/<slug>/dossier.md`; nas secções de dados e código aponta para os caminhos acima em vez de criar `dados/` e `codigo/`.
3. **⏸ Paragem 2:** mostra ao editor o essencial do dossier — a pergunta, o veredito de cada equívoco, o achado principal e os secundários, e "o que os dados não permitem dizer". Pergunta se aprova ou o que quer mudar. Se o achado principal for fraco, é agora que se muda de ângulo (volta à etapa 0 ou 1).

### 2. Rascunho
1. Usa a skill `jornalista-redator` com o dossier aprovado.
2. A entrega **não é um artifact**. Neste repositório, o redator produz em `editorial/<slug>/`:
   - `rascunho.md` — título, subtítulo e o texto completo do artigo, com cada visualização marcada no sítio certo (`[V1: SalaryDrawIt — formato, pergunta que responde, título do gráfico]`), e o texto dos separadores Dados e Método;
   - `mapa-numeros.md` — cada número do texto e dos gráficos com o ID do dossier.
3. Escrever primeiro em markdown é de propósito: corrigir texto é barato, corrigir texto já dentro de componentes React não é.

### 3. Revisão
1. Corre a `editor-economico` num **agente separado** (sub-agente), que não viu a escrita, num modelo diferente do do rascunho (ver "Modelos e esforço"). Dá-lhe apenas os caminhos de `rascunho.md`, `dossier.md` e `mapa-numeros.md`, e a instrução de escrever o relatório em `editorial/<slug>/revisao-<n>.md`.
2. Encaminha cada correção para quem a deve fazer:
   - número errado **no dossier** → volta à etapa 1 (corrige o script e o dossier; outros artigos podem usar os mesmos dados);
   - número **no rascunho** diferente do dossier, ou facto fora do dossier → etapa 2;
   - língua e legibilidade → etapa 2.
3. Depois das correções, nova revisão (`revisao-2.md`). Se o veredito ainda for *Precisa de revisão profunda* ao fim de **2 voltas**, para e expõe o problema ao editor em vez de continuar.
4. Com *Pronto a publicar* ou *Publicar com correções* (já aplicadas), segue.

### 4. Implementação
Segue o `AGENTS.md` e os artigos existentes como modelo (o mais completo é `casa-em-anos-de-salario`). Em resumo:
- `article-data.ts` com o objeto do artigo: `category`, `title`, `summary`, `date`, `dataPeriod`, `byline` (`{ ai: 'Claude Code, com o modelo <modelo>', editor: 'João Saro' }`), `image`, `slug`, `tabs: ['dados', 'metodo']`, fontes e downloads;
- lógica de domínio em `lib/<domínio>/`, com testes que batem com os CSV publicados;
- gráficos em `lib/charts/create-*.ts` (Observable Plot; D3 só para formatos à medida), com adaptadores React finos;
- `page.tsx` com o texto do rascunho aprovado; `dados/page.tsx` com tabelas e `DownloadList`; `metodo/page.tsx` com a caixa "Como fizemos isto"; `opengraph-image.tsx`;
- regista o artigo em `content.ts` (`allPosts`, `recentPosts`; `highlightPost` só se o editor pedir).

**Regra dos números:** os números da página vêm dos dados (`article-data.ts` e funções de `lib/`), nunca escritos à mão no JSX. Assim, se os dados mudarem, a página muda com eles.

O texto da página é o do rascunho aprovado. Se precisares de mudar uma frase durante a implementação, muda primeiro o `rascunho.md`; se a mudança tocar num número ou num facto, volta à etapa 3.

### 5. Verificação final
Nada passa à publicação sem isto, e o resultado fica no estado:
1. `npm run test --workspace @a-bunch-of-dados/web`, `npm run lint`, `npm run typecheck`, `npm run build` — todos sem erros.
2. Abre a página com `npm run dev`: o artigo e os separadores Dados e Método carregam, todos os gráficos aparecem, e funciona em largura de telemóvel (360 px).
3. Compara a página com o `rascunho.md` e o `mapa-numeros.md`: cada número visível bate com o dossier.
4. Requisitos de publicação (`docs/editorial/publication-gate.md`): título, resumo, conclusão, período dos dados, uma categoria, visualização principal e pelo menos uma fonte.
5. Cada gráfico tem nome acessível e uma tabela ou texto alternativo; nada depende só da cor.

### 6. Publicação
1. **⏸ Paragem 3:** resume ao editor o que vai ser publicado (título, resumo, visualizações, o veredito da revisão) e pergunta se pode publicar.
2. Com o "sim": cria o ramo `joaosaro/<slug>` (se ainda não existir), faz commit com uma mensagem no estilo dos anteriores (o que o artigo mostra e uma lista das peças técnicas) e prepara o PR. Fazer push e abrir o PR só com autorização explícita do editor.
3. Quem faz o merge é o editor. O deploy segue a configuração Vercel do projeto.

### 7. Arquivo
1. No `estado.md`: etapa `publicado`, data e ligação do PR.
2. Acrescenta uma linha à tabela de `editorial/README.md` com o slug, a data, as fontes principais e quando sai a próxima atualização dos dados (ex.: "INE, Quadros de Pessoal — próxima publicação prevista em …").

## Atualizar um artigo publicado
Quando as fontes publicam dados novos ou revistos: atualiza `CONSULTED` e corre o script de novo, compara os CSV antigos e novos, atualiza o dossier e passa pelas etapas 3–6 só com o que mudou. Se o achado principal mudar, trata-o como um artigo novo a partir da etapa 1. A página indica a data da atualização.
