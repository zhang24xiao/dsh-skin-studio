/**
 * The five full-interface skins, as data shared by both halves.
 *
 * A skin is two things at once:
 *
 *  1. a fixed palette supplied to the browser theme service's override layer,
 *     so every component that reads `--dsw-*` tokens follows it automatically; and
 *  2. a marker attribute (`html[data-dsh-skin]`) that the injected stylesheet
 *     uses for the parts tokens cannot express — typography, texture, corner
 *     geometry, and the handful of surfaces whose shape is hard-coded in the
 *     official shell.
 *
 * The palette is deliberately scheme-locked: the pixel terminal, neon night
 * and moss forest are dark, while paper ink and frosted glass are light. The
 * theme runtime requires a `{ light, dark }` pair for every token, so both
 * entries carry the same value; the definition's `colorScheme` decides which
 * palette the host actually paints.
 */

/** Every value the picker understands. `native` means "leave the shipped theme alone". */
export const SKIN_IDS = ['native', 'pixel', 'neon', 'ink', 'glass', 'moss'] as const

/** Settings namespace; also the profile entry id that mounts this bundle. */
export const NAMESPACE = 'dsh-skin-studio'

/** The skin shown when the user has never picked one. */
export const DEFAULT_SKIN: SkinId = 'native'

/** One selectable skin id. */
export type SkinId = (typeof SKIN_IDS)[number]

/** The five skins that actually replace the shipped palette. */
export const CUSTOM_SKIN_IDS = ['pixel', 'neon', 'ink', 'glass', 'moss'] as const

/** One skin id that is not `native`. */
export type CustomSkinId = (typeof CUSTOM_SKIN_IDS)[number]

/** A token value for both palettes; the runtime requires both keys even when a skin is scheme-locked. */
export interface TokenModes {
  /** Value used while the app resolves to the light base palette. */
  light: string
  /** Value used while the app resolves to the dark base palette. */
  dark: string
}

/** Alias-token overrides keyed by CSS custom property. */
export type SkinTokens = Record<string, TokenModes>

/** Colours and geometry one skin owns. */
export interface SkinPalette {
  /** Application ground. */
  bgBase: string
  /** Primary raised surface. */
  layer1: string
  /** Secondary nested surface. */
  layer2: string
  /** Tertiary surface. */
  layer3: string
  /** Overlay and popover ground. */
  overlay: string
  /** Empty-state skeleton wash. */
  skeleton: string
  /** Sidebar column fill. */
  sidebarFill: string
  /** Selected sidebar row fill. */
  sidebarActive: string
  /** Selected sidebar row accent wash. */
  sidebarActiveAccent: string
  /** Subtlest border. */
  border1: string
  /** Standard border. */
  border2: string
  /** Strong border. */
  border3: string
  /** Strongest border. */
  border4: string
  /** Primary text. */
  textPrimary: string
  /** Secondary text. */
  textSecondary: string
  /** Tertiary text. */
  textTertiary: string
  /** Captions and placeholders. */
  textCaption: string
  /** Dimmed glyphs and separators. */
  textDimmed: string
  /** Text on a filled accent surface. */
  onColor: string
  /** Brand / accent color. */
  accent: string
  /** Soft accent wash. */
  accentSoft: string
  /** Text or icon placed on `accent`. */
  accentContrast: string
  /** Business blue replacement (links, caret, focus). */
  business: string
  /** Link color. */
  link: string
  /** Pointer hover wash. */
  hover: string
  /** Pressed / selected wash. */
  active: string
  /** Opaque hover fill for solid surfaces. */
  hoverSolid: string
  /** Card fill. */
  cardFill: string
  /** Card hover fill. */
  cardHover: string
  /** Composer and input surface. */
  inputFill: string
  /** Menu surface. */
  menuFill: string
  /** Menu group header surface. */
  menuHeaderFill: string
  /** Tooltip / tip surface. */
  tipFill: string
  /** User message bubble. */
  bubble: string
  /** Bubble highlight (selection flash). */
  bubbleHighlight: string
  /** Code block surface. */
  codeBlock: string
  /** Code block banner. */
  codeBanner: string
  /** Inline code chip. */
  inlineCode: string
  /** Markdown tag chip. */
  tag: string
  /** Success state. */
  success: string
  /** Warning state. */
  warn: string
  /** Error state. */
  error: string
  /** "Done" state. */
  done: string
  /** Idle state. */
  idle: string
  /** Scrollbar thumb. */
  scrollbar: string
  /** Scrollbar thumb while hovered. */
  scrollbarHover: string
  /** Tooltip ground. */
  tooltipBg: string
  /** Tooltip text. */
  tooltipText: string
  /** Toast ground. */
  toastBg: string
  /** Toast text. */
  toastText: string
  /** Extra-small radius. */
  radiusXs: string
  /** Small radius. */
  radiusSm: string
  /** Medium radius. */
  radiusMd: string
  /** Large radius. */
  radiusLg: string
  /** Extra-large radius. */
  radiusXl: string
  /** Composer / panel radius. */
  radiusPanel: string
  /** Interface font list. */
  fontText: string
  /** Code font list. */
  fontCode: string
  /** Text selection ground. */
  selection: string
  /** Text selection ink. */
  selectionText: string
}

