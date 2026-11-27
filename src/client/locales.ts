/**
 * Copy for the sidebar entry and the picker, in Simplified Chinese and English.
 *
 * Keys are flat and dot-namespaced. The English dictionary is typed against
 * the Chinese key set, so neither language can leave a key unresolved.
 */
export const zh = {
  'trigger.label': '视觉风格',
  'trigger.open': '切换视觉风格',
  'trigger.current': '当前：{name}',

  'panel.title': '视觉风格',
  'panel.subtitle': '五套皮肤，覆盖配色、字体、圆角与质感。',
  'panel.close': '关闭',
  'panel.current': '当前风格',
  'panel.nativeGroup': '原生外观',
  'panel.customGroup': '皮肤',
  'panel.selected': '使用中',
  'panel.reset': '恢复原生外观',
  'panel.resetHint': '回到 DeepSeek Harness 的默认配色与质感。',
  'panel.note': '选择跟随当前 profile 保存；每套皮肤自带明暗。',
  'panel.esc': 'Esc 关闭',

  'style.native.name': '原生',
  'style.native.description': 'DeepSeek Harness 默认外观，跟随浅色 / 深色 / 系统设置。',
  'style.pixel.name': '像素终端',
  'style.pixel.description': '绿磷光 CRT、等宽字体、硬边框与扫描线。',
  'style.neon.name': '霓虹夜',
  'style.neon.description': '青色与洋红、暗紫底色和发光边缘。',
  'style.ink.name': '纸墨',
  'style.ink.description': '米色宣纸、朱砂点缀与宋体界面。',
  'style.glass.name': '雾面玻璃',
  'style.glass.description': '冷调晨雾、半透明表面与背景模糊。',
  'style.moss.name': '苔原',
  'style.moss.description': '深林绿、苔藓黄绿与温暖琥珀。',
} as const

/** One key of the `skins` namespace. */
export type SkinKey = keyof typeof zh

/** The English dictionary; the type pins it to the Chinese key set. */
export const en: Record<SkinKey, string> = {
  'trigger.label': 'Visual style',
  'trigger.open': 'Switch visual style',
  'trigger.current': 'Current: {name}',

  'panel.title': 'Visual style',
  'panel.subtitle': 'Five skins that repaint colour, type, corners and texture across the interface.',
  'panel.close': 'Close',
  'panel.current': 'Current style',
  'panel.nativeGroup': 'Native',
  'panel.customGroup': 'Skins',
  'panel.selected': 'Active',
  'panel.reset': 'Restore native appearance',
  'panel.resetHint': 'Return to the default DeepSeek Harness palette and texture.',
  'panel.note': 'Saved with this profile; each skin carries its own light or dark scheme.',
  'panel.esc': 'Esc to close',

  'style.native.name': 'Native',
  'style.native.description': 'The shipped DeepSeek Harness look, following light / dark / system.',
  'style.pixel.name': 'Pixel terminal',
  'style.pixel.description': 'Phosphor-green CRT, monospace type, hard borders and scanlines.',
  'style.neon.name': 'Neon night',
  'style.neon.description': 'Cyan and magenta, deep violet ground and glowing edges.',
  'style.ink.name': 'Paper ink',
  'style.ink.description': 'Rice-paper beige, cinnabar accents and a serif interface.',
  'style.glass.name': 'Frosted glass',
  'style.glass.description': 'Cool morning mist, translucent surfaces and background blur.',
  'style.moss.name': 'Moss',
  'style.moss.description': 'Deep forest green, chartreuse moss and warm amber.',
}

/** Every key in the namespace. */
export type SkinDict = Record<SkinKey, string>

declare module '@deepseek-ai/dsh-client-ui-slots' {
  interface LocaleNamespaceMap {
    /** This plugin's own copy; the key union comes from the Chinese dictionary. */
    skins: SkinKey
  }
}
