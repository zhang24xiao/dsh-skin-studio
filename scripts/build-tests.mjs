/**
 * Bundle the pure internals for Node's test runner.
 *
 * The plugin's source is TypeScript with explicit `.ts` specifiers, which Node
 * cannot execute directly; esbuild produces one ESM file the tests import.
 */
import { build } from 'esbuild'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'

const here = dirname(fileURLToPath(import.meta.url))
await build({
  entryPoints: [resolve(here, '../test/entry.ts')],
  outfile: resolve(here, '../test/.build/internals.mjs'),
  bundle: true,
  format: 'esm',
  platform: 'node',
  target: 'node22',
  logLevel: 'info',
})
