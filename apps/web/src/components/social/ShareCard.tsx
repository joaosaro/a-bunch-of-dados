import { lockup, symbolRegular, wordmark } from '@/lib/brand/logo-geometry'
import { palette } from '@/lib/brand/tokens'
import { categoryByName, type CategoryName } from '@/lib/catalog/categories'
import type { ShareChartLayout, ShareMapLayout, SharePaint } from '@/lib/social/share-chart'

// Rendered by Satori (next/og), not the browser: every element with more than one
// child needs display: flex, and only inline styles are supported.

// Satori cannot resolve CSS variables, so the brand colours come in as values.
export const shareColors = {
  ink: palette.neutral[900],
  muted: palette.neutral[600],
  line: palette.neutral[200],
  paper: palette.neutral[50],
  panel: palette.neutral[0],
  brand: palette.blue[800],
  secondary: palette.blue[500],
  outlier: palette.coral[500],
  // Coral 500 is never used for text (3.4:1); series with a coloured label use this one.
  outlierStrong: palette.coral[600],
} as const

export const shareCardSize = { width: 1200, height: 630 }
export const shareChartSize = { width: 400, height: 250 }
export const shareLabelWidth = 190

export type ShareCardProps = {
  title: string
  summary?: string
  category?: CategoryName
  meta?: string[]
  chart?: { caption: string; layout: ShareChartLayout }
}

const lockupViewBox = { top: symbolRegular.viewBox[1], width: lockup.width, height: lockup.height }

// The horizontal lockup, from the same geometry as components/brand/Logo.
function BrandLockup({ height }: { height: number }) {
  const { top, width } = lockupViewBox
  const [, , symbolWidth] = symbolRegular.viewBox
  return (
    <svg
      width={(height * width) / lockupViewBox.height}
      height={height}
      viewBox={`0 ${top} ${width} ${lockupViewBox.height}`}
    >
      <path d={symbolRegular.block} fill={shareColors.brand} fillRule="evenodd" />
      <path d={symbolRegular.dot} fill={shareColors.outlier} />
      <g
        transform={`translate(${symbolWidth + lockup.gap} ${symbolRegular.blockSize}) scale(${lockup.wordmarkScale})`}
      >
        <path d={wordmark.path} fill={shareColors.brand} />
      </g>
    </svg>
  )
}

// Called as a function: Satori cannot render components that return arrays or fragments.
function chartLabels(layout: ShareChartLayout) {
  if (layout.kind === 'map') {
    return null
  }
  if (layout.kind === 'bars') {
    return (
      <div
        style={{
          position: 'absolute',
          left: Math.min(Math.max(layout.peak.x - 90, 0), layout.width - 180),
          top: layout.peak.y - 30,
          width: 180,
          display: 'flex',
          justifyContent: 'center',
          fontSize: 20,
          fontWeight: 700,
          color: shareColors.ink,
        }}
      >
        {layout.peak.label}
      </div>
    )
  }

  return layout.series.map((series) => (
    <div
      key={series.label}
      style={{
        position: 'absolute',
        left: layout.width - shareLabelWidth + 16,
        top: series.labelY - 14,
        display: 'flex',
        alignItems: 'baseline',
        gap: 8,
        fontSize: 19,
        lineHeight: 1.4,
      }}
    >
      <span style={{ color: series.color, fontWeight: 700 }}>{series.label}</span>
      <span style={{ color: shareColors.muted }}>{series.value}</span>
    </div>
  ))
}

const paintKey = ({ kind, base }: SharePaint) => `${kind}-${base.slice(1)}`

function MapMarks({ layout }: { layout: ShareMapLayout }) {
  const patterns = new Map(layout.shapes.map(({ paint }) => [paintKey(paint), paint] as const))
  const step = layout.unit * 7
  return (
    <svg width={layout.width} height={layout.height} viewBox={layout.viewBox}>
      <defs>
        {[...patterns].map(([key, { kind, base, mark }]) => (
          <pattern
            key={key}
            id={key}
            width={step}
            height={step}
            patternUnits="userSpaceOnUse"
            patternTransform={kind === 'hatch' ? 'rotate(45)' : 'rotate(0)'}
          >
            <rect width={step} height={step} fill={base} />
            {kind === 'hatch' ? <rect width={step * 0.25} height={step} fill={mark} /> : null}
            {kind === 'dots' ? (
              <circle cx={step / 2} cy={step / 2} r={step * 0.19} fill={mark} />
            ) : null}
          </pattern>
        ))}
      </defs>
      {layout.shapes.map(({ path, paint }, index) => (
        <path
          key={index}
          d={path}
          fill={`url(#${paintKey(paint)})`}
          fillRule="evenodd"
          stroke={shareColors.panel}
          strokeWidth={layout.unit}
        />
      ))}
    </svg>
  )
}

