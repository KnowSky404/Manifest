# native-dev-windows

Paste the relevant English prompt into the Cloud environment setup conversation, not a CLI /goal task. Profile requirements live in the linked standards, not in these prompts.

## Initialization

```text
Initialize this Codex Cloud Environment as native-dev-windows.

Read the latest reviewed main revision of Manifest (or the reviewed commit I explicitly specify). Use one consistent snapshot for setup. Record its SHA when available, otherwise record the source and revision uncertainty. Read these documents from that snapshot, including the native-dev-windows profile and applicable linked standards:
https://github.com/KnowSky404/Manifest/blob/main/docs/CODEX_CLOUD_ENVIRONMENTS.md
https://github.com/KnowSky404/Manifest/blob/main/docs/CODEX_CLOUD_ENVIRONMENT_VARIABLES.md
https://github.com/KnowSky404/Manifest/blob/main/docs/CODEX_CLOUD_PROFILE_DETAILS.md
Use a reviewed local or supplied copy if needed. Never substitute another revision for an explicit pin. If required policy is missing, continue read-only inventory and request it before dependent changes. Do not expand network access.

Keep Install Script and Start Skill independent of Manifest access and historical SHAs or file hashes. Embed the baseline's "Sync before development" procedure in the Start Skill for development startup, resume and refresh before dependency checks. Test it only in disposable repositories during setup. Refresh stale dependencies from current locked inputs and reuse valid installs. Preserve explicit task pins, toolchain constraints, frozen installs and trusted artifact checksums. Report failures for affected checks.

Inspect the selected repositories and current environment. Apply the required baseline, configure an idempotent Install Script and Start Skill, and validate the actual setup against current repository contracts. Only associate repositories I explicitly select.

Apply the Windows-only profile. Validate the selected repository and active development baseline; preserve unfinished work and report manual picker actions. Validate the active Pinora checkout using its actual build/test contract; prove toolchain operation and fresh-task availability, not just version output. Do not invent project targets or mask failures.

Follow the policy's security, variable scope, repository authorization and validation requirements. Do not expose secrets, modify business repositories, publish, merge, release or deploy. Report the Manifest source and available SHA, actual changes, validation results, blockers and exact manual Owner actions; save for my review and provide fresh-task verification steps.
```

## Incremental update

```text
Reconcile this existing Codex Cloud Environment as native-dev-windows.

Read the latest reviewed main revision of Manifest (or the reviewed commit I explicitly specify). Use one consistent snapshot for setup. Record its SHA when available, otherwise record the source and revision uncertainty. Read these documents from that snapshot, including the native-dev-windows profile and applicable linked standards:
https://github.com/KnowSky404/Manifest/blob/main/docs/CODEX_CLOUD_ENVIRONMENTS.md
https://github.com/KnowSky404/Manifest/blob/main/docs/CODEX_CLOUD_ENVIRONMENT_VARIABLES.md
https://github.com/KnowSky404/Manifest/blob/main/docs/CODEX_CLOUD_PROFILE_DETAILS.md
Use a reviewed local or supplied copy if needed. Never substitute another revision for an explicit pin. If required policy is missing, continue read-only inventory and request it before dependent changes. Do not expand network access.

Keep Install Script and Start Skill independent of Manifest access and historical SHAs or file hashes. Embed the baseline's "Sync before development" procedure in the Start Skill for development startup, resume and refresh before dependency checks. Test it only in disposable repositories during setup. Refresh stale dependencies from current locked inputs and reuse valid installs. Preserve explicit task pins, toolchain constraints, frozen installs and trusted artifact checksums. Report failures for affected checks.

Inspect both scripts for stale snapshot comparisons and replace them with current input checks. Verify that a source-only commit can start and a changed lockfile triggers locked validation in isolation.

Inventory actual configuration and compare it with the current desired state. Identify what to add, change, remove or retain across repositories, tools, Install Script, Start Skill, variables, secret requests, network rules and validation. Apply only necessary safe changes; preserve unfinished work, compatible tools, shared assets and approved exceptions. Remove obsolete items only after proving they are unused and migration prerequisites are met; report changes requiring my approval or UI access rather than guessing. Revalidate affected repositories and report an explicit no-op if already compliant.

Apply the Windows-only profile and migration safeguards. For an existing native-dev environment, reconcile it to the new name and repository scope; preserve unfinished work and report manual rename or picker actions. Validate the active Pinora checkout using its actual build/test contract; prove toolchain operation and fresh-task availability, not just version output. Do not invent project targets or mask failures.

Follow the policy's security, variable scope, repository authorization and validation requirements. Do not expose secrets, modify business repositories, publish, merge, release or deploy. Report the Manifest source and available SHA, actual changes, validation results, blockers and exact manual Owner actions; save for my review and provide fresh-task verification steps.
```
