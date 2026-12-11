// A reta dos mínimos quadrados por uma série anual e a sua faixa de confiança a 95%, para desenhar em V1 e V2. É o
// mesmo cálculo do gerador (`summary.mainland.trends` em mm, `trendsPctNormal` em % da normal): os testes confirmam que
// o declive e o intervalo do declive batem.

/** ln Γ(x), aproximação de Lanczos (precisão de ~1e-15 para x > 0). */
function logGamma(x: number): number {
  const g = 7
  const c = [
    0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313,
    -176.61502916214059, 12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6,
    1.5056327351493116e-7,
  ]
  if (x < 0.5) {
    return Math.log(Math.PI / Math.sin(Math.PI * x)) - logGamma(1 - x)
  }
  const z = x - 1
  let sum = c[0]!
  for (let i = 1; i < g + 2; i += 1) {
    sum += c[i]! / (z + i)
  }
  const t = z + g + 0.5
  return 0.5 * Math.log(2 * Math.PI) + (z + 0.5) * Math.log(t) - t + Math.log(sum)
}

/** Fração contínua da função beta incompleta (Numerical Recipes, `betacf`). */
function betaContinuedFraction(a: number, b: number, x: number) {
  const tiny = 1e-300
  let c = 1
  let d = 1 - ((a + b) * x) / (a + 1)
  d = 1 / (Math.abs(d) < tiny ? tiny : d)
  let h = d
  for (let m = 1; m <= 300; m += 1) {
    const m2 = 2 * m
    let aa = (m * (b - m) * x) / ((a + m2 - 1) * (a + m2))
    d = 1 + aa * d
    d = 1 / (Math.abs(d) < tiny ? tiny : d)
    c = 1 + aa / c
    c = Math.abs(c) < tiny ? tiny : c
    h *= d * c
    aa = (-(a + m) * (a + b + m) * x) / ((a + m2) * (a + m2 + 1))
    d = 1 + aa * d
    d = 1 / (Math.abs(d) < tiny ? tiny : d)
    c = 1 + aa / c
    c = Math.abs(c) < tiny ? tiny : c
    const delta = d * c
    h *= delta
    if (Math.abs(delta - 1) < 1e-14) {
      break
    }
  }
  return h
}

/** Função beta incompleta regularizada I_x(a, b). */
function regularizedBeta(x: number, a: number, b: number) {
  if (x <= 0) {
    return 0
  }
  if (x >= 1) {
    return 1
  }
  const front = Math.exp(
    logGamma(a + b) - logGamma(a) - logGamma(b) + a * Math.log(x) + b * Math.log(1 - x),
  )
  return x < (a + 1) / (a + b + 2)
    ? (front * betaContinuedFraction(a, b, x)) / a
    : 1 - (front * betaContinuedFraction(b, a, 1 - x)) / b
}

/** Função de distribuição da t de Student com `df` graus de liberdade. */
export function studentTCdf(t: number, df: number) {
  const tail = 0.5 * regularizedBeta(df / (df + t * t), df / 2, 0.5)
  return t >= 0 ? 1 - tail : tail
}

/** O quantil `p` (entre 0,5 e 1) da t de Student, por bisseção. */
export function studentTQuantile(p: number, df: number) {
  let low = 0
  let high = 100
  for (let i = 0; i < 200; i += 1) {
    const mid = (low + high) / 2
    if (studentTCdf(mid, df) < p) {
      low = mid
    } else {
      high = mid
    }
  }
  return (low + high) / 2
}

export type TrendPoint = { year: number; fit: number; low: number; high: number }

/** Um valor por ano (mm, ou % de um ano normal). */
export type YearValue = { year: number; value: number }

export type TrendFit = {
  n: number
  /** Declive, nas unidades da série por década. */
  slopePerDecade: number
  /** Intervalo de confiança do declive (95%), nas unidades da série por década. */
  slopeLow: number
  slopeHigh: number
  /** A reta e a faixa de confiança da média, ano a ano. */
  points: TrendPoint[]
}

/**
 * A reta dos mínimos quadrados pela série anual (o valor contra o ano) e a faixa de confiança a 95% da reta.
 *
 * A faixa é a da **média** (a reta verdadeira), não a de previsão de um ano: em cada ano x,
 *   ŷ(x) ± t(0,975; n − 2) · s · √(1/n + (x − x̄)² / Sxx),
 * com s² = Σ resíduos² / (n − 2) e Sxx = Σ (x − x̄)². É hiperbólica: estreita no meio do período e larga nas pontas.
 * O intervalo do declive é b ± t(0,975; n − 2) · s / √Sxx. Tal como no gerador, assume anos independentes: é uma
 * medida descritiva da incerteza, não um modelo do clima.
 */
export function trendWithBand(rows: readonly YearValue[], level = 0.95): TrendFit {
  const n = rows.length
  const meanX = rows.reduce((sum, row) => sum + row.year, 0) / n
  const meanY = rows.reduce((sum, row) => sum + row.value, 0) / n
  const sxx = rows.reduce((sum, row) => sum + (row.year - meanX) ** 2, 0)
  const sxy = rows.reduce((sum, row) => sum + (row.year - meanX) * (row.value - meanY), 0)
  const slope = sxy / sxx
  const intercept = meanY - slope * meanX
  const residuals = rows.reduce(
    (sum, row) => sum + (row.value - (intercept + slope * row.year)) ** 2,
    0,
  )
  const s = Math.sqrt(residuals / (n - 2))
  const t = studentTQuantile(1 - (1 - level) / 2, n - 2)
  const slopeMargin = (t * s) / Math.sqrt(sxx)
  return {
    n,
    slopePerDecade: slope * 10,
    slopeLow: (slope - slopeMargin) * 10,
    slopeHigh: (slope + slopeMargin) * 10,
    points: rows.map((row) => {
      const fit = intercept + slope * row.year
      const margin = t * s * Math.sqrt(1 / n + (row.year - meanX) ** 2 / sxx)
      return { year: row.year, fit, low: fit - margin, high: fit + margin }
    }),
  }
}
