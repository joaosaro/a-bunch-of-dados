/** Peso de uma classe do cabaz do IPC num ano, em ‰ do total. */
export type ClassWeight = {
  year: number
  code: string
  weight: number
}

/** Subgrupo ECOICOP 2 (4 dígitos) com o peso no primeiro e no último ano comparados, em ‰. */
export type SubgroupChange = {
  code: string
  name: string
  from: number
  to: number
}

/** Índice anual de preços de uma classe ECOICOP 2 (2025 = 100). O código 00 é o total. */
export type ClassIndex = {
  year: number
  code: string
  index: number
}

/**
 * Índice anual de preços de uma categoria ECOICOP 2 (2025 = 100) em anos de referência, pela ordem de
 * `priceHistoryYears`; null quando o INE não publica a categoria nesse ano.
 */
export type PriceHistoryRow = {
  code: string
  name: string
  values: ReadonlyArray<number | null>
}

/** Códigos das 12 classes da COICOP de 1999, usadas no IPC até 2025. */
export const coicopCodes = [
  '01',
  '02',
  '03',
  '04',
  '05',
  '06',
  '07',
  '08',
  '09',
  '10',
  '11',
  '12',
] as const

export type CoicopCode = (typeof coicopCodes)[number]

/** Nomes curtos das classes COICOP 1999, para gráficos e tabelas. */
export const coicopShortNames: Record<CoicopCode, string> = {
  '01': 'Alimentação',
  '02': 'Álcool e tabaco',
  '03': 'Vestuário e calçado',
  '04': 'Habitação e energia',
  '05': 'Casa e equipamento',
  '06': 'Saúde',
  '07': 'Transportes',
  '08': 'Comunicações',
  '09': 'Lazer e cultura',
  '10': 'Educação',
  '11': 'Restaurantes e hotéis',
  '12': 'Bens e serviços diversos',
}

/** Códigos das 13 classes da ECOICOP 2, usadas no IPC desde 2026. */
export const ecoicopCodes = [
  '01',
  '02',
  '03',
  '04',
  '05',
  '06',
  '07',
  '08',
  '09',
  '10',
  '11',
  '12',
  '13',
] as const

export type EcoicopCode = (typeof ecoicopCodes)[number]

export const ecoicopShortNames: Record<EcoicopCode, string> = {
  '01': 'Alimentação',
  '02': 'Álcool e tabaco',
  '03': 'Vestuário e calçado',
  '04': 'Habitação e energia',
  '05': 'Casa e equipamento',
  '06': 'Saúde',
  '07': 'Transportes',
  '08': 'Informação e comunicação',
  '09': 'Lazer, desporto e cultura',
  '10': 'Educação',
  '11': 'Restaurantes e alojamento',
  '12': 'Seguros e serviços financeiros',
  '13': 'Cuidados pessoais e diversos',
}

/** Exemplos do que conta em cada classe (ECOICOP 2), para as menos óbvias não ficarem ambíguas. */
export const ecoicopExamples: Record<EcoicopCode, string> = {
  '01': 'supermercado: pão, fruta, carne, leite, café em casa',
  '02': 'vinho, cerveja, tabaco',
  '03': 'roupa, sapatos, arranjos de costura',
  '04': 'renda, eletricidade, gás, água, lixo, condomínio (a prestação da casa não conta)',
  '05': 'móveis, eletrodomésticos, detergentes, empregada doméstica',
  '06': 'medicamentos, consultas, dentista, óculos',
  '07': 'compra de carro, combustível, oficina, passes, comboio, avião',
  '08': 'telemóvel, internet, televisão por cabo, computador',
  '09': 'livros, ginásio, animais e veterinário, férias organizadas',
  '10': 'propinas, escola, universidade',
  '11': 'restaurantes, cafés, cantinas, hotéis',
  '12': 'seguros da casa, do carro e de saúde, comissões bancárias',
  '13': 'cabeleireiro, higiene pessoal, creche, lar',
}
