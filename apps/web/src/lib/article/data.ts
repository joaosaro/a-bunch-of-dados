/** Garante que um valor que o artigo cita existe nos dados; se faltar, o build falha em vez de publicar um buraco. */
export function requireValue<T>(value: T | undefined | null, label: string): T {
  if (value === undefined || value === null) {
    throw new Error(`Valor em falta: ${label}`)
  }
  return value
}