/** One skin's public definition. */
export interface SkinDefinition {
  /** Stable id used by the store, the picker and the persisted field. */
  id: CustomSkinId
  /** Palette family the host should paint. */
  colorScheme: 'light' | 'dark'
  /** Localized name key. */
  nameKey: `style.${CustomSkinId}.name`
  /** Localized one-line description key. */
  descriptionKey: `style.${CustomSkinId}.description`
  /** Three representative colours for the picker preview. */
  preview: readonly [string, string, string]
  /** Alias-token overrides applied by the theme service. */
  tokens: SkinTokens
}

/** Pair one scheme-locked value into the runtime's required shape. */
function pair(value: string): TokenModes {
  return { light: value, dark: value }
}

/**
 * Project one palette onto the alias-token names the shipped UI consumes.
 *
 * This is intentionally a broad, explicit list rather than a naming trick:
 * a token that is omitted stays on the shipped palette, and every token here
 * has been checked against `design-platform.css` in the running build.
 */
export function paletteTokens(p: SkinPalette): SkinTokens {
  const token = (name: string, value: string): [string, TokenModes] => [name, pair(value)]
  return Object.fromEntries([
    /* ── ground and layers ─────────────────────────────────────────── */
    token('--dsw-alias-bg-base', p.bgBase),
    token('--dsw-alias-bg-layer-1', p.layer1),
    token('--dsw-alias-bg-layer-2', p.layer2),
    token('--dsw-alias-bg-layer-3', p.layer3),
    token('--dsw-alias-bg-overlay', p.overlay),
    token('--dsw-alias-bg-document-preview', p.layer2),
    token('--dsw-alias-bg-document-selection', p.bubbleHighlight),
    token('--dsw-alias-bg-skeleton', p.skeleton),
    token('--dsw-alias-bg-module-platform', p.layer2),
    token('--dsw-alias-bg-multi-select', p.layer2),
    token('--dsw-alias-card-fill', p.cardFill),
    token('--dsw-alias-card-fill-hover', p.cardHover),
    token('--dsw-alias-card-tile-fill', p.layer2),
    token('--dsw-specific-sidebar-fill', p.sidebarFill),
    token('--dsw-specific-sidebar-nav-item-active', p.sidebarActive),
    token('--dsw-specific-sidebar-nav-item-active-accent', p.sidebarActiveAccent),
    token('--dsw-specific-sidebar-right-flash', p.accent),
    token('--dsw-specific-sidebar-glass-fill', p.sidebarFill),
    token('--dsw-specific-sidebar-glass-hover', p.sidebarActive),
    token('--dsw-specific-input-major', p.inputFill),
    token('--dsw-specific-selector', p.layer2),
    token('--dsw-specific-login-input', p.inputFill),
    token('--dsw-specific-tip', p.tipFill),
    token('--dsw-specific-guide-hero', p.layer2),
    token('--dsw-specific-bubble', p.bubble),
    token('--dsw-specific-bubble-highlight', p.bubbleHighlight),
    token('--dsw-specific-menu', p.menuFill),
    token('--dsw-menu-surface-fill', p.menuFill),
    token('--dsw-alias-menu-group-header-fill', p.menuHeaderFill),

    /* ── borders and separators ────────────────────────────────────── */
    token('--dsw-alias-border-l1', p.border1),
    token('--dsw-alias-border-l2', p.border2),
    token('--dsw-alias-border-l3', p.border3),
    token('--dsw-alias-border-l4', p.border4),
    token('--dsw-alias-border-l2-darkmode-thin', p.border1),
    token('--dsw-alias-border-selected', p.accent),
    token('--dsw-alias-border-inverted', p.border2),
    token('--dsw-alias-border-inverted2', p.border1),

    /* ── type and icons ────────────────────────────────────────────── */
    token('--dsw-alias-label-primary', p.textPrimary),
    token('--dsw-alias-label-secondary', p.textSecondary),
    token('--dsw-alias-label-tertiary', p.textTertiary),
    token('--dsw-alias-label-caption', p.textCaption),
    token('--dsw-alias-label-dimmed', p.textDimmed),
    token('--dsw-alias-label-primary-dimmed', p.textSecondary),
    token('--dsw-alias-label-primary-bluish', p.textPrimary),
    token('--dsw-alias-label-primary-foreground', p.onColor),
    token('--dsw-alias-label-primary-inverted', p.onColor),
    token('--dsw-alias-label-on-color', p.onColor),
    token('--dsw-alias-label-document-preview', p.textSecondary),
    token('--dsw-alias-menu-icon', p.textSecondary),
    token('--dsw-alias-link', p.link),
    token('--dsw-alias-brand-text', p.textPrimary),
    token('--dsw-alias-brand-primary', p.accent),
    token('--dsw-alias-brand-primary-invert', p.onColor),
    token('--dsw-alias-brand-primary-new-colorprimary-new-color', p.accent),
    token('--dsw-alias-hovercard-bg', p.tipFill),
    token('--dsw-alias-hovercard-label-primary', p.textPrimary),
    token('--dsw-alias-hovercard-label-secondary', p.textSecondary),
    token('--dsw-alias-hovercard-label-tertiary', p.textTertiary),

    /* ── interactions and buttons ──────────────────────────────────── */
    token('--dsw-alias-interactive-bg-hover', p.hover),
    token('--dsw-alias-interactive-bg-active', p.active),
    token('--dsw-alias-interactive-bg-hover-solid', p.hoverSolid),
    token('--dsw-alias-interactive-bg-hover-accent', p.active),
    token('--dsw-alias-interactive-bg-hover-danger', p.hover),
    token('--dsw-alias-button-primary-fill', p.accent),
    token('--dsw-alias-button-primary-hover', p.accent),
    token('--dsw-alias-button-primary-dimmed', p.accentSoft),
    token('--dsw-alias-button-elevated-fill', p.layer1),
    token('--dsw-alias-button-floating-fill', p.layer1),
    token('--dsw-alias-button-floating-hover', p.layer2),
    token('--dsw-alias-button-ghost-active-border', p.border4),
    token('--dsw-alias-button-ghost-active-fill', p.layer2),
    token('--dsw-alias-button-ghost-active-hover', p.layer3),
    token('--dsw-alias-button-contrast-fill', p.textSecondary),
    token('--dsw-alias-button-info-fill', p.business),
    token('--dsw-alias-button-info-hover', p.accent),
    token('--dsw-alias-switch-thumb', p.onColor),

    /* ── markdown and code ─────────────────────────────────────────── */
    token('--dsw-alias-markdown-code-block', p.codeBlock),
    token('--dsw-alias-markdown-code-block-banner', p.codeBanner),
    token('--dsw-alias-markdown-inline-code', p.inlineCode),
    token('--dsw-alias-markdown-tag', p.tag),
    token('--dsw-alias-markdown-citation', p.tag),
    token('--dsw-alias-markdown-code-segment-selected', p.layer1),
    token('--dsw-alias-markdown-code-segment-unselected', p.layer2),
    token('--dsw-alias-markdown-placeholder', p.textCaption),
    token('--dsw-alias-turn-trigger-bg', p.layer2),
    token('--dsw-alias-turn-trigger-bg-hover', p.hover),
    token('--dsw-alias-json-tree-hover', p.hover),
    token('--dsw-alias-code-diff-added', p.success),
    token('--dsw-alias-code-diff-deleted', p.error),

    /* ── states and data viz ───────────────────────────────────────── */
    token('--dsw-alias-state-success-primary', p.success),
    token('--dsw-alias-state-success-secondary', p.success),
    token('--dsw-alias-state-success-tertiary', p.accentSoft),
    token('--dsw-alias-state-warn-primary', p.warn),
    token('--dsw-alias-state-warn-secondary', p.warn),
    token('--dsw-alias-state-warn-tertiary', p.accentSoft),
    token('--dsw-alias-state-warn-label', p.warn),
    token('--dsw-alias-state-error-primary', p.error),
    token('--dsw-alias-state-error-secondary', p.error),
    token('--dsw-alias-state-done-primary', p.done),
    token('--dsw-alias-state-idle-primary', p.idle),
    token('--dsw-alias-state-business-primary', p.business),
    token('--dsw-alias-state-business-tertiary', p.accentSoft),
    token('--dsw-alias-trajectory-accent', p.accent),
    token('--dsw-alias-chart-messages', p.accent),
    token('--dsw-alias-chart-system', p.textTertiary),
    token('--dsw-alias-chart-tools', p.done),
    token('--dsw-alias-label-deep-diving', p.business),
    token('--dsw-alias-label-deep-diving-shimmer', p.accent),
    token('--dsw-alias-label-shimmer', p.textDimmed),

    /* ── floating surfaces ─────────────────────────────────────────── */
    token('--dsw-alias-tooltip-bg', p.tooltipBg),
    token('--dsw-alias-tooltip-label', p.tooltipText),
    token('--dsw-alias-tooltip-key-bg', p.layer3),
    token('--dsw-alias-toast-bg', p.toastBg),
    token('--dsw-alias-toast-label', p.toastText),
    token('--dsw-alias-toast-action', p.accent),
    token('--dsw-alias-scrollbar-bg-l1', p.scrollbar),
    token('--dsw-alias-scrollbar-bg-l2', p.scrollbar),
    token('--dsw-alias-scrollbar-hover-l1', p.scrollbarHover),
    token('--dsw-alias-scrollbar-hover-l2', p.scrollbarHover),

    /* ── shape and typography ──────────────────────────────────────── */
    token('--dsw-radius-xs', p.radiusXs),
    token('--dsw-radius-sm', p.radiusSm),
    token('--dsw-radius-md', p.radiusMd),
    token('--dsw-radius-lg', p.radiusLg),
    token('--dsw-radius-xl', p.radiusXl),
    token('--dsw-radius-panel', p.radiusPanel),
    token('--dsw-font-family', p.fontText),
    token('--ds-font-family-code', p.fontCode),
    token('--dsw-font-family-brand', p.fontText),
  ])
}

