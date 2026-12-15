---
name: analista-dados-justica
description: Fontes oficiais, regras de rigor e verificações de revisão para temas de justiça e direito em Portugal (leis e as suas versões, tribunais, durações de processos, trabalho parlamentar). Usar em conjunto com analista-dados (investigação), jornalista-redator (construção) ou revisor-dados (revisão) quando o tema envolve leis ou tribunais.
---

# Tema: justiça e direito

Complemento de tema. O método e o formato do dossier estão em `analista-dados`; a escrita está em `jornalista-redator` e a revisão em `revisor-dados`. Se ainda não carregaste a skill de base da tua etapa, carrega-a.

Ao construir o artigo, usa as regras de rigor e as verificações na revisão para escolher as palavras, as unidades e os gráficos certos. As fontes são para quem investiga e para quem revê: quem escreve não vai buscar factos.

## Fontes (por ordem de preferência)

| Fonte | Para quê | Acesso |
|---|---|---|
| **Diário da República** | Texto oficial de cada diploma, como foi publicado | `https://diariodarepublica.pt` e `https://files.dre.pt` |
| **PGDL** | Versões de cada artigo ao longo do tempo | `https://www.pgdlisboa.pt` (ver `scripts/fetch-legislacao-arrendamento.py`) |
| **Assembleia da República** | Propostas e projetos de lei, estado do processo, votações | `https://www.parlamento.pt` |
| **Tribunal Constitucional, Provedor de Justiça** | Acórdãos e pareceres | `https://www.tribunalconstitucional.pt`, `https://www.provedor-jus.pt` |
| **DGPJ** | Estatísticas da justiça: processos entrados, findos e pendentes, durações | Dados abertos em `https://apiestatisticas.justica.gov.pt` (ver `scripts/build-lei-das-rendas-despejos.py`) |
| **DGAJ, IGFEJ, Ministério da Justiça** | Relatórios de serviços e balcões | Relatórios oficiais; um valor lido só na imprensa é assinalado como tal |
| **PORDATA, INE** | Séries longas e população de referência | Citar a fonte original indicada |

## Regras de rigor

- **Versão da lei:** cada afirmação sobre uma regra diz o diploma, o artigo e as datas em que essa versão esteve em vigor. Publicação, entrada em vigor e produção de efeitos são datas diferentes.
- **Proposta não é lei:** diz a fase do processo legislativo e a data em que a confirmaste. Volta a confirmar antes de publicar.
- **Citar a letra:** antes de resumir uma regra, lê o texto («igual ou superior a três meses» não é «superior a três meses»). Mostra as exceções que mudam a conclusão.
- **O que se conta:** processos, pedidos, decisões e pessoas são contagens diferentes. Diz qual é e que vias ficam de fora.
- **Durações:** diz o início e o fim da contagem e se é média, mediana ou percentil. Quem desiste ou chega a acordo pode estar dentro ou fora.
- **Duas medições da mesma coisa** (por exemplo, tribunais e balcão) só se comparam se medirem o mesmo percurso; senão, mostra as duas e explica a diferença.
- **Interpretação:** a leitura de uma regra que não seja literal é atribuída a quem a faz (tribunal, parecer, jurista). Não dês conselho jurídico.

## Verificações na revisão

Além das de `revisor-dados`:
- Cada regra citada está na versão em vigor na data de que o texto fala.
- Nenhuma generalização («passa sempre pelo juiz», «só neste caso») sem verificar exceções e vias alternativas.
- Propostas não aparecem como lei em vigor, e o estado do processo está atualizado.
- Durações e contagens dizem o que medem e o que deixam de fora.
- Opiniões de partes interessadas estão atribuídas e, quando são controversas, têm contraditório.
- Jargão jurídico explicado na primeira ocorrência.
