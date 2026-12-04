# Pauta: temperatura em Portugal continental ao longo do ano

**Temas:** nenhum (não há skill de tema para clima; só a skill de base `analista-dados`)

Pedido do editor (2026-12-04, literal): «novo artigo sobre clima em Portugal continental: obter dados médios de temperatura ao longo do ano (explica como é medida), média de máxima e média de mínima. Podemos ter um segundo ângulo com heatwaves, se houver um conceito oficial ou consensual, se não descarta».

## Pergunta do leitor
Que temperatura faz, de facto, em Portugal continental em cada mês, de dia e de noite, e isso está a mudar?

## Ângulos

### A. O ano em três linhas (máxima, média, mínima por mês)
- **Pergunta:** Como é um ano típico no continente (normal 1991-2020): quanto aquece de dia e arrefece de noite em cada mês, e o que quer dizer «temperatura média» (média de Tmax e Tmin diárias, medidas a 1,5–2 m, à sombra, num abrigo, das 00 às 24 UTC)?
- **Equívoco provável:** que a «temperatura média» é a temperatura «normal» de um dia, quando é uma média de máximas e mínimas que ninguém sente; e que o «valor do continente» é uma estação (é uma média de ~50 estações homogeneizadas). Segundo equívoco possível: julho e agosto empatados (na série, agosto tem média ligeiramente mais alta; a confirmar na etapa 1).
- **Dados precisos:** IPMA, série «Portugal Continental» (PT100), mensal, Tmax/Tmin/Tmed, 01/1931–10/2020, ~50 estações homogeneizadas (confirmado, ver Fontes). Normal 1991-2020 calculável a partir dela. Não existe no repositório.

### B. O mesmo ano, mais quente: o que mudou desde 1931
- **Pergunta:** Os meses de hoje são mais quentes do que os de há 90 anos? Aquecem mais as máximas ou as mínimas, e em que meses?
- **Equívoco provável:** que o aquecimento é igual em todos os meses e entre dia e noite; ou que «2025 foi o 5.º ano mais quente» quer dizer que os verões foram os mais quentes (no boletim anual de 2025, a máxima foi a 4.ª mais alta e a mínima a 7.ª desde 1931).
- **Dados precisos:** a mesma série PT100 (1931–2020) + valores mensais do continente nos boletins climatológicos mensais do IPMA para 11/2020–2026 (PDF, transcrição manual) + boletins anuais. Não existe no repositório.

### C. Ondas de calor pela definição do IPMA (secundário, dentro de A ou B)
- **Pergunta:** Há mais ondas de calor de verão do que antes, e onde?
- **Equívoco provável:** que «onda de calor» é qualquer dia muito quente ou um limiar fixo (ex.: 40 °C), quando o IPMA exige 6 dias seguidos com Tmax ≥ 5 °C acima da média das máximas do mês, em cada estação, contra 1991-2020; e que o aviso da DGS/ÍCARO é a mesma coisa (não é: é um índice de risco para a saúde).
- **Dados precisos:** IPMA, página «Ondas de Calor»: número de ondas e de dias em onda de calor, verão (jun–ago), 1941–2025, por estação (45 estações em 3 regiões), embutido em JSON na página (confirmado). Não existe no repositório.

## Fontes confirmadas (pesquisa rápida, 2026-12-04)

