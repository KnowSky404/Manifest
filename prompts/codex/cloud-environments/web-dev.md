# web-dev — initialization / 初始化

Paste one language block into the Cloud environment setup conversation. Select actual repositories first. / 先关联实际仓库，再复制任一语言版本至 Cloud 初始化对话。

## English

```text
Configure this Codex Cloud Environment as web-dev following the complete reviewed Manifest policy:
https://github.com/KnowSky404/Manifest/blob/main/docs/CODEX_CLOUD_ENVIRONMENTS.md

Suggested repositories: PureTools, WebTweaks, today-eat-what. Work only with repositories I selected; report missing access rather than expanding it.
Candidate tools: Bun, Git, shared Node.js for cf; Wrangler/browser dependencies only when needed.
Scope: Web development, UI and responsive layout, build/lint/type checks, unit and browser tests. For today-eat-what, Cloud handles shared source development, typecheck, unit tests and H5 builds/smoke only. All local mini-program-specific builds, watch, smoke, preview and upload are reserved for the Owner's authorized VPS with fixed whitelisted egress; keep existing secret-free GitHub Actions checks unchanged. No WeChat AppID, AppSecret or upload private key is requested or injected in web-dev. Do not run the aggregate bun run check (it includes build:weapp).

Pinora is not a web-dev project: native development belongs to native-dev; do not provision Tauri/Rust tooling solely for legacy Pinora.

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

建议仓库：PureTools、WebTweaks、today-eat-what。仅处理我在界面中实际选中的仓库；权限缺失时报告，不擅自扩权。
候选工具链：Bun、Git、cf 所需通用 Node.js；按需 Wrangler、浏览器依赖。
环境职责：Web 功能、响应式 UI、构建、Lint、类型检查、单元及浏览器测试。today-eat-what 在 Cloud 仅做公共源码开发、类型检查、单测、H5 构建及冒烟。小程序专项构建、监听、冒烟、预览及上传均留在 Owner 授权的固定白名单出口 VPS；保留 GitHub Actions 原有无密钥检查。web-dev 不请求或注入微信 AppID、AppSecret 或上传私钥。不执行包含 build:weapp 的聚合 bun run check。

Pinora 不再归属 web-dev；原生开发进入 native-dev，不为历史 Tauri 版本配置专属 Rust 或 GUI 依赖。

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

Preserve all selected repositories except SingDeck, which moves to network-dev after Owner confirms its new environment and unfinished work is preserved. Remove only the old association and obsolete project-specific setup when safe; do not delete repository files, branches, task work or shared tooling. If picker edits are unavailable, report the manual step. For today-eat-what, Cloud handles shared source development, typecheck, unit tests and H5 builds/smoke only. All local mini-program-specific builds, watch, smoke, preview and upload are reserved for the Owner's authorized VPS with fixed whitelisted egress; keep existing secret-free GitHub Actions checks unchanged. No WeChat AppID, AppSecret or upload private key is requested or injected in web-dev. Do not run the aggregate bun run check (it includes build:weapp). Remove obsolete WeChat variable requests and values only from this environment; preserve other scopes and VPS credentials. Preserve existing compatible runtime versions, dependency caches, Start Skill, Wrangler and project workflows. Pinora has retired Tauri development and moves exclusively to native-dev. Confirm native-dev is published and fresh-task verified and unfinished work preserved, then remove the Pinora association, Pinora-only Install Script/Start Skill entries, Vite preview 1420, PINORA_DEV_HOST, exclusive Cargo/temp overrides, obsolete network exceptions, Rust/Tauri/GUI dependencies and disposable caches only after checking that no remaining project uses them. Preserve Git/gh/cf/Node/Bun, Wrangler/browser tools, shared credentials and other projects' work. Report exact manual picker/variable edits if unavailable, before/after disk use and representative checks for every remaining repository. Add missing official gh and cf (npm package cf, supported Node.js runtime); pin verified versions in the idempotent Install script. Configure shared CLI preferences, optional personal GH_TOKEN and CLOUDFLARE_API_TOKEN as HTTP Secret requests, and CLOUDFLARE_ACCOUNT_ID as a personal direct variable. Restrict API hosts to api.github.com and api.cloudflare.com. Request missing values through Personal vault; do not ask for tokens in chat, persist values, add production credentials, or silently switch to raw tokens. Verify CLI versions, approved read-only authentication and representative web checks; report blockers and manual settings without secrets. No repository edits, migration, deployments or write tests. Save for Owner review and Republish; verify a fresh task afterward.
```

