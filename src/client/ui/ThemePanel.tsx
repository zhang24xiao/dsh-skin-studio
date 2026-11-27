/**
 * The picker surface: native appearance plus the five skins, each with a
 * three-colour preview and a one-line description.
 *
 * Every row is a button with `aria-pressed`, not a radio group: clicking the
 * active skin is harmless (it simply repaints), and the list is short enough
 * that a roving-tabindex radio group would add keyboard complexity without
 * improving the result.
 */
import type { TranslateNS } from '@deepseek-ai/dsh-client-ui-slots'
import { DEFAULT_SKIN, SKINS, type SkinId } from '../../shared/skins.ts'
import type { SkinStore } from '../store.ts'
import { CheckGlyph, CloseGlyph } from './icons.tsx'

/** Bound translate function for this plugin's namespace. */
export type T = TranslateNS<'skins'>

/** Props shared by the panel and its rows. */
export interface ThemePanelProps {
  /** The one store every surface reads. */
  store: SkinStore
  /** The currently applied skin. */
  current: SkinId
  /** Bound translate function. */
  t: T
  /** Close the portaled panel. */
  onClose: () => void
}

/** Three representative colours for the native row. */
const NATIVE_PREVIEW = ['#ffffff', '#f1f3f6', '#4d6bfe'] as const

/** One picker row. */
function SkinRow({
  id, name, description, preview, selected, onSelect, t,
}: {
  id: SkinId
  name: string
  description: string
  preview: readonly [string, string, string]
  selected: boolean
  onSelect: () => void
  t: T
}) {
  return (
    <button
      type="button"
      className="dsk-option"
      data-selected={selected ? 'true' : undefined}
      aria-pressed={selected}
      onClick={onSelect}
    >
      <span className="dsk-swatch" style={{ background: preview[0] }} aria-hidden="true">
        <span className="dsk-swatch-bar" style={{ background: preview[1] }} />
        <span className="dsk-swatch-dot" style={{ background: preview[2] }} />
      </span>
      <span className="dsk-option-copy">
        <span className="dsk-option-name">{name}</span>
        <span className="dsk-option-description">{description}</span>
      </span>
      <span className="dsk-option-mark" aria-hidden="true">
        {selected ? <CheckGlyph size={16} /> : null}
      </span>
      {selected ? <span className="dsk-visually-hidden">{t('panel.selected')}</span> : null}
    </button>
  )
}

/**
 * Render the style picker.
 * @param props - see {@link ThemePanelProps}.
 */
export function ThemePanel({ store, current, t, onClose }: ThemePanelProps) {
  const nativeSelected = current === DEFAULT_SKIN
  return (
    <>
      <div className="dsk-panel-head">
        <div className="dsk-panel-heading">
          <span className="dsk-panel-title">{t('panel.title')}</span>
          <span className="dsk-panel-subtitle">{t('panel.subtitle')}</span>
        </div>
        <button type="button" className="dsk-icon-button" onClick={onClose} aria-label={t('panel.close')} title={t('panel.close')}>
          <CloseGlyph size={16} />
        </button>
      </div>

      <div className="dsk-panel-body">
        <div className="dsk-group-label">{t('panel.nativeGroup')}</div>
        <SkinRow
          id="native"
          name={t('style.native.name')}
          description={t('style.native.description')}
          preview={NATIVE_PREVIEW}
          selected={nativeSelected}
          onSelect={() => { store.setSkin('native') }}
          t={t}
        />

        <div className="dsk-group-label dsk-group-label-spaced">{t('panel.customGroup')}</div>
        {SKINS.map(skin => (
          <SkinRow
            key={skin.id}
            id={skin.id}
            name={t(skin.nameKey)}
            description={t(skin.descriptionKey)}
            preview={skin.preview}
            selected={current === skin.id}
            onSelect={() => { store.setSkin(skin.id) }}
            t={t}
          />
        ))}
      </div>

      <div className="dsk-panel-foot">
        <button
          type="button"
          className="dsk-reset"
          data-active={nativeSelected ? 'true' : undefined}
          onClick={() => { store.setSkin('native') }}
        >
          {t('panel.reset')}
        </button>
        <span className="dsk-panel-note">{t('panel.note')}</span>
        <span className="dsk-panel-esc" aria-hidden="true">{t('panel.esc')}</span>
      </div>
    </>
  )
}
