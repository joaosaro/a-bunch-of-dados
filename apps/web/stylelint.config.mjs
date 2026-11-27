// Prettier handles layout inside a rule (one declaration per line).
// Stylelint covers what Prettier leaves alone, such as the empty lines between rules.
const stylelintConfig = {
  ignoreFiles: ['.next/**', 'storybook-static/**', 'coverage/**', 'src/styles/brand-tokens.css'],
  rules: {
    'rule-empty-line-before': ['always', { except: ['first-nested'], ignore: ['after-comment'] }],
    'at-rule-empty-line-before': [
      'always',
      {
        except: ['first-nested', 'blockless-after-same-name-blockless'],
        ignore: ['after-comment'],
      },
    ],
    'comment-empty-line-before': [
      'always',
      { except: ['first-nested'], ignore: ['stylelint-commands'] },
    ],
    'declaration-empty-line-before': 'never',
    'declaration-block-single-line-max-declarations': 0,
    'declaration-block-no-duplicate-properties': [
      true,
      { ignore: ['consecutive-duplicates-with-different-values'] },
    ],
    'declaration-block-no-shorthand-property-overrides': true,
    'no-duplicate-selectors': true,
    'block-no-empty': true,
    'color-no-invalid-hex': true,
    'property-no-unknown': [true, { ignoreProperties: ['composes'] }],
    'unit-no-unknown': true,
  },
}

export default stylelintConfig
