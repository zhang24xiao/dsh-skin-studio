/**
 * The one persisted field: which skin the user last chose.
 *
 * The field is volatile so a live settings write is adopted without remounting
 * the plugin. The namespace is also the profile entry id the host half is
 * mounted as, and the string the browser half asks `configForms` for.
 */
import z from '@deepseek-ai/schemastery'
import { DEFAULT_SKIN, NAMESPACE, SKIN_IDS } from './skins.ts'

export { NAMESPACE }

/** Durable section exposed to the browser. */
export interface SkinStudioConfig {
  /** Selected skin id. */
  skin: (typeof SKIN_IDS)[number]
}

/** Host schema and the wire shape the browser scope validates against. */
export const Config = z.object({
  skin: z
    .union(SKIN_IDS.map(id => z.const(id)))
    .default(DEFAULT_SKIN)
    .description('当前视觉风格')
    .volatile(),
})
