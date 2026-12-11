/**
 * As versões do fluxo editorial. Os artigos indicam a versão com que foram feitos (em vez do modelo de IA)
 * e a página /como-fazemos explica cada uma. Como e quando mudar de versão: `.claude/skills/artigo-e2e/references/versoes.md`.
 */
export const repositoryUrl = 'https://github.com/joaosaro/a-bunch-of-dados'

export type WorkflowFile = { name: string; path: string; role: string }

export type WorkflowFileGroup = {
  title: string
  description: string
  files: readonly WorkflowFile[]
}

type VersionInfo = {
  version: string
  date: string
  summary: string
  changes: readonly string[]
  models: string
  /**
   * Onde estão no GitHub os ficheiros desta versão. A versão atual aponta para `main`;
   * quando deixa de ser a atual, passa a apontar para o último commit em que esteve em vigor.
   */
  ref: string
  /** Os ficheiros públicos de uma versão antiga. Os da atual estão em `currentFileGroups`. */
  files?: readonly WorkflowFile[]
}

const skill = (name: string, role: string): WorkflowFile => ({
  name,
  path: `.claude/skills/${name}/SKILL.md`,
  role,
})

/** Da mais recente para a mais antiga. A primeira é a atual. */
export const workflowVersions = [
  {
    version: '4.0',
    date: '11 de dezembro de 2026',
    summary:
      'Um só artigo outra vez, contado com gráficos, e cada gráfico mostra a resposta, não só os dados.',
    changes: [
      'Acaba a versão essencial obrigatória: cada artigo volta a ser um só, com até 1800 palavras, verificadas por um programa.',
      'Os gráficos vêm primeiro: cada um fica logo abaixo da pergunta que o introduz, e o texto só faz a pergunta e explica o que o gráfico mostra.',
      'Pedir um palpite ao leitor passa a ser opcional: só quando a resposta surpreende mesmo e se responde por intuição, nunca com grandezas físicas absolutas. Nenhum gráfico nem a sua resposta ficam escondidos atrás de um palpite.',
      'Ao aprovar os achados, o editor escolhe que gráficos entram no artigo, a partir de uma sugestão de quem escreve.',
      'No texto não há personagens inventadas: a escala humana vem dos gráficos e de casos concretos, como uma cidade, um ano ou um mês. Uma personagem só entra para comparar situações diferentes lado a lado, como senhorio e inquilino.',
      'Antes de escolher o formato, o gráfico parte da pergunta e transforma os dados para lhe responder: uma faixa em vez de dezenas de linhas, séries agrupadas por padrão, a distância a uma meta ou ao normal, os anos sobrepostos num só ciclo para comparar estações.',
      'Os dados completos continuam acessíveis, num modo alternativo, numa tabela ou na descarga.',
      'Regras de clareza novas: barras sempre a partir do zero, sem eixos duplos, incerteza mostrada como intervalo ou frequência, no máximo uma ou duas anotações por gráfico.',
      'A revisão independente passa a verificar estas regras.',
      'Os artigos publicados com a versão 3.0 mantêm a versão essencial e o artigo completo.',
    ],
    models:
      'Claude, da Anthropic, no Claude Code. Por defeito: Opus na pauta, na investigação e no rascunho; um modelo diferente do que escreveu na revisão (Sonnet, se o rascunho for do Opus); Sonnet e Haiku nas etapas seguintes.',
    ref: 'main',
  },
  {
    version: '3.0',
    date: '4 de dezembro de 2026',
    summary: 'Uma versão essencial e curta de cada artigo, com o artigo completo opcional.',
    changes: [
      'Cada artigo novo tem uma versão essencial, que abre por defeito e se lê sozinha.',
      'O editor escolhe, ao aprovar os achados, quantos gráficos leva a versão essencial e se há também um artigo completo num separador próprio.',
      'As duas versões têm um limite de palavras, verificado por um programa.',
      'O leitor é convidado a adivinhar antes de ver a resposta, e o método só vem depois (técnica do canal Veritasium).',
    ],
    models:
      'Claude, da Anthropic, no Claude Code. Por defeito: Opus na pauta, na investigação e no rascunho; um modelo diferente do que escreveu na revisão (Sonnet, se o rascunho for do Opus); Sonnet e Haiku nas etapas seguintes.',
    ref: '545ccc0faf418fe478b2f2da02cfc0da7ca1054b',
    files: [
      skill('artigo-e2e', 'Da pauta ao pedido de publicação.'),
      skill(
        'analista-dados',
        'Investiga e entrega um dossier em que cada número tem fonte e identificador.',
      ),
      skill('jornalista-redator', 'Escreve o artigo só com os factos do dossier.'),
      skill('editor-dados', 'Verifica números, fontes, raciocínio, língua e legibilidade.'),
      skill('analista-dados-economia', 'Preços, salários, trabalho, habitação e contas públicas.'),
      skill('analista-dados-justica', 'Leis, tribunais e processos.'),
      skill('analista-dados-desporto', 'Competições, equipas, jogadores e recordes.'),
      {
        name: 'revisor',
        path: '.claude/agents/revisor.md',
        role: 'Faz a revisão independente com a skill editor-dados e as de tema.',
      },
    ],
  },
  {
    version: '2.1',
    date: '4 de dezembro de 2026',
    summary: 'Regra para os títulos dos gráficos: uma ideia, em palavras simples.',
    changes: [
      'O título de cada gráfico diz a conclusão numa só ideia, com até cerca de 12 palavras e no máximo um número; as contagens, os períodos e as ressalvas passam para a descrição e a legenda.',
    ],
    models:
      'Claude, da Anthropic, no Claude Code. Por defeito: Opus na pauta, na investigação e no rascunho; um modelo diferente do que escreveu na revisão (Sonnet, se o rascunho for do Opus); Sonnet e Haiku nas etapas seguintes.',
    ref: '3015d06b2541d4814b796112c444ad319a7e7696',
    files: [
      skill('artigo-e2e', 'Da pauta ao pedido de publicação.'),
      skill(
        'analista-dados',
        'Investiga e entrega um dossier em que cada número tem fonte e identificador.',
      ),
      skill('jornalista-redator', 'Escreve o artigo só com os factos do dossier.'),
      skill('editor-dados', 'Verifica números, fontes, raciocínio, língua e legibilidade.'),
      skill('analista-dados-economia', 'Preços, salários, trabalho, habitação e contas públicas.'),
      skill('analista-dados-justica', 'Leis, tribunais e processos.'),
      skill('analista-dados-desporto', 'Competições, equipas, jogadores e recordes.'),
      {
        name: 'revisor',
        path: '.claude/agents/revisor.md',
        role: 'Faz a revisão independente com a skill editor-dados e as de tema.',
      },
    ],
  },
  {
    version: '2.0',
    date: '30 de novembro de 2026',
    summary:
      'Skills de base para qualquer assunto, skills de tema por cima e um agente de revisão.',
    changes: [
      'As skills de investigação, escrita e revisão passam a estar todas no repositório.',
      'O método fica nas skills de base; as fontes e as regras de cada assunto ficam nas skills de tema (economia, justiça e desporto).',
      'A revisão independente passa a ter um agente próprio, definido no repositório.',
    ],
    models:
      'Claude, da Anthropic, no Claude Code. Por defeito: Opus na pauta, na investigação e no rascunho; um modelo diferente do que escreveu na revisão (Sonnet, se o rascunho for do Opus); Sonnet e Haiku nas etapas seguintes.',
    ref: 'c6ada24d78bc5951a7987f93d3da884f185d4924',
    files: [
      skill('artigo-e2e', 'Da pauta ao pedido de publicação.'),
      skill(
        'analista-dados',
        'Investiga e entrega um dossier em que cada número tem fonte e identificador.',
      ),
      skill('jornalista-redator', 'Escreve o artigo só com os factos do dossier.'),
      skill('editor-dados', 'Verifica números, fontes, raciocínio, língua e legibilidade.'),
      skill('analista-dados-economia', 'Preços, salários, trabalho, habitação e contas públicas.'),
      skill('analista-dados-justica', 'Leis, tribunais e processos.'),
      skill('analista-dados-desporto', 'Competições, equipas, jogadores e recordes.'),
      {
        name: 'revisor',
        path: '.claude/agents/revisor.md',
        role: 'Faz a revisão independente com a skill editor-dados e as de tema.',
      },
    ],
  },
  {
    version: '1.0',
    date: '21 de novembro de 2026',
    summary:
      'O primeiro fluxo de ponta a ponta: três paragens para o editor e revisão por um agente separado.',
    changes: [
      'Etapas fixas, da pauta ao arquivo, com o estado de cada artigo guardado em ficheiro.',
      'Modelo e esforço por etapa, acrescentados a 22 de novembro, durante o primeiro artigo.',
      'Só a skill que coordena estava no repositório; as de investigação, escrita e revisão não eram públicas.',
    ],
    models:
      'Claude, da Anthropic, no Claude Code. Opus na investigação e na escrita; na revisão final de cada artigo, um modelo diferente do que escreveu.',
    ref: '7e858dc1f71b66a08708459416b9ed660b34fe0f',
    files: [skill('artigo-e2e', 'Coordena as etapas e as paragens.')],
  },
] as const satisfies readonly VersionInfo[]

