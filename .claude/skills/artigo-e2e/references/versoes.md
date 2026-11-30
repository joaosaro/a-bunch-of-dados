# Versões do fluxo

Os artigos indicam a **versão do fluxo** com que foram feitos, não o modelo de IA. As versões são explicadas na página `/como-fazemos` do site. A fonte é `apps/web/src/lib/workflow/workflow.ts`; o número atual está também no `metadata.version` da skill `artigo-e2e`.

## Num artigo
- Na etapa 0, regista no `estado.md` a versão em vigor. É essa que vai no artigo: `byline: { workflow: '<versão>', editor: 'João Saro' }`.
- Os modelos e o esforço de cada etapa continuam registados no histórico do `estado.md`.
- Um artigo publicado mantém o número. Se for atualizado ou revisto com uma versão mais recente, passa a indicar essa.
- Nunca dês um número a um artigo que não seguiu o fluxo.

## Quando mudam as skills ou o agente
O teste `apps/web/src/lib/workflow/workflow.test.ts` falha quando muda um ficheiro do fluxo: as skills de base, de tema e `artigo-e2e` (com as referências) e o agente `revisor`. Decide com o editor:

| Mudança | Versão |
|---|---|
| Etapas, paragens, papéis ou a independência da revisão | Número principal (2.0 → 3.0) |
| Regras, fontes ou um tema novo que mudam a forma de fazer um artigo | Número secundário (2.0 → 2.1) |
| Correções de texto sem efeito no processo | Mantém o número |

Os valores por defeito dos modelos fazem parte do fluxo: mudá-los é pelo menos um número secundário.

Com número novo:
1. Em `workflow.ts`, troca o `ref` da versão que era atual (`main`) pelo SHA do último commit de `main` em que esteve em vigor e acrescenta-lhe `files`, com os ficheiros que a definiam.
2. Acrescenta a versão nova no topo de `workflowVersions`, com `ref: 'main'`, data, resumo, mudanças e modelos. Atualiza `workflowSteps` e `currentFileGroups` se for preciso.
3. Atualiza `metadata.version` na skill `artigo-e2e`.

Em todos os casos, grava em `apps/web/src/lib/workflow/fingerprint.json` a linha que o teste indica.
