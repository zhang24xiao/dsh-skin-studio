/**
 * The `sidebar.footer.action` seat: the palette trigger and its portaled picker.
 *
 * The trigger copies the geometry of the Settings row it sits above in the
 * wide column (42px full-width row, icon + label) and collapses to the same
 * 36px circle the rail uses for every other footer action. The picker is
 * portaled to `document.body` and anchored above the trigger, so the sidebar's
 * overflow and scroll containers cannot clip it.
 */
import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from 'react'
import type { CSSProperties } from 'react'
import { createPortal } from 'react-dom'
import { useDismissOnOutsidePointer } from '@deepseek-ai/dsh-client-ui-primitives'
import { SKIN_BY_ID, type SkinId } from '../../shared/skins.ts'
import type { SkinStore } from '../store.ts'
import { PaletteGlyph } from './icons.tsx'
import { ThemePanel, type T } from './ThemePanel.tsx'

/** Props supplied through the slot's inject face plus the seat's own `wide`. */
export interface FooterEntryProps {
  /** The one store every surface reads. */
  store: SkinStore
  /** Bound translate function. */
  t: T
  /** Whether the sidebar renders wide content (false = 56px rail). */
  wide: boolean
}

/** Localized display name for the current skin. */
function currentName(current: SkinId, t: T): string {
  if (current === 'native') return t('style.native.name')
  const skin = SKIN_BY_ID.get(current)
  return skin === undefined ? t('style.native.name') : t(skin.nameKey)
}

/**
 * Render the footer trigger and its picker.
 * @param props - see {@link FooterEntryProps}.
 */
export function FooterEntry({ store, t, wide }: FooterEntryProps) {
  const current = useSyncExternalStore(store.subscribe, store.getSnapshot, store.getSnapshot)
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const anchorRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)

  const [position, setPosition] = useState<CSSProperties | null>(null)
  useDismissOnOutsidePointer(rootRef, open, setOpen, panelRef)

  // The picker hangs above its trigger and flips below when there is no room.
  // Measured in a layout effect so the first visible frame is already placed;
  // scroll (capture) and resize keep it attached to the trigger.
  useLayoutEffect(() => {
    if (!open) { setPosition(null); return }
    const update = (): void => {
      const anchor = anchorRef.current
      const panel = panelRef.current
      if (anchor === null) return
      const rect = anchor.getBoundingClientRect()
      const width = panel?.offsetWidth ?? 352
      const height = panel?.offsetHeight ?? 0
      const margin = 8
      const left = Math.min(Math.max(rect.left, margin), Math.max(margin, window.innerWidth - width - margin))
      const above = rect.top - height - 8
      const top = above >= margin
        ? above
        : Math.min(rect.bottom + 8, Math.max(margin, window.innerHeight - height - margin))
      setPosition({ left, top, visibility: 'visible' })
    }
    update()
    const frame = window.requestAnimationFrame(update)
    window.addEventListener('resize', update)
    window.addEventListener('scroll', update, true)
    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('resize', update)
      window.removeEventListener('scroll', update, true)
    }
  }, [open, current])

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent): void => {
      if (event.key !== 'Escape') return
      event.preventDefault()
      event.stopPropagation()
      setOpen(false)
      anchorRef.current?.focus()
    }
    window.addEventListener('keydown', onKeyDown, true)
    return () => { window.removeEventListener('keydown', onKeyDown, true) }
  }, [open, current])

  const name = currentName(current, t)
  const tooltip = `${t('trigger.open')} · ${name}`

  return (
    <div className="dsk-entry" data-wide={wide ? 'wide' : undefined} ref={rootRef}>
      <button
        ref={anchorRef}
        type="button"
        className="dsk-trigger"
        data-wide={wide ? 'wide' : undefined}
        data-skin={current === 'native' ? undefined : current}
        aria-label={t('trigger.open')}
        aria-haspopup="dialog"
        aria-expanded={open}
        title={tooltip}
        onClick={() => { setOpen(value => !value) }}
      >
        <PaletteGlyph size={wide ? 16 : 18} />
        {wide ? <span className="dsk-trigger-label">{t('trigger.label')}</span> : null}
        {current === 'native' ? null : <span className="dsk-trigger-dot" aria-hidden="true" />}
      </button>

      {open
        ? createPortal(
            <div
              ref={panelRef}
              className="dsk-panel"
              data-dsh-skin-studio-panel=""
              style={{ ...(position ?? { visibility: 'hidden' }) }}
              role="dialog"
              aria-label={t('panel.title')}
            >
              <ThemePanel store={store} current={current} t={t} onClose={() => { setOpen(false) }} />
            </div>,
            document.body,
          )
        : null}
    </div>
  )
}
