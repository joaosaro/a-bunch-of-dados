import type { ShareChartLayout } from '@/lib/social/share-chart'

// Rendered by Satori (next/og), not the browser: every element with more than one
// child needs display: flex, and only inline styles are supported.

export const shareColors = {
  ink: '#202124',
  muted: '#68707a',
  line: '#e1ddd4',
  paper: '#fcfbf7',
  panel: '#ffffff',
  teal: '#2b756e',
  coral: '#d75f4b',
  yellow: '#f4c95d',
  blue: '#466eb6',
} as const

export const shareCardSize = { width: 1200, height: 630 }
export const shareChartSize = { width: 400, height: 250 }
export const shareLabelWidth = 150

export type ShareCardProps = {
  title: string
  summary?: string
  kicker?: string
  meta?: string[]
  chart?: { caption: string; layout: ShareChartLayout }
}

function BrandMark({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 256 256">
      <rect width="256" height="256" rx="48" fill={shareColors.panel} />
      <rect x="42" y="34" width="52" height="188" rx="15" fill={shareColors.ink} />
      <rect x="112" y="44" width="82" height="42" rx="14" fill={shareColors.teal} />
      <rect x="112" y="106" width="102" height="42" rx="14" fill={shareColors.coral} />
      <rect x="112" y="168" width="68" height="42" rx="14" fill={shareColors.blue} />
      <circle cx="198" cy="190" r="21" fill={shareColors.yellow} />
    </svg>
  )
}

// Called as a function: Satori cannot render components that return arrays or fragments.
function chartLabels(layout: ShareChartLayout) {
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

function ChartMarks({ layout }: { layout: ShareChartLayout }) {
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
              fill={bar.highlight ? shareColors.coral : shareColors.teal}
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
        <ChartMarks layout={layout} />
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

function titleSize(title: string, hasChart: boolean) {
  if (!hasChart) {
    return 84
  }
  if (title.length > 72) {
    return 48
  }
  if (title.length > 52) {
    return 54
  }
  return 60
}

export function ShareCard({ title, summary, kicker, meta = [], chart }: ShareCardProps) {
  const hasChart = Boolean(chart)
  // Without a post, the title is the brand itself, so the mark moves next to it.
  const isSiteCard = !chart && !kicker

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
        borderTop: `14px solid ${shareColors.teal}`,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 18, minHeight: 52 }}>
        {isSiteCard ? null : <BrandMark size={52} />}
        {isSiteCard ? null : (
          <div style={{ display: 'flex', fontSize: 26, fontWeight: 700 }}>A Bunch of Dados</div>
        )}
        {kicker ? (
          <div
            style={{
              display: 'flex',
              marginLeft: 'auto',
              padding: '8px 20px',
              borderRadius: 999,
              background: '#e7f0ee',
              color: shareColors.teal,
              fontSize: 22,
              fontWeight: 700,
              letterSpacing: 1,
              textTransform: 'uppercase',
            }}
          >
            {kicker}
          </div>
        ) : null}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 48 }}>
        <div style={{ display: 'flex', flexDirection: 'column', flex: 1, gap: 22 }}>
          <div
            style={{
              display: 'block',
              fontFamily: 'Source Serif',
              fontSize: titleSize(title, hasChart),
              lineHeight: 1.08,
              letterSpacing: -0.5,
              lineClamp: 4,
            }}
          >
            {title}
          </div>
          {summary ? (
            <div
              style={{
                display: 'block',
                fontSize: 25,
                lineHeight: 1.4,
                color: shareColors.muted,
                lineClamp: hasChart ? 3 : 2,
              }}
            >
              {summary}
            </div>
          ) : null}
        </div>
        {chart ? <ChartPanel caption={chart.caption} layout={chart.layout} /> : null}
        {isSiteCard ? <BrandMark size={220} /> : null}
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
