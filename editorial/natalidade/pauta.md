# Pauta: natalidade em Portugal

## Pergunta do leitor
Os portugueses estão a ter mais ou menos filhos — e qual é o número certo para responder a isso?

## O que já se vê (sondagem rápida, Eurostat, consultado a 2026-11-28)
- Nascimentos (`demo_gind`, LBIRTH): 213 895 em 1960 → mínimo de 79 582 em 2021 → 87 764 em 2025 (provisório). Sobem desde 2021.
- Índice sintético de fecundidade (`demo_find`, TOTFERRT): 3,16 em 1960 → abaixo de 2,1 desde 1982 → mínimo de 1,21 em 2013 → 1,44 em 2019 → **1,27 em 2024**. Desce desde 2019.
- Ou seja: nos últimos anos os dois indicadores mais citados andam em sentidos opostos. Valores recentes a confirmar na etapa 1 (a série parece ter sido revista com as novas estimativas de população do INE).
- Não há dados de natalidade no repositório; tudo seria novo (`scripts/build-natalidade.py`).

## Ângulos

### A. Nascem mais bebés, mas cada mulher tem menos filhos (o indicador certo)
- **Pergunta:** A natalidade está a recuperar? Depende do número que se olha — e qual é o que mede a decisão de ter filhos?
- **Equívoco provável:** "Os nascimentos estão a subir, logo a natalidade recupera" (ou o inverso nos anos 2000: "nascem menos bebés, logo cada casal quer menos filhos"). O número de nascimentos mistura duas coisas: quantas mulheres há em idade fértil e quantos filhos cada uma tem.
- **Dados precisos:** nascimentos e ISF (INE/Eurostat, 1960–2025); mulheres 15–49 por idade (INE, estimativas de população); nascimentos por idade da mãe e nacionalidade da mãe (INE). Decomposição: variação dos nascimentos = efeito "número de mulheres" + efeito "estrutura etária" + efeito "taxas".
- **Visualização possível:** duas linhas que se cruzam (nascimentos vs ISF); barras de decomposição; "adivinha a tendência".

### B. Adiar não é o mesmo que desistir (período vs geração)
- **Pergunta:** As portuguesas têm mesmo 1,3 filhos? Ou o ISF exagera a queda porque as mães têm filhos cada vez mais tarde?
- **Equívoco provável:** Ler o ISF como "o número de filhos que cada mulher vai ter". É um retrato de um ano; quando a idade da maternidade sobe, o ISF cai mesmo que as gerações acabem com o mesmo número de filhos (efeito de calendário).
- **Dados precisos:** idade média da mãe ao 1.º filho (INE/Eurostat; ~24 anos em 1990, >30 hoje); fecundidade completa por geração (Human Fertility Database / Eurostat); ISF ajustado ao calendário (Bongaarts-Feeney, HFD).
- **Visualização possível:** curvas de fecundidade por idade em 1990 / 2005 / 2024 a deslizar para a direita; geração vs ano.

### C. Quem está a ter os bebés: mães estrangeiras
- **Pergunta:** Quanto da subida dos nascimentos desde 2021 vem de mães estrangeiras?
- **Equívoco provável:** "A imigração está a resolver a natalidade" — ou o contrário, que não conta. Medir a parte dos nascimentos e a fecundidade das residentes estrangeiras vs portuguesas.
- **Dados precisos:** nados-vivos por nacionalidade da mãe (INE, Estatísticas Vitais); população feminina estrangeira por idade (INE/AIMA). A fecundidade por nacionalidade pode não existir publicada — teria de ser estimada.

## Recomendação
**A, com B como segunda parte do mesmo artigo.** Responde diretamente ao pedido ("como tem evoluído" + "qual a melhor forma de analisar"): o gancho é atual (nascimentos sobem, ISF desce), e o artigo ensina a ler três números — nascimentos, ISF e fecundidade por geração — mostrando o que cada um apanha e o que esconde. C entra como achado secundário dentro de A (explica parte do aumento do número de mulheres), não como artigo próprio, porque a fecundidade por nacionalidade é a parte com dados mais frágeis.

## Escolha do editor
2026-11-28 — Nascimentos vs ISF (ângulo A) e uma pequena secção sobre mães estrangeiras (ângulo C). Evolução desde 1990, se possível.
