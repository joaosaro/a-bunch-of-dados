import type { Post } from '@/lib/article/post'

export const percentilesPost = {
  category: 'Trabalho',
  title: 'Do P10 ao P90: como mudou a distribuição dos salários e do rendimento das famílias',
  summary:
    'Entre 2014 e 2024, em grande parte puxado pelo salário mínimo, o P10 dos salários cresceu 34,6% descontada a inflação, e o P90 12,3%. No rendimento das famílias, a base também se aproximou do topo.',
  date: '17 de outubro de 2026',
  dataPeriod: '2000–2025',
  image: {
    alt: 'Ilustração de dez pessoas sobre pedestais de altura crescente, com etiquetas P10, P50 e P90',
    src: '/images/publicacoes/percentis-salarios-rendimento/percentis-pessoas.svg',
    caption:
      'Ilustração: dez pessoas, uma por cada 10% da população, ordenadas do menor para o maior rendimento.',
  },
  slug: '/publicacoes/percentis-salarios-rendimento',
  tabs: ['dados', 'metodo'] as const,
} satisfies Post

export const percentileSources = [
  {
    label: 'DGCP/MTSSS, Quadros de Pessoal 2014–2024, séries cronológicas (xlsx)',
    url: 'https://www.dgcp.mtsss.gov.pt/documents/10182/10928/seriesqp_2014_2024.xlsx/d0805880-6aef-4eb1-8602-56c1b8a989a1',
  },
  {
    label: 'DGCP/MTSSS, Quadros de Pessoal 2002–2014, séries cronológicas (pdf)',
    url: 'https://www.dgcp.mtsss.gov.pt/documents/10182/10928/seriesqp_2002_2014.pdf/6c4c40c4-45ad-40c7-b4f9-7b541c69c14f',
  },
  {
    label: 'Eurostat, ilc_di01, distribuição do rendimento por quantis (EU-SILC)',
    url: 'https://ec.europa.eu/eurostat/databrowser/view/ilc_di01/default/table',
  },
  {
    label: 'INE, Rendimento e Condições de Vida 2025 (destaque e nota técnica)',
    url: 'https://www.ine.pt/ngt_server/attachfileu.jsp?look_parentBoui=765651766&att_display=n&att_download=y',
  },
  {
    label: 'Eurostat, prc_hicp_aind, IHPC médio anual',
    url: 'https://ec.europa.eu/eurostat/databrowser/view/prc_hicp_aind/default/table',
  },
  {
    label: 'Eurostat, hbs_str_t223, estrutura da despesa por quinto de rendimento',
    url: 'https://ec.europa.eu/eurostat/databrowser/view/hbs_str_t223/default/table',
  },
  {
    label: 'Bruegel, Inflation inequality in the European Union and its drivers',
    url: 'https://www.bruegel.org/dataset/inflation-inequality-european-union-and-its-drivers',
  },
  {
    label: 'CaixaBank Research, High inflation: an uneven burden for Portuguese households? (2022)',
    url: 'https://www.caixabankresearch.com/en/economics-markets/inflation/high-inflation-uneven-burden-portuguese-households',
  },
  {
    label: 'INE, série mensal do IPC, base 2025',
    url: 'https://www.ine.pt/xurl/indx/0014640/PT',
  },
  {
    label: 'Eurostat, earn_ses22_mdeci, ganho mensal por quantis (SES 2022)',
    url: 'https://ec.europa.eu/eurostat/databrowser/view/earn_ses22_mdeci/default/table',
  },
  {
    label: 'Banco de Portugal, Boletim Económico, junho de 2026, Caixa 5',
    url: 'https://www.bportugal.pt/sites/default/files/documents/2026-06/be_jun2026_pt.pdf',
  },
] as const
