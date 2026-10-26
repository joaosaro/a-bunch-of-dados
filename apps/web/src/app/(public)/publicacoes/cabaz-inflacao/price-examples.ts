import type { EverydayItem } from '@/lib/cabaz/everyday'

/**
 * Coisas do dia a dia para o gráfico «O que mais subiu», com o código da subclasse ECOICOP 2 do INE.
 * Os nomes são simplificados; o nome oficial da categoria aparece na dica de cada barra.
 */
export const everydayItems: readonly EverydayItem[] = [
  { code: '01113', label: 'Pão' },
  { code: '01122', label: 'Carne' },
  { code: '01131', label: 'Peixe' },
  { code: '01142', label: 'Leite magro' },
  { code: '01148', label: 'Ovos' },
  { code: '01151', label: 'Azeite e óleos' },
  { code: '01163', label: 'Maçãs e peras' },
  { code: '01175', label: 'Batatas' },
  { code: '01181', label: 'Açúcar' },
  { code: '01185', label: 'Chocolate' },
  { code: '01220', label: 'Café (em casa)' },
  { code: '02130', label: 'Cerveja' },
  { code: '02301', label: 'Cigarros' },
  { code: '11111', label: 'Restaurante ou café, à mesa' },
  { code: '11112', label: 'Take-away e balcão' },
  { code: '04110', label: 'Renda de casa' },
  { code: '04510', label: 'Eletricidade' },
  { code: '04522', label: 'Garrafa de gás' },
  { code: '07221', label: 'Gasóleo' },
  { code: '07111', label: 'Carro novo' },
  { code: '07321', label: 'Autocarro' },
  { code: '07332', label: 'Voos internacionais' },
  { code: '08320', label: 'Telemóvel (serviço)' },
  { code: '08340', label: 'Pacote TV e internet' },
  { code: '03121', label: 'Roupa de homem' },
  { code: '03212', label: 'Sapatos de senhora' },
  { code: '13131', label: 'Cabeleireiro' },
  { code: '06229', label: 'Dentista' },
  { code: '06111', label: 'Medicamentos' },
  { code: '13301', label: 'Creche' },
]
