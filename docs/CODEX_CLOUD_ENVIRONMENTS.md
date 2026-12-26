# Codex Cloud environment baseline

English | [简体中文](CODEX_CLOUD_ENVIRONMENTS.zh-CN.md)

Status: recommended shared baseline · Version: 1.12.0

This standard defines reusable development environments, not always-on hosts or a native Codex configuration format. The Owner creates and publishes environments in ChatGPT; this repository records desired policy and copyable prompts. Follow the [AI-Native Development Workflow](AI_NATIVE_DEVELOPMENT_WORKFLOW.md) for task branches, risk-based checks, review and release gates. Environment setup is not authorization to modify repositories, merge or deploy.

## Profiles

| Environment | Suggested repositories | Candidate tooling |
| --- | --- | --- |
| `web-dev` | PureTools, WebTweaks, today-eat-what, PitchLab | Bun, Git, shared Node.js for cf; Wrangler and browser dependencies as needed. |
| `flaremail-dev` | FlareMail only | Bun, compatible Node.js, project-local Wrangler/Miniflare, SQLite tooling and browser tests as required. |
| `network-dev` | SingDeck, sing-box-vps, ProxyKit, ProxyKit-Console, ProxyKit-Gateway, SubMan, FlareTuner, reality-target-checker, Wayvex (verify canonical repository names/owners) | Go, Python, Bun, project-pinned Rust/Cargo/rustfmt/clippy for Wayvex, ShellCheck, shfmt, Bats, jq, yq, pinned sing-box; SingDeck adds project-local frontend/Buf and browser tooling as needed. |
| `general-dev` | Manifest, `KnowSky404/creator-cli` and other explicitly selected documentation/tooling repositories | Git, Bash, jq; Python, Bun, gh, Pandoc, yq and ShellCheck when needed. |
| `native-dev-windows` | Pinora (`main`) only | Repository-pinned .NET SDK, NuGet, Python; PowerShell Core as needed. |
| `distribution-dev` | homebrew-tap, scoop-bucket | Shared Git/gh/cf/Node.js; Bash, jq, Python/Bun, PowerShell Core, Ruby, archive and SHA-256 tools as needed. |

These are suggested assignments, not an audited inventory. Confirm repository access and canonical names in the picker; attach only the selected repositories. Do not automatically grant access to additional repositories. Prefer shared environments for compatible stacks and separate environments for distinct credentials/trust boundaries. Use these six profiles. Assign projects by their active development stack rather than the legacy default branch; retired stacks do not justify dedicated shared environment dependencies. WeChat release remains outside Cloud under the current policy.

### web-dev

Web development, UI and responsive layout, build/lint/type checks, unit and browser tests. For today-eat-what, Cloud handles shared source development, typecheck, unit tests and H5 builds/smoke only. All local mini-program-specific builds, watch, smoke, preview and upload are reserved for the Owner's authorized VPS with fixed whitelisted egress; keep existing secret-free GitHub Actions checks unchanged. No WeChat AppID, AppSecret or upload private key is requested or injected in web-dev. Do not run the aggregate bun run check (it includes build:weapp). See the [H5-only adaptation](CODEX_CLOUD_PROFILE_DETAILS.md#today-eat-what-h5-only). Pinora has retired Tauri development and belongs exclusively to native-dev-windows; remove its web-dev association and obsolete dedicated setup using the [migration safeguards](CODEX_CLOUD_PROFILE_DETAILS.md#repository-migration-safeguards). Preserve other projects' dependencies and unfinished work.