/** Build one skin definition from its palette and preview colours. */
function skin(
  id: CustomSkinId,
  colorScheme: 'light' | 'dark',
  preview: readonly [string, string, string],
  palette: SkinPalette,
): SkinDefinition {
  return {
    id,
    colorScheme,
    nameKey: `style.${id}.name`,
    descriptionKey: `style.${id}.description`,
    preview,
    tokens: paletteTokens(palette),
  }
}

/**
 * Pixel terminal: phosphor green on a near-black CRT, square corners,
 * monospace everything, and a faint scanline overlay.
 */
const pixel = skin('pixel', 'dark', ['#081008', '#8aff6b', '#d8ffd0'], {
  bgBase: '#080d08',
  layer1: '#0e160e',
  layer2: '#142014',
  layer3: '#1b2b1b',
  overlay: '#0b120b',
  skeleton: 'rgba(138, 255, 107, 0.06)',
  sidebarFill: '#0a110a',
  sidebarActive: '#162616',
  sidebarActiveAccent: 'rgba(138, 255, 107, 0.16)',
  border1: '#1e321e',
  border2: '#2d4a2b',
  border3: '#3b6038',
  border4: '#4f7a49',
  textPrimary: '#d8ffd0',
  textSecondary: '#a7d59f',
  textTertiary: '#79a873',
  textCaption: '#5f865a',
  textDimmed: '#34502f',
  onColor: '#071007',
  accent: '#8aff6b',
  accentSoft: '#1d3a1a',
  accentContrast: '#071007',
  business: '#8aff6b',
  link: '#7ef0a0',
  hover: 'rgba(138, 255, 107, 0.10)',
  active: 'rgba(138, 255, 107, 0.18)',
  hoverSolid: '#162616',
  cardFill: '#0f1a0f',
  cardHover: '#152415',
  inputFill: '#0d170d',
  menuFill: 'rgba(10, 17, 10, 0.92)',
  menuHeaderFill: 'rgba(14, 24, 14, 0.96)',
  tipFill: '#132113',
  bubble: '#132613',
  bubbleHighlight: '#1d3b1c',
  codeBlock: '#081008',
  codeBanner: '#101b10',
  inlineCode: '#142414',
  tag: '#1a2e19',
  success: '#7dff9a',
  warn: '#ffd166',
  error: '#ff6b6b',
  done: '#c792ff',
  idle: '#4b6b47',
  scrollbar: '#2b4728',
  scrollbarHover: '#3f6539',
  tooltipBg: '#101b10',
  tooltipText: '#e2ffdc',
  toastBg: '#132113',
  toastText: '#e2ffdc',
  radiusXs: '0px',
  radiusSm: '0px',
  radiusMd: '0px',
  radiusLg: '0px',
  radiusXl: '0px',
  radiusPanel: '0px',
  fontText: '"DejaVu Sans Mono", "SFMono-Regular", "Cascadia Mono", "Courier New", ui-monospace, monospace',
  fontCode: '"DejaVu Sans Mono", "Cascadia Mono", "Courier New", ui-monospace, monospace',
  selection: '#8aff6b',
  selectionText: '#071007',
})

