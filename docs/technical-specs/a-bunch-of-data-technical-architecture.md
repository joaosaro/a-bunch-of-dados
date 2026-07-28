# A Bunch of Data

## Proposta de arquitetura e plano de engenharia

**Estado:** proposta para discussão e ADR  
**Versão:** 0.1  
**Data:** 26 de julho de 2026  
**Base:** especificação de produto v1.0

---

## 1. Resumo executivo

O projeto deve ser tratado como três sistemas integrados:

1. **Publicação editorial:** criação, validação, preview, publicação, pesquisa e descoberta de conteúdos.
2. **Runtime de dados e visualizações:** dados versionados, gráficos reutilizáveis, visualizações específicas e alternativas acessíveis.
3. **Produção social:** composições próprias para Instagram, X e Open Graph, geradas a partir do mesmo conteúdo estruturado.

A recomendação é:

| Área                        | Escolha recomendada                                                                               |
| --------------------------- | ------------------------------------------------------------------------------------------------- |
| Aplicação pública e privada | Next.js App Router + TypeScript                                                                   |
| CMS/editor                  | Payload CMS, integrado na mesma aplicação                                                         |
| Base de dados               | PostgreSQL gerido pelo Supabase                                                                   |
| Ficheiros e datasets        | Supabase Storage através do endpoint S3                                                           |
| Hosting/CDN                 | Vercel                                                                                            |
| Visualizações               | React + SVG, com `@visx/*`/módulos D3 para primitivas e componentes próprios para casos especiais |
| Validação                   | Zod nos contratos da aplicação; validações editoriais adicionais no CMS                           |
| Pesquisa                    | PostgreSQL Full Text Search + `unaccent` + `pg_trgm`                                              |
| Peças sociais               | Componentes React separados, Satori + Resvg para SVG/PNG                                          |
| Analytics                   | Fora do MVP                                                                                       |
| Error monitoring            | Fora do MVP; usar os logs da plataforma                                                           |
| Testes                      | Vitest + Testing Library + Playwright + axe                                                       |

