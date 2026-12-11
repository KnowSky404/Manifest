# native-dev — initialization / 初始化

Select only the approved repositories in the Cloud environment picker. Paste one language block into the environment setup conversation, not a CLI /goal. / 先在 Cloud 环境选择器关联授权仓库，再复制任一语言块至环境初始化对话（不是 CLI /goal）。

## English

```text
Configure a private Codex Cloud Environment named native-dev following the same reviewed Manifest revision of:
https://github.com/KnowSky404/Manifest/blob/main/docs/CODEX_CLOUD_ENVIRONMENTS.md
https://github.com/KnowSky404/Manifest/blob/main/docs/CODEX_CLOUD_ENVIRONMENT_VARIABLES.md

Initially associate only KnowSky404/Pinora and KnowSky404/FlareMail-Apple. Tauri development is retired. Pinora's active native baseline is next/native until the Owner explicitly changes it; main may contain the legacy tree. Inspect and record the actual checkout and commit SHA. If the picker/checkout defaults to main, select next/native or fetch the authorized branch and use a clean, isolated checkout without changing the remote default branch or overwriting task work. If inaccessible, report the exact blocker; never initialize from legacy main or silently substitute a branch. Future tasks explicitly choose the native base and target task PRs to it until changed by Owner. No repository edits, merges, releases, workflow dispatch or deployment during setup.

For Pinora, read the active AGENTS.md, global.json, NuGet lockfiles, development and distribution docs and CI. Current snapshot pins .NET SDK 10.0.405 with rollForward disabled; follow the actual reviewed global.json, not latest. Install only missing pinned Linux .NET SDK, Python 3.11+ where required, Git, official gh, official cf (npm package cf) and supported Node.js for cf. PowerShell Core, jq and other tools only as required. Verify official sources, integrity where available and actual versions. No default Rust, Tauri, Bun, Xcode or GUI/installer toolchain. Do not install Windows Desktop Runtime or claim WPF runs on Linux.

For FlareMail-Apple, inspect origin/main, AGENTS.md, docs/DEVELOPMENT.md and actual source/test manifests. Current reviewed snapshot is documentation-only: Swift 6 language mode/SwiftUI, iOS first; iOS 18.0 and bundle identifier are proposals, not finalized build settings. Install or reuse a compatible official Linux Swift 6 toolchain, pin the verified exact version and check swift --version (and swift package --version). Detect actual OS/architecture and distribution support before installation; report unsupported SDK/resource/download conditions rather than bypass restrictions. Do not create an Xcode project, Package.swift, test target or CI during setup. When a Linux-compatible Swift package exists, run its documented SwiftPM build/tests with isolated scratch/cache state; never pretend SwiftUI, WebKit, Keychain or Apple SDK code compiles in Linux. No Xcode, Apple SDK or simulator install in Linux. macOS runner/local Mac owns unsigned simulator builds and tests once targets exist; real-device, signing and release gates are separate. Use synthetic mail and mocked API only; no real mailbox, service endpoint, sending, credentials or attachments. Keep FlareMail server/Web in flaremail-dev; do not auto-associate the server repo.

Configure an idempotent Install Script using separate actual checkout paths, Pinora-only locked NuGet restore, FlareMail-Apple Swift version/package checks as applicable and isolated writable build/cache state. Configure Start Skill for branch/SHA and dependency freshness checks after refresh; no persistent service, no GUI preview. Recheck SDK/lockfiles and repeat necessary locked restore on change; do not alter tracked dependency files or globally override HOME/PATH/package sources. Measure disk and clean only known disposable task artifacts. Run these commands individually (stop on failure) if still matching the active development/CI contract: dotnet restore apps/windows/Pinora.sln -p:EnableWindowsTargeting=true --locked-mode; dotnet build apps/windows/Pinora.sln -p:EnableWindowsTargeting=true -c Release --no-restore; dotnet test apps/windows/tests/Pinora.Core.Tests -c Release --no-build; python3 -m unittest discover -s scripts -p 'test_*.py'. Record exact commands and exit status. Missing SDK, failed restore/build/test or inaccessible branch is a blocker, not a pass.

Reuse existing optional personal GH_TOKEN, CLOUDFLARE_API_TOKEN (HTTP Secret requests where supported) and CLOUDFLARE_ACCOUNT_ID per Manifest; no new token or mandatory project-specific variable. Common preferences only; approved read-only auth, secrets excluded from build/test subprocesses, never echo values. Keep private visibility, package-manager access as needed and narrowly scoped official SDK/NuGet/Swift and required package hosts; no broad internet, production secrets, real screenshots, live OCR/upload, Apple certificates/private keys, App Store Connect API keys, notarization or Windows signing credentials.

Linux Cloud handles portable Core tests, Windows-targeting cross-compilation and Python distribution-rule tests. Windows Server 2025 CI and supported Windows 11 x64 devices own WPF execution, capture, clipboard, tray, DPI/multi-monitor, performance, installers and acceptance. FlareMail-Apple iOS is in scope; Pinora macOS is a later phase. Swift portable checks only where compatible, Xcode/Apple SDK builds, signing/notarization and device checks on authorized Apple-platform runners/devices. Do not automatically add other native projects or SDKs.

Report Manifest SHA, both repository branches/SHAs, actual SDK/tool versions, Install Script/Start Skill, resource use, sanitized variables/network scope, checks/results and unsupported platform gates. Save for Owner review before Publish. Verify fresh tasks for Pinora next/native and FlareMail-Apple main separately; proceed to web-dev cleanup only after Pinora readiness is confirmed.
```

