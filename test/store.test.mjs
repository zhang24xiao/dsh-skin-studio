import assert from 'node:assert/strict'
import { test } from 'node:test'
import { JSDOM } from 'jsdom'
import { createSkinStore } from './.build/internals.mjs'

const STORAGE_KEY = 'dsh-skin-studio:skin'

function memoryStorage(initial = {}) {
  const map = new Map(Object.entries(initial))
  return {
    map,
    getItem: key => map.get(key) ?? null,
    setItem: (key, value) => { map.set(key, String(value)) },
    removeItem: key => { map.delete(key) },
  }
}

function fakeTheme(scheme = 'light') {
  const overrides = []
  let releaseCount = 0
  let layer = null
  return {
    overrides,
    getTheme: () => ({ preference: 'system', active: { colorScheme: scheme, tokens: layer?.tokens ?? {} } }),
    overrideTokens: (source, tokens) => {
      overrides.push({ source, tokens })
      layer = { source, tokens }
      return () => { releaseCount += 1; layer = null }
    },
    get releaseCount() { return releaseCount },
    get layer() { return layer },
  }
}

function fakeForm(initialSkin = 'neon', status = 'ready') {
  const writes = []
  const listeners = new Set()
  let revision = 1
  const snapshot = {
    status,
    value: status === 'ready' ? { skin: initialSkin } : undefined,
    base: undefined,
    user: undefined,
    revision,
    writable: true,
  }
  let current = snapshot
  const publish = () => { for (const listener of Array.from(listeners)) listener() }
  return {
    writes,
    getSnapshot: () => current,
    subscribe: (listener) => { listeners.add(listener); return () => { listeners.delete(listener) } },
    set: (field, value) => {
      writes.push([field, value])
      revision += 1
      current = { ...current, value: { ...(current.value ?? {}), [field]: value }, revision }
      publish()
      return Promise.resolve(true)
    },
    emit(nextSkin) {
      revision += 1
      current = { ...current, status: 'ready', value: { skin: nextSkin }, revision }
      publish()
    },
  }
}

function setup(initialSkin = 'neon', status = 'ready', cached) {
  const dom = new JSDOM('<!doctype html><html><body></body></html>')
  const storage = memoryStorage(cached === undefined ? {} : { [STORAGE_KEY]: cached })
  const theme = fakeTheme('light')
  const form = fakeForm(initialSkin, status)
  const store = createSkinStore({ form, theme, storage, document: dom.window.document })
  return { dom, storage, theme, form, store }
}

test('a ready host value applies immediately as a token override layer', () => {
  const { dom, theme, store } = setup('neon')
  assert.equal(store.getSnapshot(), 'neon')
  assert.equal(dom.window.document.documentElement.getAttribute('data-dsh-skin'), 'neon')
  assert.equal(theme.overrides.at(-1).source, 'dsh-skin-studio')
  assert.equal(theme.layer.tokens['--dsw-alias-bg-base'].dark, '#07050e')
  assert.equal(dom.window.document.documentElement.style.colorScheme, 'dark')
  assert.equal(dom.window.document.body.hasAttribute('data-ds-dark-theme'), true)
})

test('selection updates storage, the host field, the theme and the marker', async () => {
  const { dom, storage, theme, form, store } = setup('neon')
  store.setSkin('pixel')
  await Promise.resolve()
  assert.equal(store.getSnapshot(), 'pixel')
  assert.equal(dom.window.document.documentElement.getAttribute('data-dsh-skin'), 'pixel')
  assert.equal(theme.layer.tokens['--dsw-alias-bg-base'].dark, '#080d08')
  assert.equal(storage.map.get(STORAGE_KEY), 'pixel')
  assert.deepEqual(form.writes.at(-1), ['skin', 'pixel'])
})

test('native removes the marker and the token override', () => {
  const { dom, storage, theme, store } = setup('neon')
  store.setSkin('native')
  assert.equal(store.getSnapshot(), 'native')
  assert.equal(dom.window.document.documentElement.hasAttribute('data-dsh-skin'), false)
  assert.equal(theme.layer, null)
  assert.equal(storage.map.get(STORAGE_KEY), 'native')
})

test('a host echo from another tab is adopted', () => {
  const { dom, theme, form, store } = setup('neon')
  form.emit('moss')
  assert.equal(store.getSnapshot(), 'moss')
  assert.equal(dom.window.document.documentElement.getAttribute('data-dsh-skin'), 'moss')
  assert.equal(theme.layer.tokens['--dsw-alias-bg-base'].dark, '#0c130f')
})

test('the localStorage cache paints before an unavailable namespace answers', async () => {
  const { dom, theme, form, store } = setup('native', 'unavailable', 'glass')
  assert.equal(store.getSnapshot(), 'glass')
  assert.equal(dom.window.document.documentElement.getAttribute('data-dsh-skin'), 'glass')
  assert.equal(theme.layer.tokens['--dsw-alias-bg-base'].dark, '#eef3ff')
  store.setSkin('ink')
  await Promise.resolve()
  assert.equal(form.writes.length, 0, 'an unavailable namespace is never written')
  assert.equal(store.getSnapshot(), 'ink')
})

test('dispose removes the marker and clears the boot cache', () => {
  const { dom, storage, theme, store } = setup('neon')
  store.dispose()
  assert.equal(dom.window.document.documentElement.hasAttribute('data-dsh-skin'), false)
  assert.equal(theme.layer, null)
  assert.ok(theme.releaseCount >= 1)
  assert.equal(storage.map.has(STORAGE_KEY), false)
})
