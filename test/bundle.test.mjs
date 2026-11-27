import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'

const client = readFileSync(new URL('../client/client.js', import.meta.url), 'utf8')
const host = readFileSync(new URL('../lib/index.js', import.meta.url), 'utf8')

test('the client bundle enters through the module loader with the package id', () => {
  assert.ok(client.startsWith('window.__ModuleLoader__.load({'))
  assert.ok(client.includes('id: "dsh-skin-studio"'))
  assert.ok(client.includes('factory: (require) =>'))
  assert.ok(client.trimEnd().endsWith('});'))
})

test('the client bundle keeps the module-table packages external', () => {
  for (const specifier of [
    'react',
    'react/jsx-runtime',
    'react-dom',
    '@deepseek-ai/dsh-client-ui-primitives',
  ]) {
    assert.ok(client.includes(`require(${JSON.stringify(specifier)})`), `${specifier} must stay external`)
  }
  // The palette definitions are inlined: no runtime import of schemastery on
  // the browser side.
  assert.ok(!client.includes('schemastery'))
})

test('the host half exports the settings schema the loader reads', async () => {
  const mod = await import('../lib/index.js')
  assert.equal(mod.name, 'dsh-skin-studio')
  assert.equal(typeof mod.apply, 'function')
  assert.equal(typeof mod.Config, 'function')
  const defaults = mod.Config({})
  assert.equal(defaults.skin.get(), 'native')
  assert.equal(mod.Config({ skin: 'pixel' }).skin.get(), 'pixel')
  assert.throws(() => mod.Config({ skin: 'viper' }))
  // The host bundle is a real ESM plugin, not the browser wrapper.
  assert.match(host, /export\s*\{/)
})
