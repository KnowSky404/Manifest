# network-dev — initialization / 初始化

Paste one language block into the Cloud environment setup conversation. Select actual repositories first. / 先关联实际仓库，再复制任一语言版本至 Cloud 初始化对话。

## English

```text
Configure this Codex Cloud Environment as network-dev following the complete reviewed Manifest policy:
https://github.com/KnowSky404/Manifest/blob/main/docs/CODEX_CLOUD_ENVIRONMENTS.md

Suggested repositories: SingDeck, sing-box-vps, ProxyKit, SubMan, FlareTuner, reality-target-checker (verify canonical repository names/owners). Work only with repositories I selected; report missing access rather than expanding it.
Candidate tools: Go, Python, Bun, ShellCheck, shfmt, Bats, jq, yq and pinned sing-box as required; SingDeck adds project-local TypeScript/Vite/Vitest, Buf/protobuf and Playwright Chromium as needed.
Scope: Shell tests, configuration validation, rule generation, mock integrations and network dashboard development. Real TUN, routing, firewall, systemd and privileged networking acceptance belongs on an authorized VPS; no live proxy credentials.

For SingDeck, follow the project-specific adaptation below: use its pinned Bun, compatible Node, project-local Buf/protobuf tools, Playwright Chromium and a verified official sing-box fixture when required. Use explicit mock mode for ordinary UI tests, task-local synthetic endpoints for native integration, and no production endpoints or credentials.

Shared tools (required): Git, official gh, official cf (npm package cf), and a supported Node.js runtime for cf. Reuse compatible versions; pin verified versions in the Install script. Run cf with Node.js, not Bun; preserve project-local Wrangler and do not migrate projects.

Read and record the reviewed Manifest SHA. Inspect each repository's instructions, lockfiles, runtime declarations, CI and tests; preserve its toolchain and package manager. Install only necessary tools. Configure and test an idempotent Install script and a per-project Start skill with explicit dependency refresh checks, on-demand startup, readiness checks and cleanup. Keep projects' writable state separate. Run representative checks for every selected repository and record actual commands/results, tool versions, resources, network requirements, blockers and manual steps.

Apply the common and profile-specific variable guide from the same reviewed Manifest revision: https://github.com/KnowSky404/Manifest/blob/main/docs/CODEX_CLOUD_ENVIRONMENT_VARIABLES.md
Audit example env files, runtime reads, CI and project config. Apply only safe applicable non-sensitive values; prefer ignored project-local config over duplicated global values. Configure the common CLI preferences and optional personal GH_TOKEN, CLOUDFLARE_API_TOKEN and CLOUDFLARE_ACCOUNT_ID requests according to the variable guide. Do not supply credentials automatically or duplicate keys. Validate versions and approved read-only auth; report missing credentials, proxy compatibility and exact Owner steps without exposing values. Validate operation without optional credentials.

Keep the environment private, restrict network access, use synthetic data, do not configure production credentials, modify repositories, merge, deploy or bypass required gates. If the policy cannot be read, ask me to provide it. Save the tested configuration for my review before Publish; do not publish without my approval. Provide a fresh-task verification checklist.
```

## 简体中文

