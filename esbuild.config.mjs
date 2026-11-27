/**
 * Build script for the two halves of dsh-skin-studio.
 *
 * 1. `lib/index.js` — the HOST half: an ESM cordis plugin exporting `Config`.
 *    Everything it needs (including schemastery) is inlined.
 * 2. `client/client.js` — the BROWSER half, wrapped in the module-loader
 *    contract:
 *
 *        window.__ModuleLoader__.load({ id, factory: (require) => { … } })
 *
 *    `react`, `react-dom` and the `@deepseek-ai/*` module-table entries stay
 *    external and are resolved by the loader; everything else is inlined.
 */
import { build, context } from 'esbuild'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'

const here = dirname(fileURLToPath(import.meta.url))
const pkg = JSON.parse(readFileSync(resolve(here, 'package.json'), 'utf8'))

/** Modules the browser loader's static table answers; never bundle these. */
const CLIENT_EXTERNAL = [
  'react',
  'react/jsx-runtime',
  'react-dom',
  'react-dom/client',
  '@deepseek-ai/cordis',
  '@deepseek-ai/dsh-client-store',
  '@deepseek-ai/dsh-client-ui-slots',
  '@deepseek-ai/dsh-client-ui-primitives',
  '@deepseek-ai/dsh-client-ui-dockkit',
]

const watch = process.argv.includes('--watch')

/** @type {import('esbuild').BuildOptions} */
const hostOptions = {
  entryPoints: [resolve(here, 'src/host/index.ts')],
  outfile: resolve(here, 'lib/index.js'),
  bundle: true,
  format: 'esm',
  platform: 'node',
  target: 'node22',
  packages: 'bundle',
  external: ['node:*'],
  minify: true,
  sourcemap: false,
  legalComments: 'none',
  logLevel: 'info',
}

/** @type {import('esbuild').BuildOptions} */
const clientOptions = {
  entryPoints: [resolve(here, 'src/client/index.ts')],
  outfile: resolve(here, 'client/client.js'),
  bundle: true,
  format: 'cjs',
  platform: 'browser',
  target: 'es2022',
  external: CLIENT_EXTERNAL,
  minify: true,
  sourcemap: false,
  legalComments: 'none',
  logLevel: 'info',
  banner: {
    js: [
      `window.__ModuleLoader__.load({`,
      `  id: ${JSON.stringify(pkg.name)},`,
      `  factory: (require) => {`,
      `    var module = { exports: {} };`,
      `    var exports = module.exports;`,
    ].join('\n'),
  },
  footer: {
    js: ['    return module.exports;', '  },', '});'].join('\n'),
  },
}

const options = [hostOptions, clientOptions]
if (watch) {
  const contexts = await Promise.all(options.map((o) => context(o)))
  await Promise.all(contexts.map((c) => c.watch()))
  console.log('[dsh-skin-studio] watching for changes…')
} else {
  await Promise.all(options.map((o) => build(o)))
  console.log('[dsh-skin-studio] built lib/index.js and client/client.js')
}
