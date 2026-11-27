/**
 * The skin runtime: the selected id, its durable copy, and the projection
 * onto the browser theme service plus the document marker.
 *
 * The theme service exposes two ways to own a look. We use the override layer
 * (`overrideTokens`), not a registered theme, for one concrete reason: the
 * theme runtime adopts the Host's `ui-theme` preference whenever that document
 * changes, and a registered custom preference is reset to the built-in one at
 * that point. An override layer is orthogonal to the preference, so the skin
 * keeps painting across unrelated settings writes while the user's native
 * light/dark/system choice stays untouched underneath.
 *
 * The layer's token values are supplied in both palettes, so the same skin
 * paints whichever base scheme is active. The skin's own scheme is asserted on
 * `html` (and, for dark skins, `body[data-ds-dark-theme]`) after every theme
 * change, because the presenter owns those attributes and would otherwise
 * remove them on the next repaint.
 */
import type { ConfigForm } from '@deepseek-ai/dsh-client-ui-settings/client'
import type { ThemeRuntime } from '@deepseek-ai/dsh-client-ui-theme/client'
import { DEFAULT_SKIN, SKIN_BY_ID, isSkinId, type SkinId } from '../shared/skins.ts'

/** The boot cache: lets the saved skin paint before the host settings arrive. */
const STORAGE_KEY = 'dsh-skin-studio:skin'

/** One override layer per source; re-calling replaces the whole layer. */
const OVERRIDE_SOURCE = 'dsh-skin-studio'

/** Body attribute the theme stylesheet keys on. */
export const SKIN_ATTRIBUTE = 'data-dsh-skin'

/** A selectable surface. */
interface SkinStoreOptions {
  /** Durable settings form for this plugin's namespace. */
  form: ConfigForm<{ skin: SkinId }>
  /** Browser theme service. */
  theme: ThemeRuntime
  /** Optional storage, injectable for tests. */
  storage?: Pick<Storage, 'getItem' | 'setItem' | 'removeItem'> | null
  /** Optional document, injectable for tests. */
  document?: Document | null
}

/** Read one storage value without letting a privacy error break the plugin. */
function readStorage(storage: SkinStoreOptions['storage'], key: string): string | null {
  try {
    return storage?.getItem(key) ?? null
  } catch {
    return null
  }
}

/** Write one storage value without letting a quota/private-mode error break the plugin. */
function writeStorage(storage: SkinStoreOptions['storage'], key: string, value: string): void {
  try {
    storage?.setItem(key, value)
  } catch {
    /* The host settings copy is still authoritative. */
  }
}

/** Remove one storage value, ignoring privacy-mode errors. */
function removeStorage(storage: SkinStoreOptions['storage'], key: string): void {
  try {
    storage?.removeItem(key)
  } catch {
    /* Nothing to recover. */
  }
}

/**
 * Resolve the first skin to paint.
 *
 * The host's accepted value wins as soon as it exists; before that, the
 * localStorage boot cache is used so a restored skin does not flash the
 * native palette. A namespace that is unavailable keeps the cache working.
 */
function initialSkin(form: ConfigForm<{ skin: SkinId }>, storage: SkinStoreOptions['storage']): SkinId {
  const snapshot = form.getSnapshot()
  if (snapshot.status === 'ready') {
    const stored = snapshot.value?.skin
    if (isSkinId(stored)) return stored
  }
  const cached = readStorage(storage, STORAGE_KEY)
  return isSkinId(cached) ? cached : DEFAULT_SKIN
}

/** The skin picker's observable state. */
export interface SkinStore {
  /** Stable snapshot for `useSyncExternalStore`. */
  getSnapshot(): SkinId
  /** Observe selection changes. */
  subscribe(listener: () => void): () => void
  /** Select one skin, apply it, and persist it. */
  setSkin(id: SkinId): void
  /** Project the current selection onto the document and theme service. */
  apply(): void
  /**
   * Re-assert the skin's own `color-scheme` and dark attribute after the theme
   * presenter repaints. Does not touch the override layer, so it is safe to
   * call from a `theme/change` listener.
   */
  reassertDom(): void
  /** Release the form subscription and theme override; restore native markers. */
  dispose(): void
}

