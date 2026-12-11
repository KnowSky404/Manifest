# Codex Cloud setup prompts / 云端环境初始化提示词

Choose a profile, select its actual repositories in the Cloud environment picker, and paste one language version into the environment setup conversation (not a CLI /goal task). The Owner reviews and publishes after validation.

选择环境，在 Cloud 环境创建界面关联实际仓库，再复制对应语言版本到初始化对话（不是 CLI /goal 任务）。验收后由 Owner 审阅并发布。

Canonical policy / 权威规范: [English](../../../docs/CODEX_CLOUD_ENVIRONMENTS.md) · [简体中文](../../../docs/CODEX_CLOUD_ENVIRONMENTS.zh-CN.md).

Variable settings / 变量配置: [English](../../../docs/CODEX_CLOUD_ENVIRONMENT_VARIABLES.md) · [简体中文](../../../docs/CODEX_CLOUD_ENVIRONMENT_VARIABLES.zh-CN.md).

| Profile | Prompt / 提示词 |
| --- | --- |
| `web-dev` | [Open / 打开](web-dev.md) · [Pinora cleanup / 迁移清理](web-dev.md#retired-pinora-migration--pinora-迁移清理) · [H5-only / 小程序边界](web-dev.md#today-eat-what-h5-only--小程序边界) |
| `flaremail-dev` | [Open / 打开](flaremail-dev.md) |
| `network-dev` | [Open / 打开](network-dev.md) · [SingDeck](network-dev.md#singdeck-adaptation--singdeck-专项适配) · [ProxyKit ecosystem / 生态](network-dev.md#proxykit-ecosystem-adaptation--proxykit-生态专项适配) · [Wayvex](network-dev.md#wayvex-adaptation--wayvex-专项适配) |
| `general-dev` | [Open / 打开](general-dev.md) |
| `native-dev` | [Open / 打开](native-dev.md) · [FlareMail-Apple](native-dev.md#flaremail-apple-adaptation--flaremail-apple-专项适配) |
| `distribution-dev` | [Open / 打开](distribution-dev.md) |

Suggested first rollout / 建议首批顺序: general-dev → web-dev → flaremail-dev → network-dev → native-dev → distribution-dev.

Use reviewed main or an explicit reviewed commit; record the SHA. If the document is inaccessible, attach its contents manually. Do not grant broader permissions just to fetch it.

使用已审阅的 main 或指定提交并记录 SHA。无法读取时手动提供规范，不为下载而扩大权限。

All profiles include official gh and cf CLI tools; optional personal authentication follows the variable guide above. For an existing web-dev environment, use the incremental update block in [web-dev](web-dev.md).

所有环境统一安装官方 gh 与 cf，按上述变量规范配置可选个人认证。已有 web-dev 环境使用 [web-dev](web-dev.md) 中的增量更新提示词。

Pinora has retired Tauri development. Create native-dev with Pinora (`next/native` until the Owner changes the active baseline) and FlareMail-Apple (`main`). If already created, use its incremental update to add FlareMail-Apple and verify Swift readiness. Validate, publish and verify a fresh task, then remove Pinora from web-dev using its incremental cleanup checklist. Preserve unfinished work and historical releases.

Pinora 已停止 Tauri 开发。新建 native-dev，首批关联 Pinora（Owner 切换前使用 `next/native`）与 FlareMail-Apple（`main`）；若环境已创建，使用 native-dev 增量提示词接入 FlareMail-Apple 并验证 Swift 工具链。验收、发布、新任务复验后使用 web-dev 增量清理清单解除旧关联，保留未完成工作及历史发布。

Migration / 迁移：Add SingDeck to network-dev explicitly, validate and publish it, then remove its association from web-dev after preserving unfinished work. Use both profiles' incremental prompts. today-eat-what stays in web-dev for H5 only; WeChat-specific local commands and credentials stay on the fixed-egress VPS, with existing CI unchanged.

先明确将 SingDeck 关联 network-dev，验收并发布，再确认未完成工作已保留后解除 web-dev 的关联。分别使用两套增量提示词。today-eat-what 保留 web-dev，仅做 H5；小程序专项本地命令及凭据留在固定出口 VPS，既有 CI 不变。

ProxyKit, ProxyKit-Console and ProxyKit-Gateway belong to network-dev. Reuse existing gh/cf authentication; select only the three public repositories, not ProxyKit-Private. For existing environments, use the network-dev incremental prompt.

ProxyKit、ProxyKit-Console、ProxyKit-Gateway 归属 network-dev，复用现有 gh/cf 认证；仅关联这三个公开仓库，不关联 ProxyKit-Private。已有环境使用 network-dev 增量更新提示词。

Wayvex belongs to network-dev; add the explicitly selected repository and reviewed Rust toolchain through its incremental update. No Cargo project tests until a real project exists. / Wayvex 归属 network-dev，明确关联仓库后使用增量提示词补齐经审阅的 Rust 工具链；真实 Cargo 工程建立前不宣称项目测试通过。

Distribution / 软件分发: associate homebrew-tap and scoop-bucket in distribution-dev; keep Pinora source in native-dev. See [English standard](../../../docs/SOFTWARE_DISTRIBUTION.md) · [中文规范](../../../docs/SOFTWARE_DISTRIBUTION.zh-CN.md). Native installers are built and verified outside Linux Cloud; use the incremental prompt when adding future package channels.
