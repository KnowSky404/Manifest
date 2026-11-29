# web-dev — initialization / 初始化

Paste one language block into the Cloud environment setup conversation. Select actual repositories first. / 先关联实际仓库，再复制任一语言版本至 Cloud 初始化对话。

## English

```text
Configure this Codex Cloud Environment as web-dev following the complete reviewed Manifest policy:
https://github.com/KnowSky404/Manifest/blob/main/docs/CODEX_CLOUD_ENVIRONMENTS.md

Suggested repositories: PureTools, WebTweaks, singdeck, today-eat-what. Work only with repositories I selected; report missing access rather than expanding it.
Candidate tools: Bun, Node.js (when needed), Git; Wrangler and Playwright/browser dependencies only for projects that use them.
Scope: Web development, UI and responsive layout, build/lint/type checks, unit and browser tests. WeChat builds where supported; device validation and upload remain external.

Shared tools (required): Git, official gh, official cf (npm package cf), and a supported Node.js runtime for cf. Reuse compatible versions; pin verified versions in the Install script. Run cf with Node.js, not Bun; preserve project-local Wrangler and do not migrate projects.

Read and record the reviewed Manifest SHA. Inspect each repository's instructions, lockfiles, runtime declarations, CI and tests; preserve its toolchain and package manager. Install only necessary tools. Configure and test an idempotent Install script and a per-project Start skill with explicit dependency refresh checks, on-demand startup, readiness checks and cleanup. Keep projects' writable state separate. Run representative checks for every selected repository and record actual commands/results, tool versions, resources, network requirements, blockers and manual steps.

Apply the common and profile-specific variable guide from the same reviewed Manifest revision: https://github.com/KnowSky404/Manifest/blob/main/docs/CODEX_CLOUD_ENVIRONMENT_VARIABLES.md
Audit example env files, runtime reads, CI and project config. Apply only safe applicable non-sensitive values; prefer ignored project-local config over duplicated global values. Configure the common CLI preferences and optional personal GH_TOKEN, CLOUDFLARE_API_TOKEN and CLOUDFLARE_ACCOUNT_ID requests according to the variable guide. Do not supply credentials automatically or duplicate keys. Validate versions and approved read-only auth; report missing credentials, proxy compatibility and exact Owner steps without exposing values. Validate operation without optional credentials.

Keep the environment private, restrict network access, use synthetic data, do not configure production credentials, modify repositories, merge, deploy or bypass required gates. If the policy cannot be read, ask me to provide it. Save the tested configuration for my review before Publish; do not publish without my approval. Provide a fresh-task verification checklist.
```

## 简体中文

```text
请将当前 Codex Cloud Environment 初始化为 web-dev，完整遵循已审阅的 Manifest 规范：
https://github.com/KnowSky404/Manifest/blob/main/docs/CODEX_CLOUD_ENVIRONMENTS.zh-CN.md

建议仓库：PureTools、WebTweaks、singdeck、today-eat-what。仅处理我在界面中实际选中的仓库；权限缺失时报告，不擅自扩权。
候选工具链：Bun、按需 Node.js、Git；仅为实际使用的项目准备 Wrangler、Playwright 及浏览器依赖。
环境职责：Web 功能、响应式 UI、构建、Lint、类型检查、单元及浏览器测试。小程序仅验证可运行的构建，真机验收及上传在外部完成。

通用必备工具：Git、官方 gh、官方 cf（npm 包 cf）及 cf 支持的 Node.js。复用兼容版本，在 Install Script 固定已验证版本。cf 使用 Node.js 运行而非 Bun，保留项目本地 Wrangler，不迁移项目。

读取并记录已审阅的 Manifest Commit SHA，检查各仓库 AGENTS.md、依赖锁文件、版本声明、CI 与测试，保留现有技术栈和包管理器，仅安装必要工具。配置并验证幂等 Install Script 与逐项目 Start Skill，显式处理仓库刷新后的依赖校验、按需服务启动、就绪检查和清理，隔离各项目可写状态。逐仓库运行代表性验证，报告实际命令及结果、工具版本、资源、网络需求、阻塞事项和手动步骤。

读取同一已审阅 Manifest 版本中的通用及本环境专属变量规范：https://github.com/KnowSky404/Manifest/blob/main/docs/CODEX_CLOUD_ENVIRONMENT_VARIABLES.zh-CN.md
检查示例 env 文件、实际读取逻辑、CI 及项目配置，仅设置安全且适用的非敏感值，优先使用忽略的项目本地配置而非重复全局变量。依据变量规范配置通用 CLI 偏好并声明可选个人 GH_TOKEN、CLOUDFLARE_API_TOKEN、CLOUDFLARE_ACCOUNT_ID 请求，不自动填入凭据、不重复定义。验证版本及已授权的只读认证，报告缺失凭据、代理兼容性和准确人工步骤，不暴露秘密值。验证缺少可选凭据时仍可正常开发。

环境保持私有，网络最小权限，使用合成数据，不配置生产凭据，不修改业务仓库、不合并、不部署、不绕过必要门禁。规范无法读取时请我提供。保存已验证配置供我审阅，未经确认不得 Publish；同时提供发布后新任务验收清单。
```

