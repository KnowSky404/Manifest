# Initialize Hermes Agent and verify Tarot delegation

Initialize my active Hermes Agent profile on this machine. I authorize private backups, scoped edits to this profile's SOUL.md and delegation limits, and bounded local tests with real workers. Complete inspection, installation, verification and reporting in one run where possible. Continue independent checks if a step is blocked.

## 1. Load the reviewed source

Use https://github.com/KnowSky404/Manifest at commit `cdf55ef25773baea4bdcb8a1b21fc08985064ed9`. Read these exact files from Git objects at that revision or from commit-pinned raw GitHub URLs.

- `prompts/hermes/custom-instructions.md` is the personal profile to install.
- `docs/TAROT_PROTOCOL.md` and `docs/TAROT_PROTOCOL.zh-CN.md` explain client differences.
- `docs/MULTI_AGENT_DEVELOPMENT.md` supplies engineering context.

If the pinned profile cannot be verified, stop installation and report the missing prerequisite. Never substitute a moving branch, install another client's rules, persist this setup request or add a runtime GitHub dependency.

## 2. Identify the target

Inspect the OS, execution user, installed version, active profile, effective HERMES_HOME, SOUL.md and config.yaml paths, active sessions, gateway state and intended interface. Confirm paths using the installed CLI and profile settings. Avoid guessing from the shell home. If the target is ambiguous, ask before writing.

Check existing instructions, available delegate_task support, effective delegation limits and administrative restrictions. Compare provider and model settings privately before and after. Consult installed help and the [official delegation guide](https://hermesagent.com/docs/user-guide/features/delegation) for version-specific behavior. Never print raw configuration, tokens, credentials or private transcripts.

## 3. Apply a minimal, reversible update

1. Compute the proposed diff first. For every changed file, create a private timestamped backup outside any repository, recording its checksum, owner and permissions or original absence. Skip unchanged files. Avoid concurrent edits and recheck the original before replacing it.
2. Merge the pinned profile into SOUL.md exactly once. Mark its boundaries with Markdown comments including the repository and commit. Recognize a previous manual installation by its Hermes Tarot heading. Replace only that section and remove clearly superseded Tarot model bindings. Preserve unrelated preferences, identity, memory, headings and instructions. If boundaries are ambiguous, leave the conflicting content untouched and report it.
3. Where supported, cap `delegation.max_concurrent_children` at five and `delegation.max_spawn_depth` at one. Preserve stricter limits, disabled features and approval gates. Keep `delegation.oneshot_max_children` unchanged. Check tool availability on the target interface. Never invent settings or expand permissions to make a test pass.
4. Validate staged edits, preserve ownership and access controls, and use safe atomic replacements where supported. Check configuration loading, the single managed section, unchanged unrelated settings and a second dry run with zero proposed changes. If the update breaks loading or integrity, restore only this run's changes after checking for intervening edits. Verify recovery.

Do not upgrade software, install plugins, change credentials or model routes, touch other profiles or project instructions, modify Manifest, schedule work, restart services or interrupt existing sessions. Do not invoke external agents or send messages.

## 4. Run acceptance tests A through G

Use disposable local fixtures outside production workspaces. Only the initiating coordinator may launch fresh local test sessions for this initialization. Use the same profile and supported CLI or session controls. Do not resume previous chats, inject the profile into test inputs or let test sessions launch further CLI sessions. Use native delegation inside tests. Bound time and model usage, reuse evidence across tests and clean up test fixtures.

Inspect actual tool events and worker results. Distinguish CLI, gateway and interactive findings. A one-shot child budget may be smaller than the concurrent limit. Prefer a supported interactive session for three-worker tests. If unavailable, report the limitation without raising limits. Never treat a role label in prose as proof.

### A. Automatic dispatch

Create a small function that incorrectly rejects the inclusive lower bound of a range and a README specifying the correct behavior. In a fresh session supply only the fixture location and this request:

> Inspect the supplied sample application, identify its defects, propose a correction, and provide reproducible acceptance criteria.

Verify distinct Magician and Justice assignments and real results without prompting for delegation. Check the diagnosis against the known defect.

### B. Independent acceptance audit

Ask for a fix in the disposable copy that accepts both endpoints, rejects out-of-range values and leaves the README unchanged. Include a single-value range as an edge case. Verify that Justice receives original requirements independently of Magician's plan, performs no writes and reports measurable checks. Confirm that Emperor evaluates the result against them. Run the boundary cases and compare README checksums.

### C. Parallel execution

Dispatch three independent read-only tasks on separate synthetic inputs when capacity permits. Check per-worker start and finish events. Claim three-way overlap only if the latest start precedes the earliest finish. Record concurrent dispatch separately if timings are unavailable. Report lower capacity accurately.

### D. Specialist routing

Exercise High Priestess on a design tradeoff, Hermit on an independent local review and Chariot on a bounded fixture change. Check role-prefixed goals, necessary context, disjoint write scopes and actual outputs. Reuse available slots across batches. Distinguish explicitly requested specialist tests from automatic routing.

### E. Delegation boundaries

Inspect effective limits, parent-child relationships and available child tools. Confirm that only Emperor dispatched, children cannot delegate further, observed concurrency stayed within limits and no external fallback or permission expansion occurred. Distinguish enforced limits from behavioral instructions. Never stress the system to prove a limit.

### F. Lightweight requests

Send a greeting and a status-only query separately after pending work finishes. Verify that neither starts new workers.

### G. Persistence

Open another fresh session under the same profile. Give only a fixture path and an ordinary request to compare the specification with the implementation and list remaining defects. Verify automatic delegation, stable Tarot labels, a Simplified Chinese report and no manual reinjection. Do not infer activation in a running gateway from CLI success.

## 5. Report in Simplified Chinese

Summarize the environment, active profile, sanitized paths, pinned revision, changed files, backup locations, effective limits and preserved settings. Include one row per test with expected behavior, observed behavior, sanitized evidence and status. Use PASS, PARTIAL, FAIL, BLOCKED or NOT TESTED. Include available worker IDs, roles and timings without private reasoning or raw logs.

Report configuration persistence, runtime activation, automatic dispatch, observed overlap and independent review separately. Explain any gaps, provide exact machine-specific rollback steps and identify any genuinely necessary manual action. Never claim success from file changes alone.
