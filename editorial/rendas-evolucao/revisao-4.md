# Revisão 4 (parcial): rendas-evolucao, peso dos contratos novos em 2017

Revisor independente, 2026-12-23. Artigo publicado e agora alterado (alterações sem commit).

## 1. Veredito

**Pronto a publicar.** 0 bloqueantes, 7 recomendações.

As contas estão certas. O peso de 2017 está agora na mesma base que o de 2025, e a subida mantém-se nos seis locais com a diferença de qualquer ano entre 2020 e 2024. O que falta é sobretudo legibilidade: o artigo fala em «método atual» sem dizer ao leitor que o INE mudou o método.

**O que vi.** Só o que mudou desde a revisão 3: o parágrafo «Nos contratos novos», N383 e N384, a frase «Nominal e real», o mapa de números, os dois pontos do Método, a legenda e a descrição acessível do separador «Contratos novos», `article-data.ts` e `rents.test.ts`. Comparei com o resto do artigo e com o separador Dados. Li a página, o Método e os Dados com `curl`. Vi o gráfico «Contratos novos» desenhado, só em ecrã largo (os painéis de cima). Os 22 testes de `rents.test.ts` passam; `tsc`, `eslint` e `prettier` sem erros. 898 palavras (limite 1800).

**O que ficou de fora.** O resto do artigo, o gráfico em telemóvel e as fontes na web: confirmei os números contra os CSV do repositório, não contra o INE.

## 2. Correções bloqueantes

Nenhuma.

## 3. Recomendações

### R1. Dizer que o INE mudou o método, e partir a frase
- **Onde:** `page.tsx` e `rascunho.md`, parágrafo «Nos contratos novos».
- **Problema:** saiu a única frase do artigo que dizia que o método mudou. Ficam «o método atual do INE» e «de um método para o outro», que o leitor não sabe o que são. A frase do peso de 2017 tem cerca de 39 palavras.
- **Proposta:** «Uma casa de 70 m², arrendada à mediana por m² de cada local, levava em 2017 cerca de 24% do salário médio bruto no país e 37% em Lisboa. Em 2026, o INE mudou a forma de calcular estas rendas, e acertámos as de 2017 para o método novo. Em 2025, o peso já ia em cerca de 33% e 45%, com o salário desse ano estimado.»

### R2. Método, «Inflação»: «as duas» não tem a que se referir
- **Onde:** `metodo/page.tsx`. A frase anterior fala de «rendas e salários» (seria «os dois»); «subidas» só aparece depois.
- **Proposta:** «Descontar a inflação encolhe a subida das rendas e a dos salários, mas não muda qual sobe mais.»

### R3. Gráfico «Contratos novos»: dizer na legenda superior o que é a linha fina
O gráfico mostra 23% em 2017 e o texto diz 24%. A explicação está só na legenda de baixo. Juntar à chave do gráfico «linha fina: método antigo do INE».

### R4. Descrição acessível: dizer o método uma só vez
«no método antigo do INE» repete-se seis vezes. Proposta: «Os valores de 2017 são do método antigo do INE; os de 2025, do atual. Portugal: 23% e 33%; Lisboa: 37% e 45%; …»

### R5. Indicar a atualização na página
Um número publicado muda (23% para 24%) e a página mostra só «16 dez 2026». A skill `artigo-e2e` pede a data da atualização quando mudam os dados; aqui é uma correção, por isso decide o editor. Proposta: «Atualizado a 23 de dezembro de 2026: o peso de 2017 passou a usar o método atual do INE.»

### R6. Mapa de números
- Cabeçalho ainda diz «versão 8» e «`rascunho.md` (v8, 2026-12-17)»: passar a v9.
- A linha «Resumo» tem «23% → 33%» e N341, que o resumo já não tem (já vinha de antes).

### R7. Dossier
- Juntar à nota a seguir à tabela: «N383–N384: acrescentados a 2026-12-23».
- A secção 5 («Nominal e real») ainda começa por «comparados em euros correntes», e a secção 8 diz «As subidas são em euros correntes». O artigo usa euros de 2025. Já vinha de antes e não está publicado.

## 4. Verificação (recálculo a partir dos CSV)

