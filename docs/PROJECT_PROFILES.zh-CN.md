# 项目分类（Project Profiles）

[English](PROJECT_PROFILES.md) | 简体中文

项目分类用于组合工程要求，不等同于 Codex Cloud 环境。所有项目采用 base，仅叠加适用的其他分类。参见[初始化规范](PROJECT_INITIALIZATION.zh-CN.md)、[研发工作流](AI_NATIVE_DEVELOPMENT_WORKFLOW.zh-CN.md)及[云环境基线](CODEX_CLOUD_ENVIRONMENTS.zh-CN.md)。保留已有更严格控制，并记录例外与证据。

[KDS](DESIGN_SYSTEM.zh-CN.md) 按界面影响跨分类适用。依照[初始化规范第 4.1 节](PROJECT_INITIALIZATION.zh-CN.md)判断范围。带管理页面的服务只对页面及影响其体验的行为应用 KDS。同一 Web 项目可同时包含内容型网站（content，如文档站）和工具型应用（tool，如管理台）。设计风格按界面选择，无需新增项目分类或云环境。

| 分类 | 适用检查与默认选项 | 典型执行环境 |
| --- | --- | --- |
| base | 仓库基础契约、风险驱动审查、约定式原子提交、最小权限、可复现检查 | 任意 |
| web | 前端 Bun 优先、锁定安装、类型/Lint/测试/构建、响应式与浏览器关键路径 | web-dev 或兼容本地/CI |
| cloudflare-worker | cf 优先、受支持 Node.js、锁定工具、隔离绑定、Mock 集成、构建及授权发布验证；验证迁移前保留 Wrangler 依赖 | web-dev、flaremail-dev 或 network-dev |
| cli | 命令帮助/退出码、输入验证、目标平台冒烟及适用分发 | general-dev 或兼容原生 CI |
| network | 协议契约、隔离 fixture、异常输入及失败路径、不擅自改变路由/TUN | network-dev 与原生/授权网络测试 |
| native-windows | 锁定 SDK、支持时交叉构建、Windows 运行/设备及安装包验收 | 已选项目的 native-dev-windows；Windows CI/设备 |
| native-apple | Swift/Xcode 与平台 SDK 版本、模拟器/设备测试、签名隔离、Entitlements 及发布授权 | macOS/Xcode 与设备 CI；不自动关联 Cloud |
| distribution | 稳定上游产物、哈希、Schema 检查、原生安装/升级/卸载及回滚 | distribution-dev 静态检查及原生 CI |
| documentation | Markdown/链接/格式检查、示例及适用双语一致性；不虚构运行时 | general-dev |

例如部署至 Workers 的浏览器应用采用 base + web + cloudflare-worker。实际 Cloud 关联以环境规范为准，不以此表为准。分类选择不授予权限，也不要求新建 Cloud 环境。

## 按任务分配职责

按[协作规范](MULTI_AGENT_DEVELOPMENT.zh-CN.md)组合职责，允许一人兼任相容角色。以下均为可选分工，保留独立审查要求。

| 分类 | 可选分工 |
| --- | --- |
| base | Lead、产品、架构、QA、按风险安排审查 |
| web / cloudflare-worker | UX、前端、后端、绑定与集成验证 |
| cli / network | 核心实现、协议与兼容性、性能、安全验证 |
| native-windows / native-apple | 原生 UI、核心逻辑、真机与体验验收 |
| distribution | 构建打包、来源验证、安装与回滚测试 |
| documentation | 规范维护、双语一致性与链接检查 |
