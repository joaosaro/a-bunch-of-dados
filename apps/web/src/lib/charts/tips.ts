/**
 * O tamanho das dicas do Plot. A dica escolhe sozinha o lado onde cabe, mas num ecrã estreito uma dica larga não cabe
 * em nenhum dos lados de um ponto do meio, sai do gráfico e o `ChartContainer` corta-a. No telemóvel, a letra é um
 * pouco mais pequena e as linhas partem-se aos 12 em (cerca de 120 px), para a dica caber ao lado de qualquer ponto.
 */
export const tipSize = (narrow: boolean) =>
  narrow ? { fontSize: 10, lineWidth: 12 } : { fontSize: 11, lineWidth: 24 }
