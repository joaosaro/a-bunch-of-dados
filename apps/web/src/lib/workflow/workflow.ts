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
    version: '5.2',
    date: '23 de dezembro de 2026',
    summary:
      'A revisão independente passa a travar comparações entre coisas que não são comparáveis.',
    changes: [
      'Em cada comparação, o revisor confirma que os dois lados têm a mesma medida, unidade, população e período. Se for possível pô-los na mesma base e o artigo não o fizer, não se publica sem corrigir.',
      'Quando não há dados para isso, a diferença tem de estar dita junto da comparação, e não só na legenda ou no Método, e a conclusão não pode depender dela.',
    ],
    models:
      'Claude, da Anthropic, no Claude Code. Por defeito: Opus na pauta, na investigação e na construção, com esforço médio nas rondas de mudanças; um modelo diferente do que construiu na revisão (Sonnet, se a construção for do Opus); Sonnet e Haiku no fecho.',
    ref: 'main',
  },
  {
    version: '5.1',
    date: '16 de dezembro de 2026',
    summary: 'Mudanças mais rápidas depois da primeira versão, sem mexer na revisão independente.',
    changes: [
      'Depois da primeira versão, quem faz cada mudança e com que esforço depende do tamanho dela: as pequenas são feitas logo, as médias por um assistente novo com esforço médio, e só os factos, dados ou regras novos pedem esforço alto.',
      'Em cada ronda verifica-se só o que mudou. A verificação completa corre antes da revisão independente e outra vez antes de publicar.',
      'Enquanto um assistente trabalha numa etapa, o editor recebe um ponto da situação de 5 em 5 minutos.',
    ],
    models:
      'Claude, da Anthropic, no Claude Code. Por defeito: Opus na pauta, na investigação e na construção, com esforço médio nas rondas de mudanças; um modelo diferente do que construiu na revisão (Sonnet, se a construção for do Opus); Sonnet e Haiku no fecho.',
    ref: '38f1f7fa8c3956737a7213238e2a631304d61a85',
    files: [
      skill('artigo-e2e', 'Da pauta ao pedido de publicação.'),
      skill(
        'analista-dados',
        'Investiga e entrega um dossier em que cada número tem fonte e identificador.',
      ),
      skill('jornalista-redator', 'Escreve e constrói o artigo só com os factos do dossier.'),
      skill('visualizacao-dados', 'Escolhe e desenha os gráficos, com o que já se aprendeu.'),
      skill(
        'revisor-dados',
        'Verifica números, fontes, raciocínio, gráficos, língua e legibilidade.',
      ),
      skill('analista-dados-economia', 'Preços, salários, trabalho, habitação e contas públicas.'),
      skill('analista-dados-justica', 'Leis, tribunais e processos.'),
      skill('analista-dados-desporto', 'Competições, equipas, jogadores e recordes.'),
      {
        name: 'revisor',
        path: '.claude/agents/revisor.md',
        role: 'Faz a revisão independente com a skill revisor-dados e as de tema.',
      },
    ],
  },
  {
    version: '5.0',
    date: '15 de dezembro de 2026',
    summary:
      'Um fluxo mais simples, em cinco etapas: o editor vê o artigo já construído antes da revisão independente e outra vez depois dela.',
    changes: [
      'O texto, os gráficos e a página passam a ser feitos numa só etapa, a construção.',
      'O editor aprova os achados e escolhe os gráficos a ver o artigo a funcionar, e não a partir de uma lista.',
      'A pauta é uma conversa: o editor e a IA iteram até o ângulo ficar fechado.',
      'A investigação só para se faltarem dados, se o achado principal for fraco ou contrariar o ângulo, ou se for precisa outra abordagem.',
      'A revisão independente vem depois da aprovação do editor e confere também os gráficos e a página. No fim, o editor vê o que mudou desde a sua aprovação e decide se se publica.',
      'Há uma skill só para a visualização de dados, onde se juntam as lições de cada artigo.',
      'As skills de tema também são usadas na construção, além da investigação e da revisão.',
      'O título do artigo deixa claro o assunto e abre uma pergunta sem dar logo a resposta. A forma varia de artigo para artigo e o editor escolhe entre alternativas.',
      '«Editor» é sempre a pessoa; a skill de revisão passa a chamar-se revisor-dados.',
    ],
    models:
      'Claude, da Anthropic, no Claude Code. Por defeito: Opus na pauta, na investigação e na construção; um modelo diferente do que construiu na revisão (Sonnet, se a construção for do Opus); Sonnet e Haiku no fecho.',
    ref: '394841bab05c46cf47e77edee1c9716414101f6d',
    files: [
      skill('artigo-e2e', 'Da pauta ao pedido de publicação.'),
      skill(
        'analista-dados',
        'Investiga e entrega um dossier em que cada número tem fonte e identificador.',
      ),
      skill('jornalista-redator', 'Escreve e constrói o artigo só com os factos do dossier.'),
      skill('visualizacao-dados', 'Escolhe e desenha os gráficos, com o que já se aprendeu.'),
      skill(
        'revisor-dados',
        'Verifica números, fontes, raciocínio, gráficos, língua e legibilidade.',
      ),
      skill('analista-dados-economia', 'Preços, salários, trabalho, habitação e contas públicas.'),
      skill('analista-dados-justica', 'Leis, tribunais e processos.'),
      skill('analista-dados-desporto', 'Competições, equipas, jogadores e recordes.'),
      {
        name: 'revisor',
        path: '.claude/agents/revisor.md',
        role: 'Faz a revisão independente com a skill revisor-dados e as de tema.',
      },
    ],
  },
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
    ref: '588cd71796283857e7f9797bbef1072cd0fa3579',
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
      skill('jornalista-redator', 'Escreve e constrói o artigo só com os factos do dossier.'),
      skill('visualizacao-dados', 'Escolhe e desenha os gráficos, com o que já se aprendeu.'),
      skill(
        'revisor-dados',
        'Verifica números, fontes, raciocínio, gráficos, língua e legibilidade.',
      ),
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
        role: 'Faz a revisão independente com a skill revisor-dados e as de tema.',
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
  /** O que o editor decide quando o fluxo para nesta etapa. */
  stop?: string
  /** Quando o trabalho volta atrás. */
  back?: string
}