## 简体中文

```text
请初始化一个名为 native-dev 的私有 Codex Cloud Environment，遵循同一已审阅 Manifest 版本的规范：
https://github.com/KnowSky404/Manifest/blob/main/docs/CODEX_CLOUD_ENVIRONMENTS.zh-CN.md
https://github.com/KnowSky404/Manifest/blob/main/docs/CODEX_CLOUD_ENVIRONMENT_VARIABLES.zh-CN.md

首批仅关联 KnowSky404/Pinora 与 KnowSky404/FlareMail-Apple。Tauri 版本已停止开发；在 Owner 明确切换前，Pinora 原生开发基线为 next/native，main 可能仍是历史实现。检查并记录实际 checkout、分支及 Commit SHA。若默认检出 main，在授权范围选择或 fetch 原生分支并使用干净隔离的 checkout，不改变远程默认分支或覆盖任务工作；无法访问则明确报告阻塞，禁止用历史 main 初始化或静默替换分支。后续开发任务明确选择原生基线，以其为任务分支来源和 PR 目标，直到 Owner 变更。初始化不修改业务仓库、不合并、不发布、不触发工作流、不部署。

Pinora 读取原生分支 AGENTS.md、global.json、NuGet 锁文件、开发/分发文档与 CI。当前抽查固定 .NET SDK 10.0.405，rollForward 禁用；以实际已审阅 global.json 为准，不盲目安装最新版。仅补齐缺失的固定 Linux .NET SDK、需要时 Python 3.11+、Git、官方 gh、官方 cf（npm 包 cf）及其受支持的 Node.js。PowerShell Core、jq 等按实际需要安装。核实官方来源、可用完整性校验及版本。默认不安装 Rust、Tauri、Bun、Xcode 或 GUI/安装器工具链；不安装 Windows Desktop Runtime，不宣称 Linux 能运行 WPF。

FlareMail-Apple 以 origin/main 为开发基线，读取 AGENTS.md、docs/DEVELOPMENT.md 及实际源码/测试声明。当前抽查仅有文档：Swift 6 语言模式/SwiftUI、iOS 优先；iOS 18.0 与 Bundle ID 为候选，不是已固化构建设置。安装或复用兼容的官方 Linux Swift 6 工具链，记录并固定经验证的精确版本，执行 swift --version、swift package --version；安装前核实实际 OS/架构与发行版支持，SDK/资源/下载不支持时报告，不绕过限制。初始化不创建 Xcode 工程、Package.swift、测试目标或 CI。后续真实兼容 Linux 的 Swift Package 存在时，按仓库契约执行 SwiftPM 构建/测试，隔离 scratch/cache；不宣称 SwiftUI、WebKit、Keychain 或 Apple SDK 代码已在 Linux 编译。不在 Linux 安装 Xcode、Apple SDK 或模拟器。实际目标建立后由 macOS runner/本地 Mac 完成无签名模拟器构建与测试，真机、签名与发布另行验收。仅用合成邮件与模拟 API，不访问真实邮箱、服务端点，不发信、不导入凭据或附件。FlareMail 服务端/Web 仍归属 flaremail-dev，不自动关联服务端仓库。

按真实 checkout 路径配置幂等 Install Script，分别执行 Pinora NuGet 锁定还原与 FlareMail-Apple Swift 版本/适用包检查，隔离各项目可写构建/缓存状态。Start Skill 负责仓库刷新后的分支/SHA、SDK、锁文件及依赖新鲜度检查，无需常驻服务或 GUI Preview。依赖输入变化后按需重复锁定还原，不改受控依赖文件，不全局覆盖 HOME/PATH/包源。记录磁盘，只清理已知可丢弃任务产物。若以下命令仍符合实际原生开发/CI 契约，则逐条执行（失败即停止），记录准确命令及退出结果：dotnet restore apps/windows/Pinora.sln -p:EnableWindowsTargeting=true --locked-mode; dotnet build apps/windows/Pinora.sln -p:EnableWindowsTargeting=true -c Release --no-restore; dotnet test apps/windows/tests/Pinora.Core.Tests -c Release --no-build; python3 -m unittest discover -s scripts -p 'test_*.py'；缺失 SDK、还原/构建/测试失败或分支不可访问均如实报告阻塞。

沿用 Manifest 通用可选个人 GH_TOKEN、CLOUDFLARE_API_TOKEN（支持时使用 HTTP Secret 请求）和 CLOUDFLARE_ACCOUNT_ID，不新增 Token 或项目专属必填变量。通用偏好按需设置，只做授权只读认证，构建/测试子进程排除 CLI 凭据，不输出值。保持私有、按需包管理器网络访问、仅允许必要官方 SDK/NuGet/Swift 及依赖包主机；不扩大互联网权限，不导入生产秘密、真实截图，不调用真实 OCR/上传服务，不接入 Apple 证书/私钥、App Store Connect API Key、公证或 Windows 签名凭据。

Linux Cloud 负责可移植 Core 单测、Windows targeting 交叉编译及 Python 分发规则测试；Windows Server 2025 CI 与受支持 Windows 11 x64 真机负责 WPF 运行、截图、剪贴板、托盘、DPI/多屏、性能、安装包及平台验收。FlareMail-Apple iOS 已纳入范围，Pinora macOS 为后续阶段；Swift 公共逻辑仅在兼容时验证，Xcode/Apple SDK 构建、签名、公证及真机检查必须在授权 Apple 平台 runner/设备完成。不要自动关联其他项目或预装未来 SDK。

报告 Manifest SHA、两个仓库分支/SHA、真实 SDK/工具版本、Install Script/Start Skill、资源使用、脱敏变量及网络范围、实际检查结果与未覆盖的平台门禁。保存供 Owner 审阅后 Publish；分别使用 Pinora next/native 和 FlareMail-Apple main 新建任务复验；确认 Pinora 就绪后再执行 web-dev 清理。
```

