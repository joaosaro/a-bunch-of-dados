import type { StorybookConfig } from '@storybook/nextjs-vite'
import { dirname } from 'path'
import remarkGfm from 'remark-gfm'
import { fileURLToPath } from 'url'

/** Resolves a package's folder; needed inside an npm workspace. */
function getAbsolutePath(value: string) {
  return dirname(fileURLToPath(import.meta.resolve(`${value}/package.json`)))
}

const config: StorybookConfig = {
  stories: ['../src/**/*.mdx', '../src/**/*.stories.@(ts|tsx)'],
  addons: [
    {
      // Markdown tables in the docs pages need GitHub-flavoured Markdown.
      name: getAbsolutePath('@storybook/addon-docs'),
      options: { mdxPluginOptions: { mdxCompileOptions: { remarkPlugins: [remarkGfm] } } },
    },
    getAbsolutePath('@storybook/addon-a11y'),
    getAbsolutePath('@storybook/addon-vitest'),
  ],
  framework: getAbsolutePath('@storybook/nextjs-vite'),
  // The site's public folder, plus the brand files (served at /brand-v2) for docs downloads and the Storybook logo.
  staticDirs: ['../public', { from: '../../../brand/logo', to: '/brand-v2' }],
}

export default config
