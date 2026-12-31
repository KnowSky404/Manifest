# Prompt library

Reusable English-only prompts for authorized AI-assisted tasks. Each prompt has a dedicated file; formal policies remain in [docs](../docs/README.md), which may retain bilingual editions.

## Personal custom instructions

Choose [Dot](dot/custom-instructions.md), [Hermes Agent](hermes/custom-instructions.md) or the shared [Codex Web and local Codex instructions](codex/custom-instructions.md). See the [Tarot Protocol](../docs/TAROT_PROTOCOL.md) for role names, setup and differences.

## Hermes Agent

Paste the full [initialization and validation prompt](hermes/initialization.md) into Hermes on each target machine. It installs the pinned personal profile and checks native delegation. Use [custom instructions](hermes/custom-instructions.md) alone for a manual merge.

## Codex

| Prompt | Purpose |
| --- | --- |
| [Project initialization](codex/project-initialization.md) | Initialize a new or early-stage repository with the shared workflow and spec-driven delegation |
| [Workflow adoption and reconciliation](codex/workflow-refactoring.md) | Adopt or reconcile the shared workflow and multi-agent rules in an existing repository |
| [UI/UX acceptance review](codex/ui-ux-review.md) | Review content sites, tools, mixed flows and applicable scenario checks against project-local KDS rules and report evidence and gaps |
| [Cloud environment setup and reconciliation](codex/cloud-environments/README.md) | Stable initialization and update entry points for all six profiles |
| [Universal reconciliation](codex/cloud-environments/universal-reconciliation.md) | Detect the profile and update an existing environment |
| [Configuration generation](codex/cloud-environments/configuration-generation.md) | Generate both copy-ready fields without Edit access |

Keep every file under prompts/ English-only, including prompt bodies, headings, descriptions and indexes. Organize future prompts by tool or task category. Keep this index focused on navigation; do not duplicate full prompt bodies or evolving policies here.
