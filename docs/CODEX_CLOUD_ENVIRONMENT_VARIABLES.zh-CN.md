# Codex Cloud 环境变量与凭据规范

[English](CODEX_CLOUD_ENVIRONMENT_VARIABLES.md) | 简体中文

状态：推荐公共配置 · 版本：1.8

本文配合 [Cloud 环境基线](CODEX_CLOUD_ENVIRONMENTS.zh-CN.md) 使用。以下是推荐值，而非 Codex 原生配置文件，也不是各仓库完整变量清单。不要将整篇文档粘贴至变量编辑器；先核实当前项目契约、工作区限制和实际运行环境。

## 配置分层

| 位置 | 用途 |
| --- | --- |
| Environment variables | 环境专属非敏感配置及明确的个人 Key 请求 |
| Personal vault | 共享个人默认值的优先来源；通用偏好及明确批准的共享 CLI Token 使用 All environments，较窄权限使用 Selected environments |
| 项目本地配置 | 由已审阅示例生成 Git 忽略的 .env/.dev.vars，或命令级变量 |
| HTTP Secrets | 单独授权的测试 HTTPS 凭据，限定目标域名 |
| GitHub Actions / 授权发布系统 | 生产凭据和发布配置，不迁入 Cloud DEV |

Personal vault 仅向请求对应 Key 的环境注入值，指定环境的个人值优先于个人通用值。除明确记录的覆盖关系外，不重复定义同一 Key；实际 dotenv 优先级按项目验证，不作统一假设。直接变量与 HTTP Secret 不得使用相同 Key。

## Vault 优先与增量整改

Personal vault 优先、Environment 按需声明、Project 局部覆盖、Release 凭据隔离。下列 13 项通用偏好均为候选，不要求全量填写。避免在环境自有变量或密钥中重复维护共享值，保留已批准的局部覆盖。迁移时盘点 Key、类型、作用域和使用方，不读取或输出秘密值；由 Owner 创建获准共享条目，环境声明请求和允许域名，验证只读 CLI 及无可选凭据时的本地工作，确认共享替代生效后才移除冗余环境专属条目。核实使用方与适用的账户自动识别后移除无用 Account ID 请求，保留必要覆盖及其他作用域。不自动删除、吊销或轮换 Owner Vault 条目；报告准确人工 UI 步骤，Republish 后新任务复验。

## 所有环境通用变量

通用默认值优先使用 Personal vault / All environments，仅在适用环境声明请求。保留平台管理的配置；项目及测试明确要求优先。

| Key | 建议值 | 条件 |
| --- | --- | --- |
| TZ | Asia/Shanghai | 交互与日志时区偏好；UTC 或时区敏感测试按需覆盖 |
| LANG | C.UTF-8 | 确认系统支持，不支持则保留默认 |
| EDITOR | vim | 可选，已安装才设置 |
| VISUAL | vim | 可选，已安装才设置 |
| GIT_PAGER | cat | 可选，避免非交互 Git 分页 |
| PIP_DISABLE_PIP_VERSION_CHECK | 1 | 使用 pip 时可选 |
| NO_UPDATE_NOTIFIER | 1 | 兼容 CLI 工具可选，不替代安全更新策略 |

Cloud UI 最小推荐项为 TZ 和系统支持的 LANG，其余偏好无需全量设置。不要全局覆盖 CI=true、NODE_ENV、LC_ALL、PATH、CODEX_HOME、HTTP_PROXY、HTTPS_PROXY、ALL_PROXY 或 NO_PROXY；确有需要按命令配置且不得绕过网络控制。Codex 自身无需 OPENAI_API_KEY。

## 通用 CLI 变量及认证（所有环境）

以下非敏感 CLI 偏好优先使用 Personal vault / All environments，按需声明请求并保留已批准覆盖值：

| Key | Value | 用途 |
| --- | --- | --- |
| GH_PROMPT_DISABLED | 1 | 禁止 gh 交互提示 |
| GH_PAGER | cat | 非交互输出 |
| GH_TELEMETRY | false | 关闭 gh 遥测 |
| CF_SEND_TELEMETRY | false | 关闭 cf 遥测 |
| CF_QUIET | 1 | 关闭 cf 动态进度，不隐藏结果 |
| WRANGLER_SEND_METRICS | false | 关闭 Wrangler 遥测 |