/**
 * Neon night: near-black violet ground, cyan and magenta accents, soft glows
 * and a larger radius so controls read as backlit glass.
 */
const neon = skin('neon', 'dark', ['#07050e', '#00e5ff', '#ff3d9a'], {
  bgBase: '#07050e',
  layer1: '#100b1d',
  layer2: '#171026',
  layer3: '#201534',
  overlay: '#0b0816',
  skeleton: 'rgba(255, 61, 154, 0.08)',
  sidebarFill: '#090613',
  sidebarActive: '#1a1230',
  sidebarActiveAccent: 'rgba(0, 229, 255, 0.16)',
  border1: 'rgba(0, 229, 255, 0.12)',
  border2: 'rgba(0, 229, 255, 0.22)',
  border3: 'rgba(0, 229, 255, 0.32)',
  border4: 'rgba(0, 229, 255, 0.45)',
  textPrimary: '#f8f2ff',
  textSecondary: '#cbbcf0',
  textTertiary: '#9a86c4',
  textCaption: '#7a689c',
  textDimmed: '#41355c',
  onColor: '#06040b',
  accent: '#00e5ff',
  accentSoft: '#102b3a',
  accentContrast: '#041014',
  business: '#00e5ff',
  link: '#ff6ec7',
  hover: 'rgba(0, 229, 255, 0.08)',
  active: 'rgba(0, 229, 255, 0.15)',
  hoverSolid: '#19112b',
  cardFill: '#0d0a18',
  cardHover: '#151026',
  inputFill: '#0d0918',
  menuFill: 'rgba(13, 9, 24, 0.88)',
  menuHeaderFill: 'rgba(16, 11, 29, 0.95)',
  tipFill: '#171026',
  bubble: 'rgba(255, 61, 154, 0.12)',
  bubbleHighlight: 'rgba(0, 229, 255, 0.22)',
  codeBlock: '#0a0714',
  codeBanner: '#120d22',
  inlineCode: '#1a1230',
  tag: '#211536',
  success: '#3dffc8',
  warn: '#ffd166',
  error: '#ff5c8a',
  done: '#b47cff',
  idle: '#4a3a66',
  scrollbar: '#2e2344',
  scrollbarHover: '#4a3a6b',
  tooltipBg: '#171026',
  tooltipText: '#f8f2ff',
  toastBg: '#171026',
  toastText: '#f8f2ff',
  radiusXs: '2px',
  radiusSm: '6px',
  radiusMd: '10px',
  radiusLg: '16px',
  radiusXl: '22px',
  radiusPanel: '26px',
  fontText: '"Segoe UI", "PingFang SC", "Microsoft YaHei", "HarmonyOS Sans SC", system-ui, sans-serif',
  fontCode: '"JetBrains Mono", "SF Mono", "Fira Code", "Cascadia Code", Consolas, ui-monospace, monospace',
  selection: '#ff3d9a',
  selectionText: '#0a0612',
})

