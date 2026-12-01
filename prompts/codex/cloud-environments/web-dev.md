# web-dev — initialization / 初始化

Paste one language block into the Cloud environment setup conversation. Select actual repositories first. / 先关联实际仓库，再复制任一语言版本至 Cloud 初始化对话。

## English

```text
Configure this Codex Cloud Environment as web-dev following the complete reviewed Manifest policy:
https://github.com/KnowSky404/Manifest/blob/main/docs/CODEX_CLOUD_ENVIRONMENTS.md

Suggested repositories: PureTools, WebTweaks, today-eat-what, Pinora (frontend and portable Rust core). Work only with repositories I selected; report missing access rather than expanding it.
Candidate tools: Bun, Git, shared Node.js for cf; Wrangler/browser dependencies only when needed; repository-pinned Rust, rustfmt and clippy if Pinora is selected.
Scope: Web development, UI and responsive layout, build/lint/type checks, unit and browser tests. For today-eat-what, Cloud handles shared source development, typecheck, unit tests and H5 builds/smoke only. All local mini-program-specific builds, watch, smoke, preview and upload are reserved for the Owner's authorized VPS with fixed whitelisted egress; keep existing secret-free GitHub Actions checks unchanged. No WeChat AppID, AppSecret or upload private key is requested or injected in web-dev. Do not run the aggregate bun run check (it includes build:weapp).

If Pinora is explicitly selected, follow the Pinora adaptation in this file: use the repository-pinned Bun and Rust with rustfmt/clippy, locked dependencies, and pinora-core-only Rust checks on Linux. Keep the Pinora Bun runtime separate from cf's supported Node.js. Use its Vite port 1420 and exact PINORA_DEV_HOST only if preview requires it. Do not install Linux GUI packaging dependencies by default, run native capture or real remote OCR/upload, or treat browser/mock tests as Windows/macOS acceptance.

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

建议仓库：PureTools、WebTweaks、today-eat-what、Pinora（前端与公共 Rust core）。仅处理我在界面中实际选中的仓库；权限缺失时报告，不擅自扩权。
候选工具链：Bun、Git、cf 所需通用 Node.js；按需 Wrangler、浏览器依赖；若关联 Pinora，增加仓库固定 Rust、rustfmt、clippy。
环境职责：Web 功能、响应式 UI、构建、Lint、类型检查、单元及浏览器测试。today-eat-what 在 Cloud 仅做公共源码开发、类型检查、单测、H5 构建及冒烟。小程序专项构建、监听、冒烟、预览及上传均留在 Owner 授权的固定白名单出口 VPS；保留 GitHub Actions 原有无密钥检查。web-dev 不请求或注入微信 AppID、AppSecret 或上传私钥。不执行包含 build:weapp 的聚合 bun run check。

若已明确关联 Pinora，按本文 Pinora 专项适配执行：采用仓库固定的 Bun、Rust（含 rustfmt/clippy）及锁文件，在 Linux 验证前端和 pinora-core；Pinora 的 Bun 运行时与 cf 的受支持 Node.js 隔离。Vite 使用 1420 端口，远程预览确需时按实际主机名设置 PINORA_DEV_HOST。默认不安装 Linux GUI 打包依赖，不执行真实截图、远程 OCR/图床上传，不以浏览器或模拟测试替代 Windows/macOS 验收。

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

Preserve all selected repositories except SingDeck, which moves to network-dev after Owner confirms its new environment and unfinished work is preserved. Remove only the old association and obsolete project-specific setup when safe; do not delete repository files, branches, task work or shared tooling. If picker edits are unavailable, report the manual step. For today-eat-what, Cloud handles shared source development, typecheck, unit tests and H5 builds/smoke only. All local mini-program-specific builds, watch, smoke, preview and upload are reserved for the Owner's authorized VPS with fixed whitelisted egress; keep existing secret-free GitHub Actions checks unchanged. No WeChat AppID, AppSecret or upload private key is requested or injected in web-dev. Do not run the aggregate bun run check (it includes build:weapp). Remove obsolete WeChat variable requests and values only from this environment; preserve other scopes and VPS credentials. Preserve existing compatible runtime versions, dependency caches, Start Skill, Wrangler and project workflows. If I explicitly add Pinora, integrate it without removing existing repositories. If Pinora is explicitly selected, follow the Pinora adaptation in this file: use the repository-pinned Bun and Rust with rustfmt/clippy, locked dependencies, and pinora-core-only Rust checks on Linux. Keep the Pinora Bun runtime separate from cf's supported Node.js. Use its Vite port 1420 and exact PINORA_DEV_HOST only if preview requires it. Do not install Linux GUI packaging dependencies by default, run native capture or real remote OCR/upload, or treat browser/mock tests as Windows/macOS acceptance. Add missing official gh and cf (npm package cf, supported Node.js runtime); pin verified versions in the idempotent Install script. Configure shared CLI preferences, optional personal GH_TOKEN and CLOUDFLARE_API_TOKEN as HTTP Secret requests, and CLOUDFLARE_ACCOUNT_ID as a personal direct variable. Restrict API hosts to api.github.com and api.cloudflare.com. Request missing values through Personal vault; do not ask for tokens in chat, persist values, add production credentials, or silently switch to raw tokens. Verify CLI versions, approved read-only authentication and representative web checks; report blockers and manual settings without secrets. No repository edits, migration, deployments or write tests. Save for Owner review and Republish; verify a fresh task afterward.
```

