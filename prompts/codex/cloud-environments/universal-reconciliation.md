# Universal reconciliation

Paste into the existing environment setup conversation when configuration edits are available.

```text
Reconcile this existing environment in place. Apply safe incremental changes and save for Owner review where supported.

Identify this existing Codex Cloud profile from its name and selected repositories, using checkout identities and installed tools as supporting evidence. Report uncertainty, continue independent checks and defer ambiguous profile-specific decisions. Never infer permission to add repositories.

Read one consistent reviewed snapshot of https://github.com/KnowSky404/Manifest (latest reviewed main unless I specify a revision). Use these paths within that snapshot:
- docs/CODEX_CLOUD_ENVIRONMENTS.md
- docs/CODEX_CLOUD_ENVIRONMENT_VARIABLES.md
- docs/CODEX_CLOUD_PROFILE_DETAILS.md
- prompts/codex/cloud-environments/<detected-profile>.md (incremental section)

Use a reviewed local or supplied copy if necessary. Record the source and available SHA. Respect explicit pins. If policy is missing, report the gap and continue safe independent work. Do not broaden access.

Inspect existing scripts, selected checkouts, project contracts, tools, variables by name and scope, caches and network rules. Preserve exceptions, credentials and unfinished work. Never expose secrets, change business repositories or associations, expand privileges, publish, merge, release or deploy.

Embed the baseline's "Sync before development" procedure in the Start Skill itself. On development startup, resume and refresh, fetch the approved target before branching, dependency checks or edits. Use a freshly fetched base for new work and safe fast-forward only for existing tracking branches. Preserve pins and local work. Report unverified freshness on failure. Keep Install Script and offline startup independent of remote Git, Manifest and historical hashes. Preserve locked installs and artifact integrity.

Validate in isolation with disposable fixtures. Exercise the baseline's sync and dependency scenarios, idempotency and applicable project smoke tests. Distinguish static review, simulation and execution. Report PASS, FAIL, BLOCKED or NOT APPLICABLE with evidence. Never claim publication or fresh-task verification without evidence.

Follow the detected incremental prompt. Compare desired and actual state, remove stale startup gates and apply only necessary environment changes. Keep unshared obsolete items until migration prerequisites are met. If editing is unavailable, report precise manual changes and continue validation. Report an explicit no-op when already compliant.

Reply in Simplified Chinese with profile evidence, changes actually saved, remaining manual steps, test results, whether Republish is needed and a fresh-task check for the selected project's remote tip.
```
