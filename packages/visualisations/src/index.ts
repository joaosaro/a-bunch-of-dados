import type { ReactNode } from 'react'
import type { ZodSchema } from 'zod'

export type AccessibleTable = {
  columns: string[]
  rows: Array<Record<string, string | number | boolean | null>>
}

export type VisualisationRenderer<ViewModel = unknown> = {
  definitionSchema: ZodSchema
  stateSchema: ZodSchema
  buildViewModel: (input: unknown, state: Record<string, string | number | boolean>) => ViewModel
  WebComponent: (props: { viewModel: ViewModel }) => ReactNode
  SocialComponent: (props: { viewModel: ViewModel }) => ReactNode
  buildAccessibleTable: (viewModel: ViewModel) => AccessibleTable
}

const registry = new Map<string, VisualisationRenderer>()

export function registerVisualisationRenderer(
  key: string,
  renderer: VisualisationRenderer
) {
  registry.set(key, renderer)
}

export function getVisualisationRenderer(key: string) {
  return registry.get(key)
}

export function hasVisualisationRenderer(key: string) {
  return registry.has(key)
}
