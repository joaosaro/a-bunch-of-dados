import type { Preview } from '@storybook/nextjs-vite'

import '../src/styles/brand-tokens.css'
import './preview.css'

const preview: Preview = {
  globalTypes: {
    theme: {
      description: 'Brand theme',
      toolbar: {
        title: 'Theme',
        icon: 'mirror',
        items: [
          { value: 'light', title: 'Light' },
          { value: 'dark', title: 'Dark' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { theme: 'light' },
  decorators: [
    (Story, context) => {
      // Aliases switch on data-theme; primitives stay the same.
      document.documentElement.dataset.theme = context.globals.theme === 'dark' ? 'dark' : 'light'
      return <Story />
    },
  ],
  parameters: {
    layout: 'padded',
    controls: { matchers: { color: /(background|color)$/i, date: /Date$/i } },
    a11y: { test: 'error' },
    options: {
      storySort: {
        order: [
          'Foundations',
          ['Introduction', 'Logo', 'Colour', 'Typography', 'Space and shape'],
          'Data visualisation',
          ['Introduction', 'Colour', 'Patterns', 'Chart types', "Do and don't"],
          'Components',
        ],
      },
    },
  },
}

export default preview