function ChartMarks({ layout }: { layout: Exclude<ShareChartLayout, ShareMapLayout> }) {
  return (
    <svg
      width={layout.width}
      height={layout.height}
      viewBox={`0 0 ${layout.width} ${layout.height}`}
    >
      {layout.kind === 'bars'
        ? layout.bars.map((bar, index) => (
            <rect
              key={index}
              x={bar.x}
              y={bar.y}
              width={bar.width}
              height={bar.height}
              rx={Math.min(3, bar.width / 2)}
              fill={bar.highlight ? shareColors.outlier : shareColors.brand}
              fillOpacity={bar.highlight ? 1 : 0.78}
            />
          ))
        : layout.series.map((series) => (
            <g key={series.label}>
              <path
                d={series.path}
                fill="none"
                stroke={series.color}
                strokeWidth={5}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle
                cx={series.endX}
                cy={series.endY}
                r={7}
                fill={series.color}
                stroke={shareColors.panel}
                strokeWidth={3}
              />
            </g>
          ))}
      <line
        x1={0}
        x2={layout.width}
        y1={layout.baseline - 1}
        y2={layout.baseline - 1}
        stroke={shareColors.line}
        strokeWidth={2}
      />
    </svg>
  )
}

function ChartPanel({ caption, layout }: { caption: string; layout: ShareChartLayout }) {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        width: layout.width + 60,
        flexShrink: 0,
        padding: '26px 28px 20px',
        background: shareColors.panel,
        border: `2px solid ${shareColors.line}`,
        borderRadius: 24,
      }}
    >
      <div
        style={{
          display: 'flex',
          fontSize: 20,
          fontWeight: 700,
          lineHeight: 1.3,
          color: shareColors.muted,
          marginBottom: 14,
        }}
      >
        {caption}
      </div>
      <div
        style={{
          display: 'flex',
          position: 'relative',
          width: layout.width,
          height: layout.height,
        }}
      >
        {layout.kind === 'map' ? <MapMarks layout={layout} /> : <ChartMarks layout={layout} />}
        {chartLabels(layout)}
      </div>
      <div
        style={{
          display: 'flex',
          position: 'relative',
          width: layout.width,
          height: 26,
          marginTop: 8,
        }}
      >
        {layout.ticks.map((tick, index) => (
          <div
            key={tick.label}
            style={{
              position: 'absolute',
              // Satori rejects undefined style values, so anchor each edge tick explicitly.
              ...(index === 0 ? { left: 0 } : { right: 0 }),
              fontSize: 18,
              color: shareColors.muted,
            }}
          >
            {tick.label}
          </div>
        ))}
      </div>
    </div>
  )
}

function titleSize(title: string) {
  if (title.length > 72) {
    return 48
  }
  if (title.length > 52) {
    return 54
  }
  return 60
}

export function ShareCard({ title, summary, category, meta = [], chart }: ShareCardProps) {
  // Without a post, the title is the brand itself, so the large lockup stands in for it.
  const isSiteCard = !chart && !category
  const tag = category ? categoryByName(category) : undefined

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '56px 64px 48px',
        background: shareColors.paper,
        color: shareColors.ink,
        fontFamily: 'Inter',
        borderTop: `14px solid ${shareColors.brand}`,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 18, minHeight: 52 }}>
        {isSiteCard ? null : <BrandLockup height={52} />}
        {tag ? (
          <div
            style={{
              display: 'flex',
              marginLeft: 'auto',
              padding: '8px 20px',
              borderRadius: 999,
              background: tag.tint,
              color: tag.ink,
              fontSize: 22,
              fontWeight: 700,
              letterSpacing: 1,
              textTransform: 'uppercase',
            }}
          >
            {tag.name}
          </div>
        ) : null}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 48 }}>
        <div style={{ display: 'flex', flexDirection: 'column', flex: 1, gap: 22 }}>
          {isSiteCard ? (
            <div style={{ display: 'flex', marginBottom: 18 }}>
              <BrandLockup height={118} />
            </div>
          ) : (
            <div
              style={{
                display: 'block',
                fontFamily: 'Inter Tight',
                color: shareColors.brand,
                fontSize: titleSize(title),
                lineHeight: 1.08,
                letterSpacing: -1,
                lineClamp: 4,
              }}
            >
              {title}
            </div>
          )}
          {summary ? (
            <div
              style={{
                display: 'block',
                fontSize: isSiteCard ? 34 : 25,
                lineHeight: 1.4,
                color: shareColors.muted,
                lineClamp: chart ? 3 : 2,
              }}
            >
              {summary}
            </div>
          ) : null}
        </div>
        {chart ? <ChartPanel caption={chart.caption} layout={chart.layout} /> : null}
      </div>

      <div
        style={{ display: 'flex', alignItems: 'center', fontSize: 21, color: shareColors.muted }}
      >
        <div style={{ display: 'flex', gap: 14 }}>
          {meta.map((item, index) => (
            <div key={item} style={{ display: 'flex', gap: 14 }}>
              {index > 0 ? <span style={{ color: shareColors.line }}>•</span> : null}
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
