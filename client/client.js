window.__ModuleLoader__.load({
  id: "dsh-skin-studio",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
"use strict";var P=Object.defineProperty;var Q=Object.getOwnPropertyDescriptor;var ee=Object.getOwnPropertyNames;var ae=Object.prototype.hasOwnProperty;var te=(e,a)=>{for(var t in a)P(e,t,{get:a[t],enumerable:!0})},se=(e,a,t,r)=>{if(a&&typeof a=="object"||typeof a=="function")for(let s of ee(a))!ae.call(e,s)&&s!==t&&P(e,s,{get:()=>a[s],enumerable:!(r=Q(a,s))||r.enumerable});return e};var re=e=>se(P({},"__esModule",{value:!0}),e);var ve={};te(ve,{apply:()=>we,inject:()=>ye,name:()=>ke});module.exports=re(ve);var ie=["native","pixel","neon","ink","glass","moss"],T="dsh-skin-studio",C="native";function ne(e){return{light:e,dark:e}}function oe(e){let a=(t,r)=>[t,ne(r)];return Object.fromEntries([a("--dsw-alias-bg-base",e.bgBase),a("--dsw-alias-bg-layer-1",e.layer1),a("--dsw-alias-bg-layer-2",e.layer2),a("--dsw-alias-bg-layer-3",e.layer3),a("--dsw-alias-bg-overlay",e.overlay),a("--dsw-alias-bg-document-preview",e.layer2),a("--dsw-alias-bg-document-selection",e.bubbleHighlight),a("--dsw-alias-bg-skeleton",e.skeleton),a("--dsw-alias-bg-module-platform",e.layer2),a("--dsw-alias-bg-multi-select",e.layer2),a("--dsw-alias-card-fill",e.cardFill),a("--dsw-alias-card-fill-hover",e.cardHover),a("--dsw-alias-card-tile-fill",e.layer2),a("--dsw-specific-sidebar-fill",e.sidebarFill),a("--dsw-specific-sidebar-nav-item-active",e.sidebarActive),a("--dsw-specific-sidebar-nav-item-active-accent",e.sidebarActiveAccent),a("--dsw-specific-sidebar-right-flash",e.accent),a("--dsw-specific-sidebar-glass-fill",e.sidebarFill),a("--dsw-specific-sidebar-glass-hover",e.sidebarActive),a("--dsw-specific-input-major",e.inputFill),a("--dsw-specific-selector",e.layer2),a("--dsw-specific-login-input",e.inputFill),a("--dsw-specific-tip",e.tipFill),a("--dsw-specific-guide-hero",e.layer2),a("--dsw-specific-bubble",e.bubble),a("--dsw-specific-bubble-highlight",e.bubbleHighlight),a("--dsw-specific-menu",e.menuFill),a("--dsw-menu-surface-fill",e.menuFill),a("--dsw-alias-menu-group-header-fill",e.menuHeaderFill),a("--dsw-alias-border-l1",e.border1),a("--dsw-alias-border-l2",e.border2),a("--dsw-alias-border-l3",e.border3),a("--dsw-alias-border-l4",e.border4),a("--dsw-alias-border-l2-darkmode-thin",e.border1),a("--dsw-alias-border-selected",e.accent),a("--dsw-alias-border-inverted",e.border2),a("--dsw-alias-border-inverted2",e.border1),a("--dsw-alias-label-primary",e.textPrimary),a("--dsw-alias-label-secondary",e.textSecondary),a("--dsw-alias-label-tertiary",e.textTertiary),a("--dsw-alias-label-caption",e.textCaption),a("--dsw-alias-label-dimmed",e.textDimmed),a("--dsw-alias-label-primary-dimmed",e.textSecondary),a("--dsw-alias-label-primary-bluish",e.textPrimary),a("--dsw-alias-label-primary-foreground",e.onColor),a("--dsw-alias-label-primary-inverted",e.onColor),a("--dsw-alias-label-on-color",e.onColor),a("--dsw-alias-label-document-preview",e.textSecondary),a("--dsw-alias-menu-icon",e.textSecondary),a("--dsw-alias-link",e.link),a("--dsw-alias-brand-text",e.textPrimary),a("--dsw-alias-brand-primary",e.accent),a("--dsw-alias-brand-primary-invert",e.onColor),a("--dsw-alias-brand-primary-new-colorprimary-new-color",e.accent),a("--dsw-alias-hovercard-bg",e.tipFill),a("--dsw-alias-hovercard-label-primary",e.textPrimary),a("--dsw-alias-hovercard-label-secondary",e.textSecondary),a("--dsw-alias-hovercard-label-tertiary",e.textTertiary),a("--dsw-alias-interactive-bg-hover",e.hover),a("--dsw-alias-interactive-bg-active",e.active),a("--dsw-alias-interactive-bg-hover-solid",e.hoverSolid),a("--dsw-alias-interactive-bg-hover-accent",e.active),a("--dsw-alias-interactive-bg-hover-danger",e.hover),a("--dsw-alias-button-primary-fill",e.accent),a("--dsw-alias-button-primary-hover",e.accent),a("--dsw-alias-button-primary-dimmed",e.accentSoft),a("--dsw-alias-button-elevated-fill",e.layer1),a("--dsw-alias-button-floating-fill",e.layer1),a("--dsw-alias-button-floating-hover",e.layer2),a("--dsw-alias-button-ghost-active-border",e.border4),a("--dsw-alias-button-ghost-active-fill",e.layer2),a("--dsw-alias-button-ghost-active-hover",e.layer3),a("--dsw-alias-button-contrast-fill",e.textSecondary),a("--dsw-alias-button-info-fill",e.business),a("--dsw-alias-button-info-hover",e.accent),a("--dsw-alias-switch-thumb",e.onColor),a("--dsw-alias-markdown-code-block",e.codeBlock),a("--dsw-alias-markdown-code-block-banner",e.codeBanner),a("--dsw-alias-markdown-inline-code",e.inlineCode),a("--dsw-alias-markdown-tag",e.tag),a("--dsw-alias-markdown-citation",e.tag),a("--dsw-alias-markdown-code-segment-selected",e.layer1),a("--dsw-alias-markdown-code-segment-unselected",e.layer2),a("--dsw-alias-markdown-placeholder",e.textCaption),a("--dsw-alias-turn-trigger-bg",e.layer2),a("--dsw-alias-turn-trigger-bg-hover",e.hover),a("--dsw-alias-json-tree-hover",e.hover),a("--dsw-alias-code-diff-added",e.success),a("--dsw-alias-code-diff-deleted",e.error),a("--dsw-alias-state-success-primary",e.success),a("--dsw-alias-state-success-secondary",e.success),a("--dsw-alias-state-success-tertiary",e.accentSoft),a("--dsw-alias-state-warn-primary",e.warn),a("--dsw-alias-state-warn-secondary",e.warn),a("--dsw-alias-state-warn-tertiary",e.accentSoft),a("--dsw-alias-state-warn-label",e.warn),a("--dsw-alias-state-error-primary",e.error),a("--dsw-alias-state-error-secondary",e.error),a("--dsw-alias-state-done-primary",e.done),a("--dsw-alias-state-idle-primary",e.idle),a("--dsw-alias-state-business-primary",e.business),a("--dsw-alias-state-business-tertiary",e.accentSoft),a("--dsw-alias-trajectory-accent",e.accent),a("--dsw-alias-chart-messages",e.accent),a("--dsw-alias-chart-system",e.textTertiary),a("--dsw-alias-chart-tools",e.done),a("--dsw-alias-label-deep-diving",e.business),a("--dsw-alias-label-deep-diving-shimmer",e.accent),a("--dsw-alias-label-shimmer",e.textDimmed),a("--dsw-alias-tooltip-bg",e.tooltipBg),a("--dsw-alias-tooltip-label",e.tooltipText),a("--dsw-alias-tooltip-key-bg",e.layer3),a("--dsw-alias-toast-bg",e.toastBg),a("--dsw-alias-toast-label",e.toastText),a("--dsw-alias-toast-action",e.accent),a("--dsw-alias-scrollbar-bg-l1",e.scrollbar),a("--dsw-alias-scrollbar-bg-l2",e.scrollbar),a("--dsw-alias-scrollbar-hover-l1",e.scrollbarHover),a("--dsw-alias-scrollbar-hover-l2",e.scrollbarHover),a("--dsw-radius-xs",e.radiusXs),a("--dsw-radius-sm",e.radiusSm),a("--dsw-radius-md",e.radiusMd),a("--dsw-radius-lg",e.radiusLg),a("--dsw-radius-xl",e.radiusXl),a("--dsw-radius-panel",e.radiusPanel),a("--dsw-font-family",e.fontText),a("--ds-font-family-code",e.fontCode),a("--dsw-font-family-brand",e.fontText)])}function y(e,a,t,r){return{id:e,colorScheme:a,nameKey:`style.${e}.name`,descriptionKey:`style.${e}.description`,preview:t,tokens:oe(r)}}var le=y("pixel","dark",["#081008","#8aff6b","#d8ffd0"],{bgBase:"#080d08",layer1:"#0e160e",layer2:"#142014",layer3:"#1b2b1b",overlay:"#0b120b",skeleton:"rgba(138, 255, 107, 0.06)",sidebarFill:"#0a110a",sidebarActive:"#162616",sidebarActiveAccent:"rgba(138, 255, 107, 0.16)",border1:"#1e321e",border2:"#2d4a2b",border3:"#3b6038",border4:"#4f7a49",textPrimary:"#d8ffd0",textSecondary:"#a7d59f",textTertiary:"#79a873",textCaption:"#5f865a",textDimmed:"#34502f",onColor:"#071007",accent:"#8aff6b",accentSoft:"#1d3a1a",accentContrast:"#071007",business:"#8aff6b",link:"#7ef0a0",hover:"rgba(138, 255, 107, 0.10)",active:"rgba(138, 255, 107, 0.18)",hoverSolid:"#162616",cardFill:"#0f1a0f",cardHover:"#152415",inputFill:"#0d170d",menuFill:"rgba(10, 17, 10, 0.92)",menuHeaderFill:"rgba(14, 24, 14, 0.96)",tipFill:"#132113",bubble:"#132613",bubbleHighlight:"#1d3b1c",codeBlock:"#081008",codeBanner:"#101b10",inlineCode:"#142414",tag:"#1a2e19",success:"#7dff9a",warn:"#ffd166",error:"#ff6b6b",done:"#c792ff",idle:"#4b6b47",scrollbar:"#2b4728",scrollbarHover:"#3f6539",tooltipBg:"#101b10",tooltipText:"#e2ffdc",toastBg:"#132113",toastText:"#e2ffdc",radiusXs:"0px",radiusSm:"0px",radiusMd:"0px",radiusLg:"0px",radiusXl:"0px",radiusPanel:"0px",fontText:'"DejaVu Sans Mono", "SFMono-Regular", "Cascadia Mono", "Courier New", ui-monospace, monospace',fontCode:'"DejaVu Sans Mono", "Cascadia Mono", "Courier New", ui-monospace, monospace',selection:"#8aff6b",selectionText:"#071007"}),de=y("neon","dark",["#07050e","#00e5ff","#ff3d9a"],{bgBase:"#07050e",layer1:"#100b1d",layer2:"#171026",layer3:"#201534",overlay:"#0b0816",skeleton:"rgba(255, 61, 154, 0.08)",sidebarFill:"#090613",sidebarActive:"#1a1230",sidebarActiveAccent:"rgba(0, 229, 255, 0.16)",border1:"rgba(0, 229, 255, 0.12)",border2:"rgba(0, 229, 255, 0.22)",border3:"rgba(0, 229, 255, 0.32)",border4:"rgba(0, 229, 255, 0.45)",textPrimary:"#f8f2ff",textSecondary:"#cbbcf0",textTertiary:"#9a86c4",textCaption:"#7a689c",textDimmed:"#41355c",onColor:"#06040b",accent:"#00e5ff",accentSoft:"#102b3a",accentContrast:"#041014",business:"#00e5ff",link:"#ff6ec7",hover:"rgba(0, 229, 255, 0.08)",active:"rgba(0, 229, 255, 0.15)",hoverSolid:"#19112b",cardFill:"#0d0a18",cardHover:"#151026",inputFill:"#0d0918",menuFill:"rgba(13, 9, 24, 0.88)",menuHeaderFill:"rgba(16, 11, 29, 0.95)",tipFill:"#171026",bubble:"rgba(255, 61, 154, 0.12)",bubbleHighlight:"rgba(0, 229, 255, 0.22)",codeBlock:"#0a0714",codeBanner:"#120d22",inlineCode:"#1a1230",tag:"#211536",success:"#3dffc8",warn:"#ffd166",error:"#ff5c8a",done:"#b47cff",idle:"#4a3a66",scrollbar:"#2e2344",scrollbarHover:"#4a3a6b",tooltipBg:"#171026",tooltipText:"#f8f2ff",toastBg:"#171026",toastText:"#f8f2ff",radiusXs:"2px",radiusSm:"6px",radiusMd:"10px",radiusLg:"16px",radiusXl:"22px",radiusPanel:"26px",fontText:'"Segoe UI", "PingFang SC", "Microsoft YaHei", "HarmonyOS Sans SC", system-ui, sans-serif',fontCode:'"JetBrains Mono", "SF Mono", "Fira Code", "Cascadia Code", Consolas, ui-monospace, monospace',selection:"#ff3d9a",selectionText:"#0a0612"}),ce=y("ink","light",["#f3ecdd","#9d3c2f","#2b241c"],{bgBase:"#f3ecdd",layer1:"#fbf7ed",layer2:"#f7f0e2",layer3:"#efe5d3",overlay:"#fbf7ed",skeleton:"rgba(94, 74, 48, 0.06)",sidebarFill:"#efe6d5",sidebarActive:"#e6dac4",sidebarActiveAccent:"rgba(157, 60, 47, 0.12)",border1:"#e2d7c3",border2:"#d3c5ac",border3:"#c2b296",border4:"#a9997d",textPrimary:"#2b241c",textSecondary:"#5c4f3f",textTertiary:"#82735e",textCaption:"#a08f78",textDimmed:"#c7b9a2",onColor:"#fbf7ed",accent:"#9d3c2f",accentSoft:"#f0ddcf",accentContrast:"#fbf7ed",business:"#8c4a2f",link:"#8a3f2a",hover:"rgba(94, 71, 44, 0.06)",active:"rgba(94, 71, 44, 0.12)",hoverSolid:"#eadfca",cardFill:"#fbf6ea",cardHover:"#f5edde",inputFill:"#fdf9f0",menuFill:"rgba(251, 247, 237, 0.92)",menuHeaderFill:"rgba(244, 236, 222, 0.96)",tipFill:"#efe5d3",bubble:"#efe2cd",bubbleHighlight:"#e2cfb2",codeBlock:"#f4ecdd",codeBanner:"#ebe0cc",inlineCode:"#efe5d3",tag:"#e6d8c0",success:"#4f6b46",warn:"#a9701c",error:"#a3342a",done:"#6b4d85",idle:"#b4a58e",scrollbar:"#cbbca4",scrollbarHover:"#b3a186",tooltipBg:"#3a3128",tooltipText:"#fbf7ed",toastBg:"#3a3128",toastText:"#fbf7ed",radiusXs:"1px",radiusSm:"2px",radiusMd:"4px",radiusLg:"6px",radiusXl:"8px",radiusPanel:"8px",fontText:'"Noto Serif SC", "Source Han Serif SC", "Songti SC", "STSong", "SimSun", Georgia, serif',fontCode:'"DejaVu Sans Mono", "Courier New", ui-monospace, monospace',selection:"#9d3c2f",selectionText:"#fbf7ed"}),be=y("glass","light",["#eef3ff","#5b7cfa","#ffffff"],{bgBase:"#eef3ff",layer1:"rgba(255, 255, 255, 0.66)",layer2:"rgba(255, 255, 255, 0.52)",layer3:"rgba(255, 255, 255, 0.78)",overlay:"rgba(250, 252, 255, 0.92)",skeleton:"rgba(90, 110, 160, 0.07)",sidebarFill:"rgba(255, 255, 255, 0.36)",sidebarActive:"rgba(255, 255, 255, 0.66)",sidebarActiveAccent:"rgba(91, 124, 250, 0.14)",border1:"rgba(90, 110, 160, 0.12)",border2:"rgba(90, 110, 160, 0.20)",border3:"rgba(90, 110, 160, 0.28)",border4:"rgba(90, 110, 160, 0.36)",textPrimary:"#1b2438",textSecondary:"#4f5b74",textTertiary:"#74809a",textCaption:"#929cb2",textDimmed:"#c2cada",onColor:"#ffffff",accent:"#5b7cfa",accentSoft:"rgba(91, 124, 250, 0.14)",accentContrast:"#ffffff",business:"#4a6df0",link:"#3d5ee0",hover:"rgba(91, 124, 250, 0.08)",active:"rgba(91, 124, 250, 0.14)",hoverSolid:"rgba(255, 255, 255, 0.72)",cardFill:"rgba(255, 255, 255, 0.55)",cardHover:"rgba(255, 255, 255, 0.72)",inputFill:"rgba(255, 255, 255, 0.66)",menuFill:"rgba(250, 252, 255, 0.78)",menuHeaderFill:"rgba(245, 248, 255, 0.90)",tipFill:"rgba(255, 255, 255, 0.66)",bubble:"rgba(91, 124, 250, 0.12)",bubbleHighlight:"rgba(91, 124, 250, 0.22)",codeBlock:"rgba(255, 255, 255, 0.55)",codeBanner:"rgba(255, 255, 255, 0.72)",inlineCode:"rgba(255, 255, 255, 0.65)",tag:"rgba(91, 124, 250, 0.10)",success:"#2f9e6b",warn:"#c98a1e",error:"#d24b5a",done:"#7a5af0",idle:"#b6c0d4",scrollbar:"rgba(91, 124, 250, 0.30)",scrollbarHover:"rgba(91, 124, 250, 0.45)",tooltipBg:"rgba(27, 36, 56, 0.92)",tooltipText:"#ffffff",toastBg:"rgba(27, 36, 56, 0.92)",toastText:"#ffffff",radiusXs:"6px",radiusSm:"10px",radiusMd:"14px",radiusLg:"20px",radiusXl:"26px",radiusPanel:"28px",fontText:'"Segoe UI", "PingFang SC", "Microsoft YaHei", "HarmonyOS Sans SC", system-ui, sans-serif',fontCode:'"JetBrains Mono", "SF Mono", "Cascadia Code", Consolas, ui-monospace, monospace',selection:"rgba(91, 124, 250, 0.28)",selectionText:"#1b2438"}),pe=y("moss","dark",["#0c130f","#c3e88d","#f0a868"],{bgBase:"#0c130f",layer1:"#121c16",layer2:"#18251d",layer3:"#1f2f24",overlay:"#0f1812",skeleton:"rgba(195, 232, 141, 0.06)",sidebarFill:"#0e1711",sidebarActive:"#1b2b1f",sidebarActiveAccent:"rgba(195, 232, 141, 0.14)",border1:"rgba(195, 232, 141, 0.10)",border2:"rgba(195, 232, 141, 0.18)",border3:"rgba(195, 232, 141, 0.26)",border4:"rgba(195, 232, 141, 0.36)",textPrimary:"#e9f2e4",textSecondary:"#b2c4ac",textTertiary:"#84977f",textCaption:"#687b64",textDimmed:"#3b4c3b",onColor:"#0b120d",accent:"#c3e88d",accentSoft:"#26351f",accentContrast:"#0b120d",business:"#c3e88d",link:"#f0a868",hover:"rgba(195, 232, 141, 0.08)",active:"rgba(195, 232, 141, 0.14)",hoverSolid:"#1a2a1e",cardFill:"#111c15",cardHover:"#18271d",inputFill:"#101a13",menuFill:"rgba(14, 23, 17, 0.90)",menuHeaderFill:"rgba(18, 28, 22, 0.95)",tipFill:"#19271d",bubble:"#1a2a1e",bubbleHighlight:"#243a28",codeBlock:"#0a120c",codeBanner:"#111d15",inlineCode:"#18261b",tag:"#1e2e21",success:"#8fd694",warn:"#f0c674",error:"#e06c75",done:"#c3a6ff",idle:"#4f6350",scrollbar:"#324a36",scrollbarHover:"#4a6a4e",tooltipBg:"#1a2a1e",tooltipText:"#e9f2e4",toastBg:"#1a2a1e",toastText:"#e9f2e4",radiusXs:"4px",radiusSm:"8px",radiusMd:"12px",radiusLg:"16px",radiusXl:"20px",radiusPanel:"22px",fontText:'"Optima", "Candara", "Noto Sans SC", "PingFang SC", "Microsoft YaHei", system-ui, sans-serif',fontCode:'"JetBrains Mono", "SF Mono", "Cascadia Code", Consolas, ui-monospace, monospace',selection:"#c3e88d",selectionText:"#0b120d"}),R=Object.freeze([le,de,ce,be,pe]),F=new Map(R.map(e=>[e.id,e]));function w(e){return typeof e=="string"&&ie.includes(e)}var I="dsh-skin-studio:skin",ge="dsh-skin-studio",_="data-dsh-skin";function me(e,a){try{return e?.getItem(a)??null}catch{return null}}function $(e,a,t){try{e?.setItem(a,t)}catch{}}function fe(e,a){try{e?.removeItem(a)}catch{}}function he(e,a){let t=e.getSnapshot();if(t.status==="ready"){let s=t.value?.skin;if(w(s))return s}let r=me(a,I);return w(r)?r:C}function B(e){let{form:a,theme:t}=e,r=e.storage===void 0?typeof localStorage>"u"?null:localStorage:e.storage,s=e.document===void 0?typeof document>"u"?null:document:e.document,n=he(a,r),b=null,m=!1,f=new Set,v=()=>{for(let o of Array.from(f))o()},k=()=>n==="native"?null:F.get(n)??null,S=()=>{if(s===null||m)return;let o=k();o===null&&n==="native"?s.documentElement.removeAttribute(_):s.documentElement.setAttribute(_,n);let p=o?.colorScheme??t.getTheme().active.colorScheme;s.documentElement.style.colorScheme=p,o!==null&&p==="dark"?s.body?.setAttribute("data-ds-dark-theme",""):o!==null&&s.body?.removeAttribute("data-ds-dark-theme")},h=()=>{if(m)return;let o=k();try{b?.(),b=o===null?null:t.overrideTokens(ge,o.tokens)}catch{b=null}S()},l=()=>{let o=a.getSnapshot();if(o.status!=="ready")return;let p=o.value?.skin;!w(p)||p===n||(n=p,$(r,I,p),h(),v())},u=a.subscribe(l);return h(),{getSnapshot:()=>n,subscribe(o){return f.add(o),()=>{f.delete(o)}},setSkin(o){if(w(o)){if(o===n){h();return}n=o,$(r,I,o),h(),v(),a.getSnapshot().status!=="unavailable"&&a.set("skin",o).catch(()=>{})}},apply:h,reassertDom:S,dispose(){m||(m=!0,u(),f.clear(),b?.(),b=null,s!==null&&(s.documentElement.removeAttribute(_),s.documentElement.style.colorScheme=t.getTheme().active.colorScheme,t.getTheme().active.colorScheme==="dark"?s.body?.setAttribute("data-ds-dark-theme",""):s.body?.removeAttribute("data-ds-dark-theme")),fe(r,I))}}}var H={"trigger.label":"\u89C6\u89C9\u98CE\u683C","trigger.open":"\u5207\u6362\u89C6\u89C9\u98CE\u683C","trigger.current":"\u5F53\u524D\uFF1A{name}","panel.title":"\u89C6\u89C9\u98CE\u683C","panel.subtitle":"\u4E94\u5957\u76AE\u80A4\uFF0C\u8986\u76D6\u914D\u8272\u3001\u5B57\u4F53\u3001\u5706\u89D2\u4E0E\u8D28\u611F\u3002","panel.close":"\u5173\u95ED","panel.current":"\u5F53\u524D\u98CE\u683C","panel.nativeGroup":"\u539F\u751F\u5916\u89C2","panel.customGroup":"\u76AE\u80A4","panel.selected":"\u4F7F\u7528\u4E2D","panel.reset":"\u6062\u590D\u539F\u751F\u5916\u89C2","panel.resetHint":"\u56DE\u5230 DeepSeek Harness \u7684\u9ED8\u8BA4\u914D\u8272\u4E0E\u8D28\u611F\u3002","panel.note":"\u9009\u62E9\u8DDF\u968F\u5F53\u524D profile \u4FDD\u5B58\uFF1B\u6BCF\u5957\u76AE\u80A4\u81EA\u5E26\u660E\u6697\u3002","panel.esc":"Esc \u5173\u95ED","style.native.name":"\u539F\u751F","style.native.description":"DeepSeek Harness \u9ED8\u8BA4\u5916\u89C2\uFF0C\u8DDF\u968F\u6D45\u8272 / \u6DF1\u8272 / \u7CFB\u7EDF\u8BBE\u7F6E\u3002","style.pixel.name":"\u50CF\u7D20\u7EC8\u7AEF","style.pixel.description":"\u7EFF\u78F7\u5149 CRT\u3001\u7B49\u5BBD\u5B57\u4F53\u3001\u786C\u8FB9\u6846\u4E0E\u626B\u63CF\u7EBF\u3002","style.neon.name":"\u9713\u8679\u591C","style.neon.description":"\u9752\u8272\u4E0E\u6D0B\u7EA2\u3001\u6697\u7D2B\u5E95\u8272\u548C\u53D1\u5149\u8FB9\u7F18\u3002","style.ink.name":"\u7EB8\u58A8","style.ink.description":"\u7C73\u8272\u5BA3\u7EB8\u3001\u6731\u7802\u70B9\u7F00\u4E0E\u5B8B\u4F53\u754C\u9762\u3002","style.glass.name":"\u96FE\u9762\u73BB\u7483","style.glass.description":"\u51B7\u8C03\u6668\u96FE\u3001\u534A\u900F\u660E\u8868\u9762\u4E0E\u80CC\u666F\u6A21\u7CCA\u3002","style.moss.name":"\u82D4\u539F","style.moss.description":"\u6DF1\u6797\u7EFF\u3001\u82D4\u85D3\u9EC4\u7EFF\u4E0E\u6E29\u6696\u7425\u73C0\u3002"},M={"trigger.label":"Visual style","trigger.open":"Switch visual style","trigger.current":"Current: {name}","panel.title":"Visual style","panel.subtitle":"Five skins that repaint colour, type, corners and texture across the interface.","panel.close":"Close","panel.current":"Current style","panel.nativeGroup":"Native","panel.customGroup":"Skins","panel.selected":"Active","panel.reset":"Restore native appearance","panel.resetHint":"Return to the default DeepSeek Harness palette and texture.","panel.note":"Saved with this profile; each skin carries its own light or dark scheme.","panel.esc":"Esc to close","style.native.name":"Native","style.native.description":"The shipped DeepSeek Harness look, following light / dark / system.","style.pixel.name":"Pixel terminal","style.pixel.description":"Phosphor-green CRT, monospace type, hard borders and scanlines.","style.neon.name":"Neon night","style.neon.description":"Cyan and magenta, deep violet ground and glowing edges.","style.ink.name":"Paper ink","style.ink.description":"Rice-paper beige, cinnabar accents and a serif interface.","style.glass.name":"Frosted glass","style.glass.description":"Cool morning mist, translucent surfaces and background blur.","style.moss.name":"Moss","style.moss.description":"Deep forest green, chartreuse moss and warm amber."};var D="data-dsh-skin-studio",z=`
/*
 * flex: none keeps the entry from being squeezed when another footer plugin
 * occupies the same row. The wide state takes the row's full width and the
 * same 4px side bleed the Settings row uses, so both glyphs share one column.
 */
.dsk-entry {
  display: flex;
  align-items: center;
  flex: none;
  min-width: 0;
}
.dsk-entry[data-wide='wide'] {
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

/* \u2500\u2500 the trigger \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */

.dsk-trigger {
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
.dsk-trigger:hover {
  background: var(--dsw-alias-interactive-bg-hover, rgb(0 0 0 / 5%));
  color: var(--dsw-alias-label-primary, #0f1115);
}
.dsk-trigger[aria-expanded='true'] {
  background: var(--dsw-alias-interactive-bg-active, rgb(0 0 0 / 8%));
  color: var(--dsw-alias-label-primary, #0f1115);
}
.dsk-trigger:focus-visible {
  outline: 2px solid var(--dsw-alias-brand-primary, #4d6bfe);
  outline-offset: 1px;
}
.dsk-trigger[data-wide='wide'] {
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
.dsk-trigger-label {
  min-width: 0;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}
/* A small active-skin mark: a dot in the rail, a trailing bar in the wide row. */
.dsk-trigger-dot {
  flex: none;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--dsw-alias-brand-primary, #4d6bfe);
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--dsw-alias-brand-primary, #4d6bfe) 18%, transparent);
}
.dsk-trigger[data-wide='wide'] .dsk-trigger-dot {
  position: absolute;
  right: 10px;
  top: 50%;
  width: 14px;
  height: 3px;
  border-radius: 999px;
  transform: translateY(-50%);
  box-shadow: none;
}

/* \u2500\u2500 the picker \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */

.dsk-panel {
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
.dsk-panel-head {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  padding: 14px 12px 10px 14px;
  border-bottom: 1px solid var(--dsw-alias-border-l1, rgb(0 0 0 / 8%));
}
.dsk-panel-heading {
  display: flex;
  flex-direction: column;
  gap: 3px;
  min-width: 0;
  flex: 1 1 auto;
}
.dsk-panel-title {
  color: var(--dsw-alias-label-primary, #0f1115);
  font-size: 15px;
  font-weight: 600;
  line-height: 22px;
}
.dsk-panel-subtitle {
  color: var(--dsw-alias-label-tertiary, #81858c);
  font-size: 12px;
  line-height: 18px;
}
.dsk-icon-button {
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
.dsk-icon-button:hover {
  background: var(--dsw-alias-interactive-bg-hover, rgb(0 0 0 / 5%));
  color: var(--dsw-alias-label-primary, #0f1115);
}
.dsk-icon-button:focus-visible,
.dsk-option:focus-visible,
.dsk-reset:focus-visible {
  outline: 2px solid var(--dsw-alias-brand-primary, #4d6bfe);
  outline-offset: 1px;
}

.dsk-panel-body {
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  padding: 4px 8px 6px;
}
.dsk-group-label {
  padding: 7px 6px 4px;
  color: var(--dsw-alias-label-tertiary, #81858c);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: .08em;
  text-transform: uppercase;
}
.dsk-group-label-spaced { padding-top: 10px; }

.dsk-option {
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
.dsk-option:hover {
  background: var(--dsw-alias-interactive-bg-hover, rgb(0 0 0 / 5%));
}
.dsk-option[data-selected='true'] {
  border-color: var(--dsw-alias-brand-primary, #4d6bfe);
  background: color-mix(in srgb, var(--dsw-alias-brand-primary, #4d6bfe) 8%, transparent);
}
.dsk-swatch {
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
.dsk-swatch-bar {
  position: absolute;
  left: 0;
  right: 0;
  top: 0;
  height: 11px;
  opacity: .9;
}
.dsk-swatch-dot {
  position: absolute;
  right: 7px;
  bottom: 7px;
  width: 9px;
  height: 9px;
  border-radius: 50%;
  box-shadow: 0 0 0 1px rgb(0 0 0 / 18%);
}
.dsk-option-copy {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
  flex: 1 1 auto;
}
.dsk-option-name {
  color: var(--dsw-alias-label-primary, #0f1115);
  font-size: 13.5px;
  font-weight: 600;
  line-height: 19px;
}
.dsk-option-description {
  color: var(--dsw-alias-label-tertiary, #81858c);
  font-size: 11.5px;
  line-height: 16px;
}
.dsk-option-mark {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 18px;
  color: var(--dsw-alias-brand-primary, #4d6bfe);
}
.dsk-visually-hidden {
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

.dsk-panel-foot {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 8px 12px 10px;
  border-top: 1px solid var(--dsw-alias-border-l1, rgb(0 0 0 / 8%));
  background: color-mix(in srgb, var(--dsw-alias-bg-layer-2, #f5f5f6) 45%, transparent);
}
.dsk-reset {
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
.dsk-reset:hover { color: var(--dsw-alias-label-primary, #0f1115); }
.dsk-reset[data-active='true'] { color: var(--dsw-alias-label-tertiary, #81858c); }
.dsk-panel-note {
  color: var(--dsw-alias-label-caption, #a3a7ad);
  font-size: 11px;
  line-height: 16px;
}
.dsk-panel-esc {
  position: absolute;
  right: 14px;
  bottom: 12px;
  color: var(--dsw-alias-label-caption, #a3a7ad);
  font-size: 10px;
  line-height: 14px;
}

/* On a phone the panel should feel like a sheet, not a clipped popover. */
@media (max-width: 520px) {
  .dsk-panel {
    width: calc(100vw - 16px);
    max-height: min(76vh, 620px);
    border-radius: 14px;
  }
  .dsk-panel-esc {
    display: none;
  }
}

/* \u2500\u2500 shared skin layer \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */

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

/* \u2500\u2500 pixel terminal \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */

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

/* \u2500\u2500 neon night \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */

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

/* \u2500\u2500 paper ink \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */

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

/* \u2500\u2500 frosted glass \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */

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

/* \u2500\u2500 moss \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */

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
`;var c=require("react"),U=require("react-dom"),Y=require("@deepseek-ai/dsh-client-ui-primitives");var d=require("react/jsx-runtime");function X({size:e,children:a,viewBox:t="0 0 24 24"}){return(0,d.jsx)("svg",{width:e,height:e,viewBox:t,fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",focusable:"false",children:a})}function L({size:e=18}){return(0,d.jsxs)(X,{size:e,children:[(0,d.jsx)("path",{d:"M12 3a9 9 0 1 0 0 18h1.4a1.7 1.7 0 0 0 1.2-2.9 1.7 1.7 0 0 1 1.2-2.9H18a3 3 0 0 0 3-3A9 9 0 0 0 12 3Z"}),(0,d.jsx)("circle",{cx:"7.4",cy:"11.2",r:"1.15",fill:"currentColor",stroke:"none"}),(0,d.jsx)("circle",{cx:"10",cy:"7.4",r:"1.15",fill:"currentColor",stroke:"none"}),(0,d.jsx)("circle",{cx:"14.4",cy:"7.5",r:"1.15",fill:"currentColor",stroke:"none"}),(0,d.jsx)("circle",{cx:"17",cy:"11",r:"1.15",fill:"currentColor",stroke:"none"})]})}function K({size:e=16}){return(0,d.jsx)(X,{size:e,children:(0,d.jsx)("path",{d:"m5 12.5 4.2 4.2L19 6.8"})})}function O({size:e=16}){return(0,d.jsx)(X,{size:e,children:(0,d.jsx)("path",{d:"M6 6l12 12M18 6 6 18"})})}var i=require("react/jsx-runtime"),ue=["#ffffff","#f1f3f6","#4d6bfe"];function G({id:e,name:a,description:t,preview:r,selected:s,onSelect:n,t:b}){return(0,i.jsxs)("button",{type:"button",className:"dsk-option","data-selected":s?"true":void 0,"aria-pressed":s,onClick:n,children:[(0,i.jsxs)("span",{className:"dsk-swatch",style:{background:r[0]},"aria-hidden":"true",children:[(0,i.jsx)("span",{className:"dsk-swatch-bar",style:{background:r[1]}}),(0,i.jsx)("span",{className:"dsk-swatch-dot",style:{background:r[2]}})]}),(0,i.jsxs)("span",{className:"dsk-option-copy",children:[(0,i.jsx)("span",{className:"dsk-option-name",children:a}),(0,i.jsx)("span",{className:"dsk-option-description",children:t})]}),(0,i.jsx)("span",{className:"dsk-option-mark","aria-hidden":"true",children:s?(0,i.jsx)(K,{size:16}):null}),s?(0,i.jsx)("span",{className:"dsk-visually-hidden",children:b("panel.selected")}):null]})}function j({store:e,current:a,t,onClose:r}){let s=a===C;return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)("div",{className:"dsk-panel-head",children:[(0,i.jsxs)("div",{className:"dsk-panel-heading",children:[(0,i.jsx)("span",{className:"dsk-panel-title",children:t("panel.title")}),(0,i.jsx)("span",{className:"dsk-panel-subtitle",children:t("panel.subtitle")})]}),(0,i.jsx)("button",{type:"button",className:"dsk-icon-button",onClick:r,"aria-label":t("panel.close"),title:t("panel.close"),children:(0,i.jsx)(O,{size:16})})]}),(0,i.jsxs)("div",{className:"dsk-panel-body",children:[(0,i.jsx)("div",{className:"dsk-group-label",children:t("panel.nativeGroup")}),(0,i.jsx)(G,{id:"native",name:t("style.native.name"),description:t("style.native.description"),preview:ue,selected:s,onSelect:()=>{e.setSkin("native")},t}),(0,i.jsx)("div",{className:"dsk-group-label dsk-group-label-spaced",children:t("panel.customGroup")}),R.map(n=>(0,i.jsx)(G,{id:n.id,name:t(n.nameKey),description:t(n.descriptionKey),preview:n.preview,selected:a===n.id,onSelect:()=>{e.setSkin(n.id)},t},n.id))]}),(0,i.jsxs)("div",{className:"dsk-panel-foot",children:[(0,i.jsx)("button",{type:"button",className:"dsk-reset","data-active":s?"true":void 0,onClick:()=>{e.setSkin("native")},children:t("panel.reset")}),(0,i.jsx)("span",{className:"dsk-panel-note",children:t("panel.note")}),(0,i.jsx)("span",{className:"dsk-panel-esc","aria-hidden":"true",children:t("panel.esc")})]})]})}var g=require("react/jsx-runtime");function xe(e,a){if(e==="native")return a("style.native.name");let t=F.get(e);return a(t===void 0?"style.native.name":t.nameKey)}function V({store:e,t:a,wide:t}){let r=(0,c.useSyncExternalStore)(e.subscribe,e.getSnapshot,e.getSnapshot),[s,n]=(0,c.useState)(!1),b=(0,c.useRef)(null),m=(0,c.useRef)(null),f=(0,c.useRef)(null),[v,k]=(0,c.useState)(null);(0,Y.useDismissOnOutsidePointer)(b,s,n,f),(0,c.useLayoutEffect)(()=>{if(!s){k(null);return}let l=()=>{let o=m.current,p=f.current;if(o===null)return;let E=o.getBoundingClientRect(),J=p?.offsetWidth??352,N=p?.offsetHeight??0,x=8,q=Math.min(Math.max(E.left,x),Math.max(x,window.innerWidth-J-x)),A=E.top-N-8,Z=A>=x?A:Math.min(E.bottom+8,Math.max(x,window.innerHeight-N-x));k({left:q,top:Z,visibility:"visible"})};l();let u=window.requestAnimationFrame(l);return window.addEventListener("resize",l),window.addEventListener("scroll",l,!0),()=>{window.cancelAnimationFrame(u),window.removeEventListener("resize",l),window.removeEventListener("scroll",l,!0)}},[s,r]),(0,c.useEffect)(()=>{if(!s)return;let l=u=>{u.key==="Escape"&&(u.preventDefault(),u.stopPropagation(),n(!1),m.current?.focus())};return window.addEventListener("keydown",l,!0),()=>{window.removeEventListener("keydown",l,!0)}},[s,r]);let S=xe(r,a),h=`${a("trigger.open")} \xB7 ${S}`;return(0,g.jsxs)("div",{className:"dsk-entry","data-wide":t?"wide":void 0,ref:b,children:[(0,g.jsxs)("button",{ref:m,type:"button",className:"dsk-trigger","data-wide":t?"wide":void 0,"data-skin":r==="native"?void 0:r,"aria-label":a("trigger.open"),"aria-haspopup":"dialog","aria-expanded":s,title:h,onClick:()=>{n(l=>!l)},children:[(0,g.jsx)(L,{size:t?16:18}),t?(0,g.jsx)("span",{className:"dsk-trigger-label",children:a("trigger.label")}):null,r==="native"?null:(0,g.jsx)("span",{className:"dsk-trigger-dot","aria-hidden":"true"})]}),s?(0,U.createPortal)((0,g.jsx)("div",{ref:f,className:"dsk-panel","data-dsh-skin-studio-panel":"",style:{...v??{visibility:"hidden"}},role:"dialog","aria-label":a("panel.title"),children:(0,g.jsx)(j,{store:e,current:r,t:a,onClose:()=>{n(!1)}})}),document.body):null]})}var ke="dsh-skin-studio",W="skins",ye=["slots","locale","theme","configForms"];function we(e){let a=document.createElement("style");a.setAttribute(D,""),a.textContent=z,document.head.appendChild(a),e.effect(()=>()=>{a.remove()},"dsh-skin-studio: stylesheet"),e.effect(()=>{try{return e.locale.register(W,{zh:H,en:M})}catch{return()=>{}}},"dsh-skin-studio: dictionaries");let t=e.configForms.get(T),r=B({form:t,theme:e.theme});e.effect(()=>()=>{r.dispose()},"dsh-skin-studio: store"),e.effect(()=>e.on("theme/change",()=>{r.reassertDom()}),"dsh-skin-studio: theme listener"),e.slots.inject("sidebar.footer.action",()=>{try{return e.slots.register({name:"sidebar.footer.action",id:T,order:5,locale:W,inject:()=>({store:r})},V)}catch{return()=>{}}})}
    return module.exports;
  },
});