## Existing web-dev — incremental update / 已有环境增量更新

```text
Update the existing web-dev Codex Cloud Environment using the same reviewed Manifest revision of the baseline and variables guide:
https://github.com/KnowSky404/Manifest/blob/main/docs/CODEX_CLOUD_ENVIRONMENTS.md
https://github.com/KnowSky404/Manifest/blob/main/docs/CODEX_CLOUD_ENVIRONMENT_VARIABLES.md

Preserve selected repositories, existing compatible runtime versions, dependency caches, Start Skill, Wrangler and project workflows. Add missing official gh and cf (npm package cf, supported Node.js runtime); pin verified versions in the idempotent Install script. Configure shared CLI preferences, optional personal GH_TOKEN and CLOUDFLARE_API_TOKEN as HTTP Secret requests, and CLOUDFLARE_ACCOUNT_ID as a personal direct variable. Restrict API hosts to api.github.com and api.cloudflare.com. Request missing values through Personal vault; do not ask for tokens in chat, persist values, add production credentials, or silently switch to raw tokens. Verify CLI versions, approved read-only authentication and representative web checks; report blockers and manual settings without secrets. No repository edits, migration, deployments or write tests. Save for Owner review and Republish; verify a fresh task afterward.
```

```text
请依据 Manifest 同一已审阅版本的 Cloud 环境基线与变量规范，对现有 web-dev Environment 执行增量更新：
https://github.com/KnowSky404/Manifest/blob/main/docs/CODEX_CLOUD_ENVIRONMENTS.zh-CN.md
https://github.com/KnowSky404/Manifest/blob/main/docs/CODEX_CLOUD_ENVIRONMENT_VARIABLES.zh-CN.md

保留已关联仓库、现有兼容运行时、依赖缓存、Start Skill、Wrangler 和项目流程。补齐官方 gh、cf（npm 包 cf，使用受支持的 Node.js 运行），在幂等 Install Script 固定验证版本。配置通用 CLI 偏好；声明可选个人 GH_TOKEN、CLOUDFLARE_API_TOKEN 为 HTTP Secret 请求，CLOUDFLARE_ACCOUNT_ID 为普通个人变量，API 域名限制 api.github.com、api.cloudflare.com。缺失值通过 Personal vault 由 Owner 提供，不在对话索取 Token，不持久化值、不导入生产凭据、不静默切换为原始 Token。验证 CLI 版本、已授权的只读认证及代表性 Web 检查；脱敏报告阻塞及人工配置步骤。不修改业务仓库、不迁移、不部署、不执行写操作测试。保存供 Owner 审阅后 Republish，并在新任务中复验。
```