## Pinora Linux verification / Pinora Linux 验收

Run from the active native checkout only, after checking current repository instructions. / 仅从已核实的原生 checkout 根目录执行，以实际仓库指令为准。

```sh
dotnet --version
dotnet restore apps/windows/Pinora.sln -p:EnableWindowsTargeting=true --locked-mode
dotnet build apps/windows/Pinora.sln -p:EnableWindowsTargeting=true -c Release --no-restore
dotnet test apps/windows/tests/Pinora.Core.Tests -c Release --no-build
python3 -m unittest discover -s scripts -p 'test_*.py'
```

References / 依据: [global.json](https://github.com/KnowSky404/Pinora/blob/next/native/global.json) · [Development](https://github.com/KnowSky404/Pinora/blob/next/native/docs/development.md) · [AGENTS](https://github.com/KnowSky404/Pinora/blob/next/native/AGENTS.md) · [CI](https://github.com/KnowSky404/Pinora/blob/next/native/.github/workflows/ci.yml) · [Roadmap](https://github.com/KnowSky404/Pinora/blob/next/native/docs/roadmap.md). These are branch references for discovery; record the actual reviewed commit. / 以上分支链接仅供发现，实际使用时记录审阅提交 SHA。

## FlareMail-Apple adaptation / FlareMail-Apple 专项适配

Reviewed sources / 已审阅依据: [bootstrap commit](https://github.com/KnowSky404/FlareMail-Apple/commit/25018f120c5a998a896f3f2bc98defbc93b5ac518c270538d068e5cb8bfbf831) · [README](https://github.com/KnowSky404/FlareMail-Apple/blob/main/README.md) · [Development](https://github.com/KnowSky404/FlareMail-Apple/blob/main/docs/DEVELOPMENT.md) · [AGENTS](https://github.com/KnowSky404/FlareMail-Apple/blob/main/AGENTS.md). Recheck actual revision before setup. / 初始化前复核实际提交。

For FlareMail-Apple, inspect origin/main, AGENTS.md, docs/DEVELOPMENT.md and actual source/test manifests. Current reviewed snapshot is documentation-only: Swift 6 language mode/SwiftUI, iOS first; iOS 18.0 and bundle identifier are proposals, not finalized build settings. Install or reuse a compatible official Linux Swift 6 toolchain, pin the verified exact version and check swift --version (and swift package --version). Detect actual OS/architecture and distribution support before installation; report unsupported SDK/resource/download conditions rather than bypass restrictions. Do not create an Xcode project, Package.swift, test target or CI during setup. When a Linux-compatible Swift package exists, run its documented SwiftPM build/tests with isolated scratch/cache state; never pretend SwiftUI, WebKit, Keychain or Apple SDK code compiles in Linux. No Xcode, Apple SDK or simulator install in Linux. macOS runner/local Mac owns unsigned simulator builds and tests once targets exist; real-device, signing and release gates are separate. Use synthetic mail and mocked API only; no real mailbox, service endpoint, sending, credentials or attachments. Keep FlareMail server/Web in flaremail-dev; do not auto-associate the server repo.

FlareMail-Apple 以 origin/main 为开发基线，读取 AGENTS.md、docs/DEVELOPMENT.md 及实际源码/测试声明。当前抽查仅有文档：Swift 6 语言模式/SwiftUI、iOS 优先；iOS 18.0 与 Bundle ID 为候选，不是已固化构建设置。安装或复用兼容的官方 Linux Swift 6 工具链，记录并固定经验证的精确版本，执行 swift --version、swift package --version；安装前核实实际 OS/架构与发行版支持，SDK/资源/下载不支持时报告，不绕过限制。初始化不创建 Xcode 工程、Package.swift、测试目标或 CI。后续真实兼容 Linux 的 Swift Package 存在时，按仓库契约执行 SwiftPM 构建/测试，隔离 scratch/cache；不宣称 SwiftUI、WebKit、Keychain 或 Apple SDK 代码已在 Linux 编译。不在 Linux 安装 Xcode、Apple SDK 或模拟器。实际目标建立后由 macOS runner/本地 Mac 完成无签名模拟器构建与测试，真机、签名与发布另行验收。仅用合成邮件与模拟 API，不访问真实邮箱、服务端点，不发信、不导入凭据或附件。FlareMail 服务端/Web 仍归属 flaremail-dev，不自动关联服务端仓库。

```sh
swift --version
swift package --version
```

Toolchain verification only at bootstrap; no project build/test evidence until a compatible package or Xcode project exists. / 初始化阶段仅验证工具链；真实兼容包或 Xcode 工程建立之前，不宣称项目构建或测试通过。

## Existing native-dev — incremental update / 已有环境增量更新

```text
Reconcile existing native-dev against the reviewed Manifest baseline and active repositories. Preserve Pinora next/native and compatible .NET tooling; add explicitly selected KnowSky404/FlareMail-Apple main and its Swift toolchain. For FlareMail-Apple, inspect origin/main, AGENTS.md, docs/DEVELOPMENT.md and actual source/test manifests. Current reviewed snapshot is documentation-only: Swift 6 language mode/SwiftUI, iOS first; iOS 18.0 and bundle identifier are proposals, not finalized build settings. Install or reuse a compatible official Linux Swift 6 toolchain, pin the verified exact version and check swift --version (and swift package --version). Detect actual OS/architecture and distribution support before installation; report unsupported SDK/resource/download conditions rather than bypass restrictions. Do not create an Xcode project, Package.swift, test target or CI during setup. When a Linux-compatible Swift package exists, run its documented SwiftPM build/tests with isolated scratch/cache state; never pretend SwiftUI, WebKit, Keychain or Apple SDK code compiles in Linux. No Xcode, Apple SDK or simulator install in Linux. macOS runner/local Mac owns unsigned simulator builds and tests once targets exist; real-device, signing and release gates are separate. Use synthetic mail and mocked API only; no real mailbox, service endpoint, sending, credentials or attachments. Keep FlareMail server/Web in flaremail-dev; do not auto-associate the server repo. Preserve other approved associations and compatible tools; only add explicitly selected projects and their pinned dependencies. Recheck active branches, lockfiles, scoped credentials, Install Script and Start Skill. Validate each affected repository, distinguish Linux checks from platform CI/device gates, report blockers and resource changes. No repository mutation, signing, release or deployment. Save for Owner review before Republish and verify a fresh task.
```

```text
依据已审阅 Manifest 基线及实际项目更新现有 native-dev。保留 Pinora next/native 与兼容 .NET 工具链，新增明确选择的 KnowSky404/FlareMail-Apple main 及 Swift 工具链。FlareMail-Apple 以 origin/main 为开发基线，读取 AGENTS.md、docs/DEVELOPMENT.md 及实际源码/测试声明。当前抽查仅有文档：Swift 6 语言模式/SwiftUI、iOS 优先；iOS 18.0 与 Bundle ID 为候选，不是已固化构建设置。安装或复用兼容的官方 Linux Swift 6 工具链，记录并固定经验证的精确版本，执行 swift --version、swift package --version；安装前核实实际 OS/架构与发行版支持，SDK/资源/下载不支持时报告，不绕过限制。初始化不创建 Xcode 工程、Package.swift、测试目标或 CI。后续真实兼容 Linux 的 Swift Package 存在时，按仓库契约执行 SwiftPM 构建/测试，隔离 scratch/cache；不宣称 SwiftUI、WebKit、Keychain 或 Apple SDK 代码已在 Linux 编译。不在 Linux 安装 Xcode、Apple SDK 或模拟器。实际目标建立后由 macOS runner/本地 Mac 完成无签名模拟器构建与测试，真机、签名与发布另行验收。仅用合成邮件与模拟 API，不访问真实邮箱、服务端点，不发信、不导入凭据或附件。FlareMail 服务端/Web 仍归属 flaremail-dev，不自动关联服务端仓库。 保留其他授权关联和兼容工具，只新增明确选择的项目及其固定依赖。复核实际开发分支、锁文件、凭据作用域、Install Script 与 Start Skill；逐项目验收并区分 Linux 检查与平台 CI/真机门禁，报告阻塞与资源变化。不修改仓库、不签名、不发布、不部署。保存供 Owner 审阅后 Republish，并在新任务复验。
```
