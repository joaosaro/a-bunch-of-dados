import { useId } from 'react'

import { usePopover } from '@/components/article/usePopover'
import { infoMark, type SnakeScene } from '@/lib/charts/champions-snake'

import styles from './Campeonatos.module.css'

export type ArrivalNote = {
  id: string
  /** «Jorge Jesus, treinador do Benfica». */
  title: string
  facts: readonly string[]
}

type ArrivalNotesProps = {
  scene: SnakeScene
  notes: readonly ArrivalNote[]
  /** Até que época a cobra está desenhada: cada botão aparece depois de ela passar pela chegada. */
  count: number
  /** A explicação aberta, só uma de cada vez. */
  openId: string | null
  onOpen: (id: string | null) => void
  className: string
}

const percent = (value: number, total: number) => `${(value / total) * 100}%`

/**
 * Os botões por cima dos nomes da cobra. O SVG é uma imagem só para quem usa leitor de ecrã; por isso os botões são HTML,
 * colocados em percentagem do desenho e pela ordem das chegadas.
 */
export function ArrivalNotes({
  scene,
  notes,
  count,
  openId,
  onOpen,
  className,
}: ArrivalNotesProps) {
  const { layout } = scene
  return (
    <ul
      aria-label="Chegadas: o que contamos para cada pessoa"
      className={`${styles.notes} ${className}`}
      style={{ aspectRatio: `${layout.width} / ${layout.height}` }}
    >
      {scene.arrivals.map((arrival) => {
        const note = notes.find((item) => item.id === arrival.id)
        return note && count >= arrival.at ? (
          <ArrivalNoteItem
            key={arrival.id}
            layout={layout}
            note={note}
            onToggle={(open) => onOpen(open ? arrival.id : null)}
            open={openId === arrival.id}
            notePlace={arrival.note}
            place={arrival.hit}
          />
        ) : null
      })}
    </ul>
  )
}

function ArrivalNoteItem({
  layout,
  note,
  place,
  notePlace,
  open,
  onToggle,
}: {
  layout: SnakeScene['layout']
  note: ArrivalNote
  place: SnakeScene['arrivals'][number]['hit']
  notePlace: SnakeScene['arrivals'][number]['note']
  open: boolean
  onToggle: (open: boolean) => void
}) {
  const { rootRef, buttonRef, onBlur } = usePopover<HTMLLIElement>(open, () => onToggle(false))
  const panelId = useId()
  return (
    <li onBlur={onBlur} ref={rootRef}>
      <button
        aria-controls={panelId}
        aria-expanded={open}
        aria-label={`${note.title}: o que contamos`}
        className={styles.noteButton}
        onClick={() => onToggle(!open)}
        ref={buttonRef}
        style={{
          height: percent(place.height, layout.height),
          left: percent(place.x, layout.width),
          top: percent(place.y, layout.height),
          width: percent(place.width, layout.width),
        }}
        type="button"
      >
        <span
          aria-hidden="true"
          className={styles.noteIcon}
          style={{
            left: percent(place.info, place.width),
            width: percent(infoMark.size, place.width),
          }}
        >
          i
        </span>
      </button>
      <div
        className={styles.notePanel}
        hidden={!open}
        id={panelId}
        style={{
          left: `min(${percent(notePlace.x, layout.width)}, calc(100% - var(--note-width) - 8px))`,
          ...(notePlace.up
            ? { bottom: percent(layout.height - notePlace.y, layout.height) }
            : { top: percent(notePlace.y, layout.height) }),
        }}
      >
        <p className={styles.noteTitle}>{note.title}</p>
        {note.facts.map((fact) => (
          <p key={fact}>{fact}</p>
        ))}
      </div>
    </li>
  )
}
