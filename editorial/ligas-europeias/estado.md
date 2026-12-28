# Estado: Formato das ligas europeias

- **Slug:** ligas-europeias
- **Versão do fluxo:** 5.2
- **Temas:** desporto
- **Etapa atual:** publicado — PR aberto a 2026-12-28 ([#45](https://github.com/joaosaro/a-bunch-of-dados/pull/45)), à espera do merge do editor
- **Ramo:** joaosaro/ligas-europeias
- **Atualizado em:** 2026-12-28

## Decisões do editor
- 2026-12-28 — Assunto: mapa interativo simples com o número de clubes e o tipo de formato da liga principal de cada país europeu; verificar mudanças nos últimos 10 anos.
- 2026-12-28 — Fora do mapa os países do mar Negro para leste. Leitura do coordenador: saem Geórgia, Arménia, Azerbaijão e Cazaquistão; Turquia, Rússia, Chipre e Israel por decidir. O editor escolhe os países a partir de uma lista numerada (50).
- 2026-12-28 — O editor escolheu **41 países**: Portugal, Espanha, França, Bélgica, Países Baixos, Luxemburgo, Inglaterra, Escócia, País de Gales, Irlanda do Norte, Irlanda, Islândia, Noruega, Suécia, Dinamarca, Finlândia, Estónia, Letónia, Lituânia, Alemanha, Áustria, Suíça, Chéquia, Eslováquia, Polónia, Hungria, Eslovénia, Itália, Grécia, Croácia, Bósnia e Herzegovina, Sérvia, Montenegro, Kosovo, Albânia, Macedónia do Norte, Roménia, Bulgária, Moldávia, Ucrânia, Turquia. Ficam de fora Andorra, Gibraltar, Ilhas Faroé, Malta, São Marino, Bielorrússia, Rússia, Chipre e Israel, além de Geórgia, Arménia, Azerbaijão e Cazaquistão.
- 2026-12-28 — **Paragem 1 fechada:** ângulo A (mapa dos formatos, 2016/17 e 2026/27). O editor respondeu com a lista de países à proposta do ângulo A, sem objeções.
- 2026-12-28 — Juntar a população de cada país aos dados e tirar os países com menos de 1 milhão de habitantes: saem Luxemburgo, Islândia e Montenegro. **Ficam 38 países.** Substitui a lista de 41; a investigação confirma os valores com fonte oficial.
- 2026-12-28 — Escolhas do coordenador depois da investigação, por confirmar na paragem 2 e reversíveis: (1) a Crimeia aparece como parte da Ucrânia (o Natural Earth põe-na na Rússia), com nota no Método; (2) Açores, Madeira e Canárias vão num quadro pequeno à parte; (3) a população só aparece no detalhe do país e na tabela, não na cor nem no tamanho.
- 2026-12-28 — (paragem 2) Título: «Em que países da Europa se joga um campeonato como o nosso?».
- 2026-12-28 — (paragem 2) Ficam os dois gráficos: G1 (mapa) e G2 (faixas por época). Achados aprovados. Autorizado o lançamento da revisão independente.
- 2026-12-28 — (depois da revisão 1) Cores mais distintas entre os formatos e mais contraste no quadro do país. Escolha do coordenador, reversível: azul, âmbar e coral, também nas faixas, na capa e na imagem de partilha; traço das mudanças a escuro; quadro branco com cabeçalho azul-escuro.
- 2026-12-28 — (depois da revisão 1) O mapa ganha uma segunda vista, pintada pelo número de clubes em quatro tons (opção 1 de quatro). Escolha do coordenador, reversível: verde, para não se confundir com os formatos; continua a abrir por formato.
- 2026-12-28 — (depois da revisão 1) No quadro do país, separar «Como se joga» (agora) de «Como se jogava» (há dez anos).
- 2026-12-28 — (depois da revisão 1) As faixas (G2, secção 2) ganham um quarto grupo com as 23 ligas que não mudaram de formato.
- 2026-12-28 — (depois da revisão 1) O mapa ganha um filtro da população com mínimo e máximo. Substitui, em parte, a escolha (3) do coordenador: a população continua fora da cor e do tamanho, mas passa a filtrar. Escolha do coordenador, reversível: degraus redondos em vez de escala linear.
- 2026-12-28 — (depois da revisão 1) «Aprovado até aqui»: cores, quadro do país, vista por número de clubes, quarto grupo das faixas e filtro da população (commit `aaa2a45`).
- 2026-12-28 — Terceiro gráfico, G3: relação entre população e número de clubes, com países parecidos agrupados. Escolhas do coordenador, reversíveis: quatro grupos; faixas por número de clubes com todos os nomes, em vez de pontos soltos; secção própria antes da resposta.
- 2026-12-28 — O G3 ganha uma linha de regressão, depois de validada (N35 a N37 do dossier). Consequência no desenho: faixas todas com a mesma altura, para a linha ser uma reta; no telemóvel, só alguns países levam nome no gráfico e as fichas têm todos.
- 2026-12-28 — O eixo da população do G3 fica logarítmico, com marcas que duplicam e a nota «cada marca é o dobro da anterior».
- 2026-12-28 — G3 aprovado como está (grupos, linha de regressão e eixo que duplica). Autorizado o lançamento da revisão 2.

- 2026-12-28 — Aceites as três recomendações da revisão 2: Bélgica e Noruega quase tão acima da linha como Portugal, ponto sobre população no «Em resumo» e verdes mais escuros na vista por número de clubes. Autorizada a revisão 3 (parcial).
- 2026-12-28 — (paragem 3) Reenquadrar a capa; publicar depois de o editor a ver, com autorização para push do ramo e abertura do PR para `main`.
- 2026-12-28 — (paragem 3) O editor pediu uma capa mais estética, um híbrido de mapa e bola. Substitui o mapa com números. Escolha do coordenador, reversível: relvado ao fundo e só Portugal a coral, para a capa não responder ao título.

- 2026-12-28 — (depois do PR) «Fecha pontas soltas»: confirmar os formatos de 2026/27 e criar os cartões no Storybook, no PR #45. Escolha do coordenador, reversível: o asterisco do Kosovo sai do mapa e das legendas, porque o regulamento o confirma.

## Aprovado pelo editor
- 2026-12-28 — Paragem 2: título, achados, G1 e G2. Commit local `2c641a9`.
- 2026-12-28 — Depois da revisão 1: G3 e as mudanças ao mapa e às faixas. Commit `0e20556`.
- 2026-12-28 — Paragem 3: capa aceite e «publica», com push e PR.

## Pendente
- Revisão 2, recomendação 10: a página diz «11 min» de leitura para menos de 800 palavras; o contador é do site e vale para todos os artigos.
- Mostrar na paragem 3 o que mudou desde `2c641a9`:
  - «em 20 das 38 ligas o campeão faz mais jogos» → **19** (na Grécia, os 36 jogos são do grupo da permanência; o campeão faz 32);
  - Albânia, «é assim desde» 2026/27 → **2023/24**;
  - faixas: épocas certas para leitores de ecrã nas ligas de ano civil, e «desde…» junto de cada país;
  - Turquia: explica os 21 clubes (descidas suspensas pela pandemia; fonte: TFF);
  - secção 3: nomeia as seis ligas que jogam como a portuguesa;
  - mapa: legenda das marcas sem número de exemplo; no telemóvel, linha com o país escolhido por baixo dos Balcãs;
  - cortada a frase sobre a Estónia e a Sérvia, que o gráfico já mostra; retirada a população turca citada da imprensa.
- Mostrado na paragem 2, sem objeção nem confirmação expressa do editor; voltar a mostrar na paragem 3: Crimeia na Ucrânia, ilhas do Atlântico num quadro à parte, capa feita do mapa, artigo fora do destaque da primeira página.
- Sem regulamento oficial de 2026/27: Grécia e Irlanda do Norte (confiança média, dito no Método). População da Ucrânia: estimativa, sem número oficial.
- Depois da revisão 3 mudaram as fontes e a confiança de oito ligas, as legendas do G1 e do G3, a nota de cada país e o ponto «O que está por confirmar» do Método. Nenhum número mudou. Revisão parcial por decidir pelo editor.
- O zerozero bloqueia o acesso automático: não foi usado.

## Histórico
| Data | Etapa | Modelo / esforço | Nota |
|---|---|---|---|
| 2026-12-28 | 0. Pauta | Opus / o da sessão | Pasta criada; sondagem na Wikipédia, sem valor de fonte |
| 2026-12-28 | 1. Investigação | Opus / alto, sub-agente | Lançada com 41 países; reduzida a 38, com população, logo a seguir |
| 2026-12-28 | 1. Investigação | Opus / alto, sub-agente | Fechada em 22 min: 38 países, 11 épocas, sem problema que obrigue a parar. O coordenador voltou a correr o script, sem erros |
| 2026-12-28 | 2. Construção | Opus / alto, sub-agente | Primeira versão em 21 min: 2 gráficos, 514 palavras. O coordenador repetiu testes (314), lint e typecheck, sem erros. Build por correr |
| 2026-12-28 | 3. Revisão, volta 1 | Sonnet / alto, agente revisor | Publicar com correções: 3 bloqueantes, em `revisao-1.md` |
| 2026-12-28 | 3. Correções | Opus / o da sessão, sessão principal | Bloqueantes e recomendações aplicadas, salvo a capa. 318 testes, lint e typecheck sem erros; 542 palavras |
| 2026-12-28 | 2–3. Mudanças pedidas pelo editor depois da revisão 1 | Opus / não registado | Linha reconstituída do `git log` (`c2df238` a `0e20556`): cores, quadro do país, vista por clubes, quarto grupo das faixas, filtro, G3 e regressão. Não ficou registado se o G3 (factos novos) passou por um sub-agente com `analista-dados`, como pede o fluxo |
| 2026-12-28 | 3. Revisão, volta 2 (parcial) | Sonnet / alto, agente revisor | Lançada depois da aprovação do G3 |
| 2026-12-28 | 3. Revisão, volta 2: resultado | Sonnet / alto, agente revisor | Publicar com correções, em `revisao-2.md`: 1 bloqueante (uma causa sem prova no Método). 7 min |
| 2026-12-28 | 3. Correções da volta 2 | Opus / o da sessão, sessão principal, com `analista-dados` | Bloqueante, as 7 correções e as recomendações 1, 3, 4, 6, 8 e 9 aplicadas. Pontas soltas dos passos anteriores fechadas: território da Ucrânia com fonte (Big Kyiv), pandemia na Sérvia e na Chéquia confirmada, contas do Método no script, mapa de números completo. Kosovo procurado de novo, sem fonte melhor. 325 testes, lint e typecheck sem erros; 754 palavras |
| 2026-12-28 | 3. Revisão, volta 3 (parcial) | Sonnet / alto, agente revisor | Publicar com correções, 0 bloqueantes, em `revisao-3.md`. 6 min |
| 2026-12-28 | 3. Correções da volta 3 | Opus / o da sessão, sessão principal | As 3 correções, o erro do dossier (Chéquia) e as 4 recomendações aplicadas: só texto, ligação da fonte no CSV e nomes da Bélgica e da Noruega no G3 em ecrã estreito. Nenhum número, facto da página ou dado de gráfico mudou, por isso não houve volta 4 |
| 2026-12-28 | 4. Verificação final | Opus / o da sessão, sessão principal (a tabela recomenda Sonnet) | Ver «Verificação final» |
| 2026-12-28 | 4. Publicação e arquivo | Opus / o da sessão, sessão principal (a tabela recomenda Haiku ou Sonnet) | Push do ramo e [PR #45](https://github.com/joaosaro/a-bunch-of-dados/pull/45); índice de `editorial/README.md` atualizado |
| 2026-12-28 | 4. Pontas soltas | Opus / baixo, sessão principal, com `analista-dados` e `visualizacao-dados` | Oito das dez ligas por confirmar passam a confiança alta, cinco com o regulamento de 2026/27; nenhum número mudou. Três cartões no Storybook |

## Lições sobre gráficos
- Um número por liga tirado do máximo (jogos por clube) não é o do campeão: quando a segunda fase tem grupos de tamanhos diferentes, conta-se o grupo do título.
- Três categorias pedem três tons afastados: dois azuis, mesmo com padrões diferentes, confundem-se num mapa.
- Num gráfico com eixo feito em HTML, mede-se a posição dos pontos e dos números contra os dados: um desvio de 28 px não se nota à vista.
- Quando muitos países partilham o mesmo valor, uma faixa por valor, com os nomes empilhados, lê-se melhor do que pontos soltos com etiquetas.
- Na legenda, uma marca de exemplo não leva um número verdadeiro: «18 mudou» lê-se como dado.
- Numa cronologia com poucos anos no eixo, escreve-se o ano da mudança junto do nome.
- Uma capa é cortada entre 0,9:1 e 2,7:1: um só objeto ao centro aguenta todos os recortes; um mapa com números, não.

## Verificação final
2026-12-28, depois das correções da volta 3:
- Testes (325), lint, typecheck e build sem erros. O build correu numa cópia fora do repositório, por haver um `next dev` ativo.
- Página, Dados e Método abrem a 360 px, sem transbordo nem erros de consola; os três gráficos aparecem.
- Texto do artigo e do Método igual ao `rascunho.md`; 794 palavras (limite 1800). Números verificados contra o dossier nas revisões 1 a 3.
- Requisitos de publicação: título, resumo, conclusão («Em resumo»), período (2016/17–2026/27), uma categoria (Desporto), visualização principal e fontes.
- Gráficos com título, tabelas no separador Dados e padrões ou símbolos além da cor.
- Capa nova, `bola-europa.svg`: a bola cabe inteira em todos os recortes, de 0,9:1 a 2,7:1 (o script confirma-o). Testes, lint e typecheck repetidos, sem erros; build repetido antes do push, sem erros.
- Repetida a 2026-12-28, depois de fechar as pontas soltas: 325 testes, lint, typecheck e build (numa cópia) sem erros; 794 palavras; mapa e Método vistos no ecrã. Cartões dos três gráficos no Storybook, em «Chart types».
