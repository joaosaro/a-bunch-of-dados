// Small presentational blocks for the Foundations docs pages. They read the generated token module, never literal values.
import { contrast, palette, scales, semantic, typeRoles } from '@/lib/brand/tokens'

import { Text } from '../Text'

import styles from './FoundationBlocks.module.css'

const ALIAS_GROUPS = [
  'bg',
  'surface',
  'text',
  'border',
  'action',
  'focus',
  'outlier',
  'chart',
  'status',
] as const

export function SemanticTable() {
  const names = Object.keys(semantic.light) as Array<keyof typeof semantic.light>
  return (
    <div className={styles.tableWrap}>
      <table className={styles.table}>
        <caption className={styles.caption}>
          Semantic colour tokens. Components use these names only; each one points at a primitive
          that changes with the theme.
        </caption>
        <thead>
          <tr>
            <th scope="col">Token</th>
            <th scope="col">Light</th>
            <th scope="col">Dark</th>
          </tr>
        </thead>
        <tbody>
          {ALIAS_GROUPS.flatMap((group) => names.filter((n) => n.startsWith(`${group}.`))).map(
            (name) => (
              <tr key={name}>
                <td>
                  <code>--color-{name.replace('.', '-')}</code>
                </td>
                {(['light', 'dark'] as const).map((t) => (
                  <td key={t}>
                    <span className={styles.chip} style={{ background: semantic[t][name] }} />{' '}
                    {semantic[t][name]}
                  </td>
                ))}
              </tr>
            ),
          )}
        </tbody>
      </table>
    </div>
  )
}

export function ContrastTable() {
  return (
    <div className={styles.tableWrap}>
      <table className={styles.table}>
        <caption className={styles.caption}>
          Every text/background and graphic pair the tokens imply, checked by the build script. Text
          needs 4.5:1; large text, UI parts and chart marks need 3:1.
        </caption>
        <thead>
          <tr>
            <th scope="col">Theme</th>
            <th scope="col">Foreground</th>
            <th scope="col">Background</th>
            <th scope="col">Ratio</th>
            <th scope="col">Needs</th>
            <th scope="col">Result</th>
          </tr>
        </thead>
        <tbody>
          {contrast.map((row) => (
            <tr key={`${row.theme}-${row.fg}-${row.bg}`}>
              <td>{row.theme}</td>
              <td>
                <code>{row.fg}</code>
              </td>
              <td>
                <code>{row.bg}</code>
              </td>
              <td className={styles.num}>{row.ratio.toFixed(2)}:1</td>
              <td className={styles.num}>{row.min}:1</td>
              <td>{row.pass ? 'Pass' : 'Fail'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/** O nome de cada família de letra dos papéis tipográficos. */
const familyNames: Record<(typeof typeRoles)[keyof typeof typeRoles]['family'], string> = {
  display: 'Inter Tight',
  text: 'Inter',
  mono: 'JetBrains Mono',
}

export function TypeScale() {
  return (
    <div className={styles.typeList}>
      {(Object.keys(typeRoles) as Array<keyof typeof typeRoles>).map((role) => {
        const r = typeRoles[role]
        return (
          <div className={styles.typeRow} key={role}>
            <div className={styles.typeMeta}>
              <code>{role}</code>
              <span>
                {familyNames[r.family]} · {r.size}px / {r.lineHeight} · {r.weight}
              </span>
            </div>
            <Text as="p" variant={role}>
              {role.startsWith('heading') || role === 'display'
                ? 'Quantos despejos chegam a tribunal?'
                : 'Os números oficiais, explicados sem rodeios: 1 234 567,89 €'}
            </Text>
          </div>
        )
      })}
    </div>
  )
}

export function SpaceScale() {
  return (
    <div className={styles.scaleList}>
      {Object.entries(scales.space)
        .filter(([k]) => k !== '0')
        .map(([k, v]) => (
          <div className={styles.scaleRow} key={k}>
            <code>--space-{k}</code>
            <span className={styles.num}>{v}</span>
            <span aria-hidden="true" className={styles.bar} style={{ width: v }} />
          </div>
        ))}
    </div>
  )
}

export function RadiusScale() {
  return (
    <div className={styles.tiles}>
      {Object.entries(scales.radius).map(([k, v]) => (
        <figure className={styles.tile} key={k}>
          <span aria-hidden="true" className={styles.radiusBox} style={{ borderRadius: v }} />
          <figcaption>
            <code>--radius-{k}</code> {v}
          </figcaption>
        </figure>
      ))}
    </div>
  )
}

export function StrokeAndShadow() {
  return (
    <div className={styles.tiles}>
      {Object.entries(scales.stroke).map(([k, v]) => (
        <figure className={styles.tile} key={k}>
          <span aria-hidden="true" className={styles.strokeLine} style={{ borderTopWidth: v }} />
          <figcaption>
            <code>--stroke-{k}</code> {v}
          </figcaption>
        </figure>
      ))}
      {Object.keys(scales.shadow).map((k) => (
        <figure className={styles.tile} key={k}>
          <span
            aria-hidden="true"
            className={styles.shadowBox}
            style={{ boxShadow: `var(--shadow-${k})` }}
          />
          <figcaption>
            <code>--shadow-{k}</code>
          </figcaption>
        </figure>
      ))}
    </div>
  )
}

export const colourScales = {
  blue: palette.blue,
  coral: palette.coral,
  neutral: palette.neutral,
  status: palette.status,
}
