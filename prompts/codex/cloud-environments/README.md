# Codex Cloud setup prompts / 云端环境初始化提示词

Choose a profile, select its actual repositories in the Cloud environment picker, and paste one language version into the environment setup conversation (not a CLI /goal task). The Owner reviews and publishes after validation.

选择环境，在 Cloud 环境创建界面关联实际仓库，再复制对应语言版本到初始化对话（不是 CLI /goal 任务）。验收后由 Owner 审阅并发布。

Canonical policy / 权威规范: [English](../../../docs/CODEX_CLOUD_ENVIRONMENTS.md) · [简体中文](../../../docs/CODEX_CLOUD_ENVIRONMENTS.zh-CN.md).

Variable settings / 变量配置: [English](../../../docs/CODEX_CLOUD_ENVIRONMENT_VARIABLES.md) · [简体中文](../../../docs/CODEX_CLOUD_ENVIRONMENT_VARIABLES.zh-CN.md).

| Profile | Prompt / 提示词 |
| --- | --- |
| `web-dev` | [Open / 打开](web-dev.md) · [Pinora adaptation / 专项适配](web-dev.md#pinora-adaptation--pinora-专项适配) |
| `flaremail-dev` | [Open / 打开](flaremail-dev.md) |
| `network-dev` | [Open / 打开](network-dev.md) |
| `general-dev` | [Open / 打开](general-dev.md) |

Suggested first rollout / 建议首批顺序: general-dev → web-dev → flaremail-dev → network-dev.

Use reviewed main or an explicit reviewed commit; record the SHA. If the document is inaccessible, attach its contents manually. Do not grant broader permissions just to fetch it.

使用已审阅的 main 或指定提交并记录 SHA。无法读取时手动提供规范，不为下载而扩大权限。

All profiles include official gh and cf CLI tools; optional personal authentication follows the variable guide above. For an existing web-dev environment, use the incremental update block in [web-dev](web-dev.md).

四套环境统一安装官方 gh 与 cf，按上述变量规范配置可选个人认证。已有 web-dev 环境使用 [web-dev](web-dev.md) 中的增量更新提示词。

Pinora may join web-dev for frontend and portable Rust development. Explicitly add the repository in the environment picker, then use the existing web-dev incremental update prompt. Native Windows/macOS acceptance remains separate.

Pinora 可接入 web-dev 进行前端与公共 Rust 开发。在环境界面明确添加仓库后，使用 web-dev 增量更新提示词；Windows/macOS 原生验收独立完成。
