'use client'

import type { CSSProperties } from 'react'

import { ChartContainer } from '@/components/charts/ChartContainer'
import { StreetWaffle } from '@/components/charts/StreetWaffle'
import type { StreetGroup } from '@/lib/charts/create-rented-street-waffle'
import type { PatternKind } from '@/lib/charts/patterns'

import local from './OldRents.module.css'

/** Uma entrada da legenda: a amostra repete a cor e o padrão das casas (`base` é a casa apagada, cinzenta). */
export type StreetKeyItem = { label: string; color: string; kind: PatternKind | 'base' }

export type OldStreet = {
  key: string
  /** «Censos 2011», «Em cada 100 casas com contrato até 1990». */
  heading: string
  /** Os grupos acesos, por ordem de leitura a partir do canto (uma casa por cada 1 em 100). */
  groups: readonly StreetGroup[]
  /** Linha por baixo da rua («268 912 de 778 883 casas arrendadas»); opcional. */
  count?: string
  /** Legenda própria desta rua, por baixo dela; opcional. */
  legend?: readonly StreetKeyItem[]
  /** Nome acessível desta rua. */
  label: string
}

type OldContractsStreetsProps = {
  streets: readonly OldStreet[]
  /** Quantas casas tem cada rua (100). */
  total: number
  columns: number
  /** Legenda comum às ruas, por cima delas; opcional. */
  legend?: readonly StreetKeyItem[]
  /** A segunda rua amplia uma parte da primeira: uma seta entre as duas (ao lado, ou por baixo em ecrãs estreitos). */
  zoom?: boolean
  title: string
  description: string
  caption: string
}

function swatchStyle({ color, kind }: StreetKeyItem): CSSProperties {
  if (kind === 'base') {
    return { background: 'var(--chart-grid)' }
  }
  if (kind === 'hatch') {
    return {
      background: `repeating-linear-gradient(45deg, ${color} 0 2px, color-mix(in srgb, ${color} 22%, var(--chart-grid)) 2px 5px)`,
      boxShadow: `inset 0 0 0 1px ${color}`,
    }
  }
  return { background: color }
}

function Legend({ items, className }: { items: readonly StreetKeyItem[]; className: string }) {
  return (
    <ul aria-hidden="true" className={className}>
      {items.map((item) => (
        <li className={local.legendItem} key={item.label}>
          <span className={local.swatch} style={swatchStyle(item)} />
          <span>{item.label}</span>
        </li>
      ))}
    </ul>
  )
}

/**
 * Ruas de 100 casas, com uma parte acesa a partir do canto. V1: uma rua por censo, lado a lado. V2: a segunda rua
 * amplia as casas com senhorio privado da primeira. Reutiliza o desenho das ruas da parte 2 (`createRentedStreetWaffle`)
 * com 10 colunas e as casas a encher por ordem de leitura.
 */
export function OldContractsStreets({
  streets,
  total,
  columns,
  legend,
  zoom = false,
  title,
  description,
  caption,
}: OldContractsStreetsProps) {
  return (
    <ChartContainer caption={caption} description={description} title={title}>
      {legend ? <Legend className={local.legend} items={legend} /> : null}
      <div className={zoom ? local.zoomFrame : undefined}>
        <div className={zoom ? local.streetsZoom : local.streets}>
          {streets.map((street, index) => (
            <div className={local.streetCell} key={street.key}>
              {zoom && index > 0 ? (
                <svg aria-hidden="true" className={local.zoomArrow} viewBox="0 0 24 24">
                  <path d="M4 12h15M13 6l6 6-6 6" />
                </svg>
              ) : null}
              <div className={local.street}>
                <h3 className={local.streetHeading}>{street.heading}</h3>
                <StreetWaffle
                  columns={columns}
                  groups={street.groups}
                  idPrefix={`rua-${street.key}`}
                  label={street.label}
                  layout="fill"
                  total={total}
                />
                {street.count ? <p className={local.streetCount}>{street.count}</p> : null}
                {street.legend ? (
                  <Legend className={local.streetLegend} items={street.legend} />
                ) : null}
              </div>
            </div>
          ))}
        </div>
      </div>
    </ChartContainer>
  )
}
