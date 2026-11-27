# dsh-skin-studio

DeepSeek Harness Web 界面的视觉风格工坊。左侧边栏底部新增一个调色板入口，点开后可在五套覆盖整个界面的皮肤之间切换：

- **像素终端**（pixel）
- **霓虹夜**（neon）
- **纸墨**（ink）
- **雾面玻璃**（glass）
- **苔原**（moss）

外加一键恢复原生外观。选择保存在插件自己的 settings 命名空间里，刷新后仍然生效，并跟随 profile 在不同浏览器、不同设备间同步。

## 特性

- **侧边栏入口。** 注册在 `sidebar.footer.action`，展开时是「视觉风格」整行按钮，收起为 36px 调色板图标；点开后浮层出现在按钮上方。
- **五套真正不同的皮肤。**
  - **像素终端**：深色绿磷光 CRT、等宽字体、直角、硬阴影、轻微扫描线。
  - **霓虹夜**：暗紫近黑底、青色/洋红点缀、发光描边、较大圆角。
  - **纸墨**：米色宣纸、朱砂点缀、宋体界面、印刷式错位阴影。
  - **雾面玻璃**：冷调渐变、半透明白面、高饱和背景模糊。
  - **苔原**：深林绿、苔藓黄绿、温暖琥珀、柔和圆角。
- **覆盖整个界面。** 每套皮肤同时替换 shell、聊天、输入框、菜单、浮层、滚动条、代码块和设置页使用的 alias token，再补上 token 表达不了的字体、纹理和几何形状。
- **不改动原生外观设置。** 采用主题服务的 token override layer，而不是注册自定义主题或修改用户的浅色/深色/系统偏好；选择「原生」时移除该层，恢复主题 presenter 自己的外观。
- **即时切换。** 不需要刷新，也不重挂插件。
- **键鼠可用。** Enter/Space 选择；点击外部或 Esc 关闭；入口 tooltip 带当前皮肤名。

## 安装

### 从 GitHub 安装

```sh
dsh plugin --profile web add github:zhang24xiao/dsh-skin-studio
```

刷新 Web GUI，侧边栏底部（账号行上方）会出现「视觉风格」入口。仓库已提交构建后的 `lib/` 与 `client/`，因此 GitHub 安装不需要构建授权，也不需要加 `allowBuilds`。

### 从本地 checkout 安装

```sh
cd dsh-skin-studio
npm install
npm run build
dsh plugin --profile web add /absolute/path/to/dsh-skin-studio
```

### 发布到 npm 后

```sh
dsh plugin --profile web add dsh-skin-studio
```

## 从 GitHub 更新

把最新 commit 拉进 profile：

```sh
dsh plugin --profile web update dsh-skin-studio
```

运行中的服务端如果发现 client bundle 文件变化，刷新页面即可；如果仍在提供旧 bundle，重启 `dsh web`。注意：只执行 `add` **不会**移动已有的 git 依赖，它会复用 lockfile 里的 commit；更新请用 `update`。

如果 `update` 提示没有可更新内容，先移除再重新添加：

```sh
dsh plugin --profile web remove dsh-skin-studio
dsh plugin --profile web add github:zhang24xiao/dsh-skin-studio
```

发布新版本时，先改 `version`，运行 `npm run check`（会重新构建两侧产物），再把 `src/`、`lib/`、`client/`、`package.json` 和 `package-lock.json` 一起提交。

## 使用

1. 点击左侧边栏底部的调色板按钮。
2. 选择一套皮肤。整个界面立即变化；浮层保持打开，方便连续对比。
3. 选择「恢复原生外观」或 Native 行，回到 DeepSeek Harness 默认外观。

当前皮肤在侧边栏入口上有强调色小条，在浮层中有勾选标记。

## 实现说明

- **调色板：** `src/shared/skins.ts` 用 `{ light, dark }` 形式保存五套 token 对，投影到主题服务的 `overrideTokens` 层。每次切换替换整层，卸载时精确移除。
- **明暗：** 皮肤固定明暗（像素/霓虹/苔原为深色，纸墨/玻璃为浅色）。store 在每次主题重绘后重新声明皮肤的 `color-scheme`，深色皮肤同时补回 `body[data-ds-dark-theme]`；用户的原生偏好不会被写入。
- **纹理与几何：** 一张注入样式表通过 `html[data-dsh-skin="…"]` 添加扫描线、纸纹、模糊、发光、圆角和少数 shell 内写死的表面形状。插件卸载时整张表移除。
- **持久化：** `dsh-skin-studio` 命名空间里只有一个 volatile 字段 `skin`。localStorage 启动缓存让上次选择在宿主设置回来之前先绘制；宿主值到达后以宿主为准。
- **没有宿主路由，也没有密钥。** host 半侧只导出 settings schema。

## 包信息

| 项 | 值 |
|---|---|
| 包名 / 插件名 | `dsh-skin-studio` |
| settings 命名空间 | `dsh-skin-studio`（字段：`skin`） |
| 浏览器插槽 | `sidebar.footer.action` |
| 产物 | `lib/index.js`（host）、`client/client.js`（browser） |
| DSH | `>=0.2.3-alpha.2` |

## 开发

```sh
npm install
npm run typecheck
npm run test        # 构建两侧、打包测试内部模块、运行 node --test
npm run check       # typecheck + test
```

开发时的真机验证不在 npm test 里：用 headless Chromium 连接运行中的 DSH Web profile，逐套应用五套皮肤，检查 body/sidebar/composer 的计算值，再切到手机视口、打开抽屉、收起侧栏为 rail，并确认刷新后选择仍生效。

## 已知限制

- **皮肤固定明暗。** 像素、霓虹、苔原为深色，纸墨、玻璃为浅色。设置里的浅色/深色/系统仍会正常保存，但皮肤激活期间由皮肤自己的明暗覆盖。
- **玻璃依赖 `backdrop-filter`。** 很旧的浏览器或没有 GPU 的环境可能只显示半透明色块而没有模糊；配色不受影响。
- **仅 Web profile。** 浏览器半侧声明为 `platform: "web"`，终端等非 Web 组合不会出现界面。
- **没有把配置放进官方「插件」设置页。** 这里刻意只做一个字段和一个侧边栏入口；若需要设置卡片，可增加一个以包名为 key 的 `plugins.bundle.config` 注册。
- **不支持用户自定义皮肤。** 五套调色板编译在代码里，新增一套需要在 `src/shared/skins.ts` 中增加 `SkinDefinition`。

## License

MIT。
