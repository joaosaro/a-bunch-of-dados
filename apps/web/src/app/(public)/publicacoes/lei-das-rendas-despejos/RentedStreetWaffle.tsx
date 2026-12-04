'use client'

import { ChartContainer } from '@/components/charts/ChartContainer'
import { StreetWaffle } from '@/components/charts/StreetWaffle'
import type { StreetGroup } from '@/lib/charts/create-rented-street-waffle'

type RentedStreetWaffleProps = {
  groups: readonly StreetGroup[]
  total: number
  title: string
  description: string
  caption: string
}

/** V5: uma rua com 1000 casas arrendadas e, num canto, quantos pedidos, desocupações e ações há num ano. */
export function RentedStreetWaffle({
  groups,
  total,
  title,
  description,
  caption,
}: RentedStreetWaffleProps) {
  return (
    <ChartContainer caption={caption} description={description} title={title}>
      <StreetWaffle
        groups={groups}
        idPrefix="rua-1000"
        label={`${title}. ${description}`}
        total={total}
      />
    </ChartContainer>
  )
}
