/**
 * dsh-skin-studio — host half.
 *
 * The host owns the durable `skin` field. There is deliberately no route and
 * no projection: applying a palette is pure browser presentation, and the
 * only thing worth persisting is the choice itself. Exporting `Config` is what
 * makes the plugin's profile entry a settings namespace the browser can read
 * through `configForms`.
 */
import type { Context } from '@deepseek-ai/cordis'
export { Config } from '../shared/schema.ts'

/** Cordis plugin name; the loader keys both halves on it. */
export const name = 'dsh-skin-studio'

/** Host body: the schema above is the whole contribution. */
export function apply(_ctx: Context): void {
  // Intentionally empty. The settings schema travels with the entry.
}