PitchLab belongs to web-dev as a browser-first, local-first application targeting Cloudflare Workers (not Pages). Reuse the existing shared toolchain and optional CLI authentication; no new project-specific credentials or mandatory environment variables. Follow the [PitchLab adaptation](CODEX_CLOUD_PROFILE_DETAILS.md#pitchlab-adaptation).

### flaremail-dev

Workers local emulation, isolated D1/other bindings if applicable, fake mail providers, synthetic data, migration and API tests. No live mailbox, production bindings or real email sending.

### network-dev

Shell tests, configuration validation, rule generation, mock integrations, and network dashboard development. SingDeck belongs to network-dev by product ecosystem rather than frontend stack; see [SingDeck adaptation](CODEX_CLOUD_PROFILE_DETAILS.md#singdeck-adaptation). Real TUN, routing, firewall, systemd and privileged networking acceptance belongs on an authorized VPS; no live proxy credentials.

ProxyKit, ProxyKit-Console and ProxyKit-Gateway share existing gh and cf authentication; no additional personal token requests. Use repository-pinned local cf where declared and its supported Node runtime, not a forced CLI migration. Keep ProxyKit-Private and production Gateway runtime secrets outside this environment. Use synthetic fixtures for Gateway and a verified, project-scoped official rule compiler for ProxyKit. See [ProxyKit ecosystem adaptation](CODEX_CLOUD_PROFILE_DETAILS.md#proxykit-ecosystem-adaptation).

Wayvex belongs to network-dev by core functionality. Its repository currently declares Rust but has no Cargo manifest, lockfile or pinned toolchain; provision a reviewed stable Rust toolchain with Cargo, rustfmt and Clippy as a provisional baseline and record the exact version. Follow the repository's pinned toolchain and actual feature/test contract once present. No invented tests or Cargo initialization during environment setup. Unprivileged synthetic network tests may run in Cloud; real TUN, routing and privileged integration remain on authorized runners/VPS. See [Wayvex adaptation](CODEX_CLOUD_PROFILE_DETAILS.md#wayvex-adaptation).

### general-dev

Markdown/link checks, scripts, skills, workflow and dotfile validation using temporary homes. When explicitly selected, validate `creator-cli` as a Bun CLI with synthetic fixtures only. Follow the [CLI checks](CODEX_CLOUD_PROFILE_DETAILS.md#general-dev) without adding publishing credentials or live provider access. No real multi-host sync, SSH deployment, production secrets or global configuration changes.

### distribution-dev

Maintain package manifests, release asset integrity, stable-version selection and reviewed update PRs. Associate homebrew-tap and scoop-bucket, not Pinora's source checkout by default; Pinora belongs to native-dev-windows and its public release metadata can be queried via gh. Use the [distribution engineering standard](SOFTWARE_DISTRIBUTION.md) and [initialization prompt](../prompts/codex/cloud-environments/distribution-dev.md). Linux Cloud supports static checks and archive inspection, not proof of Windows/macOS install, upgrade, uninstall, signing or Gatekeeper acceptance. Native build and acceptance remain on authorized platform runners/devices. No deployment or publication during environment setup.

### native-dev-windows

Linux Cloud development targeting Windows native applications; currently Pinora only. Pinora's Windows native implementation is now on `main`, which is the active development baseline. Base new task branches and PRs on `main` unless the Owner explicitly approves another target. Preserve unfinished work from the former `next/native` baseline; do not merge, reset or delete branches during setup. Read the current main baseline's AGENTS.md, global.json, lockfiles and CI. At the reviewed snapshot Pinora uses .NET 10 SDK 10.0.405 (rollForward disabled), WPF and Windows 11 x64 24H2 / build 26100+. Use pinned SDK, locked NuGet restore, Linux Windows-targeting cross-build, portable core tests and Python distribution-rule tests; no WPF execution or native installer acceptance in Linux. Windows Server 2025 CI and Windows 11 devices own platform validation. FlareMail-Apple is temporarily unassigned to Cloud because publication of the previous shared native profile failed when it was included (Owner observation; cause unverified). Do not associate Apple projects or provision Swift, Swiftly, SwiftPM, Xcode or Apple SDKs for this profile. Preserve existing Apple project branches/work and use authorized macOS development/CI separately. FlareMail server/Web remains in flaremail-dev. No signing material or production credentials in Cloud. Follow the [Windows profile migration safeguards](CODEX_CLOUD_PROFILE_DETAILS.md#native-dev-windows) and [setup prompt](../prompts/codex/cloud-environments/native-dev-windows.md).

## Shared CLI toolchain (all profiles)

Every profile includes Git, official GitHub CLI (gh), official Cloudflare CLI (cf, npm package cf) and a supported Node.js runtime for cf, in addition to profile-specific tools. Reuse compatible installed versions; otherwise install from the official distribution, pin reviewed versions in the Install script and verify binary identity, PATH and versions in setup and a fresh task. For gh use the [official installation guide](https://cli.github.com/); for cf use the [official installation guide](https://developers.cloudflare.com/cf/get-started/). Prefer npm with supported Node.js for cf (e.g. npm install --global cf@<reviewed-version>, replacing the placeholder); Bun can install the package but is not a supported runtime for cf. Verify cf does not resolve to Cloud Foundry or another unrelated executable; use the official cloudflare alias if a collision cannot be resolved without removing unrelated tools. [cf 1.0 became generally available on December 8, 2026](https://developers.cloudflare.com/changelog/post/2026-12-08-general-availability/). Prefer a reviewed compatible stable release and cf for new Cloudflare work; do not silently upgrade project-pinned versions. Keep project-local Wrangler and existing project commands where needed until an authorized, verified migration; no automatic cf init, migration, or deployment during environment setup.

Configure optional personal GH_TOKEN and CLOUDFLARE_API_TOKEN requests, with CLOUDFLARE_ACCOUNT_ID only when an explicit consumer requires account context following the [variable guide](CODEX_CLOUD_ENVIRONMENT_VARIABLES.md). Tool installation is required; personal credential values remain Owner-controlled. Verify versions without credentials; verify read-only authentication only when approved values are supplied. A missing or incompatible token blocks only operations requiring it, not unrelated local development. Never persist credentials in the prepared filesystem.

## Stable prompts and desired-state reconciliation

The [English-only prompt entry points](../prompts/codex/cloud-environments/README.md) are stable; keep project assignments, toolchains, configuration, migration rules and checks in these standards and the [profile details](CODEX_CLOUD_PROFILE_DETAILS.md). Read the latest reviewed main or an explicitly reviewed commit, using one consistent snapshot for all documents and linked standards. An update inventories the actual environment and reports add/change/remove/retain items (repositories, tools, scripts/skills, variable and secret requests, network rules, checks). Apply only safe necessary changes; preserve approved exceptions and unfinished work, require explicit authorization for new associations or broader privileges, remove only proven obsolete unshared assets after migration prerequisites, and report manual UI actions. Revalidate affected repositories and record no-op when compliant. Save before Owner review/Republish; verify a fresh task after publication. Do not maintain version-specific update prompts.

### Startup after repository changes

- During setup, record the Manifest source and available SHA. If metadata is unavailable, use a consistent reviewed copy and report the uncertainty. Never substitute another revision for an explicit pin. If policy is missing, continue read-only inventory and defer dependent changes.
- During updates, inspect both Install Script and Start Skill. Remove requirements to fetch Manifest, resolve remote refs or match historical branch, HEAD, file or lockfile hashes at startup. Respect explicit task targets. Read the current checkout without switching or resetting it.
- Use dependency inputs (manifests, locks, toolchain and platform) as cache keys. On change or missing state, validate the current toolchain and restore from current locked inputs as needed. Record success only after verification. A failed restore, incompatible pin or invalid artifact checksum blocks the affected operation. Preserve integrity checks and report incomplete validation.
- In isolation, check unchanged inputs, a source-only commit without Manifest access, a valid lockfile update and inconsistent locked inputs. Expect reuse, reuse, refresh and a visible failure respectively. Report untested cases.

For existing environments, [universal reconciliation](../prompts/codex/cloud-environments/universal-reconciliation.md) detects the profile and saves safe edits for review. [Configuration generation](../prompts/codex/cloud-environments/configuration-generation.md) uses the same checks without applying changes and returns two complete inline replacements. Review hidden settings before replacing either field.

### Sync before development

Include this procedure in the Start Skill and task instructions. Run it at development startup, on resume or checkout refresh, and before branching or editing if no successful check covers the current checkout. Keep installation, configuration audits and service-only startup independent of remote Git. Use disposable repositories for setup tests.

1. Inspect local instructions, repository identity, branch, status (including untracked files), operations in progress, authorized remotes and task target. Respect explicit pins and read-only reviews. Work only in the selected project. If an expected project is missing, check the picker and report the missing checkout. Never silently clone or change associations.
2. For a new task, resolve the approved base from task or project policy, otherwise verify the remote default. For an existing branch use its confirmed upstream. Fetch the exact branch with bounded, non-interactive access, e.g. `GIT_TERMINAL_PROMPT=0 timeout 30s git fetch --no-tags --no-recurse-submodules "$remote" "refs/heads/$branch"` on Linux. Only after success capture `git rev-parse --verify 'FETCH_HEAD^{commit}'` in this isolated checkout. Never reuse stale fetch results. Start a new authorized task branch in a clean isolated worktree at the fetched base, even if the local base lags. Never pull the default branch into an existing feature branch.
3. Update an existing checkout only when writable, clean, unpinned, attached to the intended tracking branch and free of concurrent Git operations. Recheck branch and status before writing. If HEAD is a strict ancestor of the fetched upstream, run `git merge --ff-only --no-overwrite-ignore "$tip"` with the captured commit and verify HEAD. Equal tips require no action. Preserve local commits when ahead. Leave dirty, detached, diverged, ambiguous or incomplete histories untouched. Never auto-stash, reset, clean, force, rebase, create a merge commit or push.
4. Report branch, target, before/after commits, fetched tip and outcome without credentials. On failure or missing upstream, mark freshness unverified, allow independent offline work and defer edits that require a current base. Re-read instructions and dependency inputs after synchronization, before restore, build or tests.
5. Validate with a disposable remote and two checkouts. Cover a new upstream commit, repeat run, stale local base, dirty worktree, local commits, divergence, detached HEAD, missing upstream and failed fetch. Verify preserved changes and no fallback to cached refs.

## Common setup and reproducibility

During initialization and incremental updates of every profile, inspect selected projects read-only for SemVer 2.0.0 version sources and release checks per [workflow section 6](AI_NATIVE_DEVELOPMENT_WORKFLOW.md) at the same revision. Report available checks, gaps or why they do not apply. Never bump project versions, tag or release during environment setup.

1. Select repositories in Cloud environment creation; use the profile's [setup prompt](../prompts/codex/cloud-environments/README.md) in the setup conversation. Use the setup fallback above. If policy is inaccessible, request the document rather than invent policy or enable broad network access.
2. Inspect each checkout's AGENTS.md, README, version declarations, lockfiles, CI and dev/test commands. Record checkout paths, available commit SHAs, supported runtime versions and commands. Follow repository-defined versions and package managers; prefer Bun for new compatible tooling, not a forced migration. Use existing tools first, install only missing dependencies from trusted sources, verify integrity when supported; never run an unreviewed remote bootstrap.
3. Configure an idempotent Install script using actual checkout paths and locked dependency installation (e.g. bun install --frozen-lockfile when appropriate). Fail on installation errors; no automatic lockfile rewrite, dependency upgrade, global project configuration change or secret capture. Keep separate project dependencies, cache keys and writable build/test paths. Measure disk use; remove only known disposable artifacts.
4. Configure the Start skill with per-repository dependency freshness checks, documented dev commands, isolated ports/state, bounded readiness probes and cleanup. Start services on demand, not all at once. For CLI/docs-only repos, record that no service is needed. Repository refresh does not rerun setup/start commands; explicitly recheck tool versions and dependency inputs before first use and after changes, reinstall with frozen inputs when needed, and fail clearly on incompatible versions. Do not assume the Start skill runs automatically.
5. Validate install replay, cold/fresh task behavior, at least a representative build/check/test per selected repository and service readiness where relevant. Reuse existing scripts; report exact commands, exit results and skipped/blocked checks. Record environment OS, CPU/RAM/disk and actual tool versions, not assumed plan limits. No production smoke test during setup.
6. Review configuration, script/skill contents, repository scope, network, secrets and private visibility; save and let the Owner Publish. Start a fresh task to confirm published state and report discrepancies; a setup-session pass alone is not proof. If a required check cannot run, disclose it and obtain Owner decision before treating the environment as ready.
7. Update via Edit, retest and Republish; verify in a new task. Existing task state is separate. Preserve important work through Git branches/PRs, not VM persistence. Record sanitized configuration and Manifest source and available SHA, repository versions, tool versions, known limitations and manual steps; store reviewed scripts as public assets only if sanitized and portable.

## Environment variables

Apply the [environment variables and secrets guide](CODEX_CLOUD_ENVIRONMENT_VARIABLES.md) for common defaults, profile-specific values, project-local configuration and credential placement. Audit actual consumers, leave optional credentials unset and include sanitized configuration evidence in acceptance.

## Security and delivery

- Private environment by default; use package-manager domains plus explicitly justified destinations. Full internet access, new credentials, external side effects and elevated privileges require separate Owner approval. Do not bypass workspace network rules.
- No production credentials, private SSH keys, real customer/mail data, live proxy node configurations or production databases. Use fixtures, mocks, isolated test bindings. If a test credential is essential, obtain explicit approval and use least scope, domain and lifetime. Prefer HTTP secrets for compatible HTTPS requests; direct variables are readable by programs and require care. Never echo values, persist them in images or commit them. Do not put secret-bearing files or logs in Manifest.
- Use platform repository access; do not add broad personal access tokens or grant extra repositories. Inspect untrusted scripts and dependencies. Never execute destructive operations on external systems.
- Cloud is DEV, not PRE/PRO by default. Keep required platform-specific tests on authorized VPS, CI or local devices. Do not downgrade or falsely pass gates when capabilities are missing.
- One task, one scoped branch/PR; verify target SHA, preserve unrelated changes, obey project-local instructions and review gates. Setup alone authorizes no repository changes, release, merge, real messaging or deployment.
- Cross-host handoff records objective, branch/head SHA, checks, blockers and next action in a private or sanitized PR/issue as appropriate. Never place private operational details in public assets.

## Acceptance report

Report profile, selected repositories and available SHAs, Manifest source and available SHA, environment resource observations, installed versions, install script/start skill, per-repository verification commands and results, dependency refresh strategy, network allowlist rationale and sanitized variable inventory (scope, applicability, presence; no secret values), manual actions, unsupported checks, and readiness status (setup validated / blocked / published and fresh-task verified). No claim of publish or live validation without evidence.

Official product reference: [Cloud environments](https://learn.chatgpt.com/docs/environments/cloud-environments). Product capabilities and quotas may change; verify current UI/docs rather than encoding account limits here.
