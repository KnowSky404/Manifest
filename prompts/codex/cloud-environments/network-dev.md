# network-dev — initialization / 初始化

Paste one language block into the Cloud environment setup conversation. Select actual repositories first. / 先关联实际仓库，再复制任一语言版本至 Cloud 初始化对话。

## English

```text
Configure this Codex Cloud Environment as network-dev following the complete reviewed Manifest policy:
https://github.com/KnowSky404/Manifest/blob/main/docs/CODEX_CLOUD_ENVIRONMENTS.md

Suggested repositories: SingDeck, sing-box-vps, ProxyKit, ProxyKit-Console, ProxyKit-Gateway, SubMan, FlareTuner, reality-target-checker, Wayvex (verify canonical repository names/owners). Work only with repositories I selected; report missing access rather than expanding it.
Candidate tools: Go, Python, Bun, Wayvex Rust/Cargo/rustfmt/clippy, ShellCheck, shfmt, Bats, jq, yq and pinned sing-box as required; SingDeck adds project-local TypeScript/Vite/Vitest, Buf/protobuf and Playwright Chromium as needed.
Scope: Shell tests, configuration validation, rule generation, mock integrations and network dashboard development. Real TUN, routing, firewall, systemd and privileged networking acceptance belongs on an authorized VPS; no live proxy credentials.

For SingDeck, follow the project-specific adaptation below: use its pinned Bun, compatible Node, project-local Buf/protobuf tools, Playwright Chromium and a verified official sing-box fixture when required. Use explicit mock mode for ordinary UI tests, task-local synthetic endpoints for native integration, and no production endpoints or credentials.

ProxyKit, ProxyKit-Console and ProxyKit-Gateway share existing gh and cf authentication; no additional personal token requests. Use repository-pinned local cf where declared and its supported Node runtime, not a forced CLI migration. Keep ProxyKit-Private and production Gateway runtime secrets outside this environment. Use synthetic fixtures for Gateway and a verified, project-scoped official rule compiler for ProxyKit.

For Wayvex, explicitly select KnowSky404/Wayvex and read its current files. If no rust-toolchain.toml/Cargo.toml exists, install or reuse a reviewed stable Rust toolchain with Cargo, rustfmt and Clippy from official sources; record/pin the exact version in Install Script, verify tool versions only and report project build/tests not yet applicable. Do not run cargo init or invent a workspace/lockfile. Once present, respect repository pin, features, CI and lockfile; run appropriate locked Cargo checks (when a lockfile exists), formatting, Clippy and unprivileged tests. Install linker/build tools or native libraries only when required by actual dependencies. Isolate writable caches/targets, keep other project tools intact, no new credentials, no privileged TUN/routing/firewall or live proxy endpoints. Use synthetic loopback tests; required privileged/platform checks remain on authorized runners/VPS.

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

建议仓库：SingDeck、sing-box-vps、ProxyKit、ProxyKit-Console、ProxyKit-Gateway、SubMan、FlareTuner、reality-target-checker、Wayvex（核实实际仓库名称与归属）。仅处理我在界面中实际选中的仓库；权限缺失时报告，不擅自扩权。
候选工具链：按需 Go、Python、Bun、Wayvex Rust/Cargo/rustfmt/clippy、ShellCheck、shfmt、Bats、jq、yq、固定 sing-box；SingDeck 按需增加项目本地 TypeScript/Vite/Vitest、Buf/Protobuf 及 Playwright Chromium。
环境职责：Shell 测试、配置校验、规则生成、模拟集成及网络 Dashboard 开发。真实 TUN、路由、防火墙、systemd 及特权网络验收转至授权 VPS；不配置真实代理凭据。

SingDeck 按本文专项适配执行：使用仓库固定 Bun、兼容 Node、项目本地 Buf/Protobuf 工具、Playwright Chromium，以及按需经验证的官方 sing-box 测试二进制。普通 UI 测试使用显式 mock，原生 API 集成仅用任务独享的合成端点，不导入生产端点和凭据。

ProxyKit、ProxyKit-Console、ProxyKit-Gateway 复用现有 gh、cf 认证，不新增个人 Token 请求。项目声明本地 cf 时使用锁定版本及其支持的 Node 运行时，不强制迁移 CLI。ProxyKit-Private 与 Gateway 生产运行时 Secrets 不进入本环境；Gateway 使用合成 fixture，ProxyKit 使用已校验的项目级官方规则编译器。

Wayvex 仅在明确关联 KnowSky404/Wayvex 后适配。检查当前仓库文件；若尚无 rust-toolchain.toml/Cargo.toml，使用官方来源安装或复用经审阅的稳定 Rust（Cargo、rustfmt、Clippy），在 Install Script 记录并固定精确版本，仅验证工具版本，报告项目构建/测试暂不适用。不执行 cargo init、不虚构 workspace/锁文件。后续存在工程时遵循仓库固定工具链、feature、CI 与锁文件；按适用范围执行 Cargo 锁定检查（存在锁文件时）、格式、Clippy 及无特权测试。链接器/构建工具及原生库按实际依赖补齐，隔离可写缓存/target，保留其他项目工具，不新增凭据，不执行特权 TUN/路由/防火墙或连接真实代理端点。使用合成 loopback 测试；必需特权/平台检查留在授权 runner/VPS。

通用必备工具：Git、官方 gh、官方 cf（npm 包 cf）及 cf 支持的 Node.js。复用兼容版本，在 Install Script 固定已验证版本。cf 使用 Node.js 运行而非 Bun，保留项目本地 Wrangler，不迁移项目。

读取并记录已审阅的 Manifest Commit SHA，检查各仓库 AGENTS.md、依赖锁文件、版本声明、CI 与测试，保留现有技术栈和包管理器，仅安装必要工具。配置并验证幂等 Install Script 与逐项目 Start Skill，显式处理仓库刷新后的依赖校验、按需服务启动、就绪检查和清理，隔离各项目可写状态。逐仓库运行代表性验证，报告实际命令及结果、工具版本、资源、网络需求、阻塞事项和手动步骤。

读取同一已审阅 Manifest 版本中的通用及本环境专属变量规范：https://github.com/KnowSky404/Manifest/blob/main/docs/CODEX_CLOUD_ENVIRONMENT_VARIABLES.zh-CN.md
检查示例 env 文件、实际读取逻辑、CI 及项目配置，仅设置安全且适用的非敏感值，优先使用忽略的项目本地配置而非重复全局变量。依据变量规范配置通用 CLI 偏好并声明可选个人 GH_TOKEN、CLOUDFLARE_API_TOKEN、CLOUDFLARE_ACCOUNT_ID 请求，不自动填入凭据、不重复定义。验证版本及已授权的只读认证，报告缺失凭据、代理兼容性和准确人工步骤，不暴露秘密值。验证缺少可选凭据时仍可正常开发。

环境保持私有，网络最小权限，使用合成数据，不配置生产凭据，不修改业务仓库、不合并、不部署、不绕过必要门禁。规范无法读取时请我提供。保存已验证配置供我审阅，未经确认不得 Publish；同时提供发布后新任务验收清单。
```

