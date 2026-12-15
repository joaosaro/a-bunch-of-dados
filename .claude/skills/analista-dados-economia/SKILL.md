---
name: analista-dados-economia
description: Fontes oficiais, regras de rigor e verificações de revisão para temas de economia portuguesa e europeia (preços, salários, trabalho, habitação, contas públicas). Usar em conjunto com analista-dados (investigação), jornalista-redator (construção) ou revisor-dados (revisão) quando o tema é económico.
---

# Tema: economia

Complemento de tema. O método e o formato do dossier estão em `analista-dados`; a escrita está em `jornalista-redator` e a revisão em `revisor-dados`. Se ainda não carregaste a skill de base da tua etapa, carrega-a.

Ao construir o artigo, usa as regras de rigor e as verificações na revisão para escolher as palavras, as unidades e os gráficos certos. As fontes são para quem investiga e para quem revê: quem escreve não vai buscar factos.

## Fontes (por ordem de preferência)

### Portugal
| Fonte | Para quê | Acesso |
|---|---|---|
| **INE** | PIB, inflação (IPC/IHPC), emprego, salários, população, habitação | API JSON: `https://www.ine.pt/ine/json_indicador/pindica.jsp?op=2&varcd=<CÓDIGO>&lang=PT` (código do indicador no portal) |
| **Banco de Portugal – BPstat** | Crédito, juros, endividamento, poupança, balança de pagamentos | `https://bpstat.bportugal.pt` (API em `/data/v1/`) |
| **PORDATA** | Séries longas já harmonizadas, concelhos | pordata.pt (citar a fonte original indicada pela PORDATA) |
| **DGO / Ministério das Finanças, CFP, UTAO, IGCP** | Orçamento, dívida, contas públicas | Relatórios e sínteses de execução |
| **IEFP, Segurança Social, GEP/MTSSS, AT, CMVM** | Desemprego registado, pensões, prestações, impostos, mercados | Estatísticas e relatórios periódicos |

### Europa e mundo
| Fonte | Para quê | Acesso |
|---|---|---|
| **Eurostat** | Comparações UE27 harmonizadas | `https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/<código>?geo=PT&...` |
| **BCE – Data Portal** | Taxas de juro, agregados monetários, área do euro | `https://data-api.ecb.europa.eu/service/data/...` |
| **OCDE** | Produtividade, impostos, educação, previsões | `https://sdmx.oecd.org/public/rest/data/...` (Data Explorer) |
| **Comissão Europeia (AMECO, previsões)** | Previsões macro, séries longas | economy-finance.ec.europa.eu |
| **FMI (WEO), Banco Mundial** | Comparações globais | imf.org/datamapper, `api.worldbank.org/v2` |
| **Our World in Data** | Contexto histórico e global, já limpo | `https://ourworldindata.org/grapher/<slug>.csv` (citar também a fonte original que a OWID indica) |

## Regras de rigor

- **Nominal vs real:** comparações ao longo do tempo de valores em euros são deflacionadas (indica o deflator e o ano-base).
- **Comparações entre países:** usa PPC (paridades de poder de compra) e valores per capita quando faz sentido.
- **Ajustamento sazonal:** indica se a série é ajustada.
- **Revisões:** o INE e o Eurostat revêm séries; as estimativas rápidas mudam.

## Verificações na revisão

Além das de `revisor-dados`:
- **Unidades:** nominal vs real (preços constantes), € vs % do PIB, milhões vs mil milhões, per capita, PPC.
- **Ajustes:** dados corrigidos de sazonalidade vs brutos; inflação total vs subjacente; IPC vs IHPC.
- **Âmbito:** Portugal vs Continente, área do euro vs UE27, setor público vs administrações públicas.
- **Período:** trimestral vs anual; média anual vs fim de período; que publicação foi usada (estimativa rápida ou final).
- **Raciocínio:** crescimento nominal apresentado como ganho real; totais onde a comparação justa é per capita ou em % do PIB; comparações entre países sem PPC; falta de escala («500 milhões»: dá a % do PIB, o valor por pessoa ou uma comparação).
- **Jargão a explicar:** PIB, défice, inflação subjacente, *spread*, taxa Euribor, PPC.
