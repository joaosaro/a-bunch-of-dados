import { forwardRef, memo, type CSSProperties } from 'react'

import { clubColors, clubInk, clubText } from '@/lib/charts/club-colors'
import type { SnakeScene } from '@/lib/charts/champions-snake'
import type { Club } from '@/lib/campeonatos/campeonatos'
import { chartColors } from '@/lib/charts/theme'

import styles from './Campeonatos.module.css'

type ChampionsSnakeDrawingProps = {
  scene: SnakeScene
  /** O campeão de cada época. */
  champions: readonly Club[]
  className: string
}

/**
 * A cobra completa, em SVG. É o que se vê sem JavaScript e na impressão; `champions-snake-motion` fá-la crescer. Por
 * isso não muda depois de montada: `memo`, com adereços estáveis.
 */
export const ChampionsSnakeDrawing = memo(
  forwardRef<SVGSVGElement, ChampionsSnakeDrawingProps>(function ChampionsSnakeDrawing(
    { scene, champions, className },
    ref,
  ) {
    const { layout } = scene
    return (
      <svg
        aria-hidden="true"
        className={`${styles.snakeDrawing} ${className}`}
        focusable="false"
        ref={ref}
        viewBox={`0 0 ${layout.width} ${layout.height}`}
      >
        <g>
          {scene.halos.map((halo) => (
            <path
              className={styles.halo}
              d={halo.path}
              data-halo=""
              data-owner={halo.owner}
              key={halo.from}
              style={{ '--club': clubColors[halo.owner] } as CSSProperties}
            />
          ))}
        </g>
        <g>
          {scene.seasons.map(({ index, path }) => (
            <path
              d={path}
              data-season={index}
              key={index}
              style={{ '--club': clubColors[champions[index]!] } as CSSProperties}
            />
          ))}
        </g>
        <g className={styles.onBand}>
          {scene.letters.map((letter) => (
            <text
              data-band={letter.index}
              data-from={letter.at}
              fill={clubInk[champions[letter.index]!]}
              fontSize={letter.size}
              key={letter.index}
              x={letter.x}
              y={letter.y}
            >
              {letter.text}
            </text>
          ))}
          {scene.names.map((name) => {
            const id = `cobra-${layout.key}-${name.index}`
            return (
              <g data-band={name.index} data-from={name.at} key={name.index}>
                <path d={name.path} fill="none" id={id} />
                <text fill={clubInk[champions[name.index]!]} fontSize={name.size}>
                  <textPath href={`#${id}`} startOffset={name.offset}>
                    {name.text}
                  </textPath>
                </text>
              </g>
            )
          })}
        </g>
        <g fill={chartColors.muted} textAnchor="middle">
          {scene.decades.map((decade) => (
            <text
              data-from={decade.at}
              fontSize={decade.size}
              key={decade.text}
              x={decade.x}
              y={decade.y}
            >
              {decade.text}
            </text>
          ))}
        </g>
        <g fill={chartColors.muted}>
          {scene.periods.map((period) => (
            <g data-from={period.at} key={period.at} textAnchor={period.anchor}>
              <text
                fill={period.owner ? clubText[period.owner] : undefined}
                fontSize={period.size}
                fontStyle={period.owner ? undefined : 'italic'}
                fontWeight={period.owner ? 800 : undefined}
                letterSpacing={period.owner ? '-0.02em' : undefined}
                x={period.x}
                y={period.y}
              >
                {period.text}
              </text>
              {period.detail ? (
                <text fontSize={period.detailSize} x={period.x} y={period.detailY}>
                  {period.detail}
                </text>
              ) : null}
            </g>
          ))}
        </g>
        {scene.arrivals.map((arrival) => {
          const mask = `cobra-${layout.key}-seta-${arrival.id}`
          const arrow = (
            <>
              <path d={arrival.arrow.shaft} pathLength={1} />
              <path d={arrival.arrow.tip} pathLength={1} />
            </>
          )
          return (
            <g data-from={arrival.at} key={arrival.id}>
              <g textAnchor={arrival.anchor}>
                <text
                  fill={chartColors.text}
                  fontSize={arrival.size}
                  fontWeight={700}
                  x={arrival.x}
                  y={arrival.y}
                >
                  {arrival.text}
                </text>
                <text
                  fill={chartColors.muted}
                  fontSize={arrival.detailSize}
                  x={arrival.x}
                  y={arrival.detailY}
                >
                  {arrival.detail}
                </text>
              </g>
              {/* Em aberto: a haste a tracejado. Uma máscara faz o traçado, para o tracejado não mudar a meio. */}
              {arrival.open ? (
                <>
                  <mask
                    height={layout.height}
                    id={mask}
                    maskUnits="userSpaceOnUse"
                    width={layout.width}
                    x={0}
                    y={0}
                  >
                    <g className={`${styles.arrow} ${styles.arrowMask}`}>{arrow}</g>
                  </mask>
                  <g className={styles.arrowOpen} mask={`url(#${mask})`}>
                    <path d={arrival.arrow.shaft} strokeDasharray="5,4.5" />
                    <path d={arrival.arrow.tip} />
                  </g>
                </>
              ) : (
                <g className={styles.arrow}>{arrow}</g>
              )}
            </g>
          )
        })}
      </svg>
    )
  }),
)
