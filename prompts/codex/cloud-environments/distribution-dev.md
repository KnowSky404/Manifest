# distribution-dev — initialization / 初始化

Select actual repositories first and paste one language block into the Cloud environment setup conversation. / 先选择实际仓库，再复制任一语言版本至环境初始化对话。

## English

```text
Configure distribution-dev using the reviewed Manifest baseline, variables and software distribution standard at the same revision:
https://github.com/KnowSky404/Manifest/blob/main/docs/CODEX_CLOUD_ENVIRONMENTS.md
https://github.com/KnowSky404/Manifest/blob/main/docs/CODEX_CLOUD_ENVIRONMENT_VARIABLES.md
https://github.com/KnowSky404/Manifest/blob/main/docs/SOFTWARE_DISTRIBUTION.md

Select only KnowSky404/homebrew-tap and KnowSky404/scoop-bucket (or other explicitly selected distribution repositories); Pinora belongs to native-dev. Reuse Git, official gh, cf, compatible Node.js and existing optional personal GH_TOKEN, CLOUDFLARE_API_TOKEN, CLOUDFLARE_ACCOUNT_ID requests; no extra tokens. Install missing Bash/jq, Python/Bun, pwsh, Ruby, 7z and SHA-256 tooling only as needed from trusted sources and pin verified versions. Linux Homebrew is optional for supported static checks, not required for Cask installation; no Windows Scoop, Rust, Tauri or Xcode setup by default. Inspect both repos' actual instructions, CI and test contracts. Configure idempotent Install Script and Start Skill for dependency freshness, release metadata read-only lookup, checksum/manifest validation, isolated temp paths and cleanup; no persistent service. Validate applicable PowerShell syntax/data tests and Ruby syntax/style checks, report skipped native checks explicitly. Do not run Windows installers, font mutation, macOS app install or signing in Cloud. Preserve existing manual CI/updater gates; do not dispatch write workflows, edit package repos, publish or deploy during setup. Use stable published release metadata, independently verify asset hashes where checked, no production secrets or private data. Report Manifest SHA, versions, repository paths, actual checks, resource usage, read-only auth and manual actions. Save for Owner review before Publish and provide fresh-task verification steps.
```

## 简体中文

```text
请依据同一已审阅 Manifest 版本的环境基线、变量规范及软件分发工程规范，初始化 distribution-dev：
https://github.com/KnowSky404/Manifest/blob/main/docs/CODEX_CLOUD_ENVIRONMENTS.zh-CN.md
https://github.com/KnowSky404/Manifest/blob/main/docs/CODEX_CLOUD_ENVIRONMENT_VARIABLES.zh-CN.md
https://github.com/KnowSky404/Manifest/blob/main/docs/SOFTWARE_DISTRIBUTION.zh-CN.md

仅关联我明确选择的 KnowSky404/homebrew-tap、KnowSky404/scoop-bucket 或后续指定的分发仓库，Pinora 归属 native-dev。复用 Git、官方 gh、cf、兼容 Node.js 及已有可选个人 GH_TOKEN、CLOUDFLARE_API_TOKEN、CLOUDFLARE_ACCOUNT_ID 请求，不新增 Token。按需从可信来源补齐 Bash/jq、Python/Bun、pwsh、Ruby、7z、SHA-256 工具并固定验证版本。Linux Homebrew 仅为支持的静态检查按需安装，不代表可原生安装 Cask；默认不安装 Windows Scoop、Rust、Tauri、Xcode。读取仓库现有指令、CI 和测试契约。配置幂等 Install Script 与 Start Skill，处理依赖刷新、只读 Release 查询、哈希/清单检查、临时目录隔离及清理，无需常驻服务。执行适用的 PowerShell 语法/数据测试及 Ruby 语法/风格检查，明确未完成原生验证。不在 Cloud 运行 Windows 安装器、字体修改、macOS 应用安装或签名。保留现有手动 CI/更新门禁；初始化不触发写入工作流、不改分发仓库、不发布部署。使用稳定公开 Release 元数据，实际校验时独立计算资产哈希，不导入生产凭据或私有数据。报告 Manifest SHA、版本、仓库路径、实际检查、资源、只读认证及人工步骤，待我确认后 Publish 并提供新任务复验清单。
```

## Existing environment — incremental update / 已有环境增量更新

```text
Update existing distribution-dev using the current reviewed Manifest environment, variables and software distribution standards linked above. Preserve existing associations, compatible tools, caches and gh/cf authentication; add only Owner-selected distribution repositories and missing required tools. Reconcile Install Script and Start Skill, verify applicable static/data checks and read-only release access, report actual changes and native-platform blockers. No package edits, workflow dispatch, release, merge or credential changes during setup. Save for Owner approval before Republish, then validate a fresh task.
```

```text
请依据上方最新已审阅的 Manifest 环境、变量及软件分发工程规范，对当前 distribution-dev 执行增量更新。保留现有关联、兼容工具、缓存和 gh/cf 认证，仅增加我明确选择的分发仓库及缺失工具。更新 Install Script、Start Skill，验证适用的静态/数据检查和只读 Release 访问，报告实际变更与原生平台阻塞。初始化不修改包清单、不触发工作流、不发布、不合并、不变更凭据。保存供我确认后 Republish，再新建任务复验。
```

## Acceptance boundary / 验收边界

| Repository | Cloud | Native / 原生 |
| --- | --- | --- |
| scoop-bucket | JSON schema, compatible pwsh checks, checksum and archive inspection | Windows CI (powershell/pwsh), isolated Scoop install/upgrade/uninstall |
| homebrew-tap | Ruby syntax, supported brew static checks, checksum inspection | macOS Cask audit and install/launch/upgrade/uninstall, Gatekeeper |
| Pinora (upstream only) | Read-only Release metadata and asset verification | Existing native build/release workflow and device acceptance |

homebrew-tap currently has only README/LICENSE; do not claim existing Cask tests passed. scoop-bucket has manual-dispatch Windows CI and updater; preserve its rules, and do not run real Windows hooks in Linux. Use current release inputs rather than hardcoded versions. See [software distribution standard](../../../docs/SOFTWARE_DISTRIBUTION.md) / [中文规范](../../../docs/SOFTWARE_DISTRIBUTION.zh-CN.md).
