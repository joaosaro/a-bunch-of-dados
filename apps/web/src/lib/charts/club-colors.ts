import type { Club } from '../campeonatos/campeonatos'

/**
 * Cores dos clubes: o coral-600 da marca para o Benfica, um azul da família da marca para o FC Porto e um verde claro
 * para o Sporting. O par vermelho/verde distingue-se pela claridade: validado com o `validate_palette.js --pairs all`
 * sobre branco, passa em tudo (pior par em deutanopia, verde e vermelho, ΔE 13,7; visão normal 26,0; contraste ≥ 3:1).
 * O Belenenses fica em azul claro, longe do azul do FC Porto e do verde do Sporting também em daltonismo (OKLab, ΔE ≥ 13
 * em protanopia e deutanopia; contraste de 3:1 sobre branco); o Boavista, em cinzento. A letra do clube vai sempre escrita.
 */
export const clubColors: Record<Club, string> = {
  Benfica: '#b23b21',
  'FC Porto': '#2d508c',
  Sporting: '#4fa37a',
  Belenenses: '#4499d8',
  Boavista: '#646972',
}

/** A letra por cima da cor: escura no verde e no azul claro (≥ 5,5:1), branca nas outras (≥ 5,5:1). */
export const clubInk: Record<Club, string> = {
  Benfica: '#ffffff',
  'FC Porto': '#ffffff',
  Sporting: '#151b24',
  Belenenses: '#151b24',
  Boavista: '#ffffff',
}

/** O nome do clube em letra grande: a cor do clube, com o verde escurecido para ter contraste (≥ 5:1 sobre branco). */
export const clubText: Record<Club, string> = { ...clubColors, Sporting: '#2c7a56' }