export type WorkflowVersion = (typeof workflowVersions)[number]['version']

export const currentVersion = workflowVersions[0]

export const currentFileGroups: readonly WorkflowFileGroup[] = [
  {
    title: 'Coordenação',
    description: 'Decide a ordem, onde ficam os ficheiros e quando parar para o editor.',
    files: [skill('artigo-e2e', 'Da pauta ao pedido de publicação.')],
  },
  {
    title: 'Base: qualquer assunto',
    description: 'O método, igual em todos os artigos.',
    files: [
      skill(
        'analista-dados',
        'Investiga e entrega um dossier em que cada número tem fonte e identificador.',
      ),
      skill('jornalista-redator', 'Escreve o artigo só com os factos do dossier.'),
      skill('editor-dados', 'Verifica números, fontes, raciocínio, língua e legibilidade.'),
    ],
  },
  {
    title: 'Temas: somam-se à base',
    description:
      'Fontes, regras de rigor e verificações de um assunto. Um artigo pode usar mais do que um.',
    files: [
      skill('analista-dados-economia', 'Preços, salários, trabalho, habitação e contas públicas.'),
      skill('analista-dados-justica', 'Leis, tribunais e processos.'),
      skill('analista-dados-desporto', 'Competições, equipas, jogadores e recordes.'),
    ],
  },
  {
    title: 'Agente',
    description: 'Um assistente à parte, que começa sem conhecer o que se passou antes.',
    files: [
      {
        name: 'revisor',
        path: '.claude/agents/revisor.md',
        role: 'Faz a revisão independente com a skill editor-dados e as de tema.',
      },
    ],
  },
]