/**
 * Paper ink: warm rice paper, cinnabar accent, serif interface type and a
 * printed, offset shadow instead of elevation blur.
 */
const ink = skin('ink', 'light', ['#f3ecdd', '#9d3c2f', '#2b241c'], {
  bgBase: '#f3ecdd',
  layer1: '#fbf7ed',
  layer2: '#f7f0e2',
  layer3: '#efe5d3',
  overlay: '#fbf7ed',
  skeleton: 'rgba(94, 74, 48, 0.06)',
  sidebarFill: '#efe6d5',
  sidebarActive: '#e6dac4',
  sidebarActiveAccent: 'rgba(157, 60, 47, 0.12)',
  border1: '#e2d7c3',
  border2: '#d3c5ac',
  border3: '#c2b296',
  border4: '#a9997d',
  textPrimary: '#2b241c',
  textSecondary: '#5c4f3f',
  textTertiary: '#82735e',
  textCaption: '#a08f78',
  textDimmed: '#c7b9a2',
  onColor: '#fbf7ed',
  accent: '#9d3c2f',
  accentSoft: '#f0ddcf',
  accentContrast: '#fbf7ed',
  business: '#8c4a2f',
  link: '#8a3f2a',
  hover: 'rgba(94, 71, 44, 0.06)',
  active: 'rgba(94, 71, 44, 0.12)',
  hoverSolid: '#eadfca',
  cardFill: '#fbf6ea',
  cardHover: '#f5edde',
  inputFill: '#fdf9f0',
  menuFill: 'rgba(251, 247, 237, 0.92)',
  menuHeaderFill: 'rgba(244, 236, 222, 0.96)',
  tipFill: '#efe5d3',
  bubble: '#efe2cd',
  bubbleHighlight: '#e2cfb2',
  codeBlock: '#f4ecdd',
  codeBanner: '#ebe0cc',
  inlineCode: '#efe5d3',
  tag: '#e6d8c0',
  success: '#4f6b46',
  warn: '#a9701c',
  error: '#a3342a',
  done: '#6b4d85',
  idle: '#b4a58e',
  scrollbar: '#cbbca4',
  scrollbarHover: '#b3a186',
  tooltipBg: '#3a3128',
  tooltipText: '#fbf7ed',
  toastBg: '#3a3128',
  toastText: '#fbf7ed',
  radiusXs: '1px',
  radiusSm: '2px',
  radiusMd: '4px',
  radiusLg: '6px',
  radiusXl: '8px',
  radiusPanel: '8px',
  fontText: '"Noto Serif SC", "Source Han Serif SC", "Songti SC", "STSong", "SimSun", Georgia, serif',
  fontCode: '"DejaVu Sans Mono", "Courier New", ui-monospace, monospace',
  selection: '#9d3c2f',
  selectionText: '#fbf7ed',
})

