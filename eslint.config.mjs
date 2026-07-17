import { defineConfig, globalIgnores } from 'eslint/config'
import nextVitals from 'eslint-config-next/core-web-vitals'
import nextTs from 'eslint-config-next/typescript'

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  globalIgnores([
    '.next/**',
    'out/**',
    'build/**',
    'next-env.d.ts',
    // Boilerplate shadcn não usado na landing
    'components/ui/carousel.tsx',
    'components/ui/sidebar.tsx',
    'components/ui/use-mobile.tsx',
    'components/ui/use-toast.ts',
    'hooks/use-mobile.ts',
    'hooks/use-toast.ts',
  ]),
])

export default eslintConfig
