import { z } from 'zod'

export const rendererKindSchema = z.enum([
  'bar',
  'line',
  'map',
  'diagram',
  'table',
  'custom'
])

export const visualStateValueSchema = z.union([z.string(), z.number(), z.boolean()])
export const visualStateSchema = z.record(visualStateValueSchema)

export const visualControlSchema = z.object({
  key: z.string().min(1),
  label: z.string().min(1),
  type: z.enum(['select', 'toggle', 'range'])
})

export const annotationSchema = z.object({
  key: z.string().min(1),
  label: z.string().min(1),
  value: z.string().min(1)
})

export const visualisationDefinitionSchema = z.object({
  id: z.string().min(1),
  rendererKey: z.string().min(1),
  rendererVersion: z.number().int().positive(),
  kind: rendererKindSchema,
  dataset: z.object({
    id: z.string().min(1),
    schemaVersion: z.number().int().positive(),
    checksum: z.string().min(1)
  }),
  defaultState: visualStateSchema,
  controls: z.array(visualControlSchema),
  annotations: z.array(annotationSchema),
  unit: z.string().optional(),
  accessibility: z.object({
    summary: z.string().min(1),
    tableMode: z.enum(['full', 'current-state', 'not-applicable'])
  }),
  sourceIds: z.array(z.string().min(1)).min(1),
  social: z.object({
    enabled: z.boolean(),
    presets: z.array(z.string().min(1))
  })
})

export type VisualisationDefinition = z.infer<typeof visualisationDefinitionSchema>

export type PublicationInput = {
  title?: unknown
  summary?: unknown
  conclusion?: unknown
  dataPeriod?: unknown
  primaryCategory?: unknown
  primaryVisualisation?: unknown
  sources?: unknown[]
}

export function getPublicationBlockingIssues(input: PublicationInput): string[] {
  const issues: string[] = []

  if (typeof input.title !== 'string' || input.title.trim().length === 0) {
    issues.push('Title is required.')
  }

  if (typeof input.summary !== 'string' || input.summary.trim().length === 0) {
    issues.push('Summary is required.')
  }

  if (typeof input.conclusion !== 'string' || input.conclusion.trim().length === 0) {
    issues.push('Conclusion is required.')
  }

  if (typeof input.dataPeriod !== 'string' || input.dataPeriod.trim().length === 0) {
    issues.push('Data period is required.')
  }

  if (!input.primaryCategory) {
    issues.push('Exactly one primary category is required.')
  }

  if (!input.primaryVisualisation) {
    issues.push('A primary visualisation is required.')
  }

  if (!Array.isArray(input.sources) || input.sources.length < 1) {
    issues.push('At least one source is required.')
  }

  return issues
}

export function assertPublishable(input: PublicationInput): void {
  const issues = getPublicationBlockingIssues(input)

  if (issues.length > 0) {
    throw new Error(`Cannot publish because: ${issues.join(' ')}`)
  }
}