```text
请依据 Manifest 同一已审阅版本的 Cloud 环境基线与变量规范，对现有 web-dev Environment 执行增量更新：
https://github.com/KnowSky404/Manifest/blob/main/docs/CODEX_CLOUD_ENVIRONMENTS.zh-CN.md
https://github.com/KnowSky404/Manifest/blob/main/docs/CODEX_CLOUD_ENVIRONMENT_VARIABLES.zh-CN.md

保留其他已关联仓库；SingDeck 在 Owner 确认 network-dev 已可用且未完成工作已保留后解除旧关联，安全移除过时专属初始化配置，不删除仓库文件、分支、任务工作及共享工具。无法修改仓库选择器时报告人工步骤。today-eat-what 在 Cloud 仅做公共源码开发、类型检查、单测、H5 构建及冒烟。小程序专项构建、监听、冒烟、预览及上传均留在 Owner 授权的固定白名单出口 VPS；保留 GitHub Actions 原有无密钥检查。web-dev 不请求或注入微信 AppID、AppSecret 或上传私钥。不执行包含 build:weapp 的聚合 bun run check。 仅清理本环境遗留微信变量请求和值，保留其他作用域及 VPS 凭据。保留现有兼容运行时、依赖缓存、Start Skill、Wrangler 和项目流程。若我明确新增 Pinora 仓库，在不移除原仓库的前提下完成接入。若已明确关联 Pinora，按本文 Pinora 专项适配执行：采用仓库固定的 Bun、Rust（含 rustfmt/clippy）及锁文件，在 Linux 验证前端和 pinora-core；Pinora 的 Bun 运行时与 cf 的受支持 Node.js 隔离。Vite 使用 1420 端口，远程预览确需时按实际主机名设置 PINORA_DEV_HOST。默认不安装 Linux GUI 打包依赖，不执行真实截图、远程 OCR/图床上传，不以浏览器或模拟测试替代 Windows/macOS 验收。补齐官方 gh、cf（npm 包 cf，使用受支持的 Node.js 运行），在幂等 Install Script 固定验证版本。配置通用 CLI 偏好；声明可选个人 GH_TOKEN、CLOUDFLARE_API_TOKEN 为 HTTP Secret 请求，CLOUDFLARE_ACCOUNT_ID 为普通个人变量，API 域名限制 api.github.com、api.cloudflare.com。缺失值通过 Personal vault 由 Owner 提供，不在对话索取 Token，不持久化值、不导入生产凭据、不静默切换为原始 Token。验证 CLI 版本、已授权的只读认证及代表性 Web 检查；脱敏报告阻塞及人工配置步骤。不修改业务仓库、不迁移、不部署、不执行写操作测试。保存供 Owner 审阅后 Republish，并在新任务中复验。
```

