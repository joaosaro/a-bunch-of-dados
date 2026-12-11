# Formato do dossier (dossier v1)

Este formato é o contrato com o `jornalista-redator`. Não mudes nomes nem a ordem das secções.

O dossier fica em `editorial/<slug>/dossier.md`. Os CSV ficam em `apps/web/public/data/<slug>/` e o código em `scripts/build-<slug>.py`.

Modelo de `dossier.md`:

```markdown
# Dossier: <tema>
formato: dossier v1 · temas: <economia, justiça, desporto> · preparado em: <data> · por: analista-dados

## 1. Pergunta do leitor
<uma frase>
Ângulos alternativos: <lista curta>

## 2. Equívocos
| ID | Crença comum | Prova de que é comum | Veredito | Números | Nota |
|---|---|---|---|---|---|
| E1 | … | sondagem / declarações / cobertura, com ligação | Falso / Incompleto / Enganador / Confirmado | N3, N7 | … |

## 3. Achados
- **A1 (principal):** <frase factual>. Números: N1, N4.
- **A2:** … Números: …
- **A3:** …
- **O que os dados não permitem dizer:** …

## 4. Números
| ID | Valor | Unidade | O que mede | Período | Base | Fonte (ligação à tabela) | Consulta | Estado |
|---|---|---|---|---|---|---|---|---|
| N1 | 1 234,5 | € por mês, preços de 2025 | Salário mediano real | 2025 | real, deflator IPC; anual | INE, <ligação> | 2026-11-21 | provisório |

- "Base": homóloga/em cadeia, real/nominal (com deflator e ano-base), ajustado de sazonalidade ou não, PPC/per capita.
- Valores derivados: indica a fórmula e os IDs de origem ("N5 = N1 / N2 − 1").
- Estado: definitivo / provisório / revisto em <data>.

## 5. Ressalvas
Divergências entre fontes, revisões, quebras de série, limitações.

## 6. Material para o fio B
- <caso concreto dos dados ou, só para comparar situações, personagem-tipo>: <descrição>. Números: N8, N9. (Fictício: sim/não)

## 7. Propostas de visualização
| ID | Conclusão que o gráfico mostra | Dados | Restrições de honestidade | Bom para "adivinha primeiro"? |
|---|---|---|---|---|
| V1 | … | apps/web/public/data/<slug>/<serie>.csv | barras em zero; termos reais | sim — contraria E1 |

## 8. Metodologia
Texto curto, pronto a adaptar para a caixa "Como fizemos isto": fontes, deflatores, escolhas, limitações.

## 9. Fontes
Lista com ligações e data de consulta.
```