/** As etapas da versão atual. A posição na lista é o número da etapa. */
export const workflowSteps: readonly WorkflowStep[] = [
  {
    title: 'Pauta',
    text: 'A pergunta do leitor, os temas e dois ou três ângulos, discutidos com o editor.',
    uses: ['artigo-e2e'],
    output: 'Pauta com o ângulo escolhido',
    stop: 'O editor itera sobre os ângulos e escolhe um.',
  },
  {
    title: 'Investigação',
    text: 'Dados das fontes, contas em código e um veredito para cada ideia feita.',
    uses: ['analista-dados', 'skills de tema'],
    output: 'Dossier, código e CSV',
    back: 'Se faltarem dados ou o achado principal for fraco, o editor decide se muda o ângulo ou se investiga mais.',
  },
  {
    title: 'Construção',
    text: 'O texto, os gráficos e a página, com uma lista que liga cada número ao dossier.',
    uses: ['jornalista-redator', 'visualizacao-dados', 'skills de tema'],
    output: 'Primeira versão do artigo, a funcionar',
    stop: 'O editor aprova os achados, escolhe os gráficos e pede mudanças.',
  },
  {
    title: 'Revisão independente',
    text: 'Um agente que não viu a construção confere o artigo com o dossier e o dossier com as fontes.',
    uses: ['revisor', 'revisor-dados', 'skills de tema'],
    output: 'Relatório com veredito',
    back: 'Um erro no dossier volta à investigação; um erro no texto ou num gráfico volta à construção.',
  },
  {
    title: 'Fecho',
    text: 'Testes, leitura no telemóvel, acessibilidade e números comparados com o dossier. Depois, as alterações são propostas no GitHub e o editor junta-as ao site.',
    uses: ['artigo-e2e'],
    output: 'Pedido de alteração (pull request)',
    stop: 'O editor vê o que mudou desde a sua aprovação e decide se se publica.',
    back: 'Se um número, um facto ou um gráfico mudar, há nova revisão.',
  },
]

export const fileUrl = (ref: string, path: string) => `${repositoryUrl}/blob/${ref}/${path}`

/** A âncora de uma versão em /como-fazemos. */
export const versionAnchor = (version: WorkflowVersion) => `versao-${version.replace('.', '-')}`

export const versionHref = (version: WorkflowVersion) => `/como-fazemos#${versionAnchor(version)}`
