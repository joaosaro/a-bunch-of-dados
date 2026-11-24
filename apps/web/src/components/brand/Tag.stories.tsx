import type { Meta, StoryObj } from '@storybook/nextjs-vite'

import { Tag } from './Tag'

const meta = {
  title: 'Components/Tag',
  component: Tag,
  tags: ['autodocs'],
  args: { children: 'Economia', tone: 'neutral' },
  argTypes: { tone: { control: 'inline-radio', options: ['neutral', 'brand', 'outlier'] } },
} satisfies Meta<typeof Tag>

export default meta
type Story = StoryObj<typeof meta>

export const Neutral: Story = {}
export const Brand: Story = { args: { tone: 'brand', children: 'Novo' } }
export const Outlier: Story = { args: { tone: 'outlier', children: 'Fora da média' } }

export const Together: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 'var(--space-2)', flexWrap: 'wrap' }}>
      <Tag>Economia</Tag>
      <Tag tone="brand">Habitação</Tag>
      <Tag tone="outlier">Fora da média</Tag>
    </div>
  ),
}
