# Quando o editor pede o estado

Quando o editor pergunta em que ponto está um artigo («estado», «status», «em que fase estamos?»), responde a duas
perguntas: **em que fase estamos** e **se há gaps para trás**. Não te fies só no `estado.md`: confere-o com os ficheiros
de `editorial/<slug>/`, a página e o `git log`.

1. **Fase atual:** a etapa do fluxo (0 a 4) e, se for uma paragem, o que o editor tem de decidir.
2. **Gaps para trás:** para cada etapa anterior, se ficou completa ou o que lhe falta. Procura sobretudo:
   - uma etapa dada como feita sem o ficheiro que a prova (`pauta.md`, `dossier.md`, `rascunho.md`, `mapa-numeros.md`,
     a página, `revisao-<n>.md`, a secção «Verificação final» do estado);
   - a etapa 3 começada sem a aprovação do editor e o SHA em «Aprovado pelo editor»;
   - texto da página diferente do `rascunho.md`;
   - números, factos ou texto mudados depois da última revisão sem nova revisão (compara o `git log` do rascunho, do
     dossier e da página com a data da revisão mais recente);
   - correções da revisão por aplicar, ou recomendações sem decisão;
   - números «provisórios» ou «a confirmar» no dossier e no mapa de números;
   - números escritos à mão no JSX sem decisão do editor que o permita;
   - uma verificação final desatualizada (feita antes da última mudança à página) ou com passos por fazer;
   - etapas feitas com outro modelo que não o recomendado em «Modelos e esforço» sem decisão do editor, sobretudo uma
     revisão feita pelo mesmo modelo que construiu o artigo;
   - pendentes e decisões do editor em aberto no `estado.md`;
   - alterações por fazer commit.
   Num artigo começado com a versão 4.0 ou anterior, usa as etapas equivalentes (ver «O ficheiro de estado» na skill) e
   não contes como gap o que essa versão não pedia.
3. **A seguir:** o próximo passo e quem o faz.

Formato da resposta, no chat: primeiro a fase atual numa frase; depois uma tabela com uma linha por etapa (0 a 4), com
✅ completa, ⚠️ com gaps ou ⏳ por fazer; por baixo, só os gaps, cada um com o ficheiro onde está; no fim, o próximo passo.
O pedido de estado é uma pergunta: não corrijas os gaps nesta resposta. A única exceção é o `estado.md`: se encontrares um
gap que lá não está, acrescenta-o à secção «Pendente» e diz que o fizeste.
