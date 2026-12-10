import recommendedIncremental from 'eslint-config-agent/recommended-incremental'

export default [
  { ignores: ['node_modules/**', 'out/**', 'frames/**'] },
  ...recommendedIncremental,
]