```text
请依据 Manifest 同一已审阅版本的 Cloud 环境基线与变量规范，对现有 web-dev Environment 执行增量更新：
https://github.com/KnowSky404/Manifest/blob/main/docs/CODEX_CLOUD_ENVIRONMENTS.zh-CN.md
https://github.com/KnowSky404/Manifest/blob/main/docs/CODEX_CLOUD_ENVIRONMENT_VARIABLES.zh-CN.md

保留其他已关联仓库；SingDeck 在 Owner 确认 network-dev 已可用且未完成工作已保留后解除旧关联，安全移除过时专属初始化配置，不删除仓库文件、分支、任务工作及共享工具。无法修改仓库选择器时报告人工步骤。today-eat-what 在 Cloud 仅做公共源码开发、类型检查、单测、H5 构建及冒烟。小程序专项构建、监听、冒烟、预览及上传均留在 Owner 授权的固定白名单出口 VPS；保留 GitHub Actions 原有无密钥检查。web-dev 不请求或注入微信 AppID、AppSecret 或上传私钥。不执行包含 build:weapp 的聚合 bun run check。 仅清理本环境遗留微信变量请求和值，保留其他作用域及 VPS 凭据。保留现有兼容运行时、依赖缓存、Start Skill、Wrangler 和项目流程。Pinora 已停止 Tauri 开发，仅归属 native-dev；确认 native-dev 已发布并新任务复验且未完成工作已保留后解除 Pinora 关联；仅在其余项目不依赖时清理 Pinora 专属 Install Script/Start Skill、Vite 1420 预览、PINORA_DEV_HOST、独占 Cargo/临时目录覆盖、过时网络例外、Rust/Tauri/GUI 依赖及可丢弃缓存。保留 Git/gh/cf/Node/Bun、Wrangler/浏览器工具、共享凭据及其他项目工作。无法编辑选择器/变量时报告准确人工步骤，报告清理前后磁盘及剩余各仓库代表性检查。补齐官方 gh、cf（npm 包 cf，使用受支持的 Node.js 运行），在幂等 Install Script 固定验证版本。配置通用 CLI 偏好；声明可选个人 GH_TOKEN、CLOUDFLARE_API_TOKEN 为 HTTP Secret 请求，CLOUDFLARE_ACCOUNT_ID 为普通个人变量，API 域名限制 api.github.com、api.cloudflare.com。缺失值通过 Personal vault 由 Owner 提供，不在对话索取 Token，不持久化值、不导入生产凭据、不静默切换为原始 Token。验证 CLI 版本、已授权的只读认证及代表性 Web 检查；脱敏报告阻塞及人工配置步骤。不修改业务仓库、不迁移、不部署、不执行写操作测试。保存供 Owner 审阅后 Republish，并在新任务中复验。
```

## Retired Pinora migration / Pinora 迁移清理

Copy the incremental update above and apply this checklist. / 复制上方增量提示词并执行本清单。

- Before removal, inventory selected repositories, tool consumers, Install Script, Start Skill, variables, network rules and disposable caches; preserve unfinished work via reviewed Git branches/PRs. Confirm native-dev is published and fresh-task verified before removing the old association. The Owner has retired Tauri; do not retain a parallel legacy development profile. If UI edits are unavailable, list exact manual steps. / 清理前盘点关联仓库、工具使用方、Install Script、Start Skill、变量、网络规则及可丢弃缓存；通过 Git 分支/PR 保留未完成工作。确认 native-dev 已发布并在新任务验收后解除旧关联。Tauri 已停研，不保留并行旧环境。无法编辑 UI 时列出人工步骤。
- Remove Pinora-only Bun/Rust setup steps, Cargo/rustfmt/clippy, Tauri/Vite preview (1420), GUI build libraries, PINORA_DEV_HOST and Pinora-only CARGO_TARGET_DIR/temp overrides, network exceptions and build caches only where proven unused by remaining repositories. Remove only identified disposable artifacts; never remove shared packages, toolchains, credential entries for other scopes or checkout history. Do not use broad destructive cleanup. / 移除 Pinora 专属 Bun/Rust 初始化、Cargo/rustfmt/clippy、Tauri/Vite 预览（1420）、GUI 构建库、PINORA_DEV_HOST 及独占 CARGO_TARGET_DIR/临时目录覆盖、网络例外和构建缓存，前提是确认其余仓库不依赖。仅清理已识别的可丢弃产物，不删除共享包、工具链、其他作用域凭据或仓库历史，不使用大范围破坏性清理。
- Preserve Git, gh, cf, Node.js, Bun, applicable Wrangler/browser setup and H5-only boundary. Validate each remaining repository using its locked dependencies and representative checks; report before/after resource observations, removed/retained items, failures and manual actions. Save for Owner review and Republish; verify new task. No repository, release/tag or production changes. / 保留 Git、gh、cf、Node.js、Bun、适用 Wrangler/浏览器配置及 H5 边界。按锁文件和代表性检查逐一验证剩余项目；报告前后资源、清理/保留项、失败与人工步骤，待 Owner 审阅 Republish 后新任务复验。不修改业务仓库、Release/Tag 或生产环境。

