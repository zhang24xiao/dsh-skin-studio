/** Small inline glyphs for the sidebar entry and picker; stroke-only so they inherit the skin's ink. */
import type { ReactNode } from 'react'

/** Shared SVG shell. */
function Glyph({ size, children, viewBox = '0 0 24 24' }: { size: number; children: ReactNode; viewBox?: string }) {
  return (
    <svg width={size} height={size} viewBox={viewBox} fill="none" stroke="currentColor" strokeWidth="1.7"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {children}
    </svg>
  )
}

/** Artist's palette: the sidebar entry. */
export function PaletteGlyph({ size = 18 }: { size?: number }) {
  return (
    <Glyph size={size}>
      <path d="M12 3a9 9 0 1 0 0 18h1.4a1.7 1.7 0 0 0 1.2-2.9 1.7 1.7 0 0 1 1.2-2.9H18a3 3 0 0 0 3-3A9 9 0 0 0 12 3Z" />
      <circle cx="7.4" cy="11.2" r="1.15" fill="currentColor" stroke="none" />
      <circle cx="10" cy="7.4" r="1.15" fill="currentColor" stroke="none" />
      <circle cx="14.4" cy="7.5" r="1.15" fill="currentColor" stroke="none" />
      <circle cx="17" cy="11" r="1.15" fill="currentColor" stroke="none" />
    </Glyph>
  )
}

/** Check mark for the active style. */
export function CheckGlyph({ size = 16 }: { size?: number }) {
  return (
    <Glyph size={size}>
      <path d="m5 12.5 4.2 4.2L19 6.8" />
    </Glyph>
  )
}

/** Close cross for the picker header. */
export function CloseGlyph({ size = 16 }: { size?: number }) {
  return (
    <Glyph size={size}>
      <path d="M6 6l12 12M18 6 6 18" />
    </Glyph>
  )
}

/** Reset arrow used by the native row. */
export function ResetGlyph({ size = 16 }: { size?: number }) {
  return (
    <Glyph size={size}>
      <path d="M4 5v5h5" />
      <path d="M5.6 10A7 7 0 1 0 8 6.2" />
    </Glyph>
  )
}
