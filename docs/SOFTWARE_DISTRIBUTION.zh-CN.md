# 软件分发工程规范

[English](SOFTWARE_DISTRIBUTION.md) | 简体中文

状态：推荐公共规范 · 版本：1.1

## 职责划分

应用仓库负责源码、版本标签、Release 产物及原生平台构建；原生 CI/设备负责平台执行、签名/公证、安装、升级、卸载及迁移验收；distribution-dev 负责包清单、公开 Release 校验、版本检测及经审阅的分发 PR。遵守[研发工作流](AI_NATIVE_DEVELOPMENT_WORKFLOW.zh-CN.md)与仓库更严格门禁。初始化不授权改包、触发工作流或发布。

首批渠道：[scoop-bucket](https://github.com/KnowSky404/scoop-bucket)（Windows）、[homebrew-tap](https://github.com/KnowSky404/homebrew-tap)（macOS）。Pinora 源码开发归属 native-dev-windows，停研 Tauri 版本保留历史发布而不重新发布；WinGet、npm、Cargo 等后续按明确需求扩展，不默认安装对应工具。

## Release 输入与完整性

- 默认稳定渠道：已公开发布、非 draft、非 prerelease，具备所需平台/架构资产。核对 tag 与源码关联、实际资产名称、大小、上游 digest 或校验文件，独立下载计算 SHA-256，与精确版本 URL 及所有可用可信校验值匹配。固定清单不得使用 latest/download、sha256 :no_check、猜测哈希、跨版本混用资产或未经验证镜像。哈希验证不等于发布者签名验证。缺失或不一致时停止并保持现有清单。
- 预发行须独立明确渠道和命名，禁止将稳定用户静默升级至预览。按平台真实产物判断支持范围，不虚构架构、不降级稳定版本、不静默移除已有支持。记录部分平台发布；若渠道要求完整资产则等待齐全。禁止同版本覆盖已发布资产。
- 使用任务独享下载/解包目录并控制磁盘占用。不运行不可信安装器即可检查归档路径及可执行文件元数据；验证布局、运行时依赖、架构、许可证及来源。保护用户数据，卸载仅清理自身拥有的文件，不随意删除应用数据或系统文件。

## Scoop

遵循官方 [App Manifests](https://github.com/ScoopInstaller/Scoop/wiki/App-Manifests)、Schema 及 [autoupdate](https://github.com/ScoopInstaller/Scoop/wiki/App-Manifest-Autoupdate)。在运行依赖、快捷方式、升级及数据行为可保留时，优先采用已验证上游便携 ZIP，不假定 NSIS 解包即是可用便携版。确需调用安装器时，在 Windows 验证静默参数、提权、安装路径、卸载归属、进程占用、升级及回滚，注意旧卸载器先于新安装器的生命周期。避免任意脚本、不安全注册表/系统修改及删除用户数据。架构及 SHA-256 必须匹配，checkver/autoupdate 须验证稳定版筛选及哈希行为。保留 scoop-bucket 原字体安全测试、手动 CI/更新流程及 Draft PR 审阅。Linux pwsh 仅可做兼容的语法/数据检查，不证明 Windows PowerShell 或 Scoop 行为；使用原生 Windows CI 和隔离 Windows 真机验收。初始化不执行真实字体/系统修改及重启。

## Homebrew

桌面 .app/DMG 使用 [Cask Cookbook](https://docs.brew.sh/Cask-Cookbook)；命令行或适合源码构建的软件按实际需求采用 Formula。版本、SHA-256、精确 URL、资产名、架构及最低 macOS 均取实际发布输入。按架构声明并限制实际支持 CPU，不虚构 Intel 支持。应用卸载与可选 zap 分离，不自动删除用户设置。使用 Ruby 语法检查及支持的 brew style/audit；Linux Homebrew 按需安装，不代表原生 Cask 验收。授权 macOS runner/设备验证 tap、安装、启动、升级、卸载及实际签名/Gatekeeper。不得默认关闭 Gatekeeper、移除隔离标记或绕过签名。记录未签名/公证状态，必需证据缺失时不得宣称原生可用。

## 更新自动化与交付

- 各分发仓库可独立运行版本检测，固定上游白名单、稳定版过滤、哈希校验、幂等、并发控制及最小权限。优先仓库自己的 GITHUB_TOKEN（默认只读，仅获授权提案 job 需要 contents/PR 写权限）。不在应用仓库新增跨仓库 PAT；未经 Owner 批准不将手动触发改为定时或自动发布。通过独立审阅 PR 更新，不直推 main、不自动合并。核实 Actions 创建 PR 权限及后续检查，不能假定 GITHUB_TOKEN 创建的 PR 会自动触发后续工作流。保留已有门禁。
- 区分清单准备、自动校验、原生验收、PR 审批/合并及公开可用。记录源 tag/commit、资产 URL/名称/架构、哈希及证据、目标仓库/head、检查、未验证平台行为和阻塞。静态验证不能证明新包安装可用。失败保持稳定包，通过审阅的 revert 或修复版本恢复，不静默重写发布资产。初始化不触发发布、合并、部署。

## Pinora 首批适配

规划时抽查：稳定版 v0.6.3（2026-12-01 发布）包含 Windows x64 NSIS EXE、macOS ARM64 DMG、SHA256SUMS；v0.6.4-pre.4 为仅 Windows 的预览版。实施时重新查询实际稳定版，这些是历史观察而非固定版本。抽查稳定版无 Intel 资产。历史 Tauri 发布工作流说明安装包未签名，公开接入前核实实际签名/公证状态。若 NSIS 生命周期不适合 Scoop，将支持的便携 ZIP 作为独立上游改进评估。目标路径 bucket/pinora.json、Casks/pinora.rb 为规划，并非已有文件或安装通过证据。环境初始化不修改 Pinora、其发布工作流及两个分发仓库。

原生迁移：在 Owner 明确切换前以 `next/native` 为当前开发基线。Windows 原生发布独立于 macOS 产物验收，遵循原生分支分发契约；相应原生稳定版与平台验收获批准前，不覆盖历史 Release 资产、不更新 Scoop/Homebrew。macOS 原生分发为后续阶段。