参考 [gh 环境变量](https://cli.github.com/manual/gh_help_environment)及 [cf 环境变量](https://developers.cloudflare.com/cf/environment-variables/)。不为抑制提示全局设置 CI，采用非交互命令及明确授权的账户/Zone 上下文；不覆盖 API 端点、自定义认证请求头或开启 HTTP 调试。

以下两个可选 CLI 认证 Key 是 Personal vault / All environments 的候选；须经 Owner 审核权限后批准，六个环境按需声明：

| Key | 配置位置 / 类型 | 允许目标 / 用途 |
| --- | --- | --- |
| GH_TOKEN | Personal vault / Network secret（HTTP Secrets 请求） | api.github.com；授权仓库范围内的 GitHub API 操作 |
| CLOUDFLARE_API_TOKEN | Personal vault / Network secret（HTTP Secrets 请求） | api.cloudflare.com；授权测试资源或最小权限只读访问 |

gh 统一用 GH_TOKEN（优先于 GITHUB_TOKEN），保留平台已有 Git 认证，不覆盖 clone/push 机制；避免两个别名配置冲突。cf 与 Wrangler 可共用 Cloudflare Token 和 Account ID 环境变量，但本地登录 Profile 不互通。权限不同时使用 Selected environments；共享 Token 必须满足所有请求环境的最小权限要求。CLOUDFLARE_ACCOUNT_ID 不再默认请求：支持时优先 CLI 自动识别账户；仅在明确 API/客户端或多账户场景需要时按使用方配置非敏感账户标识。不假设所有客户端及 Token 都支持自动发现。Manifest 不记录真实 Token 或 Account ID。缺少可选值不阻塞本地开发。禁止生产/部署 Token 或广泛权限 PAT，按仓库、账户、Zone 和操作最小授权；有凭据不等于授权修改资源。

在 Personal vault 新增对应 Key 和 Type，选择适用环境并保存；环境须声明请求该 Key，并在环境中配置允许域名（个人值不会自动开放域名）。初始仅允许两个 API 主机，安装下载域名按需独立开放，不扩大秘密适用域名。HTTP Secret 替换要求兼容的代理 HTTPS 请求，分别验证 gh、cf；Git HTTPS、Release 上传、其他域名及绕过代理的客户端不保证可用。不绕过 TLS/代理限制、不打印请求头、不持久化认证 Profile，不自动改用原始 Token。若 HTTP 替换失败，报告原因；只有 Owner 单独批准后才能以最小权限直接个人变量替代 HTTP Secret 请求（不重复定义），不得暴露原值。

只读验收：检查 node --version、gh --version、cf --version（或 cloudflare 别名）。已提供授权凭据时，用 gh api user --jq .login、gh repo view OWNER/REPO --json nameWithOwner（替换为选中仓库）及 cf auth whoami，再执行与实际授权和测试上下文匹配的最小范围只读 API 查询。报告仅保留成功/失败及认证来源，对身份和资源输出脱敏；whoami 成功不代表具备目标资源权限。不执行 gh auth token、HTTP 调试、env dump、gh auth login/setup-git、cf auth login、部署或写操作作为验收。发布/重新发布后在新任务复验。

## 各环境专属变量

### web-dev

| Key | 建议值 | 位置 / 用途 |
| --- | --- | --- |
| WRANGLER_SEND_METRICS | false | 使用 Wrangler 时配置在共享偏好请求 |
| PUBLIC_BASE_PATH | 本地开发为 / | 仅 today-eat-what，项目内配置；目标构建按实际路径调整 |
| TARO_APP_ID | Cloud 留空 | 仅固定出口 VPS，由 Owner 提供授权 AppID |
| WEAPP_DESC | Cloud 留空 | 仅 VPS 发布命令 |
| WEAPP_PRIVATE_KEY_PATH | Cloud 留空 | 仅 VPS 使用仓库外绝对路径，私钥权限 0600 |
| 微信 AppSecret / 上传私钥 / 编码后的私钥 | 不在 Cloud 配置 | 不作为普通变量、Personal vault 请求、HTTP Secret 或快照 |
| PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD | 不设置 | 遵循项目浏览器安装流程，不跳过必要下载 |

抽查配置暂未发现 PureTools、WebTweaks 必须额外填写的 Cloud UI 变量；仍需核实源码读取逻辑。接口测试使用本地合成数据。today-eat-what 的 H5 不需要微信凭据；上传私钥须本地读取参与密码学运算，不适用 HTTP Secret 替换。实际密钥与白名单留在授权固定出口 VPS，不为 Cloud 关闭白名单。移除 web-dev 中遗留微信变量请求及环境自有值；若 Personal vault 条目同时供其他环境使用，仅移除此环境的访问范围，保留其他授权用途。需要 UI 操作时由 Owner 处理，不删除 VPS 文件、不吊销密钥、不输出值。参照[小程序发布清单](https://github.com/KnowSky404/today-eat-what/blob/main/docs/weapp-release-checklist.md)。

Pinora 已迁移至 native-dev。清理 web-dev 中遗留 PINORA_DEV_HOST 及其他 Pinora 专属变量请求和值。仅在确认 CARGO_TARGET_DIR 或临时目录覆盖为旧 Pinora 独占时移除，保留共享作用域与其他项目配置；不吊销或输出凭据。

### flaremail-dev

使用 Wrangler 时共享偏好请求设置 WRANGLER_SEND_METRICS=false。优先根据 FlareMail 的 [.dev.vars.example](https://github.com/KnowSky404/FlareMail/blob/main/.dev.vars.example) 生成 Git 忽略的任务本地 .dev.vars，而非在 Cloud UI 重复配置。先核实实际运行时及本地认证初始化逻辑，不接入真实账户及远程绑定。

| Key | 本地示例值 | 用途 |
| --- | --- | --- |
| APP_ENV | development | DEV |
| ALLOW_FAKE_SERVICES | true | 本地模拟服务 |
| OUTBOUND_PROVIDER | demo | 仅模拟发信 |
| AUTH_MODE | local | 本地认证 |
| TELEGRAM_ENABLED | false | 不接入真实 Bot |
| AUTO_REPLY_ENABLED | true | 仓库示例，仅在模拟发信得到验证后启用 |
| INBOUND_NOTIFICATION_ENABLED | true | 仓库示例，仅在隔离模拟通知得到验证后启用 |
| APP_BASE_URL | http://127.0.0.1:8787 | 按实际本地服务端口调整 |

以上为仓库示例而非完整变量契约。必须核实无真实发信、通知、外部 API 或生产存储副作用；不能证明模拟交付时关闭自动回复和通知。使用临时本地数据、合成身份，按授权执行本地迁移和认证初始化。含凭据的忽略文件在支持时使用 0600 权限，不将真实凭据或私有邮箱固化进发布文件系统。

### network-dev

| Key | 建议值 | 位置 / 用途 |
| --- | --- | --- |
| WRANGLER_SEND_METRICS | false | 关联 SubMan 等 Wrangler 项目时共享偏好请求配置 |
| GOTOOLCHAIN | 项目声明或默认 | 遵循 go.mod 与 CI，不全局覆盖 |
| GOPROXY | 默认 | 无明确需要不硬编码镜像 |
| SINGBOX_BINARY_114 | 实际验证的二进制路径 | 当前测试契约需要时，仅 sing-box-vps 测试命令 |
| SINGBOX_BINARY_113 | 实际验证路径或不设置 | 仅当前兼容性测试需要时使用 |

按当前仓库测试与 CI 确认路径和版本，不假设宿主机路径；带版本后缀的变量是已观察到的示例，不保证永久不变。不导入真实代理订阅、节点凭据、SSH 私钥及生产 Cloudflare 绑定；特权网络测试留在授权测试主机。

SingDeck（现仅归属 network-dev，见[专项适配](CODEX_CLOUD_PROFILE_DETAILS.md#singdeck-adaptation)）：

| Key | 建议值 | 位置 / 用途 |
| --- | --- | --- |
| SINGDECK_E2E_PORT | 默认 4173，仅端口冲突时指定空闲端口 | 仅 SingDeck Playwright 命令 |
| SING_BOX_BINARY | 实际验证的官方 fixture 路径 | 仅 SingDeck 原生 API 集成测试命令，不与 sing-box-vps 的 SINGBOX_BINARY_114 混用 |

不导入生产端点、API Token、真实代理订阅或私有配置。使用显式 mock 或隔离的官方 core 测试 fixture；常规浏览器/测试子进程不注入通用 CLI 凭据。无新增必填 Cloud UI 变量。

ProxyKit 生态（ProxyKit、ProxyKit-Console、ProxyKit-Gateway）：

| Key | 建议值 | 位置 / 用途 |
| --- | --- | --- |
| GH_TOKEN、CLOUDFLARE_API_TOKEN | 已授权的现有值 | 复用通用 CLI 配置，不新增个人凭据请求或扩大权限 |
| SING_BOX_BIN | 已校验的官方编译器路径 | 仅 ProxyKit 规则命令；当前 CI 为 1.14.4，与 SingDeck 的 SING_BOX_BINARY（1.14.0）隔离 |
| GITHUB_READ_TOKEN、DEVICE_AUTH | 必要时仅使用合成 fixture | 仅 Gateway 本地测试绑定，不在 Cloud UI、Personal vault、HTTP Secrets 或准备快照存放真实值 |

Console 公共 V1 无需应用 Secrets，不将凭据写入 VITE_* 或前端产物。Gateway 生产运行时 Secrets 独立于 gh/cf 认证，不将 GH_TOKEN 转作 GITHUB_READ_TOKEN，不复用真实 DEVICE_AUTH。本环境不接入私人仓库、真实订阅 URL 或私人数据。仅在已审阅仓库需要时生成忽略的本地测试配置，使用合成 fixture，不请求真实私人上游。见[生态专项适配](CODEX_CLOUD_PROFILE_DETAILS.md#proxykit-ecosystem-adaptation)。

Wayvex 不新增必填环境变量或个人凭据。RUSTUP_TOOLCHAIN、CARGO_HOME、CARGO_TARGET_DIR 保持项目默认或任务作用域，不覆盖其他项目、不跨任务共享可写构建产物。遵循后续仓库固定工具链与锁文件。不配置真实节点凭据、订阅链接、私钥、特权网络或生产端点；使用合成 loopback fixture，仅允许必要官方 Rust/crates.io 来源。见 [Wayvex 专项适配](CODEX_CLOUD_PROFILE_DETAILS.md#wayvex-adaptation)。

### general-dev

按需使用通用变量，无额外必填的项目专属 Cloud UI 变量。验证 Dotfiles 时按测试设置临时 HOME/XDG 路径，不全局覆盖 Cloud 管理的 HOME 或改变真实主机配置。无额外专属 HTTP Secrets。

### native-dev

Pinora、FlareMail-Apple 均不新增必填 Cloud UI 变量或凭据。沿用通用可选 gh/cf 个人配置，不扩大权限。读取原生分支 global.json 与锁文件；固定 SDK 如需 DOTNET_ROOT/PATH 则仅在任务作用域设置，NUGET_PACKAGES 仅按需用于隔离依赖缓存，临时目录覆盖仅限任务。DOTNET_CLI_TELEMETRY_OPTOUT=1 与 DOTNET_NOLOGO=1 为可选非敏感偏好。不全局改写 HOME、PATH 或包源。构建及测试子进程排除 CLI 凭据，使用合成数据，不调用真实 OCR/上传服务。Apple 签名证书/私钥、App Store Connect API Key、公证凭据及 Windows 签名材料保留在授权平台发布系统，不导入 Cloud。Linux 不宣称具备 Xcode/Apple SDK 能力。按实际需求审阅并仅允许必要官方 SDK/NuGet/Swift 及授权包下载域名。Swift 工具链路径及 SwiftPM 临时/缓存目录仅作用于项目或任务，不覆盖共享 PATH/HOME。FlareMail-Apple 初始化仅用合成邮件和 mock 端点，不配置真实实例 URL、登录/会话 Token、Cloudflare Access 凭据、Resend/APNs/邮件提供商密钥、真实邮件及附件，不从通用 CLI Token 派生应用凭据。Keychain、Apple 签名及生产集成留在授权平台。

### distribution-dev

| Key | 建议值 | 位置 / 用途 |
| --- | --- | --- |
| GH_TOKEN | 已授权现有值 | 复用通用 CLI 认证，仅核实选中仓库权限，不扩权 |
| CLOUDFLARE_API_TOKEN | 现有可选值 | 通用 CLI 配置，包校验不依赖 |
| HOMEBREW_NO_AUTO_UPDATE | 1，可选 | 仅用于可复现 Brew 检查，必要时显式刷新经审阅输入 |
| HOMEBREW_NO_ANALYTICS | 1，可选 | Brew 进程偏好 |
| SCOOP_HOME | 实际隔离 Scoop core checkout | 仅适用测试子进程，遵循 bucket CI，不代表 Linux 安装了 Windows Scoop |
| PSModulePath | 实际隔离测试模块路径加适用已有路径 | 仅测试命令作用域，不全局覆盖 |

不新增个人 Token 请求。公开 Release 下载不携带凭据；按需开放官方资产下载域名，不扩大秘密适用域名。仓库 Actions 以自身最小权限 GITHUB_TOKEN 执行获授权的更新 PR。不导入签名私钥、公证凭据、生产 PAT 或安装器秘密，无额外必填环境级变量。见[分发工程规范](SOFTWARE_DISTRIBUTION.zh-CN.md)及 [Homebrew 环境变量](https://docs.brew.sh/Manpage)。

## 凭据与网络策略

所有环境声明通用可选个人 CLI 凭据请求，不自动填入值。初始不保存环境自有 HTTP Secret 值；其他凭据仅为已记录且单独授权的测试需求添加。API 可调用不代表具备执行操作的授权。

| 候选 Key | Allowed domains | 适用范围 / 用途 |
| --- | --- | --- |
| CLOUDFLARE_EMAIL_ROUTING_READ_TOKEN | api.cloudflare.com | flaremail-dev，测试域邮件路由只读 |
| RESEND_API_KEY | api.resend.com | flaremail-dev，隔离测试账号/域；真实发信另行授权 |
| CLOUDFLARE_API_TOKEN | api.cloudflare.com | 通用可选个人 CLI 请求，独立测试或授权只读资源，禁止生产及部署 Token |
| OPENAI_API_KEY | api.openai.com | AI 应用接口测试可选，不是 Codex 认证 |
| DEEPSEEK_API_KEY | api.deepseek.com | AI 应用接口测试可选 |
| GH_TOKEN | api.github.com | 通用可选个人 CLI 请求，使用已批准的仓库范围权限 |

以上为候选名，不是必填项，也不保证客户端兼容 HTTP Secret 替换。确认实际客户端 Key、目标地址及兼容性。公开文件中禁止广泛权限 PAT、真实 Telegram Token、Webhook/HMAC 签名秘密及私钥。需要在本地读取原始值进行签名或加密的凭据不适用 HTTP 替换；优先模拟，确需真实测试凭据时单独授权，使用限制范围的直接秘密且不持久化。禁止打印秘密、完整 env dump，以及将秘密写入日志、截图、PR、镜像或准备好的文件系统快照。

HTTP Secrets 向程序提供占位符，通过代理在兼容的 HTTPS 443 请求中替换。直接变量与 HTTP Secrets 的 Key 必须不同。环境自有 HTTP Secrets 会同时开放对应域名；Personal vault 值及普通变量不会自动开放域名，保存后复核实际网络策略。默认关闭完整公网、按需开启软件源域名、仅添加有理由的额外域名、保持私有，不默认配置 VPN/OIDC。

## 初始化与更新验收

1. 检查各选中仓库 AGENTS.md、示例 env 文件、Wrangler/运行时配置、脚本、CI 及实际变量读取逻辑；区分必填、可选及消费者，不能将本文视为穷尽清单。
2. 核对通用推荐与已有环境设置，保留 Owner 的有意覆盖及项目行为。可通过初始化对话或 UI 配置的安全值直接配置，否则提供准确 Key/Value 及手动步骤。避免重复及无用变量。
3. 根据已审阅模板生成忽略的本地配置，验证优先级、本地绑定、模拟凭据及缺少可选密钥时的行为；不顺带修改业务仓库。
4. 输出 Key、非敏感示例/默认值（或未设置）、作用域、必填/可选、消费者、配置状态及适用的域名、最小权限。秘密只报告是否配置，不输出值；记录人工操作和未验证路径。
5. 使用生效配置运行代表性验证，必要时证明外部副作用仅为模拟，检查准备好的文件，由 Owner 发布/重新发布，再用新任务验证。缺少必要凭据或测试是阻塞，不得标记通过。

参考：[Cloud 官方配置文档](https://learn.chatgpt.com/docs/environments/cloud-environments)、[today-eat-what 示例](https://github.com/KnowSky404/today-eat-what/blob/main/.env.example)、[sing-box-vps CI 契约](https://github.com/KnowSky404/sing-box-vps/blob/main/.github/workflows/command-contract.yml)、[SubMan 部署工作流](https://github.com/KnowSky404/SubMan/blob/main/.github/workflows/deploy.yml)。仓库示例来自抽查而非完整审计，初始化时应重新核实已审阅版本。