| Nº | ID | Afirmação | Estado | Valor recalculado |
|---|---|---|---|---|
| C1 | N383 | 2017, país: cerca de 24% | ✅ | 23,29% × 5,79 ÷ 5,61 = 24,04% |
| C2 | N384 | 2017, Lisboa: 37% | ✅ | 36,55% × 11,54 ÷ 11,46 = 36,81% |
| C3 | — | Método: com a diferença de 2024, 25% e 37% | ✅ | 24,75% e 37,42% |
| C4 | N341, N342 | Método e legenda: 23% passa a 24% | ✅ | 23,3% e 24,0% |
| C5 | N305, N306 | 2025: cerca de 33% e 45% | ✅ | 33,45% e 45,16% |
| C6 | — | «o peso também subiu nos seis locais» | ✅ | Sobe nos seis com a diferença de 2020, 2021, 2022, 2023 ou 2024. A menor margem é a de Coimbra em 2023 e 2024: 29,5% para 34,1% |
| C7 | N269 | Renda por m²: entre 65% e 70% | ✅ | 64,6% a 69,5% |
| C8 | N281 | Salário médio: 22% | ✅ | 21,8% |
| C9 | — | Descrição acessível, 2017 e 2025 nos seis locais | ✅ | 23/33, 37/45, 30/42, 27/34, 22/31, 27/37 |
| C10 | — | Método: a inflação não muda qual sobe mais | ✅ | As duas parcelas (1 + subida) dividem-se pelo mesmo fator |

A subida do peso bate com as outras duas subidas: 24,04% × 1,695 ÷ 1,218 = 33,45%.

## 5. Rigor

- **«O peso é maior»:** a saída está certa. Comparava a renda média por casa com a mediana por m² × 70. Não encontrei a frase noutro sítio do artigo. O resumo põe os dois pesos em pontos separados, com o ano e o nome, sem os comparar.
- **2017 contra 2025 no texto:** mesma medida e mesmo método. O salário de 2025 é estimado, e está dito. Aceitável.
- **Escolha de 2020:** é o mesmo ano de ligação da subida das rendas. É também o que dá o peso de 2017 mais baixo (24%; com 2024, 25%). «Cerca de» e o Método cobrem a diferença. Vale acrescentar no Método «o mesmo ano em que ligamos a subida das rendas».
- **Gráfico contra texto:** o gráfico mantém os dois métodos (linha fina e grossa), e o texto acerta 2017 para o atual. A conclusão é a mesma nas duas bases, e a legenda diz a conversão. Aceitável, com R3.
- **Dados:** a tabela «Contrato novo de 70 m²» só tem o método atual, sem 2017. Não há contradição. O 24% não está em nenhum CSV, mas refaz-se com os dois CSV que o dossier indica.
- **Guarda no código:** a verificação nova cobre os seis locais e as diferenças de 2020 e 2024. Chega para a frase.

## 6. Revisão linguística (PT-PT)

Sem erros de ortografia, AO90 ou brasileirismos. «acertámo-lo» e «acertadas» estão certos. A única falha é a de R2.

## 7. Texto revisto (só as frases tocadas)

> **Nos contratos novos,** o peso também subiu nos seis locais. Uma casa de 70 m², arrendada à mediana por m² de cada local, levava em 2017 cerca de 24% do salário médio bruto no país e 37% em Lisboa. **[REVISOR: R1]** Em 2026, o INE mudou a forma de calcular estas rendas, e acertámos as de 2017 para o método novo. Em 2025, o peso já ia em cerca de 33% e 45%, com o salário desse ano estimado. Descontada a inflação, a renda por m² subiu entre 65% e 70% no país, conforme o ano em que se passa de um método para o outro, e o salário médio 22%.

Método, «Inflação»: «… O botão «Nominais» e as tabelas mostram os euros de cada ano. Descontar a inflação encolhe a subida das rendas e a dos salários, mas não muda qual sobe mais.»

## 8. Correções ao dossier

Nenhum número errado. Ver R7.

## 9. Fontes consultadas

Ficheiros do repositório, lidos a 2026-12-23: `peso-contrato-novo-70m2.csv`, `quebra-de-metodologia-2020-2024.csv`, `salarios-por-local.csv`, `fluxo-subida-2017-2025-encadeada.csv`, em `apps/web/public/data/rendas-evolucao/`. Não abri fontes na web.