/**
 * Frosted glass: cool pastel light, translucent white surfaces, heavy blur
 * and generous rounding.
 */
const glass = skin('glass', 'light', ['#eef3ff', '#5b7cfa', '#ffffff'], {
  bgBase: '#eef3ff',
  layer1: 'rgba(255, 255, 255, 0.66)',
  layer2: 'rgba(255, 255, 255, 0.52)',
  layer3: 'rgba(255, 255, 255, 0.78)',
  overlay: 'rgba(250, 252, 255, 0.92)',
  skeleton: 'rgba(90, 110, 160, 0.07)',
  sidebarFill: 'rgba(255, 255, 255, 0.36)',
  sidebarActive: 'rgba(255, 255, 255, 0.66)',
  sidebarActiveAccent: 'rgba(91, 124, 250, 0.14)',
  border1: 'rgba(90, 110, 160, 0.12)',
  border2: 'rgba(90, 110, 160, 0.20)',
  border3: 'rgba(90, 110, 160, 0.28)',
  border4: 'rgba(90, 110, 160, 0.36)',
  textPrimary: '#1b2438',
  textSecondary: '#4f5b74',
  textTertiary: '#74809a',
  textCaption: '#929cb2',
  textDimmed: '#c2cada',
  onColor: '#ffffff',
  accent: '#5b7cfa',
  accentSoft: 'rgba(91, 124, 250, 0.14)',
  accentContrast: '#ffffff',
  business: '#4a6df0',
  link: '#3d5ee0',
  hover: 'rgba(91, 124, 250, 0.08)',
  active: 'rgba(91, 124, 250, 0.14)',
  hoverSolid: 'rgba(255, 255, 255, 0.72)',
  cardFill: 'rgba(255, 255, 255, 0.55)',
  cardHover: 'rgba(255, 255, 255, 0.72)',
  inputFill: 'rgba(255, 255, 255, 0.66)',
  menuFill: 'rgba(250, 252, 255, 0.78)',
  menuHeaderFill: 'rgba(245, 248, 255, 0.90)',
  tipFill: 'rgba(255, 255, 255, 0.66)',
  bubble: 'rgba(91, 124, 250, 0.12)',
  bubbleHighlight: 'rgba(91, 124, 250, 0.22)',
  codeBlock: 'rgba(255, 255, 255, 0.55)',
  codeBanner: 'rgba(255, 255, 255, 0.72)',
  inlineCode: 'rgba(255, 255, 255, 0.65)',
  tag: 'rgba(91, 124, 250, 0.10)',
  success: '#2f9e6b',
  warn: '#c98a1e',
  error: '#d24b5a',
  done: '#7a5af0',
  idle: '#b6c0d4',
  scrollbar: 'rgba(91, 124, 250, 0.30)',
  scrollbarHover: 'rgba(91, 124, 250, 0.45)',
  tooltipBg: 'rgba(27, 36, 56, 0.92)',
  tooltipText: '#ffffff',
  toastBg: 'rgba(27, 36, 56, 0.92)',
  toastText: '#ffffff',
  radiusXs: '6px',
  radiusSm: '10px',
  radiusMd: '14px',
  radiusLg: '20px',
  radiusXl: '26px',
  radiusPanel: '28px',
  fontText: '"Segoe UI", "PingFang SC", "Microsoft YaHei", "HarmonyOS Sans SC", system-ui, sans-serif',
  fontCode: '"JetBrains Mono", "SF Mono", "Cascadia Code", Consolas, ui-monospace, monospace',
  selection: 'rgba(91, 124, 250, 0.28)',
  selectionText: '#1b2438',
})

