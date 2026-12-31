# KDS · Interface preferences / 界面偏好测评

[Round 2 / 第二轮 · 导航与交互](https://kds-preferences.knowsky404.com/round-2) · [Round 1 / 第一轮 · 基础偏好](https://kds-preferences.knowsky404.com/)

Round 1 has eight comparisons. Round 2 has nine, covering icon-only navigation, materials, grouping, feedback and transitions. Glass and tablet views are browser simulations. Choose A/B/C, skip (-) or mark no preference (X). Review the combined preview and copy the results. B is a visual fallback for unanswered items only. This tool collects design input. It does not change project standards.

第一轮包含八组基础偏好。第二轮包含九组导航与交互对比，玻璃材质和平板布局均为网页模拟。两轮均支持 A/B/C、跳过（-）和无偏好（X）。点击“看组合”后复制结果。未选和无偏好只在预览时用 B 占位。结果供评审，尚未写入项目规范。

Choices and notes stay in this browser on this origin under the local storage keys `kds-pref-01` and `kds-pref-02`. There is no submission endpoint or analytics script. Clear site data to reset. Copy the report before switching devices or clearing storage.

选择和备注保存在当前浏览器的当前站点，两轮独立保存。没有提交接口或统计脚本。切换设备或清除站点数据前请复制结果。清除站点数据可重置进度。

The old workers.dev origin stays enabled for retrieving earlier results. Browser storage does not transfer between domains.

旧的 workers.dev 地址保留用于找回历史结果。新旧域名之间不会自动同步浏览器数据。

## Maintenance / 维护

Open `index.html` or `round-2.html` directly for isolated previews. Use the Worker for cross-round links. Check narrow and wide displays, both themes, motion replay, notes, reloading and copying. From this directory with Wrangler 4 and Node.js 24, run `wrangler dev` to verify the Worker and `wrangler deploy` with the intended Workers account after review. Deployments are manual.

可直接打开本地 HTML。检查宽窄屏、明暗主题、动效重播、备注、刷新和复制。在本目录使用上述工具预览，核对账户并审核版本后手动部署。GitHub 提交不会自动发布。
