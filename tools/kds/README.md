# KDS · Design handbook / 设计手册

[Color library / 配色库](https://kds-preferences.knowsky404.com/) · [Guidelines / 规范](https://kds-preferences.knowsky404.com/#guide) · [Surveys / 测评](https://kds-preferences.knowsky404.com/#tests)

## Color library / 配色库

Each product has a source-based comparison and two original alternatives. All nine are evaluation palettes. The website does not change product themes. Source links identify the original role definitions. The illustration colors are decorative and excluded from exports.

每款产品提供一套参考基线与两套原创候选。九套均供评审，未修改产品默认主题。图案为封面插画，实际取色以角色表和导出文件为准。

| Reference / 产品 | Source / 基线 | Alternatives / 候选 | Design reference / 参考方向 |
| --- | --- | --- | --- |
| [Pinora](https://kds-preferences.knowsky404.com/#pinora) | [Windows](https://github.com/KnowSky404/Pinora/blob/main/apps/windows/src/Pinora.App/App.xaml) · 森林绿 | 石墨蓝 / 蜂蜡黄 | [Lightroom](https://helpx.adobe.com/lightroom/desktop/introduction/customize-lightroom-workspace.html) · workspace contrast / 工作区对比 |
| [PitchLab](https://kds-preferences.knowsky404.com/#pitchlab) | [Web](https://github.com/KnowSky404/PitchLab/blob/main/src/styles/app.css) · 声律紫 | 日落橘 / 深潭青 | [Ableton Live](https://www.ableton.com/en/manual/first-steps/) · tone and intensity / 冷暖与强度 |
| [FlareMail](https://kds-preferences.knowsky404.com/#flaremail) | [Web](https://github.com/KnowSky404/FlareMail/blob/main/src/app.css) · 雾石灰 | 亚麻纸 / 墨黑 | [Outlook](https://support.microsoft.com/en-gb/outlook/mail/dark-mode-in-outlook) · reading surface / 阅读背景 |

The Pinora dark variant and PitchLab button foregrounds are KDS proposals. A reference describes a design decision, not a claim that the cited application uses these exact colors. The [KDS standard](../../docs/DESIGN_SYSTEM.md) remains authoritative.

Pinora 深色和 PitchLab 按钮前景由 KDS 补配。行业案例只提供设计思路。配色试验不覆盖[通用规范](../../docs/DESIGN_SYSTEM.zh-CN.md)。收藏每个产品的偏好后可复制结果，收藏仅保存在当前站点的浏览器中。

## Reuse / 复用

[palettes.js](palettes.js) owns role values and the catalog version. The Worker serves [all palettes](https://kds-preferences.knowsky404.com/palettes.json) and individual exports such as [graphite.json](https://kds-preferences.knowsky404.com/palettes/graphite.json) and [graphite.css](https://kds-preferences.knowsky404.com/palettes/graphite.css). Save reviewed exports locally and record the Manifest commit, catalog version and palette ID. Avoid a live dependency on this site.

在审阅过的提交上导出两种主题，保留版本与配色 ID。按角色映射到本地样式、Swift 颜色资产或 XAML 资源。导出 CSS 后按以下方式使用，浅色移除 data-theme 即可。

```html
<section data-kds="graphite" data-theme="dark">
  <button style="background:var(--kds-primary);color:var(--kds-on-primary)">Apply</button>
</section>
```

Run `node --test palettes.test.mjs` with Node.js 24. The tests cover six opaque text pairs in each mode using [WCAG contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum). Test images, translucent controls, focus and non-color cues on target platforms separately.

每次修改色值同步调整目录版本并运行测试。每套每种主题校验六组纯色文字对比度。玻璃、图片、焦点和非颜色提示仍需实际验收。

## Surveys / 偏好测评

[Round 1 / 第一轮](https://kds-preferences.knowsky404.com/round-1) · [Round 2 / 第二轮](https://kds-preferences.knowsky404.com/round-2) · [Round 3 / 第三轮](https://kds-preferences.knowsky404.com/round-3)

Round 1 has eight comparisons. Round 2 has nine, covering icon-only navigation, materials, grouping, feedback and transitions. Glass and tablet views are browser simulations. Choose A/B/C, skip (-) or mark no preference (X). Review the combined preview and copy the results. B is a visual fallback for unanswered items only. This tool collects design input. It does not change project standards.

第一轮包含八组基础偏好。第二轮包含九组导航与交互对比，玻璃材质和平板布局均为网页模拟。两轮均支持 A/B/C、跳过（-）和无偏好（X）。点击“看组合”后复制结果。未选和无偏好只在预览时用 B 占位。结果供评审，尚未写入项目规范。

Round 3 compares seven interaction patterns in a simulated mailbox. Switching variants resets the scenario. Only confirming a preference, skipping or marking no preference advances the survey. No real mailbox is connected. Open the summary to revisit decisions and copy the report.

第三轮用模拟邮箱比较七组交互方案。切换方案会重置场景，试用后单独确认选择。可从汇总页返回修改并复制结果。所有操作仅影响模拟数据。

Choices and notes stay in this browser on this origin under the local storage keys `kds-pref-01`, `kds-pref-02` and `kds-pref-03`. There is no submission endpoint or analytics script. Clear site data to reset. Copy the report before switching devices or clearing storage.

选择和备注保存在当前浏览器的当前站点，三轮独立保存。没有提交接口或统计脚本。切换设备或清除站点数据前请复制结果。清除站点数据可重置进度。

The old workers.dev origin stays enabled for retrieving earlier results. Browser storage does not transfer between domains.

旧的 workers.dev 地址保留用于找回历史结果。新旧域名之间不会自动同步浏览器数据。

## Maintenance / 维护

Open `index.html`, `round-2.html` or `round-3.html` directly for isolated previews. Use the Worker for cross-round links. Check narrow and wide displays, both themes, motion replay, notes, reloading and copying. From this directory with Wrangler 4 and Node.js 24, run `wrangler dev` to verify the Worker and `wrangler deploy` with the intended Workers account after review. Deployments are manual.

可直接打开本地 HTML。检查宽窄屏、明暗主题、动效重播、备注、刷新和复制。在本目录使用上述工具预览，核对账户并审核版本后手动部署。GitHub 提交不会自动发布。

Preview the handbook through the Worker. It bundles the local Chinese standard at build time. Verify every route, both appearances, copied values, exported files and cross-round storage before deploying.

手册首页需通过 Worker 预览。构建时从仓库内的中文规范生成规范页。发布前核对路由、明暗主题、复制内容、导出文件及原测评记录。