/**
 * Create the one store for this page load.
 * @param options - settings form, theme service, and injectable test seams.
 * @returns the observable store.
 */
export function createSkinStore(options: SkinStoreOptions): SkinStore {
  const { form, theme } = options
  const storage = options.storage === undefined
    ? (typeof localStorage === 'undefined' ? null : localStorage)
    : options.storage
  const doc = options.document === undefined
    ? (typeof document === 'undefined' ? null : document)
    : options.document

  let current = initialSkin(form, storage)
  let releaseOverride: (() => void) | null = null
  let disposed = false
  const listeners = new Set<() => void>()

  const notify = (): void => {
    for (const listener of Array.from(listeners)) listener()
  }

  const skinDefinition = () => current === 'native' ? null : SKIN_BY_ID.get(current) ?? null

  /**
   * Publish the marker attribute and the scheme the skin wants. The theme
   * presenter owns `color-scheme` and `body[data-ds-dark-theme]`; writing the
   * same values back after it runs keeps a dark skin dark without changing the
   * user's actual theme preference.
   */
  const reassertDom = (): void => {
    if (doc === null || disposed) return
    const skin = skinDefinition()
    if (skin === null && current === 'native') doc.documentElement.removeAttribute(SKIN_ATTRIBUTE)
    else doc.documentElement.setAttribute(SKIN_ATTRIBUTE, current)

    const scheme = skin?.colorScheme ?? theme.getTheme().active.colorScheme
    doc.documentElement.style.colorScheme = scheme
    if (skin !== null && scheme === 'dark') doc.body?.setAttribute('data-ds-dark-theme', '')
    else if (skin !== null) doc.body?.removeAttribute('data-ds-dark-theme')
    // Native: leave the presenter's attribute alone; it has just written it.
  }

  const apply = (): void => {
    if (disposed) return
    const skin = skinDefinition()
    try {
      // Replacing the layer also restacks it above any other token layer.
      releaseOverride?.()
      releaseOverride = skin === null
        ? null
        : theme.overrideTokens(OVERRIDE_SOURCE, skin.tokens)
    } catch {
      // A missing theme service must not take the picker down; the marker
      // attribute still carries the typography/texture layer.
      releaseOverride = null
    }
    reassertDom()
  }

  /**
   * Adopt the host's accepted value. Writes made by this store echo back with
   * the same id, so the identity check makes them no-ops.
   */
  const adopt = (): void => {
    const snapshot = form.getSnapshot()
    if (snapshot.status !== 'ready') return
    const next = snapshot.value?.skin
    if (!isSkinId(next) || next === current) return
    current = next
    writeStorage(storage, STORAGE_KEY, next)
    apply()
    notify()
  }

  const unsubscribeForm = form.subscribe(adopt)

  // Paint the initial selection before the first render. If the host's value
  // is still loading, this is the localStorage cache; `adopt` reconciles it
  // as soon as the host answers.
  apply()

  return {
    getSnapshot: () => current,
    subscribe(listener) {
      listeners.add(listener)
      return () => { listeners.delete(listener) }
    },
    setSkin(id) {
      if (!isSkinId(id)) return
      if (id === current) {
        apply()
        return
      }
      current = id
      writeStorage(storage, STORAGE_KEY, id)
      apply()
      notify()
      if (form.getSnapshot().status !== 'unavailable') {
        void form.set('skin', id).catch(() => {
          // The local cache remains usable; the next ready snapshot reconciles.
        })
      }
    },
    apply,
    reassertDom,
    dispose() {
      if (disposed) return
      disposed = true
      unsubscribeForm()
      listeners.clear()
      releaseOverride?.()
      releaseOverride = null
      if (doc !== null) {
        doc.documentElement.removeAttribute(SKIN_ATTRIBUTE)
        doc.documentElement.style.colorScheme = theme.getTheme().active.colorScheme
        if (theme.getTheme().active.colorScheme === 'dark') doc.body?.setAttribute('data-ds-dark-theme', '')
        else doc.body?.removeAttribute('data-ds-dark-theme')
      }
      removeStorage(storage, STORAGE_KEY)
    },
  }
}