## Pinora adaptation / Pinora 专项适配

Repository / 仓库: [KnowSky404/Pinora](https://github.com/KnowSky404/Pinora). Reviewed snapshot / 本次抽查版本: [5396984](https://github.com/KnowSky404/Pinora/commit/5396984dba78ea2b4c3a0d115a3064b0da36a63e). The repository's current instructions, lockfiles and CI are authoritative; recheck before setup. / 以下为该提交的适配基线，实际初始化以当前已审阅仓库指令、锁文件和 CI 为准。

Sources / 依据: [README](https://github.com/KnowSky404/Pinora/blob/main/README.md) · [English README](https://github.com/KnowSky404/Pinora/blob/main/README.en.md) · [Development](https://github.com/KnowSky404/Pinora/blob/main/docs/development.md) · [AGENTS](https://github.com/KnowSky404/Pinora/blob/main/AGENTS.md) · [PR verification](https://github.com/KnowSky404/Pinora/blob/main/scripts/verify-pr.sh) · [CI](https://github.com/KnowSky404/Pinora/blob/main/.github/workflows/ci.yml) · [Desktop packages](https://github.com/KnowSky404/Pinora/blob/main/.github/workflows/release.yml).

### Install Script / 安装脚本

- Read .bun-version, package.json, bun.lock, bunfig.toml, rust-toolchain.toml, Cargo.toml and Cargo.lock. At the reviewed snapshot: Bun 1.4.3; Rust 1.93.0 minimal with rustfmt/clippy; React + TypeScript + Vite + Tauri 2. Use the actual pinned versions, not global latest. Preserve other projects' toolchains; use project-scoped executable paths if versions differ. Pinora's bunfig.toml uses run.bun = true; do not replace it or use npm/pnpm/Node for its scripts. Run cf outside the Bun wrapper with its supported Node.js runtime.
- Install only missing pinned tools, system linker/build essentials needed by pinora-core, and locked frontend dependencies. Rust dependencies come from Cargo.lock; fetch/build the portable core on demand. Do not prebuild all Cargo targets, install cross SDKs or Linux WebKitGTK/GUI packages merely for environment setup. If a required compile cannot run, report it and route to the appropriate platform. Keep task-writable build state separate; inspect free disk first. Recheck versions/lockfiles after repository refresh and reuse safe dependency caches without copying credentials.

- 检查 .bun-version、package.json、bun.lock、bunfig.toml、rust-toolchain.toml、Cargo.toml 与 Cargo.lock。抽查版本为 Bun 1.4.3、Rust 1.93.0（minimal，rustfmt/clippy）、React + TypeScript + Vite + Tauri 2。以实际锁定版本为准；若其他项目需要不同版本，按项目隔离工具路径。保留 Pinora 的 run.bun = true，不改用 npm/pnpm/Node 运行项目脚本；cf 在 Bun 包装之外使用受支持的 Node.js。
- 仅补齐缺失的固定工具、pinora-core 所需链接器/基础编译工具及锁定前端依赖；Rust 按 Cargo.lock 按需下载/构建公共 crate。默认不预编译整个 workspace、不装交叉 SDK 或 Linux WebKitGTK/GUI 打包依赖。必需编译无法运行时如实记录并转至对应平台。检查磁盘，隔离任务可写产物；仓库刷新后校验版本与锁文件，安全复用缓存，不复制凭据。

### Start Skill and preview / 启动与预览

Use the actual Pinora checkout. Start `bun run dev` on demand (Vite listens on `::`, port 1420, strictPort). If Cloud HTTP Preview is available, forward 1420 privately. For a remote hostname, set `PINORA_DEV_HOST` only on the Pinora command to the actual browser hostname (no scheme/port/path); do not disable Vite host validation or use a wildcard. Check for port conflicts before startup, report and resolve within authorized task scope, verify HTTP readiness and stop only the owned process. Do not change tracked Vite/Tauri configuration to force preview. Browser mode disables native operations; use existing mocks/synthetic IPC where applicable, never pretend it is a live Tauri runtime. No persistent services or real screenshots/credentials.

使用实际 Pinora checkout，按需运行 `bun run dev`（Vite 监听 `::`，1420，strictPort）。如支持 Cloud HTTP Preview，私有转发 1420。远程预览仅为 Pinora 启动命令设置实际浏览器主机名 `PINORA_DEV_HOST`（无协议、端口、路径），不禁用 Vite host 校验或设通配符。启动前检查端口冲突，按授权范围处理，检查 HTTP 就绪并只清理本任务进程。不为预览改动受版本控制的 Vite/Tauri 配置。普通浏览器模式禁用原生操作；按需使用已有 mock/合成 IPC，不假装真实 Tauri 运行。不常驻服务、不使用真实截图及凭据。

### Verification / 验收

Run applicable repository commands from the project root with only necessary variables; keep shared CLI tokens out of build/test subprocesses. / 从项目根目录按风险及适用范围运行现有命令，测试子进程仅保留必要变量，排除通用 CLI Token。

```sh
bun --version
rustc --version
cargo --version
bun install --frozen-lockfile
bun run format:check
bun run lint
bun run test
bun run build
cargo fmt --all -- --check
cargo clippy -p pinora-core --locked --all-targets -- -D warnings
cargo test -p pinora-core --locked
```

`bun run build` includes TypeScript checking; do not repeat typecheck solely for setup. Use Vitest via `bun run test`, not `bun test`. The PR gate is `bash scripts/verify-pr.sh BASE [HEAD]` (replace placeholders with real reviewed refs; HEAD must be clean and descended from BASE; CI checks the merge tree). Do not run with a fabricated base or claim setup is PR acceptance. This script scopes checks and strips ambient credentials; preserve its behavior. No default `cargo test --workspace` or `cargo clippy --workspace`: these may compile the GUI runtime. Record actual executed checks and failures; run scope-appropriate checks in fresh tasks.

`bun run build` 已包含 TypeScript 检查，不为初始化重复运行 typecheck；测试使用 Vitest 的 `bun run test`，不是 `bun test`。PR 门禁为 `bash scripts/verify-pr.sh BASE [HEAD]`（替换为真实审阅 ref，HEAD 必须干净且包含 BASE；CI 验证合并树）。不伪造基线或将初始化冒充 PR 验收。保留脚本按范围验证、隔离环境变量的行为。不默认执行 workspace 全量 Cargo test/clippy，避免意外编译 GUI runtime。报告真实检查、失败及新任务复验。

| Capability / 能力 | Acceptance location / 验收位置 |
| --- | --- |
| React UI, TypeScript, Vitest, frontend build | Cloud / 云端 |
| Portable Rust geometry, configuration and image logic | Cloud, pinora-core / 云端公共 crate |
| Browser layout, mock IPC, synthetic image fixtures | Cloud if preview/browser available; simulated only / 云端按能力模拟验证 |
| Native capture, OCR, pinning, tray, shortcuts, mixed DPI, clipboard, permissions, credential store, startup latency and upgrade | Windows/macOS real devices / 对应真机 |
| Windows x64 NSIS, macOS ARM64 and Intel DMG, signing and release | Authorized native GitHub Actions workflow; no dispatch/release/signing in setup / 授权原生 CI，初始化不触发打包发布或签名 |

Native compilation, cross-compilation, package validation and real device acceptance are distinct evidence. Keep all required Pinora gates; missing native checks are blockers when required by the change. No remote OCR/model test or MicroBin upload during initialization; no added API secrets, signing material, user data or actual screenshots. Use synthetic fixtures. Report separately per project: versions, command results, disk usage, preview readiness, unverified platform capabilities and manual next steps. Owner reviews and republishes; confirm in a fresh task.

原生编译、交叉编译、安装包校验和真机验收是不同证据，保留 Pinora 全部门禁；改动需要的原生检查缺失时仍为阻塞。初始化不执行远程 OCR/模型测试或 MicroBin 上传，不添加 API 秘密、签名材料、用户数据及真实截图，使用合成数据。逐项目报告实际版本、命令结果、磁盘、预览就绪、未覆盖平台能力与人工步骤；Owner 审阅后 Republish，再在新任务验证。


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