export type WorkflowStep = {
  title: string
  text: string
  /** Skills ou agente que fazem a etapa. */
  uses: readonly string[]
  output: string
  /** O que o editor decide quando o fluxo para depois desta etapa. */
  stop?: string
  /** Quando o trabalho volta atrás. */
  back?: string
}

/** As etapas da versão atual. A posição na lista é o número da etapa. */
export const workflowSteps: readonly WorkflowStep[] = [
  {
    title: 'Pauta',
    text: 'A pergunta do leitor, os temas e dois ou três ângulos possíveis.',
    uses: ['artigo-e2e'],
    output: 'Pauta',
    stop: 'O editor escolhe o ângulo.',
  },
  {
    title: 'Investigação',
    text: 'Dados das fontes, contas em código e um veredito para cada ideia feita.',
    uses: ['analista-dados', 'skills de tema'],
    output: 'Dossier, código e CSV',
    stop: 'O editor aprova os achados e escolhe que gráficos entram no artigo.',
    back: 'Se o achado principal for fraco, muda-se o ângulo ou investiga-se mais.',
  },
  {
    title: 'Rascunho',
    text: 'O artigo, contado com gráficos, e uma lista que liga cada número ao dossier.',
    uses: ['jornalista-redator'],
    output: 'Rascunho e mapa de números',
  },
  {
    title: 'Revisão independente',
    text: 'Um agente que não viu a escrita confere o texto com o dossier e o dossier com as fontes.',
    uses: ['revisor', 'editor-dados', 'skills de tema'],
    output: 'Relatório com veredito',
    back: 'Um erro no dossier volta à investigação; um erro no texto volta ao rascunho.',
  },
  {
    title: 'Construção',
    text: 'A página, os gráficos e os separadores Dados e Método. Os números vêm dos dados.',
    uses: ['artigo-e2e'],
    output: 'Página e testes',
    back: 'Se um número ou um facto mudar, há nova revisão.',
  },
  {
    title: 'Verificação final',
    text: 'Testes, leitura no telemóvel, acessibilidade e números comparados com o dossier.',
    uses: ['artigo-e2e'],
    output: 'Registo das verificações',
    stop: 'O editor decide se se publica.',
  },
  {
    title: 'Publicação',
    text: 'As alterações são propostas no GitHub e o editor junta-as ao site.',
    uses: ['artigo-e2e'],
    output: 'Pedido de alteração (pull request)',
  },
  {
    title: 'Arquivo',
    text: 'Regista-se o que foi publicado e quando as fontes voltam a ter dados.',
    uses: ['artigo-e2e'],
    output: 'Estado e índice de artigos',
  },
]

export const fileUrl = (ref: string, path: string) => `${repositoryUrl}/blob/${ref}/${path}`

/** A âncora de uma versão em /como-fazemos. */
export const versionAnchor = (version: WorkflowVersion) => `versao-${version.replace('.', '-')}`

export const versionHref = (version: WorkflowVersion) => `/como-fazemos#${versionAnchor(version)}`
