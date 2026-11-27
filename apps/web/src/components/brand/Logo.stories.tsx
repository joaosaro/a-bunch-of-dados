import type { Meta, StoryObj } from '@storybook/nextjs-vite'

import { Logo } from './Logo'

const meta = {
  title: 'Components/Logo',
  component: Logo,
  tags: ['autodocs'],
  args: { variant: 'horizontal', tone: 'color', height: 48 },
  argTypes: {
    variant: { control: 'inline-radio', options: ['symbol', 'wordmark', 'horizontal', 'stacked'] },
    tone: { control: 'inline-radio', options: ['color', 'mono', 'reversed'] },
    height: { control: { type: 'range', min: 16, max: 200, step: 4 } },
  },
  parameters: {
    docs: {
      description: {
        component:
          'The logo family, drawn from the shared geometry in `lib/brand/logo-geometry.ts`. Symbols at 24 px and below switch to the small drawing.',
      },
    },
  },
} satisfies Meta<typeof Logo>

export default meta
type Story = StoryObj<typeof meta>

export const Horizontal: Story = {}
export const Symbol: Story = { args: { variant: 'symbol', height: 96 } }
export const Stacked: Story = { args: { variant: 'stacked', height: 120 } }
export const Wordmark: Story = { args: { variant: 'wordmark', height: 32 } }

export const Reversed: Story = {
  args: { tone: 'reversed' },
  decorators: [
    (Story) => (
      <div
        style={{
          background: 'var(--color-blue-800)',
          padding: 'var(--space-6)',
          borderRadius: 'var(--radius-md)',
        }}
      >
        <Story />
      </div>
    ),
  ],
}

export const OneColour: Story = {
  args: { tone: 'mono', variant: 'symbol', height: 96 },
  decorators: [
    (Story) => (
      <div style={{ color: 'var(--color-text-default)' }}>
        <Story />
      </div>
    ),
  ],
}

export const SmallSizes: Story = {
  args: { variant: 'symbol' },
  render: (args) => (
    <div style={{ display: 'flex', gap: 'var(--space-6)', alignItems: 'end' }}>
      {[16, 24, 32, 48, 64].map((h) => (
        <Logo {...args} height={h} key={h} title={`A Bunch of Dados, ${h} px`} />
      ))}
    </div>
  ),
}
