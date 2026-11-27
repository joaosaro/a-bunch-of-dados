import type { Meta, StoryObj } from '@storybook/nextjs-vite'

import { typeRoles } from '@/lib/brand/tokens'

import { Heading, Text } from './Text'

const roles = Object.keys(typeRoles) as Array<keyof typeof typeRoles>

const meta = {
  title: 'Components/Text',
  component: Text,
  tags: ['autodocs'],
  args: {
    variant: 'body',
    tone: 'default',
    children: 'Os números oficiais, explicados sem rodeios, com os dados prontos a descarregar.',
  },
  argTypes: {
    variant: { control: 'select', options: roles },
    tone: { control: 'inline-radio', options: ['default', 'muted', 'brand'] },
  },
} satisfies Meta<typeof Text>

export default meta
type Story = StoryObj<typeof meta>

export const Body: Story = {}
export const Muted: Story = { args: { tone: 'muted' } }

export const Headings: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 'var(--space-4)' }}>
      <Heading display level={1}>
        Quantos despejos chegam a tribunal?
      </Heading>
      <Heading level={2}>O que dizem os números</Heading>
      <Heading level={3}>Lisboa e Porto concentram metade dos casos</Heading>
      <Heading level={4}>Fonte e método</Heading>
    </div>
  ),
}

export const ArticleOpening: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 'var(--space-3)', maxWidth: '40rem' }}>
      <Text tone="brand" variant="overline">
        Economia · Habitação
      </Text>
      <Heading level={1}>Quanto custa uma casa em anos de salário?</Heading>
      <Text variant="body-lg">
        Um parágrafo de abertura curto, que diz ao leitor o que vai descobrir e porque é que isso
        importa.
      </Text>
      <Text tone="muted" variant="caption">
        Texto de exemplo para mostrar a hierarquia tipográfica.
      </Text>
    </div>
  ),
}
