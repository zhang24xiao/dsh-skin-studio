import assert from 'node:assert/strict'
import { test } from 'node:test'
import { CUSTOM_SKIN_IDS, SKINS, SKIN_BY_ID } from './.build/internals.mjs'

test('the five skins are present, unique, and fully defined', () => {
  assert.deepEqual(SKINS.map(skin => skin.id), [...CUSTOM_SKIN_IDS])
  assert.equal(SKINS.length, 5)
  assert.equal(new Set(SKINS.map(skin => skin.id)).size, 5)
  assert.equal(new Set(SKINS.map(skin => skin.nameKey)).size, 5)
  for (const skin of SKINS) {
    assert.match(skin.nameKey, /^style\.(pixel|neon|ink|glass|moss)\.name$/)
    assert.equal(skin.preview.length, 3)
    for (const color of skin.preview) assert.match(color, /^(#|rgba?\()/)
    assert.ok(SKIN_BY_ID.get(skin.id) === skin)
  }
})

test('every skin carries both scheme values for every token', () => {
  for (const skin of SKINS) {
    const tokens = Object.entries(skin.tokens)
    assert.ok(tokens.length >= 80, `${skin.id} should cover the alias layer (${tokens.length} tokens)`)
    for (const [name, modes] of tokens) {
      assert.match(name, /^--(dsw|ds)-/)
      assert.equal(typeof modes.light, 'string')
      assert.equal(typeof modes.dark, 'string')
      assert.notEqual(modes.light, '', `${skin.id} ${name} light`)
      assert.notEqual(modes.dark, '', `${skin.id} ${name} dark`)
    }
    // The token values are scheme-locked rather than accidentally half-filled.
    assert.ok(Object.values(skin.tokens).every(modes => modes.light === modes.dark))
  }
})

test('each skin sets the tokens the whole shell relies on', () => {
  const required = [
    '--dsw-alias-bg-base',
    '--dsw-alias-bg-layer-1',
    '--dsw-alias-label-primary',
    '--dsw-alias-border-l2',
    '--dsw-alias-brand-primary',
    '--dsw-specific-sidebar-fill',
    '--dsw-specific-input-major',
    '--dsw-radius-panel',
    '--dsw-font-family',
    '--ds-font-family-code',
  ]
  for (const skin of SKINS) {
    for (const name of required) assert.ok(name in skin.tokens, `${skin.id} is missing ${name}`)
  }
})

test('the pixel skin is a square, monospace, dark terminal', () => {
  const pixel = SKIN_BY_ID.get('pixel')
  assert.ok(pixel)
  assert.equal(pixel.colorScheme, 'dark')
  assert.equal(pixel.tokens['--dsw-radius-panel'].dark, '0px')
  assert.equal(pixel.tokens['--dsw-radius-md'].dark, '0px')
  assert.match(pixel.tokens['--dsw-font-family'].dark, /mono/i)
  assert.equal(pixel.tokens['--dsw-alias-bg-base'].dark, '#080d08')
  assert.equal(pixel.tokens['--dsw-alias-brand-primary'].dark, '#8aff6b')
})

test('the light and dark families are intentional', () => {
  assert.equal(SKIN_BY_ID.get('ink').colorScheme, 'light')
  assert.equal(SKIN_BY_ID.get('glass').colorScheme, 'light')
  assert.equal(SKIN_BY_ID.get('neon').colorScheme, 'dark')
  assert.equal(SKIN_BY_ID.get('moss').colorScheme, 'dark')
  // Glass is the rounded family; ink is the tight one.
  assert.ok(parseFloat(SKIN_BY_ID.get('glass').tokens['--dsw-radius-panel'].light) >= 20)
  assert.ok(parseFloat(SKIN_BY_ID.get('ink').tokens['--dsw-radius-panel'].light) <= 8)
})