## today-eat-what H5-only / 小程序边界

Source / 依据: [package.json](https://github.com/KnowSky404/today-eat-what/blob/f2f6df9eff100661203ae32096584386ebb2acf8/package.json), [.env.example](https://github.com/KnowSky404/today-eat-what/blob/main/.env.example), [release checklist](https://github.com/KnowSky404/today-eat-what/blob/main/docs/weapp-release-checklist.md), [CI](https://github.com/KnowSky404/today-eat-what/blob/main/.github/workflows/ci.yml). Recheck current project contracts; observed Bun pin is 1.4.3.

Cloud uses the repository's pinned Bun and locked root dependencies. Do not change the lockfile or strip shared Taro dependencies solely because mini-program builds are external. Do not install the separate tools/weapp release dependencies or WeChat DevTools. H5 startup uses current project dev:h5/build/preview commands as appropriate; verify actual listening port and HTTP readiness rather than assuming a Vite server. Scope PUBLIC_BASE_PATH to the selected H5 target. Keep browser dependencies and Chinese fonts as required by the existing smoke test; run applicable commands only.

Cloud 使用仓库固定 Bun 及根目录锁定依赖，不因小程序构建外置而修改锁文件或剥离共享 Taro 依赖。不安装独立 tools/weapp 发布依赖及微信开发者工具。H5 启动遵循现有 dev:h5/build/preview 命令，核实真实监听端口与 HTTP 就绪，不假定为 Vite server。PUBLIC_BASE_PATH 按 H5 目标作用域配置；按现有冒烟测试需求保留浏览器依赖及中文字体，按范围执行检查。

```sh
bun ci
bun run typecheck
bun run test
bun run build:h5
# Select the actual target and applicable smoke test:
bun run build:workers
bun run build:pages
bun run smoke:h5
```

Do not run all equivalent builds mechanically; follow the H5 smoke script's expected build input. The aggregate bun run check includes build:weapp and is not a Cloud setup command. Worker dry-run is optional if safe and required; never deploy. On the authorized fixed-egress VPS, perform dev:weapp, build:weapp, smoke:weapp, preview:weapp, upload:weapp and device acceptance as applicable; real upload remains explicitly authorized. Keep AppID, absolute external private-key path and release notes on the VPS. No AppSecret or raw/encoded upload key in Cloud. Existing GitHub Actions secret-free mini-program build/smoke checks remain mandatory when applicable; this environment split is not permission to skip, disable or alter CI. Handoff exact branch/SHA, commands, results, remaining checks and blockers. No release or repository edits during setup.

不机械重复所有等价构建；以 H5 smoke 脚本所需产物为准。聚合 bun run check 包含 build:weapp，不作为 Cloud 初始化命令。Worker dry-run 仅安全且有必要时执行，禁止部署。授权固定出口 VPS 按需完成 dev:weapp、build:weapp、smoke:weapp、preview:weapp、upload:weapp 及真机验收，真实上传另行授权。AppID、仓库外私钥绝对路径及发布说明留在 VPS，Cloud 不配置 AppSecret 或原始/编码上传私钥。现有 GitHub Actions 无密钥小程序构建及冒烟门禁仍按适用范围执行，不因环境分工跳过、禁用或修改 CI。交接准确分支/SHA、命令、结果、剩余检查及阻塞；初始化不发布、不修改业务仓库。
