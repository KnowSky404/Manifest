# Codex Cloud environment prompts

Select the actual repositories in the Cloud environment picker. Use the initialization prompt for a new environment or the incremental update prompt for an existing one. All prompts are English-only and intended to remain unchanged as profile requirements evolve.

## Existing environments with automatic profile detection

- [Universal reconciliation](universal-reconciliation.md) applies safe changes in Edit for Owner review.
- [Configuration generation](configuration-generation.md) returns a complete Install Script and Start Skill inline without editing the environment. Use this on mobile.

Both include [sync before development](../../../docs/CODEX_CLOUD_ENVIRONMENTS.md#sync-before-development). Refresh the [Codex instructions](../custom-instructions.md) too for tasks that skip Start Skill.

## Stable entry points

| Profile | Initialize | Update |
| --- | --- | --- |
| `web-dev` | [Initialization](web-dev.md#initialization) | [Incremental update](web-dev.md#incremental-update) |
| `flaremail-dev` | [Initialization](flaremail-dev.md#initialization) | [Incremental update](flaremail-dev.md#incremental-update) |
| `network-dev` | [Initialization](network-dev.md#initialization) | [Incremental update](network-dev.md#incremental-update) |
| `general-dev` | [Initialization](general-dev.md#initialization) | [Incremental update](general-dev.md#incremental-update) |
| `native-dev-windows` | [Initialization](native-dev-windows.md#initialization) | [Incremental update](native-dev-windows.md#incremental-update) |
| `distribution-dev` | [Initialization](distribution-dev.md#initialization) | [Incremental update](distribution-dev.md#incremental-update) |

## Single source of truth

- [Environment baseline](../../../docs/CODEX_CLOUD_ENVIRONMENTS.md)
- [Variables and secrets](../../../docs/CODEX_CLOUD_ENVIRONMENT_VARIABLES.md)
- [Profile details and migration safeguards](../../../docs/CODEX_CLOUD_PROFILE_DETAILS.md)

All entry points use the latest reviewed main commit (or an explicitly reviewed commit), read the standards at that revision, inspect the actual environment and apply the relevant policy. Record the source and SHA when available. For existing environments, paste the incremental prompt to remove historical SHA and file-hash startup checks from Install Script and Start Skill. See [startup validation](../../../docs/CODEX_CLOUD_ENVIRONMENTS.md#startup-after-repository-changes). Maintain project assignments, tool requirements, variables, migrations and acceptance criteria in docs only. Do not create project-specific update prompts or copy evolving requirements into these entry points. Owner review is required before Publish or Republish; verify a fresh task afterwards.
