# Codex Cloud 开发环境规范

[English](CODEX_CLOUD_ENVIRONMENTS.md) | 简体中文

状态：推荐公共基线 · 版本：1.12.0

本文定义可复用开发环境，不是常驻服务器，也不是 Codex 原生配置文件。Owner 在 ChatGPT 中创建并发布环境；本仓库维护目标规范和可复制提示词。任务分支、风险分级、测试、审查与发布门禁沿用 [AI 原生研发工作流](AI_NATIVE_DEVELOPMENT_WORKFLOW.zh-CN.md)。初始化环境不等于授权修改仓库、合并或部署。

## 环境划分

| 环境 | 建议仓库 | 候选工具链 |
| --- | --- | --- |
| `web-dev` | PureTools、WebTweaks、today-eat-what、PitchLab | Bun、Git、cf 所需通用 Node.js；按需 Wrangler、浏览器依赖。 |
| `flaremail-dev` | 仅 FlareMail | Bun、兼容的 Node.js、项目本地 Wrangler/Miniflare、按需 SQLite 工具及浏览器测试。 |
| `network-dev` | SingDeck、sing-box-vps、ProxyKit、ProxyKit-Console、ProxyKit-Gateway、SubMan、FlareTuner、reality-target-checker、Wayvex（核实实际仓库名称与归属） | 按需 Go、Python、Bun、Wayvex 项目固定 Rust/Cargo/rustfmt/clippy、ShellCheck、shfmt、Bats、jq、yq、固定 sing-box；SingDeck 按需增加项目本地前端/Buf 及浏览器工具。 |
| `general-dev` | Manifest、`KnowSky404/creator-cli` 及其他明确选中的文档、工具仓库 | Git、Bash、jq；按需 Python、Bun、gh、Pandoc、yq、ShellCheck。 |
| `native-dev-windows` | 仅 Pinora（`main`） | 仓库固定 .NET SDK、NuGet、Python；按需 PowerShell Core。 |
| `distribution-dev` | homebrew-tap、scoop-bucket | 通用 Git/gh/cf/Node.js；按需 Bash、jq、Python/Bun、PowerShell Core、Ruby、归档及 SHA-256 工具。 |

以上为规划而非实际依赖审计。创建时在仓库选择器核实名称、归属和权限，仅关联明确选中的仓库，不自动扩权。相同技术栈可复用环境，不同凭据或信任边界应隔离。采用六套环境；按实际开发技术栈而非历史默认分支划分环境，已停研技术路线不再占用共享环境专属依赖；现行策略下微信小程序发布不进入 Cloud。

### web-dev