/**
 * Moss forest: deep green ground, chartreuse accent, warm amber secondary and
 * soft rounded surfaces.
 */
const moss = skin('moss', 'dark', ['#0c130f', '#c3e88d', '#f0a868'], {
  bgBase: '#0c130f',
  layer1: '#121c16',
  layer2: '#18251d',
  layer3: '#1f2f24',
  overlay: '#0f1812',
  skeleton: 'rgba(195, 232, 141, 0.06)',
  sidebarFill: '#0e1711',
  sidebarActive: '#1b2b1f',
  sidebarActiveAccent: 'rgba(195, 232, 141, 0.14)',
  border1: 'rgba(195, 232, 141, 0.10)',
  border2: 'rgba(195, 232, 141, 0.18)',
  border3: 'rgba(195, 232, 141, 0.26)',
  border4: 'rgba(195, 232, 141, 0.36)',
  textPrimary: '#e9f2e4',
  textSecondary: '#b2c4ac',
  textTertiary: '#84977f',
  textCaption: '#687b64',
  textDimmed: '#3b4c3b',
  onColor: '#0b120d',
  accent: '#c3e88d',
  accentSoft: '#26351f',
  accentContrast: '#0b120d',
  business: '#c3e88d',
  link: '#f0a868',
  hover: 'rgba(195, 232, 141, 0.08)',
  active: 'rgba(195, 232, 141, 0.14)',
  hoverSolid: '#1a2a1e',
  cardFill: '#111c15',
  cardHover: '#18271d',
  inputFill: '#101a13',
  menuFill: 'rgba(14, 23, 17, 0.90)',
  menuHeaderFill: 'rgba(18, 28, 22, 0.95)',
  tipFill: '#19271d',
  bubble: '#1a2a1e',
  bubbleHighlight: '#243a28',
  codeBlock: '#0a120c',
  codeBanner: '#111d15',
  inlineCode: '#18261b',
  tag: '#1e2e21',
  success: '#8fd694',
  warn: '#f0c674',
  error: '#e06c75',
  done: '#c3a6ff',
  idle: '#4f6350',
  scrollbar: '#324a36',
  scrollbarHover: '#4a6a4e',
  tooltipBg: '#1a2a1e',
  tooltipText: '#e9f2e4',
  toastBg: '#1a2a1e',
  toastText: '#e9f2e4',
  radiusXs: '4px',
  radiusSm: '8px',
  radiusMd: '12px',
  radiusLg: '16px',
  radiusXl: '20px',
  radiusPanel: '22px',
  fontText: '"Optima", "Candara", "Noto Sans SC", "PingFang SC", "Microsoft YaHei", system-ui, sans-serif',
  fontCode: '"JetBrains Mono", "SF Mono", "Cascadia Code", Consolas, ui-monospace, monospace',
  selection: '#c3e88d',
  selectionText: '#0b120d',
})

/** The five skins in picker order. */
export const SKINS: readonly SkinDefinition[] = Object.freeze([pixel, neon, ink, glass, moss])

/** Lookup for one custom skin. */
export const SKIN_BY_ID: ReadonlyMap<CustomSkinId, SkinDefinition> = new Map(SKINS.map(item => [item.id, item]))

/** Narrow an unknown value to a selectable skin id. */
export function isSkinId(value: unknown): value is SkinId {
  return typeof value === 'string' && (SKIN_IDS as readonly string[]).includes(value)
}
