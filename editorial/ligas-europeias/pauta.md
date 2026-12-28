# Pauta: formato das ligas europeias de futebol

**Temas:** desporto

**Pedido do editor (2026-12-28):** mapa interativo simples, fácil de ler, com o número de clubes da liga principal de cada país e o tipo de formato (duas voltas ou outro); verificar também o que mudou nos últimos 10 anos.

## Pergunta do leitor
Os campeonatos europeus são todos como o nosso, com 18 clubes e duas voltas?

## Ângulos

### A. O mapa dos formatos, com o antes e o depois
- **Pergunta:** quantos clubes tem cada liga, como se joga, e era assim há dez anos?
- **Equívoco provável:** «todos contra todos, a duas voltas» é a regra na Europa.
- **Dados precisos:** clubes e formato por país em 2016/17 e 2026/27, e o ano de cada mudança.

### B. Dez anos de mudanças
- **Pergunta:** as ligas estão a crescer ou a encolher, e estão a adotar ou a largar as fases finais?
- **Equívoco provável:** os formatos quase não mudam, ou mudam todos no mesmo sentido.
- **Dados precisos:** série anual das 11 épocas em todos os países (muito mais trabalho do que A).

### C. E se a liga portuguesa mudasse?
- **Pergunta:** que formato usam os países parecidos com Portugal?
- **Equívoco provável:** um país do tamanho de Portugal tem naturalmente 18 clubes.
- **Dados precisos:** os de A, mais população e ranking da UEFA.

## Sondagem (2026-12-28)
Feita só com as páginas de época da Wikipédia em inglês: serve para saber se há história, não para publicar. Tudo por confirmar na investigação.
- Universo: 55 federações da UEFA; o Liechtenstein não tem liga própria, logo 54 ligas.
- Páginas encontradas nas duas épocas para 52 das 54 ligas; faltaram as de 2026/27 de Andorra e São Marino (título diferente ou inexistente).
- Número de clubes diferente em pelo menos 15 ligas. Exemplos: França 20 → 18, Bélgica 16 → 18, Polónia 16 → 18, Grécia 16 → 14, Áustria e Suíça 10 → 12, Arménia 6 → 12, Cazaquistão 12 → 16.
- Formato, nos dois sentidos: Bélgica e Polónia largaram a segunda fase; Áustria, Suíça, Chéquia e Islândia passaram a ter uma.
- Portugal: 18 clubes e duas voltas nas duas épocas.
- Fontes a usar na investigação: regulamentos das ligas e federações, zerozero, RSSSF (tem páginas de 2016/17 por país).
- Não há dados nem código de mapas no repositório. O `d3` já instalado traz as projeções; faltam as fronteiras (ex.: Natural Earth, domínio público).

## Cuidados
- Épocas de ano civil (Suécia, Noruega, Irlanda…): comparar 2016 com 2026 e dizê-lo.
- Separar a fase que decide o campeão dos play-offs só para lugares europeus ou descida.
- Microestados invisíveis no mapa e Cazaquistão muito a leste: é preciso outra forma de lá chegar (lista ou marcadores).
- Formato distinguido por cor e padrão, não só por cor.

## Recomendação
Ângulo A: é o que foi pedido, cabe num só mapa e as mudanças dão-lhe a surpresa.

## Escolha do editor
2026-12-28 — Ângulo A, com 41 países: Portugal, Espanha, França, Bélgica, Países Baixos, Luxemburgo, Inglaterra, Escócia, País de Gales, Irlanda do Norte, Irlanda, Islândia, Noruega, Suécia, Dinamarca, Finlândia, Estónia, Letónia, Lituânia, Alemanha, Áustria, Suíça, Chéquia, Eslováquia, Polónia, Hungria, Eslovénia, Itália, Grécia, Croácia, Bósnia e Herzegovina, Sérvia, Montenegro, Kosovo, Albânia, Macedónia do Norte, Roménia, Bulgária, Moldávia, Ucrânia, Turquia.

Os números da sondagem acima referem-se a 54 ligas e não servem para este universo.

2026-12-28 (alteração) — Juntar a população e tirar os países com menos de 1 milhão de habitantes: saem Luxemburgo, Islândia e Montenegro. **Universo final: 38 países.**
