/**
 * dsh-skin-studio — browser half.
 *
 * Registers exactly three things and owns nothing else:
 *
 *  - one token override layer on the browser theme service, so every
 *    `--dsw-*` token consumer follows the selected palette without touching
 *    the user's native light/dark/system preference;
 *  - one injected stylesheet for the sidebar entry, the picker, and the
 *    texture/geometry layer each skin adds on top of its tokens;
 *  - the `sidebar.footer.action` seat whose palette trigger opens the picker.
 *
 * The selected id is persisted through this plugin's own settings namespace,
 * with a localStorage boot cache so the saved skin paints before the host
 * settings round-trip completes.
 */
import type { Context as ClientContext } from '@deepseek-ai/cordis'
import type {} from '@deepseek-ai/dsh-client-locale/client'
import type {} from '@deepseek-ai/dsh-client-ui-settings/client'
import type {} from '@deepseek-ai/dsh-client-ui-theme/client'
import type {} from '@deepseek-ai/dsh-client-ui-sidebar/client'
import type {} from '@deepseek-ai/dsh-client-ui-renderer/client'
import type { SkinStudioConfig } from '../shared/schema.ts'
import { NAMESPACE } from '../shared/skins.ts'
import { createSkinStore } from './store.ts'
import { en, zh } from './locales.ts'
import { STYLE_ATTRIBUTE, UI_CSS } from './styles.ts'
import { FooterEntry } from './ui/FooterEntry.tsx'

/** Cordis plugin name; the loader keys both halves on it. */
export const name = 'dsh-skin-studio'

/** Dictionary namespace owned by this plugin. */
const LOCALE_NS = 'skins'

/**
 * Services this plugin needs before it can register anything.
 *
 * `dsh.client.inject` in package.json lists the packages whose browser halves
 * must load first; this list lists the Cordis services they provide.
 */
export const inject = ['slots', 'locale', 'theme', 'configForms']

/**
 * Register the stylesheet, dictionaries, store, theme listener and sidebar entry.
 * @param ctx - the client root context.
 */
export function apply(ctx: ClientContext): void {
  // One injected stylesheet for every surface, removed with the plugin.
  const style = document.createElement('style')
  style.setAttribute(STYLE_ATTRIBUTE, '')
  style.textContent = UI_CSS
  document.head.appendChild(style)
  ctx.effect(() => () => { style.remove() }, 'dsh-skin-studio: stylesheet')

  ctx.effect(() => {
    try {
      return ctx.locale.register(LOCALE_NS, { zh, en })
    } catch {
      // A dictionary collision must not take the plugin down; the keys then
      // resolve through the lookup chain's own fallback.
      return () => {}
    }
  }, 'dsh-skin-studio: dictionaries')

  const form = ctx.configForms.get<SkinStudioConfig>(NAMESPACE)
  const store = createSkinStore({ form, theme: ctx.theme })
  ctx.effect(() => () => { store.dispose() }, 'dsh-skin-studio: store')
  // The presenter writes `color-scheme` and the dark attribute; re-assert the
  // skin's own scheme after every theme repaint. This listener is registered
  // after the layout presenter's, so it runs last.
  ctx.effect(() => ctx.on('theme/change', () => { store.reassertDom() }), 'dsh-skin-studio: theme listener')

  ctx.slots.inject('sidebar.footer.action', () => {
    try {
      return ctx.slots.register(
        {
          name: 'sidebar.footer.action',
          id: NAMESPACE,
          order: 5,
          locale: LOCALE_NS,
          inject: () => ({ store }),
        },
        FooterEntry,
      )
    } catch {
      // The sidebar may not be part of this composition; the injected theme
      // still works through the picker's own persistence.
      return () => {}
    }
  })
}
