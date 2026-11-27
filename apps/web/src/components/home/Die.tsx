import type { CSSProperties } from 'react'

import {
  categoryByName,
  diePips,
  type Category,
  type CategoryName,
  type DieFace as Face,
} from '@/lib/catalog/categories'

import '@/styles/brand-tokens.css'
import styles from './Die.module.css'

/** A tinta e a tinta de fundo de uma categoria, como variáveis CSS para o resto dos estilos. */
export const categoryVars = (category: Pick<Category, 'ink' | 'tint'>) =>
  ({ '--cat-ink': category.ink, '--cat-tint': category.tint }) as CSSProperties

const pipRadius = (face: Face) => (face === 6 ? 8.5 : 9.5)

/** Os desenhos de uma face do dado numa grelha de 100 × 100, para usar dentro de qualquer `<svg>`. */
export function DieShapes({
  face,
  filled = false,
  strokeWidth = 6,
}: {
  face: Face
  filled?: boolean
  strokeWidth?: number
}) {
  const inset = strokeWidth / 2
  return (
    <>
      <rect
        x={inset}
        y={inset}
        width={100 - strokeWidth}
        height={100 - strokeWidth}
        rx={22}
        fill={filled ? 'currentColor' : 'none'}
        stroke="currentColor"
        strokeWidth={strokeWidth}
      />
      {diePips[face].map(([x, y]) => (
        <circle
          key={`${x}-${y}`}
          cx={x * 100}
          cy={y * 100}
          r={pipRadius(face)}
          fill={filled ? 'var(--die-pip, #fff)' : 'currentColor'}
        />
      ))}
    </>
  )
}

/** Uma face do dado como ícone. Decorativa: o nome da categoria vem sempre ao lado. */
export function DieFace({
  face,
  size = 18,
  filled = false,
  className,
}: {
  face: Face
  size?: number
  filled?: boolean
  className?: string
}) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      focusable="false"
      height={size}
      viewBox="0 0 100 100"
      width={size}
    >
      <DieShapes face={face} filled={filled} strokeWidth={size < 24 ? 9 : 6} />
    </svg>
  )
}

/** Etiqueta de categoria: face do dado e nome em maiúsculas pequenas. */
export function CategoryTag({ name }: { name: CategoryName }) {
  const category = categoryByName(name)
  return (
    <span className={styles.tag} style={categoryVars(category)}>
      <DieFace face={category.face} size={18} />
      {category.name}
    </span>
  )
}
