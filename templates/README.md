# Project templates / 项目模板

Copy or adapt only applicable files from a reviewed Manifest commit. Do not overwrite existing configuration or copy unresolved placeholders. The [initialization standard](../docs/PROJECT_INITIALIZATION.md) and [profiles](../docs/PROJECT_PROFILES.md) govern adoption. Templates are starter material, not evidence of compliance.

从经过审阅的 Manifest Commit 选择适用文件并适配，不覆盖既有配置或复制未解决的占位符。模板不是已通过门禁的证据。

| Source | Destination / purpose |
| --- | --- |
| [base/editorconfig](base/editorconfig) | .editorconfig; reconcile project formatting conventions |
| [base/gitattributes](base/gitattributes) | .gitattributes; preserve binary and platform-specific rules |
| [base/AGENTS.md](base/AGENTS.md) | AGENTS.md; fill actual commands, SHA and constraints |
| [base/spec-task-plan.md](base/spec-task-plan.md) | Optional spec, assignments and acceptance evidence / 可选规格、任务分工与验收记录 |
| [github/pull_request_template.md](github/pull_request_template.md) | .github/pull_request_template.md |
| [profiles/README.md](profiles/README.md) | Profile-specific adaptation guidance |

CI, ignore rules, lockfiles and dependency automation must match actual project tooling; do not install a generic workflow that cannot run. More stack-specific executable templates may be added once validated in real projects.