## Existing network-dev — incremental update / 已有环境增量更新

```text
Update the existing network-dev Codex Cloud Environment using the latest reviewed Manifest baseline, variable guide and the SingDeck adaptation in this file. Explicitly add only the Owner-selected missing repositories from SingDeck, ProxyKit, ProxyKit-Console, ProxyKit-Gateway and Wayvex; apply the corresponding project adaptations below. ProxyKit, ProxyKit-Console and ProxyKit-Gateway share existing gh and cf authentication; no additional personal token requests. Use repository-pinned local cf where declared and its supported Node runtime, not a forced CLI migration. Keep ProxyKit-Private and production Gateway runtime secrets outside this environment. Use synthetic fixtures for Gateway and a verified, project-scoped official rule compiler for ProxyKit. For Wayvex, explicitly select KnowSky404/Wayvex and read its current files. If no rust-toolchain.toml/Cargo.toml exists, install or reuse a reviewed stable Rust toolchain with Cargo, rustfmt and Clippy from official sources; record/pin the exact version in Install Script, verify tool versions only and report project build/tests not yet applicable. Do not run cargo init or invent a workspace/lockfile. Once present, respect repository pin, features, CI and lockfile; run appropriate locked Cargo checks (when a lockfile exists), formatting, Clippy and unprivileged tests. Install linker/build tools or native libraries only when required by actual dependencies. Isolate writable caches/targets, keep other project tools intact, no new credentials, no privileged TUN/routing/firewall or live proxy endpoints. Use synthetic loopback tests; required privileged/platform checks remain on authorized runners/VPS. For SingDeck migration, preserve all existing associations, compatible runtimes, caches, CLI auth requests and valid project workflows. Install only missing project-pinned tools, prepare locked dependencies, mock preview and scoped browser tests, and verify the pinned official integration fixture when required and supported. Use SINGDECK_E2E_PORT and SING_BOX_BINARY only in SingDeck commands. Keep mock versus native evidence distinct; do not add production endpoints, tokens or privileged networking. Preserve all existing CI/release gates. Report resource usage, actual checks, unsupported capabilities and required manual actions; no business repository edits, deployment or credential changes. Save for Owner review and Republish, then verify a fresh task; remove the old web-dev SingDeck association only if that migration is still pending. If network-dev is not yet created, use the initialization prompt instead.
```