Web 功能、响应式 UI、构建、Lint、类型检查、单元及浏览器测试。today-eat-what 在 Cloud 仅做公共源码开发、类型检查、单测、H5 构建及冒烟。小程序专项构建、监听、冒烟、预览及上传均留在 Owner 授权的固定白名单出口 VPS；保留 GitHub Actions 原有无密钥检查。web-dev 不请求或注入微信 AppID、AppSecret 或上传私钥。不执行包含 build:weapp 的聚合 bun run check。 参照 [H5 专项适配](CODEX_CLOUD_PROFILE_DETAILS.md#today-eat-what-h5-only)。Pinora 已停止 Tauri 开发，仅归属 native-dev-windows；使用 [迁移安全规范](CODEX_CLOUD_PROFILE_DETAILS.md#repository-migration-safeguards) 解除 web-dev 关联、移除过时专属配置，保留其他项目依赖及未完成工作。

PitchLab 作为浏览器优先、本地优先的应用归属 web-dev，部署目标为 Cloudflare Workers（而非 Pages）。复用现有公共工具链及可选 CLI 认证，不新增项目专属凭据或必填环境变量。参照 [PitchLab 专项适配](CODEX_CLOUD_PROFILE_DETAILS.md#pitchlab-adaptation)。

### flaremail-dev

Workers 本地模拟、按实际配置隔离 D1 等绑定、模拟邮件提供方、合成数据、迁移与 API 测试。禁止接入真实邮箱、生产绑定及真实发信。

### network-dev

Shell 测试、配置校验、规则生成、模拟集成及网络 Dashboard 开发。SingDeck 按项目生态而非前端技术栈归属 network-dev，参照 [SingDeck 专项适配](CODEX_CLOUD_PROFILE_DETAILS.md#singdeck-adaptation)。真实 TUN、路由、防火墙、systemd 及特权网络验收转至授权 VPS；不配置真实代理凭据。

ProxyKit、ProxyKit-Console、ProxyKit-Gateway 复用现有 gh、cf 认证，不新增个人 Token 请求。项目声明本地 cf 时使用锁定版本及其支持的 Node 运行时，不强制迁移 CLI。ProxyKit-Private 与 Gateway 生产运行时 Secrets 不进入本环境；Gateway 使用合成 fixture，ProxyKit 使用已校验的项目级官方规则编译器。 参照 [ProxyKit 生态专项适配](CODEX_CLOUD_PROFILE_DETAILS.md#proxykit-ecosystem-adaptation)。

Wayvex 按网络内核职责归属 network-dev。当前仓库已声明 Rust 路线，但尚无 Cargo manifest、锁文件或固定工具链；暂采用经审阅的稳定 Rust 工具链（Cargo、rustfmt、Clippy），记录精确版本，待仓库建立固定工具链及实际 feature/测试契约后遵循其定义。初始化不虚构测试、不执行 Cargo 项目初始化。无特权合成网络测试可在 Cloud 执行，真实 TUN、路由及特权集成留在授权 runner/VPS。见 [Wayvex 专项适配](CODEX_CLOUD_PROFILE_DETAILS.md#wayvex-adaptation)。

### general-dev

Markdown 与链接检查、脚本、Skills、工作流、临时 HOME 下的 Dotfiles 验证。明确选中 `creator-cli` 时，按 [CLI 验收要求](CODEX_CLOUD_PROFILE_DETAILS.md#general-dev) 使用 Bun 和合成样例验证，无需新增发布凭据或调用真实平台接口。不得执行真实多主机同步、SSH 部署、生产凭证访问或全局配置改动。

### distribution-dev

负责软件包清单、Release 产物完整性、稳定版本选择及经审阅的更新 PR。关联 homebrew-tap、scoop-bucket；默认不重复关联 Pinora 源码，Pinora 归属 native-dev-windows，公开 Release 可通过 gh 查询。遵循[软件分发工程规范](SOFTWARE_DISTRIBUTION.zh-CN.md)和[初始化提示词](../prompts/codex/cloud-environments/distribution-dev.md)。Linux Cloud 可做静态检查及归档分析，不能证明 Windows/macOS 安装、升级、卸载、签名及 Gatekeeper 验收通过；原生构建与验收留在授权平台 runner/设备。初始化不部署、不发布。

### native-dev-windows

面向 Windows 原生应用的 Linux Cloud 开发环境，目前仅 Pinora。Pinora 的 Windows 原生实现已进入 `main`，当前开发基线为 `main`。除非 Owner 明确批准其他目标，新任务分支基于 `main` 创建，PR 以 `main` 为目标。保留原 `next/native` 基线上的未完成工作；环境初始化不合并、重置或删除分支。读取当前 main 基线的 AGENTS.md、global.json、锁文件与 CI。抽查固定 .NET 10 SDK 10.0.405（禁止 rollForward）、WPF、Windows 11 x64 24H2 / Build 26100 起。使用固定 SDK、NuGet 锁定还原、Linux Windows targeting 交叉编译、公共 Core 单测及 Python 分发规则测试，不在 Linux 运行 WPF 或验收原生安装包。Windows Server 2025 CI 与 Windows 11 真机负责平台验证。因此前共享原生环境关联 FlareMail-Apple 后无法发布（Owner 实际观察，根因尚未验证），FlareMail-Apple 暂不分配 Cloud 环境。本环境不关联 Apple 项目，不配置 Swift、Swiftly、SwiftPM、Xcode 或 Apple SDK；保留 Apple 项目的分支及未完成工作，由授权 macOS 开发环境及 CI 独立承担。FlareMail 服务端/Web 仍归属 flaremail-dev。Cloud 不导入签名材料或生产凭据。参见 [Windows 专项迁移规范](CODEX_CLOUD_PROFILE_DETAILS.md#native-dev-windows)及[初始化提示词](../prompts/codex/cloud-environments/native-dev-windows.md)。

## 通用 CLI 工具链（所有环境）

所有环境统一具备 Git、GitHub 官方 CLI（gh）、Cloudflare 官方 CLI（cf，npm 包 cf）及 cf 支持的 Node.js 运行时，再按环境安装专属工具。优先复用兼容版本，否则从官方渠道安装，在 Install Script 固定经过审阅的版本，并在初始化及发布后新任务验证二进制身份、PATH 和版本。gh 参考[官方安装说明](https://cli.github.com/)，cf 参考[官方安装说明](https://developers.cloudflare.com/cf/get-started/)。cf 优先使用受支持的 Node.js 与 npm 安装（如 npm install --global cf@<reviewed-version>，替换版本占位符）；Bun 可安装包但不是 cf 支持的运行时。确认 cf 不误指 Cloud Foundry 等其他工具；无法无损解决冲突时使用官方 cloudflare 别名。[cf 1.0 已于 2026 年 12 月 8 日正式发布](https://developers.cloudflare.com/changelog/post/2026-12-08-general-availability/)。新 Cloudflare 工作优先使用经过审阅的兼容稳定版 cf，不静默升级项目锁定版本。在授权并验证迁移前，按需保留项目本地 Wrangler 和已有命令；环境配置过程中不自动执行 cf init、迁移或部署。

依照[变量规范](CODEX_CLOUD_ENVIRONMENT_VARIABLES.zh-CN.md)声明可选个人 GH_TOKEN、CLOUDFLARE_API_TOKEN；仅在明确使用方需要账户上下文时配置 CLOUDFLARE_ACCOUNT_ID。工具安装必需，凭据值由 Owner 控制；无凭据也须验证版本，提供授权值后仅执行只读认证验证。缺失或不兼容的 Token 仅阻塞依赖该凭据的操作，不阻塞无关本地开发。不得将凭据固化到准备好的文件系统。

## 固定提示词与期望状态整改

[英文固定提示词入口](../prompts/codex/cloud-environments/README.md) 不随环境内容变更；项目归属、工具链、配置、迁移与验收维护在正式规范及[专项技术附录（英文）](CODEX_CLOUD_PROFILE_DETAILS.md)。读取最新已审阅 main 或明确指定的已审阅提交，所有规范及关联标准使用同一份快照。更新时盘点真实环境，对仓库、工具、脚本/Skill、变量及密钥请求、网络规则和验收列出新增、修改、移除、保留项；仅应用必要安全变更，保留已批准例外及未完成工作，新增关联或扩权须明确授权，清理前证明资产不再被共享使用且满足迁移前置条件。报告人工 UI 步骤，复验受影响项目，已符合规范则报告无需变更。保存待 Owner 审阅后 Republish，发布后新任务复验。不维护版本专属更新提示词。

### 仓库变化后的启动检查

- 配置时记录 Manifest 来源及可获取的 SHA。无法获取提交信息时可使用一致的已审阅副本，注明版本不确定性。明确指定的提交不得替换。缺少规范时可继续只读盘点，暂缓依赖该规范的变更。
- 更新时检查 Install Script 和 Start Skill，移除启动时拉取 Manifest、解析远端引用、强制匹配历史分支、HEAD、文件或锁文件哈希的要求。尊重任务明确指定的目标，读取当前工作区，不切换或重置分支。
- 用依赖清单、锁文件、工具链和平台等输入生成缓存键。输入变化或状态缺失时校验当前工具链，按需依据当前锁文件恢复依赖，验证成功后才记录成功状态。恢复失败、版本约束不兼容或制品校验失败时阻止受影响操作，保留完整性检查并报告未完成的验证。
- 在隔离环境分别验证输入未变、无法访问 Manifest 时仅源码提交变化、锁文件有效更新、依赖清单与锁文件不一致。预期依次为复用、复用、刷新、明确报错。注明未测场景。

已有环境可用[通用增量更新](../prompts/codex/cloud-environments/universal-reconciliation.md)自动识别配置并保存安全变更供审阅。手机上可用[配置生成](../prompts/codex/cloud-environments/configuration-generation.md)执行相同检查，直接返回两段完整可复制的配置，不写入环境。替换前请核对生成时不可见的原有设置。

### 开发前同步代码

将以下步骤写入 Start Skill 和任务指令。在开发任务启动、恢复或工作区刷新时执行。建分支或编辑前，若当前工作区尚未成功检查，先补做同步。安装、配置审计和单独启动服务不依赖远端 Git。设置阶段只在临时仓库演练。

1. 检查本地指令、仓库身份、分支、工作区状态（含未跟踪文件）、进行中的 Git 操作、获准使用的远端及任务目标。尊重明确指定的提交和只读审查。仅处理当前任务选定的项目。缺少预期项目时核对仓库选择器并报告缺失项，不擅自克隆或修改关联。
2. 新任务按任务或项目规范确定基线，未指定时核实远端默认分支。继续已有分支时使用已核实的上游。以非交互方式限时拉取目标分支，例如在 Linux 上执行 `GIT_TERMINAL_PROMPT=0 timeout 30s git fetch --no-tags --no-recurse-submodules "$remote" "refs/heads/$branch"`。仅在成功后于该隔离工作区用 `git rev-parse --verify 'FETCH_HEAD^{commit}'` 记录提交，禁止复用过期结果。获准新建任务分支时，在独立干净的 worktree 中从本次拉取的基线创建，即使本地基线落后也使用新提交。不得将默认分支直接拉入已有功能分支。
3. 仅当工作区可写、干净、未固定提交、处于目标跟踪分支且没有并发 Git 操作时更新已有工作区。写入前复核分支及状态。若 HEAD 是本次拉取的上游提交的严格祖先，用已记录的提交执行 `git merge --ff-only --no-overwrite-ignore "$tip"` 并验证 HEAD。相同则跳过，本地领先时保留本地提交。工作区有改动、HEAD 分离、历史分叉、目标不明或历史不完整时保持原状。禁止自动 stash、reset、clean、强制操作、rebase、生成合并提交或推送。
4. 脱敏记录分支、目标、同步前后提交、拉取的提交和结果。拉取失败或缺少上游时标明无法确认最新状态，可继续独立的离线工作，暂缓依赖最新基线的编辑。同步后重新读取项目指令与依赖输入，再恢复依赖、构建或测试。
5. 使用临时远端和两个工作区验证上游新增提交、重复执行、本地基线落后、工作区有改动、本地领先、历史分叉、HEAD 分离、缺少上游和拉取失败。确认本地改动保留，失败后不使用缓存引用。

## 公共初始化与可复现性

所有环境初始化和增量更新时，按同一提交的[开发工作流第 6 节](AI_NATIVE_DEVELOPMENT_WORKFLOW.zh-CN.md) 只读检查所选项目的 SemVer 2.0.0 版本来源及发布校验。报告可用检查、缺口或不适用原因。不得在环境设置中修改项目版本、打标签或发布。

1. 创建环境并选择仓库，在初始化对话中提交对应[提示词](../prompts/codex/cloud-environments/README.md)。按上文处理版本信息缺失的情况；无法访问规范时请求提供规范，不得臆造或为此擅自开放全网。
2. 检查各仓库 AGENTS.md、README、版本声明、lockfile、CI、开发与测试命令，记录实际 checkout 路径、可获取的 SHA、工具版本和命令。遵循项目锁定的版本及包管理器；新兼容工具优先 Bun，但不强制迁移。先复用已有工具，按需从可信来源安装，支持时验证完整性，不执行未经审阅的远程初始化脚本。
3. 配置幂等 Install Script，使用实际路径及锁定依赖安装方式（适用时如 bun install --frozen-lockfile）。安装失败必须显式失败；不自动改写 lockfile、升级依赖、修改项目全局配置或采集秘密。各项目依赖、缓存键、构建及测试可写路径隔离；检查磁盘，仅清理确认可丢弃的产物。
4. 配置 Start Skill：记录各项目依赖新鲜度校验、开发命令、隔离端口与状态、有超时的就绪检查及清理方式。按需启动，不同时启动全部服务；CLI/文档项目无服务则明确记录。仓库刷新不会自动重跑安装和启动命令；首次使用或依赖输入变化时显式检查工具链和依赖，必要时按锁定输入重装，版本不兼容则明确失败。不得假设 Start Skill 自动执行。
5. 验证安装脚本重复执行、各选中项目至少一项代表性构建/检查/测试及适用的服务就绪情况。复用现有命令，记录命令、退出结果、跳过及阻塞事项。实际探测系统、CPU、内存、磁盘与版本，不假设订阅资源上限。不在初始化时执行生产冒烟测试。
6. 审阅配置、脚本、Skill、仓库范围、网络、凭据和私有可见性；保存，由 Owner 执行 Publish。发布后新建任务验证实际环境；初始化会话通过不代表新任务通过。必要验证不能完成时明确报告，由 Owner 决定是否接受，不得自行标记就绪。
7. 更新环境使用 Edit、重测及 Republish，再以新任务验证；已有任务状态独立。重要工作使用 Git 分支和 PR 保存，不依赖 VM 持久化。保存脱敏配置、Manifest 来源及可获取的 SHA、仓库与工具版本、已知限制及手动步骤；只有可移植且脱敏的脚本才可作为公开资产提交。

## 环境变量

遵循[环境变量与凭据规范](CODEX_CLOUD_ENVIRONMENT_VARIABLES.zh-CN.md)，管理通用默认值、各环境专属变量、项目本地配置及凭据位置。审计实际消费者，可选凭据默认留空，验收中提供脱敏配置证据。

## 安全与交付边界

- 默认私有，仅启用软件源及有明确理由的目标域名。完整公网、新凭据、外部副作用、提权必须单独授权，不绕过工作区网络策略。
- 禁止生产凭据、私有 SSH 密钥、真实客户或邮箱数据、真实代理节点配置及生产数据库。使用模拟服务、合成数据及隔离测试绑定。确需测试凭据时获得明确授权并限制权限、域名和有效期。兼容的 HTTPS 请求优先 HTTP Secrets；直接环境变量可被程序读取，须谨慎使用。不打印、不固化到镜像、不提交秘密；Manifest 不存放含密钥的文件和日志。
- 使用平台仓库授权，不新增广泛权限 PAT，不擅自扩展仓库范围。审查外部脚本及依赖，不对外部系统执行破坏性操作。
- Cloud 默认仅作为 DEV；不是 PRE/PRO。平台专属的必要测试转至授权 VPS、CI 或本地设备，不因能力缺失而降级门禁或伪造通过。
- 一个任务一个独立范围、分支和 PR，核实目标 SHA，保留无关改动，遵守项目本地指令及审查门禁。环境初始化不授权改代码、合并、发布、真实发信或部署。
- 跨设备交接记录目标、分支/HEAD SHA、验证结果、阻塞与下一步；选择合适的私有或脱敏 PR/Issue，不公开私有运维信息。

## 验收报告

报告环境名称、关联仓库及可获取的 SHA、Manifest 来源及可获取的 SHA、实际资源、工具版本、Install Script / Start Skill、逐仓库验证命令与结果、依赖刷新策略、网络白名单理由及脱敏变量清单（作用域、适用性、配置状态，不含秘密值）、手动操作、未验证能力、当前状态（初始化验证通过 / 阻塞 / 已发布且新任务验证通过）。没有证据不得宣称发布或实测完成。

官方参考：[Cloud environments](https://learn.chatgpt.com/docs/environments/cloud-environments)。产品能力及额度可能变化，依据当期界面和文档核实，不在规范中硬编码账户上限。