Esta escolha reduz o número de sistemas a manter e cobre requisitos que uma solução apenas em Markdown/Git obrigaria a construir de raiz: autenticação, revisões, drafts, preview, publicação agendada, blocos estruturados e gestão de ficheiros. Payload suporta um painel de administração em React/Next.js, drafts, versões, preview e publicação agendada; estes mecanismos alinham diretamente com a especificação do produto. [Admin do Payload](https://payloadcms.com/docs/admin/overview), [drafts e publicação agendada](https://payloadcms.com/docs/versions/drafts), [preview](https://payloadcms.com/docs/admin/preview).

### Decisão estrutural principal

Não devemos construir um editor universal de gráficos. Devemos construir:

- Um conjunto pequeno de visualizações standard reutilizáveis.
- Um contrato comum de dados, estado, fontes e acessibilidade.
- Um registo onde visualizações especiais podem ser adicionadas por código.
- Um editor que seleciona e configura essas visualizações sem tentar representar todos os casos futuros.

---

## 2. Arquitetura proposta

```mermaid
flowchart TD
    A["Editor privado<br/>Payload Admin"] --> B["Conteúdo estruturado<br/>PostgreSQL"]
    A --> C["Media e datasets<br/>Object Storage"]
    B --> D["Aplicação pública<br/>Next.js"]
    C --> D
    D --> E["Visual web<br/>interativo + tabela"]
    B --> F["Render social<br/>Satori + Resvg"]
    C --> F
    F --> C
    D --> G["Pesquisa"]
```

### Princípios técnicos

- **Publicação é uma transação editorial.** Um post só passa a publicado se todas as regras obrigatórias forem satisfeitas.
- **O conteúdo publicado é uma fotografia dos dados.** A página pública não depende da disponibilidade da fonte externa.
- **Dados, gráfico, tabela acessível e peça social partilham o mesmo view model.**
- **O JavaScript é progressivo.** Título, conclusão, fontes, notas e uma representação alternativa permanecem disponíveis sem o runtime interativo.
- **Customização por extensão, não por exceções dispersas.** Cada visualização especial entra num registry com versão e schema próprios.
- **IDs são permanentes; slugs são mutáveis.** Alterar um slug cria um redirect, não uma nova identidade.
- **Drafts nunca entram nas queries públicas, sitemap, pesquisa, feeds ou payloads do browser.**

---

## 3. Porque escolher este stack

### 3.1 Next.js em vez de React Router para este projeto

React Router seria tecnicamente viável, mas Payload já integra o painel administrativo no Next.js App Router. Usar Next.js para as duas superfícies evita manter dois runtimes, simplifica Draft Mode, cache/revalidação e metadata social. Next.js suporta metadata e imagens Open Graph por rota, Draft Mode e invalidação de cache por tag. [Open Graph dinâmico](https://nextjs.org/docs/app/api-reference/file-conventions/metadata/opengraph-image), [Draft Mode](https://nextjs.org/docs/app/guides/draft-mode), [revalidateTag](https://nextjs.org/docs/app/api-reference/functions/revalidateTag).

Não é uma decisão baseada em preferência geral de framework; é a combinação com menor custo específico para este produto.

### 3.2 Payload em vez de Markdown/MDX

| Critério                  | Markdown/MDX + Git             | Payload                            |
| ------------------------- | ------------------------------ | ---------------------------------- |
| Custo inicial             | Mais baixo                     | Médio                              |
| Editor visual             | Teria de ser construído        | Incluído e extensível              |
| Drafts e versões          | Git/PRs                        | Nativos                            |
| Agendamento               | Pipeline próprio               | Suportado por jobs                 |
| Validações editoriais     | CI/scripts                     | UI + servidor                      |
| Relações e taxonomia      | Ficheiros e resolvers próprios | Relações estruturadas              |
| Custom visuals por código | Excelente                      | Excelente através de renderer keys |
| Operação por uma pessoa   | Boa se o editor aceitar Git    | Melhor para publicação recorrente  |

MDX seria a recomendação para uma publicação totalmente gerida como código. A especificação, porém, pede agendamento, revisões, estados editoriais, exportações sociais e validações antes da publicação. Neste caso, um CMS code-first reduz trabalho estrutural sem impedir visualizações próprias.

### 3.3 PostgreSQL e Storage no Supabase

Payload tem um adaptador oficial para PostgreSQL. O Supabase acrescenta operação gerida e Storage compatível com S3, permitindo usar o adaptador S3 do CMS e manter base de dados e ficheiros no mesmo fornecedor. [Adaptador PostgreSQL do Payload](https://payloadcms.com/docs/database/postgres), [compatibilidade S3 do Supabase Storage](https://supabase.com/docs/guides/storage/s3/compatibility).

O Storage do Supabase não oferece versionamento S3. Consequentemente:

- Assets publicados usam nomes imutáveis com hash de conteúdo.
- Uma atualização cria um objeto novo; não substitui o anterior.
- O CMS mantém a referência ativa e o histórico.
- Backups de metadados e manifests são obrigatórios.

### 3.4 O Payload é configurado, não reconstruído

Não precisamos de desenvolver um CMS custom. Usamos o painel administrativo
gerado pelo Payload e configuramos apenas:

- As coleções e respetivos campos.
- As relações entre posts, fontes, categorias, tags e datasets.
- As regras que bloqueiam a publicação de posts incompletos.
- O preview do post.
- Um campo para escolher o tipo de visualização e a respetiva configuração.

No MVP não devemos redesenhar o painel do Payload nem construir um editor visual
próprio. Para configurar as primeiras visualizações, um conjunto de campos
normais e, quando necessário, um campo JSON validado são suficientes. Só
criamos componentes administrativos custom se o uso real demonstrar essa
necessidade.

---

## 4. Limites dos sistemas

### Aplicação pública

Responsável por:

- Homepage, arquivo, explorar, pesquisa, taxonomias, coleções e posts.
- Renderização server-side/cacheada de conteúdo público.
- Visualizações interativas carregadas apenas quando necessárias.
- SEO, sitemap, RSS, redirects e metadata.
- Acessibilidade, partilha e download de assets autorizados.

Não é responsável por:

- Transformar dados brutos durante um pedido público.
- Consultar APIs de terceiros para apresentar um post.
- Expor notas internas, drafts ou datasets privados.

### CMS/editor

Responsável por:

- Autenticação do editor.
- Conteúdo, taxonomia, fontes, datasets, media e coleções.
- Preview de drafts e diferentes breakpoints.
- Regras de publicação.
- Revisões, notas de correção e publicação agendada.
- Disparar revalidação, indexação e geração social.

### Pipeline de dados

Responsável por:

- Obter ou receber dados da fonte.
- Preservar proveniência, período, licença e data de acesso.
- Limpar, transformar, validar e produzir um artefacto publicado.
- Gerar dados já agregados para o browser.
- Produzir um checksum e manifest reproduzível.

### Renderer social

Responsável por:

- Gerar composições próprias para cada preset.
- Usar o estado default ou um estado interativo escolhido.
- Gerar PNG e, quando apropriado, SVG.
- Guardar manifest, versão, fontes e hash do conteúdo.
- Marcar exports anteriores como desatualizados.

---

## 5. Modelo de conteúdo

As coleções principais no CMS devem ser:

| Coleção          | Responsabilidade                                        |
| ---------------- | ------------------------------------------------------- |
| `users`          | Acesso privado ao editor                                |
| `posts`          | Conteúdo editorial, estado, SEO e blocos ordenados      |
| `categories`     | Taxonomia editorial dinâmica                            |
| `tags`           | Entidades e tópicos específicos                         |
| `collections`    | Sequências editoriais ordenadas                         |
| `sources`        | Fontes reutilizáveis e respetiva metadata               |
| `datasets`       | Artefactos publicados, schema, proveniência e checksum  |
| `visualisations` | Definição, renderer, estado, controlos e acessibilidade |
| `media`          | Imagens, SVG e ficheiros permitidos                     |
| `social_exports` | Assets gerados, estado, versão e manifest               |
| `slug_redirects` | Histórico de URLs                                       |

Payload fornece blocos ordenados e tipados, adequados ao contrato `visualisation`, `text`, `heading`, `callout`, `image`, `table` e futuros `story_step`. [Blocks Field](https://payloadcms.com/docs/fields/blocks).

### Regras que devem estar no servidor

- Um post publicado tem exatamente uma categoria principal.
- Tem título, resumo, conclusão, período dos dados e visual principal.
- Tem pelo menos uma fonte válida.
- Cada visual principal tem fonte e resumo acessível.
- Métricas quantitativas têm unidade.
- Todas as relações apontam para documentos existentes e publicáveis.
- O `rendererKey` e a versão usados pela visualização existem no código em produção.
- A representação tabular cobre os dados essenciais quando aplicável.
- Uma alteração material exige nota pública de revisão.

Estas validações devem ser executadas na tentativa de publicação, não em todos os saves de draft. O editor deve poder guardar trabalho incompleto e receber uma lista clara de bloqueios.

### Slugs e redirects

- `id`: imutável e nunca visível como identidade editorial principal.
- `slug`: único por tipo de conteúdo.
- Alteração de slug: cria automaticamente um redirect permanente do slug anterior.
- Uma cadeia de redirects deve ser comprimida para apontar diretamente ao destino atual.
- Slugs antigos ficam reservados para evitar reutilização acidental.

---

## 6. Contrato de visualização

Cada visualização deve apontar para um renderer versionado:

```ts
type VisualisationDefinition = {
  id: string;
  rendererKey: string; // ex.: "standard.line.v1"
  rendererVersion: number;
  kind: "bar" | "line" | "map" | "diagram" | "table" | "custom";
  dataset: {
    id: string;
    schemaVersion: number;
    checksum: string;
  };
  defaultState: Record<string, string | number | boolean>;
  controls: VisualControl[];
  annotations: Annotation[];
  unit?: string;
  accessibility: {
    summary: string;
    tableMode: "full" | "current-state" | "not-applicable";
  };
  sourceIds: string[];
  social: SocialExportRules;
};
```

O registry no código associa essa definição a quatro comportamentos:

```ts
type VisualisationRenderer = {
  definitionSchema: ZodSchema;
  stateSchema: ZodSchema;
  buildViewModel(input: Dataset, state: VisualState): ViewModel;
  WebComponent: React.ComponentType<WebVisualProps>;
  SocialComponent: React.ComponentType<SocialVisualProps>;
  buildAccessibleTable(viewModel: ViewModel): AccessibleTable;
};
```

### Visualizações standard iniciais

Não precisamos de cobrir toda a lista de capacidades antes do lançamento. Precisamos de primitivas que permitam construir:

- Barras horizontais/verticais e ranking.
- Linha/área temporal.
- Dot plot e comparação.
- Tabela editorial.
- Mapa coroplético simples.
- Imagem/SVG estático.
- `custom`, para qualquer visual que não caiba no contrato standard.

### Estado interativo

- O estado default comunica a conclusão principal.
- Só valores validados entram no URL.
- O estado partilhável usa query parameters legíveis, por exemplo `?metrica=per-capita&ano=2025`.
- Alterar o estado atualiza gráfico, labels, resumo acessível e tabela.
- O export social recebe exatamente o mesmo estado validado.
- Parâmetros inválidos regressam ao default sem quebrar a página.

### Estratégia de rendering

- SVG para gráficos e diagramas em que acessibilidade e resolução importam.
- Canvas apenas quando o volume de marcas tornar SVG inviável.
- HTML para tabelas.
- Mapas vetoriais simples com `d3-geo`; MapLibre apenas quando houver mapas navegáveis/tile-based.
- Dependências de visualização carregadas por tipo e apenas abaixo da dobra.

---

## 7. Pipeline de dados

```mermaid
flowchart LR
    A["Fonte original"] --> B["Snapshot bruto"]
    B --> C["Transformação reproduzível"]
    C --> D["Validação"]
    D --> E["Artefacto publicado"]
    E --> F["Web, tabela e social"]
```

### Regra central

Uma publicação nunca deve depender de um fetch em tempo real à fonte. Publicamos um snapshot verificado. Atualizar os dados cria uma nova versão do dataset e passa novamente pelas validações.

### Manifest mínimo

Cada versão de dataset guarda:

- Identificador e versão.
- Fonte e URL direta.
- Data de acesso e período representado.
- Licença e notas de utilização, quando conhecidas.
- Localização ou instruções do snapshot bruto.
- Script/comando de transformação.
- Schema de output.
- Número de linhas, colunas e valores nulos relevantes.
- Checksum do input e output.
- Data de geração.

### Formatos

- CSV para dados pequenos e transparentes.
- Parquet para snapshot e processamento de tabelas maiores.
- JSON compacto e orientado à visualização para o browser.
- TopoJSON para geometrias, quando aplicável.

Os scripts podem ser TypeScript ou Python. O contrato de input/output é obrigatório; a linguagem não deve bloquear uma boa fonte ou transformação.

### Budgets iniciais

Estes valores devem ser confirmados com o primeiro post real:

- Objetivo de até **200 KB comprimidos** por dataset carregado inicialmente.
- Hard limit de **1 MB comprimido** por visual sem revisão técnica.
- Evitar enviar mais de **5 000 pontos** ao browser; pré-agregar ou carregar por estado.
- Datasets maiores ficam no Storage e são transformados no servidor/build, não enviados integralmente.

### Validações

- Schema e tipos.
- Chaves únicas.
- Intervalos plausíveis.
- Nulos inesperados.
- Unidade e período.
- Coerência entre totais e componentes.
- Estado default existente.
- Tabela e gráfico gerados a partir do mesmo view model.

---

## 8. Pesquisa e descoberta

Para centenas ou alguns milhares de posts, PostgreSQL é suficiente. A solução deve combinar:

- `tsvector` para título, resumo, texto, tags, categorias, coleções e nomes das fontes.
- `unaccent` para `eleicoes` encontrar `eleições`.
- `pg_trgm` para semelhança e pequenos erros.
- Pesos superiores para título, tags e categoria.
- Um documento de pesquisa materializado e atualizado no publish/unpublish.
- Apenas conteúdo publicado no índice.

PostgreSQL oferece Full Text Search e o Supabase disponibiliza extensões como `unaccent` e `pg_trgm`. [Full Text Search](https://supabase.com/docs/guides/database/full-text-search), [extensões PostgreSQL](https://supabase.com/docs/guides/database/extensions).

Não introduzir Algolia, Meilisearch ou Elasticsearch no primeiro lançamento. Reavaliar se:

- O índice crescer significativamente.
- A latência ou relevância não forem aceitáveis.
- Forem necessários sinónimos editoriais complexos ou analytics de pesquisa avançados.

Filtros e ordenação são representados no URL. `/pesquisar` deve ter `noindex`; páginas de categorias e coleções são indexáveis.

---

## 9. Geração social

O sistema social não deve renderizar a página pública com um browser. Deve receber dados estruturados e produzir uma composição própria.

### Pipeline

1. O editor escolhe preset e visualização.
2. Escolhe o estado default ou um estado interativo.
3. O servidor valida conteúdo, fontes, safe areas e estado.
4. Um componente React próprio gera SVG com Satori.
5. Resvg produz PNG de alta resolução.
6. O ficheiro é guardado com um hash imutável.
7. O CMS guarda o manifest e disponibiliza download.

### Identidade e staleness

Um `contentHash` deve incluir:

- Versão do post.
- Renderer e dataset.
- Estado selecionado.
- Template social e versão.
- Título/copy usado.
- Fonte apresentada.
- Tokens visuais da marca.

Se algum elemento mudar, o export anterior passa a `stale`. Não deve ser apagado automaticamente, porque pode corresponder a uma publicação social já efetuada.

### Presets iniciais

As dimensões vivem em configuração versionada, não espalhadas no código:

- Instagram portrait.
- Instagram carousel: cover, insights, contexto/metodologia e fontes.
- X landscape.
- Open Graph.

O Open Graph pode usar a convenção de imagem dinâmica do Next.js, mas deve reutilizar o renderer e tokens do sistema social. [Imagens Open Graph no Next.js](https://nextjs.org/docs/app/api-reference/file-conventions/metadata/opengraph-image).

---

## 10. Renderização pública, cache e agendamento

- Páginas públicas são renderizadas no servidor e cacheadas.
- Conteúdo publicado usa cache tags por post, categoria, tag e coleção.
- Um hook após publicação invalida apenas as tags afetadas.
- Draft Preview exige sessão de editor e token assinado de curta duração.
- Preview e admin enviam `noindex, nofollow`.
- Publicação agendada usa o scheduler do CMS e um job runner autenticado.
- O job runner também processa exports sociais, verificação de links e tarefas de manutenção.

Payload suporta hooks de ciclo de vida; Next.js permite invalidação por tag. [Hooks do Payload](https://payloadcms.com/docs/hooks/collections), [revalidateTag](https://nextjs.org/docs/app/api-reference/functions/revalidateTag).

No Vercel, os jobs agendados invocam Functions e a frequência disponível depende do plano. Esta dependência deve ser confirmada antes de prometer precisão de publicação ao minuto. [Vercel Cron Jobs](https://vercel.com/docs/cron-jobs).

---

## 11. SEO, acessibilidade e performance

### SEO

- Metadata única por rota.
- Canonical e redirects permanentes.
- `Article` em JSON-LD com `datePublished`, `dateModified` e publisher.
- Sitemap particionado quando necessário.
- RSS para publicações novas.
- Imagens Open Graph sempre disponíveis, com fallback genérico.
- Preview, admin e pesquisa interna não indexáveis.
- Conteúdo principal presente no HTML inicial.

### Acessibilidade

WCAG 2.2 AA é um critério de aceitação, não uma auditoria final:

- Navegação e controlos por teclado.
- Focus visível.
- Contraste e paletas sem dependência vermelho/verde.
- `prefers-reduced-motion`.
- Resumo textual por visual.
- Tabela equivalente quando os dados são tabulares.
- Tooltip disponível por focus e touch.
- Unidades e período visíveis.
- Ordem semântica e headings corretos.
- Testes automáticos com axe mais revisão manual com VoiceOver e NVDA.

### Budgets de performance

- LCP p75 abaixo de 2,5 s.
- INP p75 abaixo de 200 ms.
- CLS p75 abaixo de 0,1.
- Sem JavaScript de visualização na homepage quando a preview estática é suficiente.
- Cada visualização custom tem chunk próprio.
- Imagens com dimensões explícitas e formatos modernos.
- Gráfico abaixo da dobra carregado por interseção.
- Falha do componente interativo mantém imagem/tabela, conclusão e fontes.

---

## 12. Segurança e privacidade

### Admin e preview

- Usar diretamente a autenticação incluída no Payload. Não adicionar Supabase
  Auth, Auth.js, Clerk ou um sistema próprio.
- Uma coleção `users` autenticável dá acesso ao Admin; inicialmente existe
  apenas uma conta.
- Password forte e bloqueio após várias tentativas falhadas.
- Cookies `Secure`, `HttpOnly` e `SameSite`.
- Contas públicas nunca usam a coleção de administradores.
- Acesso default-deny a drafts, notas internas e datasets privados.
- Preview com token assinado, expiração curta e validação de sessão.

Payload inclui gestão de utilizadores, login/logout, sessões ou JWT, cookies,
verificação, reset de password e limites de tentativas. O controlo de acesso
permite expor anonimamente apenas posts publicados.
[Autenticação do Payload](https://payloadcms.com/docs/authentication/overview),
[controlo de acesso](https://payloadcms.com/docs/access-control/overview).

Ao usar a Local API no servidor, é necessário ter cuidado porque esta pode
ignorar access control por omissão. Queries que devam respeitar o utilizador
devem usar `overrideAccess: false`; queries públicas devem filtrar
explicitamente por conteúdo publicado.

### Conteúdo e ficheiros

- Sanitização do rich text.
- Allowlist de blocos e embeds.
- Verificação real de MIME type, tamanho e extensão.
- SVG não confiável sanitizado ou convertido.
- Política de Content Security Policy.
- Source URLs validados; a falha temporária de uma fonte não remove um post publicado.
- Credenciais S3 existem apenas no servidor. As chaves S3 do Supabase ignoram RLS e, por isso, nunca podem chegar ao client. [Autenticação S3 no Supabase](https://supabase.com/docs/guides/storage/s3/authentication).

### Analytics

Analytics fica fora do MVP. Não instalar scripts de terceiros, não criar um
wrapper de eventos e não guardar pesquisas dos leitores.

Podemos acrescentar analytics depois do lançamento, quando existirem tráfego e
perguntas concretas que justifiquem a recolha. Os pontos de interação devem
continuar semanticamente identificáveis no código para facilitar instrumentação
futura, mas isso não implica implementar eventos agora.

---

## 13. Fiabilidade e backups

### Backups

- Backups automáticos da base de dados conforme o plano contratado.
- Export lógico regular de conteúdo, taxonomias, fontes e manifests.
- Assets publicados imutáveis.
- Teste trimestral de restauro.
- Nunca considerar Git como backup da base de dados.

### Diagnóstico no MVP

- Não integrar Sentry nem outro produto de error monitoring.
- Usar os logs disponibilizados pelo Vercel para diagnosticar erros.
- Jobs relevantes devem guardar no CMS o respetivo estado e a última falha, para
  que o editor saiba se uma publicação ou export não terminou.
- Não construir dashboards, alertas ou health checks próprios no MVP.
- Reavaliar monitorização quando existirem jobs críticos ou tráfego suficiente
  para os logs deixarem de ser adequados.

### Degradação

- Falha do gráfico: preview estática + tabela + texto.
- Falha da pesquisa: categorias e recentes continuam disponíveis.
- Falha do export: o post pode ser publicado, mas o editor recebe um erro e o OG usa fallback.

---

## 14. Estrutura do repositório

```text
/
├── apps/
│   └── web/                    # Next.js público + Payload Admin/API
├── packages/
│   ├── ui/                     # design system editorial
│   ├── content-contracts/      # schemas e validações partilhadas
│   ├── visualisations/         # registry, standard e custom
│   └── social-renderer/        # templates e manifest
├── data-pipelines/
│   ├── shared/                 # validações e helpers
│   └── <post-or-dataset-id>/   # ingestão e transformação reproduzível
├── migrations/
├── tests/
│   ├── e2e/
│   ├── accessibility/
│   └── visual/
└── docs/
    ├── adr/
    ├── editorial/
    └── operations/
```

Usar pnpm workspaces. Turborepo só deve ser adicionado se o tempo de build ou a coordenação dos packages justificar; não é necessário para começar.

---

## 15. Ambientes e CI/CD

### Ambientes

| Ambiente        | Dados                       | Uso                         |
| --------------- | --------------------------- | --------------------------- |
| Local           | DB/storage local ou sandbox | Desenvolvimento e pipelines |
| Preview/staging | Projeto Supabase separado   | PRs, QA e conteúdo de teste |
| Produção        | Projeto dedicado            | Conteúdo real e admin       |

Preview deployments não devem escrever na base de dados de produção.

### Pipeline de pull request

1. Formatação e lint.
2. Typecheck estrito.
3. Unit tests.
4. Validação de contratos e migrations.
5. Build de produção.
6. Testes de integração.
7. Playwright em rotas críticas.
8. axe e screenshots de visuais/exportações representativas.
9. Preview deployment.

### Deploy de produção

- Migrations versionadas e executadas uma vez antes do novo código.
- Deploy rejeitado se a migration falhar.
- Smoke tests após deploy.
- Rollback da aplicação independente de rollback destrutivo de schema.
- Alterações de schema seguem expand/migrate/contract quando não forem retrocompatíveis.

Payload disponibiliza migrations TypeScript e documenta a sua execução em CI antes do build. [Migrations do Payload](https://payloadcms.com/docs/database/migrations).

---

## 16. Estratégia de testes

### Unitários

- Regras de publicação.
- Normalização de URLs e slugs.
- Parsing e serialização do estado visual.
- Transformações de dados.
- Deteção de exports stale.
- Geração do manifest.
- Formatação pt-PT.

### Integração

- Publicar e retirar um post.
- Criar redirects após alterar slug.
- Indexar/desindexar conteúdo.
- Relações entre posts, fontes e coleções.
- Revalidar as páginas afetadas.
- Impedir acesso público a drafts.

### E2E

- Descobrir o post mais recente.
- Pesquisar sem acentos.
- Filtrar e recuperar estado a partir do URL.
- Alterar uma métrica num visual.
- Abrir a tabela acessível.
- Verificar fontes.
- Gerar e descarregar um export social.
- Preview autenticado e publicação agendada.

### Visual e acessibilidade

- Screenshot regression de desktop, mobile e presets sociais.
- Testes de contraste dos tokens.
- axe em templates públicos principais.
- Revisão manual de teclado, VoiceOver e NVDA antes do lançamento.

---

## 17. Plano de entrega

Estimativa para um engenheiro sénior dedicado, sem incluir identidade visual nem produção dos 6–10 posts de lançamento:

| Fase              | Resultado                                                |  Estimativa |
| ----------------- | -------------------------------------------------------- | ----------: |
| 0. Spike vertical | Um post real do dataset ao web/mobile/social             | 1–2 semanas |
| 1. Fundação       | Repo, design tokens, CMS, auth, schemas, environments    |   2 semanas |
| 2. Publicação     | Homepage, post, validação, fontes, preview, SEO          | 2–3 semanas |
| 3. Descoberta     | Pesquisa, filtros, categorias, tags, coleções, redirects |   2 semanas |
| 4. Social         | Presets, jobs, manifest, downloads e staleness           | 2–3 semanas |
| 5. Hardening      | A11y, performance, backups e runbooks                    | 1–2 semanas |

**Total provável: 10–13 semanas líquidas de engenharia.** Para desenvolvimento em paralelo com um emprego e criação editorial, é mais realista assumir **4–6 meses**.

### Spike obrigatório

Antes de generalizar, escolher um post real que force:

- Uma transformação de dados.
- Um gráfico com um controlo.
- Layout mobile diferente do desktop.
- Tabela acessível.
- Fontes e metodologia.
- Um portrait de Instagram.
- Um landscape de X/OG.

Se o mesmo view model conseguir alimentar todos estes outputs, a arquitetura está validada. Só depois se extraem as primitivas standard.

---

## 18. O que precisamos de decidir antes de começar

### Bloqueadores técnicos

1. Aprovar ou rejeitar Next.js + Payload + Supabase + Vercel.
2. Escolher o post do spike e obter a fonte/dataset real.
3. Confirmar se publicação agendada ao minuto é necessária ou se uma janela de alguns minutos é aceitável.
4. Definir o limite inicial de tamanho para uploads/datasets.
5. Decidir se exports sociais são privados por default ou publicamente descarregáveis.
6. Definir domínio e URL canónica.

### Inputs de design/editorial

1. Logo ou wordmark provisório.
2. Tipografia e tokens de cor, incluindo paleta de dados.
3. Templates sociais iniciais.
4. Texto de Sobre, metodologia, privacidade e correções.
5. Canal genérico para contacto/correções.
6. Política de licenças e atribuição.

### Contas e operação

- Repositório Git.
- Vercel.
- Supabase com projetos staging e production.
- Domínio e DNS.
- Email transacional apenas se recuperação de password o exigir.

---

## 19. Riscos principais

| Risco                                | Impacto                                  | Mitigação                                  |
| ------------------------------------ | ---------------------------------------- | ------------------------------------------ |
| Construir um chart builder genérico  | Meses de trabalho sem conteúdo publicado | Standard pequeno + registry custom         |
| Duplicar lógica web/social           | Gráficos e claims inconsistentes         | View model e renderer contract partilhados |
| Carregar datasets brutos no browser  | Performance e exposição de dados         | Snapshots agregados e budgets              |
| CMS demasiado permissivo             | Posts incompletos ou broken              | Gate de publicação no servidor             |
| Preview com acesso a drafts          | Fuga de conteúdo não publicado           | Sessão + token curto + queries separadas   |
| Depender de APIs externas em runtime | Posts indisponíveis ou alterados         | Snapshot publicado e versionado            |
| Search SaaS prematuro                | Custo e operação desnecessários          | PostgreSQL primeiro                        |
| Social export síncrono               | Timeouts e má experiência                | Job assíncrono e estado de progresso       |
| Storage sem versionamento            | Perda de assets substituídos             | Chaves imutáveis + backups                 |
| Produção de conteúdo subestimada     | Site tecnicamente pronto mas vazio       | Tratar 6–10 posts como workstream próprio  |

---

## 20. Definição de pronto para lançamento

Além dos critérios do produto:

- Um deploy completo é reproduzível a partir do repositório e secrets documentados.
- Staging e produção têm dados e credenciais separados.
- Todas as migrations estão versionadas.
- Drafts não aparecem em API pública, HTML, pesquisa, sitemap, RSS ou ficheiros estáticos.
- Um post pode ser restaurado para uma versão anterior.
- Alterar um slug preserva o URL antigo.
- Pelo menos um visual standard e um custom foram testados.
- A tabela acessível e o gráfico usam os mesmos dados.
- Todos os presets sociais foram verificados com conteúdo real.
- Backups foram configurados e um restauro foi ensaiado.
- Existe um runbook para publicação falhada, job falhado e rollback.
- Core Web Vitals, teclado e VoiceOver/NVDA foram verificados em produção.

---

## 21. Recomendação final

Começar por um **vertical slice completo**, não pela homepage nem por uma biblioteca de gráficos. O primeiro marco deve ser:

> Um post real criado no editor, validado, publicado com URL estável, pesquisável, acessível em mobile e exportável para Instagram e X.

Esse percurso resolve primeiro as integrações de maior risco: conteúdo, dados, renderer, acessibilidade, cache e social. Homepage, taxonomias e arquivo tornam-se depois composições sobre contratos já provados.

Se o objetivo for lançar depressa e operar sozinho, esta arquitetura tem complexidade suficiente para cumprir o produto, mas evita quatro sistemas que não precisamos de construir agora: editor de gráficos, serviço de pesquisa externo, plataforma de dados em tempo real e automação de publicação social.