```text
请依据 Manifest 最新已审阅的环境基线、变量规范及本文 SingDeck 专项适配，对现有 network-dev Codex Cloud Environment 执行增量更新。仅添加我明确选择且尚未关联的 SingDeck、ProxyKit、ProxyKit-Console、ProxyKit-Gateway、Wayvex 仓库，按本文对应专项适配执行。ProxyKit、ProxyKit-Console、ProxyKit-Gateway 复用现有 gh、cf 认证，不新增个人 Token 请求。项目声明本地 cf 时使用锁定版本及其支持的 Node 运行时，不强制迁移 CLI。ProxyKit-Private 与 Gateway 生产运行时 Secrets 不进入本环境；Gateway 使用合成 fixture，ProxyKit 使用已校验的项目级官方规则编译器。 Wayvex 仅在明确关联 KnowSky404/Wayvex 后适配。检查当前仓库文件；若尚无 rust-toolchain.toml/Cargo.toml，使用官方来源安装或复用经审阅的稳定 Rust（Cargo、rustfmt、Clippy），在 Install Script 记录并固定精确版本，仅验证工具版本，报告项目构建/测试暂不适用。不执行 cargo init、不虚构 workspace/锁文件。后续存在工程时遵循仓库固定工具链、feature、CI 与锁文件；按适用范围执行 Cargo 锁定检查（存在锁文件时）、格式、Clippy 及无特权测试。链接器/构建工具及原生库按实际依赖补齐，隔离可写缓存/target，保留其他项目工具，不新增凭据，不执行特权 TUN/路由/防火墙或连接真实代理端点。使用合成 loopback 测试；必需特权/平台检查留在授权 runner/VPS。 如涉及 SingDeck 迁移，保留原有关联、兼容运行时、缓存、CLI 认证请求及项目流程。仅补齐缺失的项目锁定工具链、依赖、mock 预览及按范围浏览器测试；必需且环境支持时验证固定官方集成 fixture。SINGDECK_E2E_PORT、SING_BOX_BINARY 仅用于 SingDeck 命令；区分 mock 与原生证据，不增加生产端点、Token 或特权网络。保留所有既有 CI/发布门禁。报告资源、实际检查结果、未覆盖能力及人工操作，不修改业务仓库、不部署、不变更真实凭据。保存待我审阅 Republish，再用新任务验证；仅在 SingDeck 迁移尚未完成时解除其 web-dev 原关联。若 network-dev 尚未创建，则使用本文初始化提示词。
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

## ProxyKit ecosystem adaptation / ProxyKit 生态专项适配

Reviewed sources / 已审阅依据: [ProxyKit](https://github.com/KnowSky404/ProxyKit/commit/82453da88cd30e8c5ec23995b115cdd4ec581106) · [ProxyKit-Console](https://github.com/KnowSky404/ProxyKit-Console/commit/3d687e4dc899bbd5860a5b167911133a3445a3d6) · [ProxyKit-Gateway](https://github.com/KnowSky404/ProxyKit-Gateway/commit/37b59fd03f01867d27e1aeb8d9f73c13036ee6a9). Recheck AGENTS.md, package.json, lockfiles and CI on the actual selected revision. / 初始化以实际选中版本为准。

All three currently pin Bun 1.4.4. Console requires Node 24+; Console and Gateway pin cf 1.0.0-beta.27 in project dependencies at the reviewed snapshot. Use the already configured gh, cf and shared approved CLI authentication (GH_TOKEN, CLOUDFLARE_API_TOKEN, CLOUDFLARE_ACCOUNT_ID). Respect the local locked cf CLI via project scripts; do not replace its version with a global upgrade or migrate to Wrangler. No new token requests, additional login, production scopes or automatic deployment. Verify versions and applicable read-only auth without displaying tokens; report proxy/auth compatibility blockers. Keep existing shared tools/caches and isolate per-project writable state, ports and test credentials.

三个项目当前均锁定 Bun 1.4.4。Console 要求 Node 24+；抽查时 Console/Gateway 项目依赖均固定 cf 1.0.0-beta.27。复用现有 gh、cf 与已授权的通用 CLI 认证（GH_TOKEN、CLOUDFLARE_API_TOKEN、CLOUDFLARE_ACCOUNT_ID）。项目脚本优先使用锁定的本地 cf，不用全局升级覆盖，不迁移为 Wrangler。不新增 Token 请求、不重新登录、不扩大生产权限、不自动部署。检查版本及适用的只读认证，不展示 Token；报告代理/认证兼容性阻塞。保留共享工具/缓存，隔离各项目可写状态、端口及测试凭据。

| Repository | Cloud verification / 云端验收 |
| --- | --- |
| ProxyKit | Public rule generation/validation; official SRS compiler; no private inputs / 公开规则生成、校验与官方 SRS 编译，不读私人输入 |
| ProxyKit-Console | Public catalog, cf build, Vitest and Playwright Chromium desktop/mobile / 公共目录、构建、单测及浏览器 |
| ProxyKit-Gateway | cf types/build and mocked Worker security/auth tests / 类型生成、构建与模拟 Worker 安全鉴权测试 |

### ProxyKit

Install locked dependencies with bun install --frozen-lockfile. Resolve the official sing-box compiler pinned by current CI (observed 1.14.4); verify its architecture-specific trusted SHA-256 and set SING_BOX_BIN only for ProxyKit commands. Do not reuse SingDeck's 1.14.0 fixture or skip SRS validation. Run bun run rules:verify, and applicable rules:validate/build/check using the repository's command contract. Use temporary output or an isolated task worktree and inspect generated differences; do not commit/push generated assets during environment setup. No ProxyKit-Private association or private builds.

按锁文件安装，依据当前 CI 下载并校验官方 sing-box 编译器（抽查为 1.14.4），仅在 ProxyKit 命令中设置 SING_BOX_BIN，不复用 SingDeck 的 1.14.0 fixture，不跳过 SRS 验证。执行 bun run rules:verify 与适用的 rules:validate/build/check，按仓库契约使用临时输出或独立任务 worktree，检查产物差异，初始化不提交产物、不推送。不关联 ProxyKit-Private，不做私人构建。

### ProxyKit-Console

Use bun install --frozen-lockfile, bun run check, and bun run test:e2e as applicable. Reuse Playwright Chromium dependencies. Start bun run dev on demand; observed Vite loopback port 5173, verify actual listener and private preview support before forwarding. Keep strict host/security validation. Public catalog sync is not a routine setup operation: if explicitly needed, use existing authorized gh to inspect only the fixed public repository, review generated catalog differences and run catalog:validate. Never sync private catalog entries. No application credentials are required for public V1.

按需执行 bun install --frozen-lockfile、bun run check、bun run test:e2e，复用 Playwright Chromium。按需 bun run dev，抽查 Vite loopback 端口 5173，转发前核实实际监听及私有预览能力，不削弱安全校验。catalog:sync 不作为常规初始化；明确需要时使用现有已授权 gh，仅访问固定公开仓库，检查生成差异并执行 catalog:validate，不同步私人目录。公共 V1 无需应用凭据。

### ProxyKit-Gateway

Use bun install --frozen-lockfile, bun run check and applicable bun audit. The typecheck script invokes cf workers types; cf build and the project test tooling use cloudflare.config.ts. Existing wrangler.config.ts supplies local HTTPS settings only, not an alternative deployment source. Keep cf as the command entry point. Start bun run dev only with synthetic isolated bindings and verified local HTTPS/readiness if needed; no real private upstream or real device credentials. Use existing test fixtures; do not set actual GITHUB_READ_TOKEN or DEVICE_AUTH in Cloud. Never derive runtime secrets from shared CLI tokens. No cf deploy, secret changes, device provisioning, real subscription fetches or production smoke checks during setup.

使用 bun install --frozen-lockfile、bun run check 及适用的 bun audit。typecheck 调用 cf workers types；cf build 与测试工具读取 cloudflare.config.ts，现有 wrangler.config.ts 仅提供本地 HTTPS 设置，不是另一套部署配置。保留 cf 命令入口。仅在需要且具备合成隔离绑定、本地 HTTPS/就绪验证时启动 bun run dev，不连接真实私人上游、不使用真实设备凭据。使用已有 fixture，不在 Cloud 设置真实 GITHUB_READ_TOKEN、DEVICE_AUTH，不从通用 CLI Token 派生运行时 Secrets。初始化不部署、不修改 Secrets、不创建设备凭据、不拉取真实订阅、不做生产冒烟。

Record actual tool versions, scoped checks, compiler integrity, test isolation, resource usage and blocked capabilities. Keep all repository CI/review/release gates unchanged. Save for Owner approval and Republish, then verify a fresh task. / 记录实际工具版本、检查结果、编译器完整性、测试隔离、资源及阻塞能力；保持各仓库 CI/审查/发布门禁。待 Owner 确认 Republish 后新任务复验。

## Wayvex adaptation / Wayvex 专项适配

[Repository / 仓库](https://github.com/KnowSky404/Wayvex) · [README](https://github.com/KnowSky404/Wayvex/blob/main/README.md). At review, the main tree contains README, LICENSE and .gitignore only; no Cargo project or CI is present. / 抽查时 main 仅有 README、LICENSE 和 .gitignore，尚无 Cargo 工程或 CI。

For Wayvex, explicitly select KnowSky404/Wayvex and read its current files. If no rust-toolchain.toml/Cargo.toml exists, install or reuse a reviewed stable Rust toolchain with Cargo, rustfmt and Clippy from official sources; record/pin the exact version in Install Script, verify tool versions only and report project build/tests not yet applicable. Do not run cargo init or invent a workspace/lockfile. Once present, respect repository pin, features, CI and lockfile; run appropriate locked Cargo checks (when a lockfile exists), formatting, Clippy and unprivileged tests. Install linker/build tools or native libraries only when required by actual dependencies. Isolate writable caches/targets, keep other project tools intact, no new credentials, no privileged TUN/routing/firewall or live proxy endpoints. Use synthetic loopback tests; required privileged/platform checks remain on authorized runners/VPS.

Wayvex 仅在明确关联 KnowSky404/Wayvex 后适配。检查当前仓库文件；若尚无 rust-toolchain.toml/Cargo.toml，使用官方来源安装或复用经审阅的稳定 Rust（Cargo、rustfmt、Clippy），在 Install Script 记录并固定精确版本，仅验证工具版本，报告项目构建/测试暂不适用。不执行 cargo init、不虚构 workspace/锁文件。后续存在工程时遵循仓库固定工具链、feature、CI 与锁文件；按适用范围执行 Cargo 锁定检查（存在锁文件时）、格式、Clippy 及无特权测试。链接器/构建工具及原生库按实际依赖补齐，隔离可写缓存/target，保留其他项目工具，不新增凭据，不执行特权 TUN/路由/防火墙或连接真实代理端点。使用合成 loopback 测试；必需特权/平台检查留在授权 runner/VPS。

```sh
rustc --version
cargo --version
rustfmt --version
cargo clippy --version
```

These are toolchain checks, not proof that Wayvex builds. Once a real Cargo project exists, derive exact commands from its repository contracts. / 以上仅为工具链检查，不代表 Wayvex 已构建通过；真实 Cargo 工程建立后按仓库契约确定具体命令。