| Fonte | Séries | Anos | Cobertura | Formato | Biblioteca padrão? | Licença |
|---|---|---|---|---|---|---|
| [IPMA, Séries longas](https://www.ipma.pt/pt/oclima/series.longas/) — série «Portugal Continental» | Tmax, Tmin, Tmed **mensais** (`date`, `tmax`, `tmin`, `tmed`); anomalias vs 1971-2000 e 1981-2010 | 01/1931–10/2020 (1078 meses, sem falhas); `last_update` 2021-09-16 | Continente, «aproximadamente 50 estações», tratadas e homogeneizadas | JSON embutido no HTML da página (`var data = {…}`) | Sim (urllib + json) | Referência obrigatória à fonte (texto da página) |
| [IPMA, Séries longas por estação](https://www.ipma.pt/opencms/pt/oclima/series.longas/list.jsp) (ficheiros em `api.ipma.pt/open-data/observation/climate/monthly-long-series/`) | Tmin e Tmax mensais (sem Tmed) e precipitação; Lisboa/Geofísico também diária homogeneizada 1855–2018 | Ex.: Beja 1901–2018 (verificado); lista atualizada em 2020 | 16 estações (12 no continente) | XLSX | Sim (zipfile + regex, testado) | Referência obrigatória à fonte |
| Boletins climatológicos mensais e anuais do IPMA ([ex.: dezembro 2025](https://www.ipma.pt/resources.www/docs/im.publicacoes/edicoes.online/20260114/QxxYOSqOoUJzqNSJuYqt/cli_20251201_20251231_pcl_mm_co_pt.pdf), [anual 2025](https://www.ipma.pt/resources.www/docs/im.publicacoes/edicoes.online/20260107/bYIapfotvfBekUtpAuud/cli_20251201_20251231_pcl_aa_co_pt.pdf)) | Valor médio do continente de Tmed, Tmax e Tmin do mês/ano, anomalia vs 1991-2020, posição desde 1931 | Cobrem o período após 10/2020 | Continente | PDF | **Não** (texto extraído com PDFKit/Swift; o script teria de ler valores transcritos) | «copiá-los ou utilizá-los gratuitamente, devendo sempre referir a fonte […] desde que dessa utilização não decorram finalidades lucrativas ou ofensivas» |
| [IPMA, Normais 1991-2020](https://www.ipma.pt/pt/oclima/normais.clima/1991-2020/) | MTX, MTN, MTT mensais por estação | 1991-2020 | Estações (fichas), não o continente | PDF por estação | Não | Referência à fonte |
| [IPMA, Ondas de Calor](https://www.ipma.pt/pt/oclima/ondascalor/) | N.º de ondas (`noc`) e de dias (`ndoc`) por estação e verão | 1941–2025 | 45 estações: Interior Norte e Centro (12), Litoral Norte e Centro (15), Sul do Tejo (18); há anos sem dados (nulos) | JSON embutido no HTML | Sim | Termos gerais do IPMA (referir a fonte) |
| [api.ipma.pt](https://api.ipma.pt/) | Tmax/Tmed/Tmin diárias por concelho (interpoladas) | Só últimos 20 dias | Concelhos | CSV | Sim | Referir a fonte; uso sem fins lucrativos |
| [E-OBS v34.0e](https://surfobs.climate.copernicus.eu/dataaccess/access_eobs.php) | TG, TX, TN diárias em grelha 0,1°/0,25° | 1950-01-01 a 2026-06-30 | Grelha europeia | NetCDF-4 | **Não** | «strictly for use in non-commercial research and non-commercial education projects only» — descartar |
| [ERA5 médias mensais](https://cds.climate.copernicus.eu/datasets/reanalysis-era5-single-levels-monthly-means) | Reanálise | 1940– | Grelha | GRIB (NetCDF não confirmado) | **Não** | CC-BY; conta no CDS provável (não confirmado) — descartar, é modelo e não observação |
| INE / PORDATA / dados.gov.pt | Só encontrei em dados.gov.pt [desvio à normal por estação, anual](https://dados.gov.pt/es/datasets/desvio-em-relacao-a-normal-da-temperatura-media-do-ar-degc-1/) (origem IPMA) | Não confirmado | Estações | Não confirmado | — | Fonte secundária; não abrir na etapa 1 salvo necessidade |

Verificações feitas:
- A série PT100 e os boletins batem certo: Tmin de dezembro de 1989 = 9,99 °C nos dois; a média dez. 1991–2019 da série (Tmed 9,75, Tmax 13,92, Tmin 5,58) coincide com a normal implícita no boletim de dezembro de 2025 (9,94 − 0,19; 13,85 + 0,06; 6,04 − 0,45). Falta dezembro de 2020 na série, por isso a normal 1991-2020 completa ainda não está confirmada.
- Boletim anual 2025 (PDF do IPMA): Tmed 16,47 °C (+0,81), Tmax 22,11 °C (+0,97, 4.ª mais alta desde 1931), Tmin 10,84 °C (+0,65, 7.ª), «6 ondas calor». A imprensa (Sábado) citou 21,31 °C para a máxima: não bate com o PDF.

## Ondas de calor: há definição?

- **IPMA (oficial em Portugal):** «Considera-se que ocorre uma onda de calor quando num intervalo de pelo menos 6 dias consecutivos, a temperatura máxima diária é superior em 5°C ao valor médio das temperaturas máximas diárias, no respetivo mês, para um determinado período de referência. Atualmente, utiliza-se o período de referência 1991-2020.» ([IPMA](https://www.ipma.pt/pt/oclima/ondascalor/)). A página chama-lhe «Índice de duração de Onda de calor (Heat wave duration index)» e cita Peterson et al. (OMM, 2001). Avaliada **por estação**; pode ocorrer em qualquer mês, mas a série publicada é só de verão.
- **HWDI (OMM/CCl, Peterson et al. 2001):** é a origem da regra do IPMA (≥6 dias, Tmax > 5 °C acima da normal); o texto original não foi aberto (não confirmado). Foi substituído na lista ETCCDI pelo WSDI.
- **WSDI (ETCCDI):** número de dias em sequências de ≥6 dias com Tmax acima do percentil 90 do dia do calendário (janela de 5 dias, base 1961-1990) ([Copernicus, dicionário de índices](https://surfobs.climate.copernicus.eu/userguidance/indicesdictionary.php)). Usa percentis, não +5 °C; dá resultados diferentes.
- **OMM:** não há definição universal. A orientação OMM-OMS de 2015 é descritiva (períodos invulgarmente quentes de pelo menos 2–3 dias) e as diretrizes OMM-N.º 1310 (2023) dão métodos genéricos; não abri o texto destas duas (só um resumo da [UNDRR](https://www.undrr.org/understanding-disaster-risk/terminology/hips/mh0047)) — não confirmado.
- **DGS/INSA (ÍCARO):** índice de risco de mortalidade associado ao calor, usado no Plano de Contingência de Temperaturas Extremas Adversas; o INSA diz que nem toda a onda de calor do IPMA é detetada pelo ÍCARO, porque os critérios são diferentes. Não é uma definição meteorológica (fonte primária não aberta; não confirmado em detalhe).

**Veredito:** há uma definição oficial em Portugal (IPMA) e dados históricos publicados com ela (45 estações, verões 1941–2025, descarregáveis). Não é consensual a nível internacional (OMM sem definição única; ETCCDI usa percentis). O ângulo é viável como **secundário**, contado por estação e só no verão, com a ressalva da definição. Não é base para um número nacional de «ondas de calor por ano» desde 1941: o «6 ondas de calor» de 2025 vem do boletim e não há série nacional publicada dessa contagem.

## Dados no repositório
Nada serve: nenhum ficheiro em `apps/web/public/data/` ou `scripts/` trata temperatura ou clima. Pode reaproveitar-se `scripts/pdf-columns.swift` (PDFKit) como apoio para ler os boletins, mas o script `build-temperatura-portugal.py` teria de ler valores transcritos.

## Categoria
Nenhuma das seis serve bem (`habitacao`, `trabalho`, `precos`, `desporto`, `sociedade`, `cultura`). A mais próxima é **Sociedade**. As categorias são as seis faces do dado e o comentário em `categories.ts` diz que «temas novos entram como subtemas, não como cores novas»: uma categoria «Ambiente/Clima» exigiria mudar esse sistema. Decisão do editor.

## Riscos
- A série do continente termina em 10/2020 e foi atualizada pela última vez em 2021; 2020–2026 tem de vir dos boletins PDF (transcrição manual de ~3 valores × 72 meses, ou só os anuais). Confirmar que os boletins usam a mesma série.
- O método da média do continente (~50 estações, homogeneização) só está descrito numa frase; pedir detalhe ao IPMA ou procurar a nota técnica na etapa 1.
- Licença: uso gratuito com referência à fonte e sem «finalidades lucrativas». Confirmar com o editor que o site cumpre esta condição.
- Ondas de calor: dados por estação com anos em falta (sobretudo no litoral: 404 registos nulos); média do mês vs valor diário: a regra compara com a média mensal das máximas, não com a normal do dia.
- A página das ondas de calor mostra «Sem dados» nos gráficos sem JavaScript; os dados estão no HTML, mas a estrutura pode mudar.

## Recomendação
**A, com um pedaço de B e C no Essencial.** A resposta direta ao pedido é A (o ano típico em máxima, média e mínima, e como se mede), com a série PT100 do IPMA, que é oficial, mensal, do continente e legível sem dependências. B dá o gancho («o mesmo mês, mais quente») com os mesmos dados. C entra como secção curta ou no Artigo completo, com a definição do IPMA e a contagem por estação no verão; se o editor quiser um número nacional de ondas por ano, descartar.

## Escolha do editor
<Preenchido na paragem 1.>
