/**
 * Every style this plugin adds to the page, as one string.
 *
 * Two layers live here:
 *
 *  1. `dsk-*` — the sidebar entry and picker. Scoped under the plugin's own
 *     prefix and built from `--dsw-*` tokens, so the picker follows whichever
 *     skin is active (including the native one).
 *  2. `html[data-dsh-skin="…"]` — the texture/typography/geometry layer each
 *     skin adds on top of its token palette. Tokens handle colour; these rules
 *     handle the parts tokens cannot express: scanlines, paper grain, blur,
 *     glow, and the few surfaces with hard-coded shapes in the official shell.
 *
 * The whole sheet is one `<style data-dsh-skin-studio>` and is removed with
 * the plugin.
 */

/** Class prefix for everything this plugin renders. */
export const PREFIX = 'dsk'

/** The attribute marking the injected sheet. */
export const STYLE_ATTRIBUTE = 'data-dsh-skin-studio'

/** The full stylesheet. */
export const UI_CSS = `
/*
 * flex: none keeps the entry from being squeezed when another footer plugin
 * occupies the same row. The wide state takes the row's full width and the
 * same 4px side bleed the Settings row uses, so both glyphs share one column.
 */
.${PREFIX}-entry {
  display: flex;
  align-items: center;
  flex: none;
  min-width: 0;
}
.${PREFIX}-entry[data-wide='wide'] {
  width: calc(100% + 4px);
  margin: 4px -2px;
}

/* The sidebar foot is a shared row; allow it to wrap instead of clipping a
   neighbour when another plugin's entry is wide. */
html [class*='_footerActions'] {
  gap: 6px;
  flex-wrap: wrap;
}
html [class*='_collapsed'] [class*='_footerActions'] {
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
}

/* ── the trigger ──────────────────────────────────────────────────── */

.${PREFIX}-trigger {
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  width: 36px;
  height: 36px;
  margin: 8px 0 10px;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: transparent;
  color: var(--dsw-alias-label-secondary, #61666b);
  font: inherit;
  line-height: 1;
  cursor: pointer;
  transition: background-color .12s ease, color .12s ease;
}
.${PREFIX}-trigger:hover {
  background: var(--dsw-alias-interactive-bg-hover, rgb(0 0 0 / 5%));
  color: var(--dsw-alias-label-primary, #0f1115);
}
.${PREFIX}-trigger[aria-expanded='true'] {
  background: var(--dsw-alias-interactive-bg-active, rgb(0 0 0 / 8%));
  color: var(--dsw-alias-label-primary, #0f1115);
}
.${PREFIX}-trigger:focus-visible {
  outline: 2px solid var(--dsw-alias-brand-primary, #4d6bfe);
  outline-offset: 1px;
}
.${PREFIX}-trigger[data-wide='wide'] {
  position: relative;
  justify-content: flex-start;
  width: 100%;
  height: 42px;
  margin: 0;
  padding: 0 10px 0 8px;
  border-radius: 12px;
  gap: 8px;
  color: var(--dsw-alias-label-primary, #0f1115);
  font-size: 14px;
  line-height: 22px;
  overflow: hidden;
}
.${PREFIX}-trigger-label {
  min-width: 0;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}
/* A small active-skin mark: a dot in the rail, a trailing bar in the wide row. */
.${PREFIX}-trigger-dot {
  flex: none;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--dsw-alias-brand-primary, #4d6bfe);
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--dsw-alias-brand-primary, #4d6bfe) 18%, transparent);
}
.${PREFIX}-trigger[data-wide='wide'] .${PREFIX}-trigger-dot {
  position: absolute;
  right: 10px;
  top: 50%;
  width: 14px;
  height: 3px;
  border-radius: 999px;
  transform: translateY(-50%);
  box-shadow: none;
}

/* ── the picker ───────────────────────────────────────────────────── */

.${PREFIX}-panel {
  box-sizing: border-box;
  position: fixed;
  z-index: 800;
  display: flex;
  flex-direction: column;
  width: min(352px, calc(100vw - 16px));
  max-height: min(82vh, 680px);
  overflow: hidden;
  border: 1px solid var(--dsw-alias-border-l2, rgb(0 0 0 / 12%));
  border-radius: 16px;
  background: var(--dsw-alias-bg-overlay, #fff);
  box-shadow: 0 18px 48px rgb(0 0 0 / 18%);
  color: var(--dsw-alias-label-primary, #0f1115);
  font-family: var(--dsw-font-family, inherit);
  font-size: 13px;
}
.${PREFIX}-panel-head {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  padding: 14px 12px 10px 14px;
  border-bottom: 1px solid var(--dsw-alias-border-l1, rgb(0 0 0 / 8%));
}
.${PREFIX}-panel-heading {
  display: flex;
  flex-direction: column;
  gap: 3px;
  min-width: 0;
  flex: 1 1 auto;
}
.${PREFIX}-panel-title {
  color: var(--dsw-alias-label-primary, #0f1115);
  font-size: 15px;
  font-weight: 600;
  line-height: 22px;
}
.${PREFIX}-panel-subtitle {
  color: var(--dsw-alias-label-tertiary, #81858c);
  font-size: 12px;
  line-height: 18px;
}
.${PREFIX}-icon-button {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  margin-top: -2px;
  padding: 0;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: var(--dsw-alias-label-tertiary, #81858c);
  cursor: pointer;
}
.${PREFIX}-icon-button:hover {
  background: var(--dsw-alias-interactive-bg-hover, rgb(0 0 0 / 5%));
  color: var(--dsw-alias-label-primary, #0f1115);
}
.${PREFIX}-icon-button:focus-visible,
.${PREFIX}-option:focus-visible,
.${PREFIX}-reset:focus-visible {
  outline: 2px solid var(--dsw-alias-brand-primary, #4d6bfe);
  outline-offset: 1px;
}

.${PREFIX}-panel-body {
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  padding: 4px 8px 6px;
}
.${PREFIX}-group-label {
  padding: 7px 6px 4px;
  color: var(--dsw-alias-label-tertiary, #81858c);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: .08em;
  text-transform: uppercase;
}
.${PREFIX}-group-label-spaced { padding-top: 10px; }

.${PREFIX}-option {
  box-sizing: border-box;
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  min-height: 54px;
  padding: 7px 8px;
  border: 1px solid transparent;
  border-radius: 11px;
  background: transparent;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
  transition: background-color .12s ease, border-color .12s ease;
}
.${PREFIX}-option:hover {
  background: var(--dsw-alias-interactive-bg-hover, rgb(0 0 0 / 5%));
}
.${PREFIX}-option[data-selected='true'] {
  border-color: var(--dsw-alias-brand-primary, #4d6bfe);
  background: color-mix(in srgb, var(--dsw-alias-brand-primary, #4d6bfe) 8%, transparent);
}
.${PREFIX}-swatch {
  box-sizing: border-box;
  position: relative;
  flex: none;
  width: 52px;
  height: 36px;
  overflow: hidden;
  border: 1px solid rgb(0 0 0 / 14%);
  border-radius: 8px;
  box-shadow: inset 0 0 0 1px rgb(255 255 255 / 16%);
}
.${PREFIX}-swatch-bar {
  position: absolute;
  left: 0;
  right: 0;
  top: 0;
  height: 11px;
  opacity: .9;
}
.${PREFIX}-swatch-dot {
  position: absolute;
  right: 7px;
  bottom: 7px;
  width: 9px;
  height: 9px;
  border-radius: 50%;
  box-shadow: 0 0 0 1px rgb(0 0 0 / 18%);
}
.${PREFIX}-option-copy {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
  flex: 1 1 auto;
}
.${PREFIX}-option-name {
  color: var(--dsw-alias-label-primary, #0f1115);
  font-size: 13.5px;
  font-weight: 600;
  line-height: 19px;
}
.${PREFIX}-option-description {
  color: var(--dsw-alias-label-tertiary, #81858c);
  font-size: 11.5px;
  line-height: 16px;
}
.${PREFIX}-option-mark {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 18px;
  color: var(--dsw-alias-brand-primary, #4d6bfe);
}
.${PREFIX}-visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
  border: 0;
}

.${PREFIX}-panel-foot {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 8px 12px 10px;
  border-top: 1px solid var(--dsw-alias-border-l1, rgb(0 0 0 / 8%));
  background: color-mix(in srgb, var(--dsw-alias-bg-layer-2, #f5f5f6) 45%, transparent);
}
.${PREFIX}-reset {
  align-self: flex-start;
  padding: 3px 0;
  border: 0;
  background: transparent;
  color: var(--dsw-alias-label-secondary, #61666b);
  font: inherit;
  font-size: 12px;
  line-height: 18px;
  cursor: pointer;
  text-decoration: underline;
  text-underline-offset: 3px;
  text-decoration-color: color-mix(in srgb, currentColor 35%, transparent);
}
.${PREFIX}-reset:hover { color: var(--dsw-alias-label-primary, #0f1115); }
.${PREFIX}-reset[data-active='true'] { color: var(--dsw-alias-label-tertiary, #81858c); }
.${PREFIX}-panel-note {
  color: var(--dsw-alias-label-caption, #a3a7ad);
  font-size: 11px;
  line-height: 16px;
}
.${PREFIX}-panel-esc {
  position: absolute;
  right: 14px;
  bottom: 12px;
  color: var(--dsw-alias-label-caption, #a3a7ad);
  font-size: 10px;
  line-height: 14px;
}

/* On a phone the panel should feel like a sheet, not a clipped popover. */
@media (max-width: 520px) {
  .${PREFIX}-panel {
    width: calc(100vw - 16px);
    max-height: min(76vh, 620px);
    border-radius: 14px;
  }
  .${PREFIX}-panel-esc {
    display: none;
  }
}

/* ── shared skin layer ────────────────────────────────────────────── */

html[data-dsh-skin] {
  color-scheme: light dark;
}
html[data-dsh-skin] body {
  background-color: var(--dsw-alias-bg-base);
  color: var(--dsw-alias-label-primary);
}
html[data-dsh-skin] ::selection {
  background: var(--dsh-skin-selection, var(--dsw-alias-brand-primary));
  color: var(--dsh-skin-selection-text, #fff);
}
html[data-dsh-skin] :focus-visible {
  outline-color: var(--dsw-alias-brand-primary);
}
html[data-dsh-skin] [class*="_frame"] {
  background-color: var(--dsw-alias-bg-base);
}
html[data-dsh-skin] [class*="_sidebarCol"] {
  background-color: var(--dsw-specific-sidebar-fill);
}
html[data-dsh-skin] [class*='_composerSeat'] [class*='_card'] {
  background-color: var(--dsw-specific-input-major);
}
html[data-dsh-skin] [data-message-bubble] {
  background-color: var(--dsw-specific-bubble);
}

/* ── pixel terminal ───────────────────────────────────────────────── */

html[data-dsh-skin='pixel'] {
  --dsh-skin-selection: #8aff6b;
  --dsh-skin-selection-text: #071007;
  color-scheme: dark;
}
html[data-dsh-skin='pixel'] body {
  background-image:
    linear-gradient(rgb(138 255 107 / 2.2%) 1px, transparent 1px),
    linear-gradient(90deg, rgb(138 255 107 / 2.2%) 1px, transparent 1px);
  background-size: 24px 24px;
  letter-spacing: .015em;
  text-shadow: 0 0 5px rgb(138 255 107 / 14%);
}
html[data-dsh-skin='pixel'] body::after {
  content: '';
  position: fixed;
  inset: 0;
  z-index: 2147483647;
  pointer-events: none;
  background: repeating-linear-gradient(0deg, rgb(0 0 0 / 26%) 0 1px, transparent 1px 3px);
  opacity: .16;
}
html[data-dsh-skin='pixel'] img,
html[data-dsh-skin='pixel'] video,
html[data-dsh-skin='pixel'] canvas,
html[data-dsh-skin='pixel'] [class*='_avatar'] {
  image-rendering: pixelated;
}
html[data-dsh-skin='pixel'] button,
html[data-dsh-skin='pixel'] input,
html[data-dsh-skin='pixel'] textarea,
html[data-dsh-skin='pixel'] select {
  border-radius: 0 !important;
}
html[data-dsh-skin='pixel'] [class*='_sidebarCol'] {
  border-right: 2px solid var(--dsw-alias-border-l3);
}
html[data-dsh-skin='pixel'] [data-composer-seat] [class*='_card'] {
  border: 2px solid var(--dsw-alias-border-l3) !important;
  box-shadow: 4px 4px 0 #000 !important;
}
html[data-dsh-skin='pixel'] [data-message-bubble] {
  border: 1px solid var(--dsw-alias-border-l3);
  box-shadow: 3px 3px 0 #000;
}
html[data-dsh-skin='pixel'] [class*='_menu'],
html[data-dsh-skin='pixel'] [class*='_dialog'],
html[data-dsh-skin='pixel'] [class*='_toast'] {
  border: 1px solid var(--dsw-alias-border-l3) !important;
  box-shadow: 3px 3px 0 #000 !important;
  border-radius: 0 !important;
}
html[data-dsh-skin='pixel'] h1,
html[data-dsh-skin='pixel'] h2,
html[data-dsh-skin='pixel'] h3 {
  text-transform: uppercase;
  letter-spacing: .08em;
}

/* ── neon night ───────────────────────────────────────────────────── */

html[data-dsh-skin='neon'] {
  --dsh-skin-selection: #ff3d9a;
  --dsh-skin-selection-text: #0a0612;
  color-scheme: dark;
}
html[data-dsh-skin='neon'] body {
  background-image:
    radial-gradient(900px 560px at 82% -10%, rgb(255 61 154 / 15%), transparent 60%),
    radial-gradient(1000px 640px at 6% 112%, rgb(0 229 255 / 12%), transparent 62%);
  background-attachment: fixed;
}
html[data-dsh-skin='neon'] [class*='_sidebarCol'] {
  background-image:
    linear-gradient(180deg, rgb(0 229 255 / 7%), transparent 220px),
    linear-gradient(0deg, rgb(255 61 154 / 5%), transparent 260px);
  box-shadow: inset -1px 0 0 rgb(0 229 255 / 14%);
}
html[data-dsh-skin='neon'] [data-composer-seat] [class*='_card'] {
  border: 1px solid rgb(0 229 255 / 26%) !important;
  box-shadow:
    0 0 0 1px rgb(0 229 255 / 16%),
    0 0 26px rgb(0 229 255 / 10%),
    0 0 70px rgb(255 61 154 / 8%) !important;
}
html[data-dsh-skin='neon'] [data-message-bubble] {
  box-shadow: 0 0 20px rgb(255 61 154 / 16%);
}
html[data-dsh-skin='neon'] [class*='_menu'],
html[data-dsh-skin='neon'] [class*='_dialog'],
html[data-dsh-skin='neon'] [class*='_toast'] {
  border: 1px solid rgb(0 229 255 / 20%) !important;
  box-shadow:
    0 0 0 1px rgb(0 229 255 / 12%),
    0 18px 52px rgb(0 0 0 / 52%) !important;
}
html[data-dsh-skin='neon'] h1,
html[data-dsh-skin='neon'] h2,
html[data-dsh-skin='neon'] h3 {
  text-shadow: 0 0 14px rgb(0 229 255 / 22%);
}

/* ── paper ink ────────────────────────────────────────────────────── */

html[data-dsh-skin='ink'] {
  --dsh-skin-selection: #9d3c2f;
  --dsh-skin-selection-text: #fbf7ed;
  color-scheme: light;
}
html[data-dsh-skin='ink'] body {
  background-image: radial-gradient(rgb(73 53 31 / 9%) .6px, transparent .8px);
  background-size: 4px 4px;
}
html[data-dsh-skin='ink'] [data-composer-seat] [class*='_card'],
html[data-dsh-skin='ink'] [class*='_menu'],
html[data-dsh-skin='ink'] [class*='_dialog'],
html[data-dsh-skin='ink'] [class*='_toast'] {
  border: 1px solid var(--dsw-alias-border-l2) !important;
  box-shadow: 4px 4px 0 rgb(70 50 30 / 11%) !important;
}
html[data-dsh-skin='ink'] [data-message-bubble] {
  border: 1px solid var(--dsw-alias-border-l2);
  box-shadow: 3px 3px 0 rgb(70 50 30 / 9%);
}
html[data-dsh-skin='ink'] h1,
html[data-dsh-skin='ink'] h2,
html[data-dsh-skin='ink'] h3 {
  font-weight: 600;
  letter-spacing: .04em;
}
html[data-dsh-skin='ink'] button {
  letter-spacing: .02em;
}

/* ── frosted glass ────────────────────────────────────────────────── */

html[data-dsh-skin='glass'] {
  --dsh-skin-selection: rgb(91 124 250 / 28%);
  --dsh-skin-selection-text: #1b2438;
  color-scheme: light;
}
html[data-dsh-skin='glass'] body {
  background-image:
    radial-gradient(920px 640px at 6% -16%, rgb(92 138 255 / 58%) 0, transparent 56%),
    radial-gradient(860px 600px at 100% -4%, rgb(255 104 180 / 38%) 0, transparent 54%),
    radial-gradient(820px 560px at 63% 110%, rgb(152 112 255 / 38%) 0, transparent 58%),
    linear-gradient(155deg, #e9f1ff 0%, #dde8ff 50%, #f2e9ff 100%);
  background-attachment: fixed;
}
html[data-dsh-skin='glass'] [class*='_frame'],
html[data-dsh-skin='glass'] [class*='_centerCol'],
html[data-dsh-skin='glass'] [class*='_mainPanel'] {
  background: transparent !important;
}
html[data-dsh-skin='glass'] [class*='_sidebarCol'] {
  -webkit-backdrop-filter: blur(26px) saturate(160%);
  backdrop-filter: blur(26px) saturate(160%);
}
html[data-dsh-skin='glass'] [data-composer-seat] [class*='_card'],
html[data-dsh-skin='glass'] [class*='_menu'],
html[data-dsh-skin='glass'] [class*='_dialog'],
html[data-dsh-skin='glass'] [class*='_toast'] {
  border: 1px solid rgb(255 255 255 / 68%) !important;
  box-shadow: 0 20px 60px rgb(55 80 140 / 16%) !important;
  -webkit-backdrop-filter: blur(22px) saturate(160%);
  backdrop-filter: blur(22px) saturate(160%);
}
html[data-dsh-skin='glass'] [data-message-bubble] {
  border: 1px solid rgb(255 255 255 / 55%);
  box-shadow: 0 8px 24px rgb(55 80 140 / 8%);
}

/* ── moss ─────────────────────────────────────────────────────────── */

html[data-dsh-skin='moss'] {
  --dsh-skin-selection: #c3e88d;
  --dsh-skin-selection-text: #0b120d;
  color-scheme: dark;
}
html[data-dsh-skin='moss'] body {
  background-image:
    radial-gradient(900px 560px at 86% -10%, rgb(195 232 141 / 10%), transparent 60%),
    radial-gradient(760px 500px at 0% 112%, rgb(240 168 104 / 7%), transparent 60%);
  background-attachment: fixed;
}
html[data-dsh-skin='moss'] [class*='_sidebarCol'] {
  background-image: linear-gradient(180deg, rgb(195 232 141 / 4%), transparent 220px);
}
html[data-dsh-skin='moss'] [data-composer-seat] [class*='_card'] {
  border: 1px solid rgb(195 232 141 / 18%) !important;
  box-shadow: 0 14px 44px rgb(0 0 0 / 30%) !important;
}
html[data-dsh-skin='moss'] [data-message-bubble] {
  border: 1px solid rgb(195 232 141 / 12%);
}
html[data-dsh-skin='moss'] [class*='_menu'],
html[data-dsh-skin='moss'] [class*='_dialog'],
html[data-dsh-skin='moss'] [class*='_toast'] {
  border: 1px solid rgb(195 232 141 / 16%) !important;
  box-shadow: 0 18px 52px rgb(0 0 0 / 38%) !important;
}
html[data-dsh-skin='moss'] h1,
html[data-dsh-skin='moss'] h2,
html[data-dsh-skin='moss'] h3 {
  letter-spacing: .02em;
}
`
