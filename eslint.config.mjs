import nextCoreWebVitals from 'eslint-config-next/core-web-vitals'

// Flag broad Tailwind transition-all utility classes; name explicit properties instead
const craftPlugin = {
  rules: {
    'no-transition-all': {
      meta: {
        type: 'problem',
        docs: {
          description: 'Disallow Tailwind transition-all in UI components',
        },
        schema: [],
        messages: {
          avoid:
            'Use explicit transition utilities (e.g. transition-colors, transition-opacity) instead of transition-all.',
        },
      },
      create(context) {
        function check(node, text) {
          if (/\btransition-all\b/.test(text)) {
            context.report({ node, messageId: 'avoid' })
          }
        }
        return {
          Literal(node) {
            if (typeof node.value === 'string') check(node, node.value)
          },
          TemplateElement(node) {
            check(node, node.value.raw)
          },
        }
      },
    },
  },
}

const config = [
  {
    ignores: ['.next/', 'out/', 'next-env.d.ts'],
  },
  ...nextCoreWebVitals,
  {
    rules: {
      '@next/next/no-img-element': 'off',
      // Links go through <A>, which adds rel="nofollow" to off-site links
      'react/forbid-elements': [
        'error',
        { forbid: [{ element: 'a', message: 'use <A> from @/components/a' }] },
      ],
    },
  },
  {
    files: ['app/**/*.{ts,tsx}', 'components/**/*.{ts,tsx}'],
    plugins: { craft: craftPlugin },
    rules: {
      'craft/no-transition-all': 'error',
    },
  },
]

export default config
