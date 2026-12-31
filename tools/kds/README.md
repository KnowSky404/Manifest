# KDS · Design handbook / 设计手册

[Color library / 配色库](https://kds.knowsky404.com/) · [Case study / 设计案例](https://kds.knowsky404.com/#cases) · [Guidelines / 规范](https://kds.knowsky404.com/#guide) · [Surveys / 测评](https://kds.knowsky404.com/#tests)

## Handbook navigation / 手册导航

Switch between [English](https://kds.knowsky404.com/?lang=en) and [简体中文](https://kds.knowsky404.com/?lang=zh) in the header. Explicit links override the saved choice for that visit. The switch saves the preference in `kds-language` when available. Favorites and theme are shared. The seven survey forms remain in Chinese. Keep palette copy in [english.js](english.js) aligned with the shared catalog. The Worker serves SVG and ICO icons for all pages.

页头切换中英文，默认中文。链接中的 `?lang=en` 或 `?lang=zh` 优先于本机偏好，手动切换时记住选择。两种语言共用收藏与外观设置。测评目录提供英文，七轮问卷正文保留中文。所有页面共用 SVG 和 ICO 页签图标。

The handbook follows [ziteng.li](https://ziteng.li/) with centered text navigation, a monochrome canvas and hairline dividers. Narrow screens keep the menu in a second header row. The handbook applies the [KDS content site style](../../docs/DESIGN_SYSTEM.md). Search, favorites and export reuse tool interactions within that navigation. The tool application style still governs workspaces. Survey answers stay unchanged. Press / or Ctrl/Command + K on the gallery to search names, products and HEX values. Open a palette in the centered dialog and use Esc or Back to return. A direct URL can be closed with Esc or the close button. The guide version comes from the bundled KDS standard.

手册参考 [ziteng.li](https://ziteng.li/) 的黑白底色、细线分区和顶部文字菜单，窄屏将菜单移至页头第二行。手册采用 [KDS 内容型网站风格](../../docs/DESIGN_SYSTEM.zh-CN.md)，搜索、收藏和导出在原导航下复用工具交互。工作区沿用工具型应用风格，保留已有测评结果。在配色库按 / 或 Ctrl/Command + K 打开独立搜索浮窗。详情支持 Esc 关闭与浏览器返回。收藏和外观沿用旧存储键。存储受限时可重试，当前页面仍可使用。

## Color library / 配色库

Browse by color. Select a swatch to copy its HEX value or open a name for role values, application examples and product usage. Favorites are local to the browser. Existing picks seed the new collection. The five-step ramps are for exploration. Use light and dark semantic roles for UI components.

从配色进入详情。点击色块复制 HEX，点击名称查看明暗语义色、预览与采用情况。收藏保存在当前浏览器，首次读取兼容旧选择。五级色阶供搭配，组件使用语义色。参见 [Web 规范](../../docs/WEB_DESIGN.zh-CN.md) · [Web guidelines](../../docs/WEB_DESIGN.md)。

| Palette / 配色 | Usage / 采用范围 | Reference / 行业参考 |
| --- | --- | --- |
| [Forest Green · 森林绿](https://kds.knowsky404.com/#forest) | [Pinora Windows](https://github.com/KnowSky404/Pinora/blob/main/apps/windows/src/Pinora.App/App.xaml) · light brushes / 浅色画笔 | [Lightroom](https://helpx.adobe.com/lightroom/desktop/introduction/customize-lightroom-workspace.html) |
| [Iris Violet · 声律紫](https://kds.knowsky404.com/#iris) | [PitchLab Web](https://github.com/KnowSky404/PitchLab/blob/main/src/styles/app.css) · themes / 明暗主题 | [Ableton Live](https://www.ableton.com/en/manual/first-steps/) |
| [Mist Gray · 雾石灰](https://kds.knowsky404.com/#mist) | [FlareMail Web](https://github.com/KnowSky404/FlareMail/blob/main/src/app.css) · reading and actions / 阅读与操作 | [Outlook](https://support.microsoft.com/en-gb/outlook/mail/dark-mode-in-outlook) |
| [Paper White · 纸白](https://kds.knowsky404.com/#paper) | [ziteng.li](https://ziteng.li/) · blog themes / 博客明暗主题 | [Navigation and layout / 导航与排版](https://kds.knowsky404.com/#cases) |
| [Jade Teal · 松石青](https://kds.knowsky404.com/#jade) | [SingDeck](https://kds.knowsky404.com/#case-jade) | Dashboard · 监控工作区 |
| [Indigo Violet · 靛蓝紫](https://kds.knowsky404.com/#indigo) | [PureTools](https://kds.knowsky404.com/#case-indigo) | Directory and editors · 目录与编辑器 |
| [Ledger Slate · 云笺蓝](https://kds.knowsky404.com/#ledger) | [GistLedger](https://kds.knowsky404.com/#case-ledger) | Records · 个人数据管理 |

### KDS 1.6.0 · Cases / 设计案例

Library 0.4.0 contains 13 families and seven product cases. Use the original screenshot for layout and the independent light/dark sample for palette comparison. Source links in the three new profiles pin the reviewed revision. CSS and JSON expose extra roles under the same palette ID. Check text separately from series colors. Legacy endpoints and persisted survey order remain unchanged.

配色库 0.4.0 收录 13 套配色和 7 个产品案例。产品截图展示实际布局，明暗示意用于独立比较配色。三个新案例在配色数据中记录来源提交。CSS 和 JSON 同步提供扩展角色。图表色与文字色分别验收。旧接口和测评选项顺序保持不变。

- [SingDeck](https://github.com/KnowSky404/SingDeck/blob/781dce66aaef6eea1c166a273a60567e3d6b34a2/docs/screenshots/overview-en.png) · Monitor / 监控。Light selection adapted for contrast. 浅色选中底按对比度调整。
- [PureTools](https://github.com/KnowSky404/PureTools/blob/4a1f0a18e6227883f43bc4a35f6096caa9fa3dcb/src/routes/+page.svelte) · [Directory](https://puretools.knowsky.info/) and [JSON](https://puretools.knowsky.info/json) screenshots / 目录和 JSON 截图。Tailwind roles adapted to sRGB / 按语义映射为 sRGB。
- [GistLedger](https://github.com/KnowSky404/gist-ledger/blob/ca2238b46e2ca0648417038082d6c5864dfbfb06/docs/StatisticsView.PNG) · Statistics / 统计。Series colors preserved, text paired separately / 保留趋势线原色，金额文字独立配色。

Other screenshot sources / 其余截图来源 · [Pinora](https://github.com/KnowSky404/Pinora/blob/f301436be782e2ec3d144fd2efaacf2a3a1ee829/docs/images/capture-annotation.png) · [FlareMail](https://github.com/KnowSky404/FlareMail/blob/6f95bb4a4463672357a69ec7386ad471d12b5964/docs/images/reader-desktop.png) · [PitchLab](https://pitchlab.knowsky404.com/) · [ziteng.li](https://ziteng.li/). Serve reviewed WebP snapshots locally. 站内只展示已检查的本地 WebP 快照。

Paper White uses the blog’s theme colors. Its border blends the translucent rule over the canvas. Action and selection pairings are KDS adaptations. The new palette is available in the library only, preserving the original survey order and legacy exports.

纸白采用博客明暗主题色，边线按背景合成，操作与选中色由 KDS 组合。新增配色仅进入配色库，保留原测评顺序和旧版导出。

Six candidates have no recorded adoption. Preview scenes do not imply usage. The site does not update product themes.

六套备选暂无采用记录。界面预览独立于采用记录，网站不会修改产品主题。

The Pinora dark variant and PitchLab button foregrounds are KDS proposals. A reference describes a design decision, not a claim that the cited application uses these exact colors. The [KDS standard](../../docs/DESIGN_SYSTEM.md) remains authoritative.

Pinora 深色和 PitchLab 按钮前景由 KDS 补配。行业案例只提供设计思路。配色试验不覆盖[通用规范](../../docs/DESIGN_SYSTEM.zh-CN.md)。

## Reuse / 复用

Legacy product hashes, `/palettes.json` and `/palettes/{id}.{css,json}` remain available. New integrations use the library endpoints below.

旧产品链接和导出继续兼容，新接入使用下方配色库接口。

[palettes.js](palettes.js) owns role values and the catalog version. The Worker serves [all palettes](https://kds.knowsky404.com/library.json) and individual exports such as [graphite.json](https://kds.knowsky404.com/library/graphite.json) and [graphite.css](https://kds.knowsky404.com/library/graphite.css). Save reviewed exports locally and record the Manifest commit, catalog version and palette ID. Avoid a live dependency on this site.

在审阅过的提交上导出两种主题，保留版本与配色 ID。按角色映射到本地样式、Swift 颜色资产或 XAML 资源。导出 CSS 后按以下方式使用，浅色移除 data-theme 即可。

```html
<section data-kds="graphite" data-theme="dark">
  <button style="background:var(--kds-primary);color:var(--kds-on-primary)">Apply</button>
</section>
```

Run `node --test palettes.test.mjs` with Node.js 24. The tests cover six opaque text pairs in each mode using [WCAG contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum). Test images, translucent controls, focus and non-color cues on target platforms separately.

每次修改色值同步调整目录版本并运行测试。每套每种主题校验六组纯色文字对比度。玻璃、图片、焦点和非颜色提示仍需实际验收。

## Surveys / 偏好测评

[Round 1 / 第一轮](https://kds.knowsky404.com/round-1) · [Round 2 / 第二轮](https://kds.knowsky404.com/round-2) · [Round 3 / 第三轮](https://kds.knowsky404.com/round-3)

Round 1 has eight comparisons. Round 2 has nine, covering icon-only navigation, materials, grouping, feedback and transitions. Glass and tablet views are browser simulations. Choose A/B/C, skip (-) or mark no preference (X). Review the combined preview and copy the results. B is a visual fallback for unanswered items only. This tool collects design input. It does not change project standards.

第一轮包含八组基础偏好。第二轮包含九组导航与交互对比，玻璃材质和平板布局均为网页模拟。两轮均支持 A/B/C、跳过（-）和无偏好（X）。点击“看组合”后复制结果。未选和无偏好只在预览时用 B 占位。结果供评审，尚未写入项目规范。

Round 3 compares seven interaction patterns in a simulated mailbox. Switching variants resets the scenario. Only confirming a preference, skipping or marking no preference advances the survey. No real mailbox is connected. Open the summary to revisit decisions and copy the report.

第三轮用模拟邮箱比较七组交互方案。切换方案会重置场景，试用后单独确认选择。可从汇总页返回修改并复制结果。所有操作仅影响模拟数据。

[Round 4 / 第四轮](https://kds.knowsky404.com/round-4) compares eight Web choices in a simulated 1280 px workspace. Switch variants before confirming. Review the combination, revisit items and copy a plain-text report. Unset, skipped and neutral choices use the middle preview only. Use 1:1 for spacing or typography. No survey updates the baseline automatically.

第四轮在 1280 px 模拟桌面中逐项比较八组 Web 偏好。切换预览后单独确认，可回看组合并复制报告。未答、跳过与无偏好仅在预览时使用 B。判断字号和间距时建议使用原寸。结果不会自动修改规范。

[Round 5 / 第五轮](https://kds.knowsky404.com/round-5) compares seven color decisions against fixed B controls, followed by nine library families (A–I). The summary adapts the chosen light primary to those decisions. Use the Worker to inject the current palette data. Keep the displayed order stable for existing answers. Validate contrast again before adoption.

第五轮先对比七项用色，再从九套配色中选择一套。组合预览使用所选浅色主色与前七项偏好，未答、跳过和无偏好以 B 预览。通过 Worker 加载配色库，保留选项顺序。正式采用前复核对比度。

References / 设计参考 · [Linear](https://linear.app/now/how-we-redesigned-the-linear-ui) · [GitHub](https://github.blog/changelog/new-github-themes-for-vs-code/) · [Atlassian](https://atlassian.design/foundations/color/)

[Round 6 / 第六轮](https://kds.knowsky404.com/round-6) uses ten interactive tasks with synthetic data. Open through the Worker. Initial previews rotate through A/B/C. Reset or change the variant to replay a task. Only explicit decisions persist. Typed values and simulated settings stay in memory.

第六轮用十个可操作样例比较输入、搜索、选择、开关、加载、空状态、重试、提示与表格。通过 Worker 打开。初始预览轮换展示，切换选项或重置后可重复试用。只保存确认结果，输入内容与模拟设置不写入存储。

References / 设计参考 · [Carbon search](https://carbondesignsystem.com/components/search/usage/) · [Carbon table](https://carbondesignsystem.com/components/data-table/usage/) · [Fluent switch](https://fluent2.microsoft.design/components/web/react/core/switch/usage) · [Fluent skeleton](https://fluent2.microsoft.design/components/web/react/core/skeleton/usage) · [Fluent tooltip](https://fluent2.microsoft.design/components/web/react/core/tooltip/usage)

[Round 7 / 第七轮](https://kds.knowsky404.com/round-7) compares eight desktop patterns independently on [Windows](https://kds.knowsky404.com/round-7#win) and [macOS](https://kds.knowsky404.com/round-7#mac). Each platform resumes its own answers. Both appear in one report. The title controls and materials are simulated. No OS commands or actual exports run. Verify window controls, shortcuts and focus on each native platform before adoption.

第七轮在浏览器中模拟桌面图库。分别选择两个平台的八项偏好，可在同一题切换系统，汇总同时包含两组结果。顶部重试采用脱离布局的非模态浮窗，检查出现、关闭与重试前后列表位置。真实窗口控件、系统快捷键与焦点需原生验收。

References / 设计参考 · [Windows](https://learn.microsoft.com/en-us/windows/apps/design/basics/titlebar-design) · [Finder](https://support.apple.com/en-euro/guide/mac-help/mchlp3011/27/mac/27) · [Peek](https://learn.microsoft.com/en-us/windows/powertoys/peek) · [Quick Look](https://support.apple.com/en-gb/guide/mac-help/mh14119/27/mac/27) · [VS Code](https://code.visualstudio.com/docs/editing/getting-started/userinterface)

Choices and notes stay in this browser on this origin under the local storage keys `kds-pref-01`, `kds-pref-02`, `kds-pref-03`, `kds-pref-04`, `kds-pref-05`, `kds-pref-06`, `kds-pref-07-win` and `kds-pref-07-mac`. There is no submission endpoint or analytics script. Clear site data to reset. Copy the report before switching devices or clearing storage.

选择和备注保存在当前浏览器的当前站点，七轮独立保存。没有提交接口或统计脚本。切换设备或清除站点数据前请复制结果。清除站点数据可重置进度。

The old workers.dev origin stays enabled for retrieving earlier results. Browser storage does not transfer between domains.

旧的 workers.dev 地址保留用于找回历史结果。新旧域名之间不会自动同步浏览器数据。

## Maintenance / 维护

Open `index.html`, `round-2.html`, `round-3.html` or `round-4.html` directly for isolated previews. Use the Worker for cross-round links. Check narrow and wide displays, both themes, motion replay, notes, reloading and copying. From this directory with Wrangler 4 and Node.js 24, run `wrangler dev` to verify the Worker and `wrangler deploy` with the intended Workers account after review. Deployments are manual.

可直接打开本地 HTML。检查宽窄屏、明暗主题、动效重播、备注、刷新和复制。在本目录使用上述工具预览，核对账户并审核版本后手动部署。GitHub 提交不会自动发布。

Preview the handbook through the Worker. It bundles the local English and Chinese standards at build time. Verify every route, both appearances, copied values, exported files and cross-round storage before deploying.

手册首页需通过 Worker 预览。构建时从仓库内的中英文规范生成规范页。发布前核对路由、明暗主题、复制内容、导出文件及原测评记录。