```text
请将当前 Codex Cloud Environment 初始化为 network-dev，完整遵循已审阅的 Manifest 规范：
https://github.com/KnowSky404/Manifest/blob/main/docs/CODEX_CLOUD_ENVIRONMENTS.zh-CN.md

建议仓库：SingDeck、sing-box-vps、ProxyKit、SubMan、FlareTuner、reality-target-checker（核实实际仓库名称与归属）。仅处理我在界面中实际选中的仓库；权限缺失时报告，不擅自扩权。
候选工具链：按需 Go、Python、Bun、ShellCheck、shfmt、Bats、jq、yq、固定 sing-box；SingDeck 按需增加项目本地 TypeScript/Vite/Vitest、Buf/Protobuf 及 Playwright Chromium。
环境职责：Shell 测试、配置校验、规则生成、模拟集成及网络 Dashboard 开发。真实 TUN、路由、防火墙、systemd 及特权网络验收转至授权 VPS；不配置真实代理凭据。

SingDeck 按本文专项适配执行：使用仓库固定 Bun、兼容 Node、项目本地 Buf/Protobuf 工具、Playwright Chromium，以及按需经验证的官方 sing-box 测试二进制。普通 UI 测试使用显式 mock，原生 API 集成仅用任务独享的合成端点，不导入生产端点和凭据。

通用必备工具：Git、官方 gh、官方 cf（npm 包 cf）及 cf 支持的 Node.js。复用兼容版本，在 Install Script 固定已验证版本。cf 使用 Node.js 运行而非 Bun，保留项目本地 Wrangler，不迁移项目。

读取并记录已审阅的 Manifest Commit SHA，检查各仓库 AGENTS.md、依赖锁文件、版本声明、CI 与测试，保留现有技术栈和包管理器，仅安装必要工具。配置并验证幂等 Install Script 与逐项目 Start Skill，显式处理仓库刷新后的依赖校验、按需服务启动、就绪检查和清理，隔离各项目可写状态。逐仓库运行代表性验证，报告实际命令及结果、工具版本、资源、网络需求、阻塞事项和手动步骤。

读取同一已审阅 Manifest 版本中的通用及本环境专属变量规范：https://github.com/KnowSky404/Manifest/blob/main/docs/CODEX_CLOUD_ENVIRONMENT_VARIABLES.zh-CN.md
检查示例 env 文件、实际读取逻辑、CI 及项目配置，仅设置安全且适用的非敏感值，优先使用忽略的项目本地配置而非重复全局变量。依据变量规范配置通用 CLI 偏好并声明可选个人 GH_TOKEN、CLOUDFLARE_API_TOKEN、CLOUDFLARE_ACCOUNT_ID 请求，不自动填入凭据、不重复定义。验证版本及已授权的只读认证，报告缺失凭据、代理兼容性和准确人工步骤，不暴露秘密值。验证缺少可选凭据时仍可正常开发。

环境保持私有，网络最小权限，使用合成数据，不配置生产凭据，不修改业务仓库、不合并、不部署、不绕过必要门禁。规范无法读取时请我提供。保存已验证配置供我审阅，未经确认不得 Publish；同时提供发布后新任务验收清单。
```

## Existing network-dev — incremental update / 已有环境增量更新

```text
Update the existing network-dev Codex Cloud Environment using the latest reviewed Manifest baseline, variable guide and the SingDeck adaptation in this file. Explicitly add the Owner-selected KnowSky404/SingDeck repository; preserve all existing associations, compatible runtimes, caches, CLI auth requests and valid project workflows. Install only missing project-pinned tools, prepare locked dependencies, mock preview and scoped browser tests, and verify the pinned official integration fixture when required and supported. Use SINGDECK_E2E_PORT and SING_BOX_BINARY only in SingDeck commands. Keep mock versus native evidence distinct; do not add production endpoints, tokens or privileged networking. Preserve all existing CI/release gates. Report resource usage, actual checks, unsupported capabilities and required manual actions; no business repository edits, deployment or credential changes. Save for Owner review and Republish, then verify a fresh task before removing the old web-dev association. If network-dev is not yet created, use the initialization prompt instead.
```

```text
请依据 Manifest 最新已审阅的环境基线、变量规范及本文 SingDeck 专项适配，对现有 network-dev Codex Cloud Environment 执行增量更新。明确添加我选择的 KnowSky404/SingDeck 仓库，保留原有关联、兼容运行时、缓存、CLI 认证请求及项目流程。仅补齐缺失的项目锁定工具链、依赖、mock 预览及按范围浏览器测试；必需且环境支持时验证固定官方集成 fixture。SINGDECK_E2E_PORT、SING_BOX_BINARY 仅用于 SingDeck 命令；区分 mock 与原生证据，不增加生产端点、Token 或特权网络。保留所有既有 CI/发布门禁。报告资源、实际检查结果、未覆盖能力及人工操作，不修改业务仓库、不部署、不变更真实凭据。保存待我审阅 Republish，再用新任务验证后解除 web-dev 原关联。若 network-dev 尚未创建，则使用本文初始化提示词。
```

## SingDeck adaptation / SingDeck 专项适配

