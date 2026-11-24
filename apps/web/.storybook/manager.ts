import { addons } from 'storybook/manager-api'
import { create } from 'storybook/theming'

addons.setConfig({
  theme: create({
    base: 'light',
    brandTitle: 'A Bunch of Dados',
    brandImage: '/brand-v2/lockup-horizontal.svg',
    brandTarget: '_self',
    colorPrimary: '#1f3c6e',
    colorSecondary: '#1f3c6e',
    appBg: '#f4f5f7',
    appContentBg: '#ffffff',
    appBorderColor: '#e3e5ea',
    fontBase: '"Inter", ui-sans-serif, system-ui, sans-serif',
    textColor: '#1d222b',
    barSelectedColor: '#1f3c6e',
  }),
})