Source / 依据: [reviewed snapshot ecd4d5b](https://github.com/KnowSky404/SingDeck/commit/ecd4d5b980ddd75e8168e68c256b5a66e11324f4), [AGENTS.md](https://github.com/KnowSky404/SingDeck/blob/main/AGENTS.md), [package.json](https://github.com/KnowSky404/SingDeck/blob/main/package.json), [CI](https://github.com/KnowSky404/SingDeck/blob/main/.github/workflows/ci.yml), [Playwright config](https://github.com/KnowSky404/SingDeck/blob/main/playwright.config.ts), [development](https://github.com/KnowSky404/SingDeck/blob/main/docs/development.md). Current repository contracts are authoritative.

- Observed Bun 1.4.4 and CI Node 24; preserve pinned Bun and compatible Node without replacing other projects' versions. Run bun install --frozen-lockfile in actual checkout. Reuse project-local TypeScript, Vite, Vitest, Buf and protoc-gen-es; inspect lockfile and buf.gen.yaml before generation, no global tools unless actually missing. For browser tests install required Chromium/browser system dependencies per existing Playwright setup; check space and cache safely.
- 当前抽查 Bun 1.4.4、CI Node 24；遵循实际固定 Bun 和兼容 Node，不覆盖其他项目版本。实际 checkout 内执行 bun install --frozen-lockfile。复用项目本地 TypeScript、Vite、Vitest、Buf、protoc-gen-es；生成前核实锁文件及 buf.gen.yaml，无必要不全局安装。按现有 Playwright 方式准备 Chromium 和必要系统依赖，检查磁盘并安全复用缓存。

Start Skill: use bun run dev with actual approved private preview port; Playwright uses loopback and SINGDECK_E2E_PORT (default 4173). Keep mock mode explicit, do not fall back from a failed real API to mock, never weaken TLS or expose RPC endpoints. Check port conflicts, readiness and clean up owned processes. No live connections or persisted real credentials.

Start Skill：按需 bun run dev，使用实际授权的私有预览端口；Playwright 使用 loopback 和 SINGDECK_E2E_PORT（默认 4173）。明确使用 mock，不因真实 API 失败自动回退模拟，不弱化 TLS 或公开 RPC；检查冲突、就绪并清理本任务进程。不连接真实节点、不持久化真实凭据。

```sh
bun install --frozen-lockfile
bun run lint
bun run test
bun run build
# When generated inputs are affected, run and inspect the diff:
bun run proto:generate
bun run licenses:generate
# Mock browser suite, following current CI:
bun run test:e2e -- 'e2e/(?!(native|usbip)\.spec\.ts$)' --trace off
```

Native Service API integration: current CI uses official sing-box 1.14.0 Linux amd64 archive and a pinned SHA-256. Resolve the matching platform/architecture and verify trusted checksum from current project contract; do not assume the amd64 hash covers another architecture. Set SING_BOX_BINARY to the verified executable only for integration commands. Run bun run test:integration and applicable native/USBIP browser tests using isolated fixture, only if supported without prohibited privileges. Respect network restrictions; if release download, verified fixture or required native path is unavailable, report the required check as blocked and use authorized CI/VPS. Never silently substitute a mock or unrelated sing-box version. Keep CLI secrets out of test subprocesses. No real TUN, routing or production proxy connections. Keep repository review, CI, PRE and release gates unchanged. Record mock and official-core evidence separately.

原生 Service API 集成：当前 CI 使用官方 sing-box 1.14.0 Linux amd64 归档及固定 SHA-256。按当前仓库契约选择平台/架构并校验可信哈希，不把 amd64 哈希套用到其他架构。仅在集成命令设置 SING_BOX_BINARY 为已验证可执行文件。环境无需违禁特权且支持时运行 bun run test:integration 及适用的 native/USBIP 浏览器检查，使用隔离 fixture。Release 下载、可信 fixture 或必需原生路径不可用时，将该检查记录为阻塞并转授权 CI/VPS，不暗中替换 mock 或其他 sing-box 版本。不让通用 CLI 密钥进入测试子进程，不执行真实 TUN、路由或连接生产代理；保持仓库审查、CI、PRE 和发布门禁。分别记录模拟与官方 core 集成证据。
