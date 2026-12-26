# Codex Cloud profile details

Companion to the [environment baseline](CODEX_CLOUD_ENVIRONMENTS.md) and [variable guide](CODEX_CLOUD_ENVIRONMENT_VARIABLES.md). This canonical English technical appendix contains project-specific checks and migration safeguards, not prompts. Apply only the relevant profile at the same reviewed Manifest revision. Repository contracts and explicit Owner approvals determine actual commands and versions; sampled versions and historical links are references only. Apply the [startup checks](CODEX_CLOUD_ENVIRONMENTS.md#startup-after-repository-changes) across profiles.

## web-dev

### Repository migration safeguards

Before removing SingDeck or Pinora from web-dev, confirm its destination environment is published and fresh-task verified, and preserve unfinished work. Remove only the old association and proven obsolete project-specific setup; do not delete repository files, branches, task work or shared tooling. If picker edits are unavailable, report the exact manual step.

### Retired Pinora migration

Apply the following safeguards.

- Before removal, inventory selected repositories, tool consumers, Install Script, Start Skill, variables, network rules and disposable caches; preserve unfinished work via reviewed Git branches/PRs. Confirm native-dev-windows is published and fresh-task verified before removing the old association. The Owner has retired Tauri; do not retain a parallel legacy development profile. If UI edits are unavailable, list exact manual steps.
- Remove Pinora-only Bun/Rust setup steps, Cargo/rustfmt/clippy, Tauri/Vite preview (1420), GUI build libraries, PINORA_DEV_HOST and Pinora-only CARGO_TARGET_DIR/temp overrides, network exceptions and build caches only where proven unused by remaining repositories. Remove only identified disposable artifacts; never remove shared packages, toolchains, credential entries for other scopes or checkout history. Do not use broad destructive cleanup.
- Preserve Git, gh, cf, Node.js, Bun, applicable Wrangler/browser setup and H5-only boundary. Validate each remaining repository using its locked dependencies and representative checks; report before/after resource observations, removed/retained items, failures and manual actions. Save for Owner review and Republish; verify new task. No repository, release/tag or production changes.

### today-eat-what H5-only

Source: [package.json](https://github.com/KnowSky404/today-eat-what/blob/f2f6df9eff100661203ae32096584386ebb2acf8/package.json), [.env.example](https://github.com/KnowSky404/today-eat-what/blob/main/.env.example), [release checklist](https://github.com/KnowSky404/today-eat-what/blob/main/docs/weapp-release-checklist.md), [CI](https://github.com/KnowSky404/today-eat-what/blob/main/.github/workflows/ci.yml). Recheck current project contracts; observed Bun pin is 1.4.3.

Cloud uses the repository's pinned Bun and locked root dependencies. Do not change the lockfile or strip shared Taro dependencies solely because mini-program builds are external. Do not install the separate tools/weapp release dependencies or WeChat DevTools. H5 startup uses current project dev:h5/build/preview commands as appropriate; verify actual listening port and HTTP readiness rather than assuming a Vite server. Scope PUBLIC_BASE_PATH to the selected H5 target. Keep browser dependencies and Chinese fonts as required by the existing smoke test; run applicable commands only.

```sh
bun ci
bun run typecheck
bun run test
bun run build:h5
# Select the actual target and applicable smoke test:
bun run build:workers
bun run build:pages
bun run smoke:h5
```

Do not run all equivalent builds mechanically; follow the H5 smoke script's expected build input. The aggregate bun run check includes build:weapp and is not a Cloud setup command. Worker dry-run is optional if safe and required; never deploy. On the authorized fixed-egress VPS, perform dev:weapp, build:weapp, smoke:weapp, preview:weapp, upload:weapp and device acceptance as applicable; real upload remains explicitly authorized. Keep AppID, absolute external private-key path and release notes on the VPS. No AppSecret or raw/encoded upload key in Cloud. Existing GitHub Actions secret-free mini-program build/smoke checks remain mandatory when applicable; this environment split is not permission to skip, disable or alter CI. Handoff exact branch/SHA, commands, results, remaining checks and blockers. No release or repository edits during setup.

### PitchLab adaptation

Sources: [README](https://github.com/KnowSky404/PitchLab/blob/main/README.md), [architecture](https://github.com/KnowSky404/PitchLab/blob/main/docs/ARCHITECTURE.md), [Workers Static Assets](https://developers.cloudflare.com/workers/static-assets/). The Owner has selected Cloudflare Workers as the deployment target, superseding the tentative Pages target in the sampled project architecture. Recheck the repository contract at the selected revision; reconcile any mismatch through a separate reviewed project PR, not during environment setup.

- At the reviewed snapshot PitchLab is documentation-only, with no package.json, lockfile, runnable application or CI build contract. Reuse shared Bun, Git, gh, cf and compatible Node.js; inspect actual files and verify available tools. Do not scaffold the app, invent commands, install speculative dependencies or start a service in environment setup. Report application checks as not yet applicable, not passed.
- Once implementation exists, follow the repository's pinned runtime, locked dependencies and actual dev/typecheck/test/build scripts. Configure isolated preview ports and readiness checks only when a service exists. Use repository-pinned Cloudflare tooling as declared; Workers Static Assets is a suitable hosting approach for the browser UI without requiring a backend API. Validate local preview/build and applicable Worker checks when implemented. Do not deploy, create resources, broaden token scopes or request production credentials during setup. No mandatory project-specific Cloud UI variables; reuse optional shared CLI authentication only within approved scope.
- Keep audio synthesis, microphone input, pitch detection and IndexedDB training records browser-local by default. Cloud can validate deterministic music math, synthetic audio fixtures, scoring, storage and supported browser tests with simulated input; actual device microphone capture, playback, latency and Safari compatibility require real-device acceptance (Windows/macOS/iOS/iPadOS as applicable). Never claim simulated audio checks prove real-device performance or upload real voice samples by default.

## flaremail-dev

Follow the baseline and variable guide; inspect local runtime bindings and prove fake-only delivery before enabling application tests. Prefer cf for supported Cloudflare account/resource tasks; retain the existing project-local Wrangler/Miniflare test contract and isolated D1/state until a separately authorized migration is verified. No real mail or production data.

## network-dev

### SingDeck adaptation

Source: [reviewed snapshot ecd4d5b](https://github.com/KnowSky404/SingDeck/commit/ecd4d5b980ddd75e8168e68c256b5a66e11324f4), [AGENTS.md](https://github.com/KnowSky404/SingDeck/blob/main/AGENTS.md), [package.json](https://github.com/KnowSky404/SingDeck/blob/main/package.json), [CI](https://github.com/KnowSky404/SingDeck/blob/main/.github/workflows/ci.yml), [Playwright config](https://github.com/KnowSky404/SingDeck/blob/main/playwright.config.ts), [development](https://github.com/KnowSky404/SingDeck/blob/main/docs/development.md). Current repository contracts are authoritative.

- Observed Bun 1.4.4 and CI Node 24; preserve pinned Bun and compatible Node without replacing other projects' versions. Run bun install --frozen-lockfile in actual checkout. Reuse project-local TypeScript, Vite, Vitest, Buf and protoc-gen-es; inspect lockfile and buf.gen.yaml before generation, no global tools unless actually missing. For browser tests install required Chromium/browser system dependencies per existing Playwright setup; check space and cache safely.

Start Skill: use bun run dev with actual approved private preview port; Playwright uses loopback and SINGDECK_E2E_PORT (default 4173). Keep mock mode explicit, do not fall back from a failed real API to mock, never weaken TLS or expose RPC endpoints. Check port conflicts, readiness and clean up owned processes. No live connections or persisted real credentials.

```sh
bun install --frozen-lockfile
bun run lint
bun run test
bun run build
# When generated inputs are affected, run and inspect the diff:
bun run proto:generate
bun run licenses:generate
# Mock browser suite, following current CI:
bun run test:e2e -- 'e2e/(?!(native|usbip)\.spec\.ts$)' --trace off
```

Native Service API integration: current CI uses official sing-box 1.14.0 Linux amd64 archive and a pinned SHA-256. Resolve the matching platform/architecture and verify trusted checksum from current project contract; do not assume the amd64 hash covers another architecture. Set SING_BOX_BINARY to the verified executable only for integration commands. Run bun run test:integration and applicable native/USBIP browser tests using isolated fixture, only if supported without prohibited privileges. Respect network restrictions; if release download, verified fixture or required native path is unavailable, report the required check as blocked and use authorized CI/VPS. Never silently substitute a mock or unrelated sing-box version. Keep CLI secrets out of test subprocesses. No real TUN, routing or production proxy connections. Keep repository review, CI, PRE and release gates unchanged. Record mock and official-core evidence separately.

### ProxyKit ecosystem adaptation

Reviewed sources: [ProxyKit](https://github.com/KnowSky404/ProxyKit/commit/82453da88cd30e8c5ec23995b115cdd4ec581106) · [ProxyKit-Console](https://github.com/KnowSky404/ProxyKit-Console/commit/3d687e4dc899bbd5860a5b167911133a3445a3d6) · [ProxyKit-Gateway](https://github.com/KnowSky404/ProxyKit-Gateway/commit/37b59fd03f01867d27e1aeb8d9f73c13036ee6a9). Recheck AGENTS.md, package.json, lockfiles and CI on the actual selected revision.

All three currently pin Bun 1.4.4. Console requires Node 24+; Console and Gateway pin cf 1.0.0-beta.27 in project dependencies at the reviewed snapshot. Use the already configured gh, cf and shared approved CLI authentication (GH_TOKEN and CLOUDFLARE_API_TOKEN; account context only if needed). Respect the local locked cf CLI via project scripts; do not replace its version with a global upgrade or migrate to Wrangler. No new token requests, additional login, production scopes or automatic deployment. Verify versions and applicable read-only auth without displaying tokens; report proxy/auth compatibility blockers. Keep existing shared tools/caches and isolate per-project writable state, ports and test credentials.

| Repository | Cloud verification |
| --- | --- |
| ProxyKit | Public rule generation/validation; official SRS compiler; no private inputs |
| ProxyKit-Console | Public catalog, cf build, Vitest and Playwright Chromium desktop/mobile |
| ProxyKit-Gateway | cf types/build and mocked Worker security/auth tests |

### ProxyKit

Install locked dependencies with bun install --frozen-lockfile. Resolve the official sing-box compiler pinned by current CI (observed 1.14.4); verify its architecture-specific trusted SHA-256 and set SING_BOX_BIN only for ProxyKit commands. Do not reuse SingDeck's 1.14.0 fixture or skip SRS validation. Run bun run rules:verify, and applicable rules:validate/build/check using the repository's command contract. Use temporary output or an isolated task worktree and inspect generated differences; do not commit/push generated assets during environment setup. No ProxyKit-Private association or private builds.

### ProxyKit-Console

Use bun install --frozen-lockfile, bun run check, and bun run test:e2e as applicable. Reuse Playwright Chromium dependencies. Start bun run dev on demand; observed Vite loopback port 5173, verify actual listener and private preview support before forwarding. Keep strict host/security validation. Public catalog sync is not a routine setup operation: if explicitly needed, use existing authorized gh to inspect only the fixed public repository, review generated catalog differences and run catalog:validate. Never sync private catalog entries. No application credentials are required for public V1.

### ProxyKit-Gateway

Use bun install --frozen-lockfile, bun run check and applicable bun audit. The typecheck script invokes cf workers types; cf build and the project test tooling use cloudflare.config.ts. Existing wrangler.config.ts supplies local HTTPS settings only, not an alternative deployment source. Keep cf as the command entry point. Start bun run dev only with synthetic isolated bindings and verified local HTTPS/readiness if needed; no real private upstream or real device credentials. Use existing test fixtures; do not set actual GITHUB_READ_TOKEN or DEVICE_AUTH in Cloud. Never derive runtime secrets from shared CLI tokens. No cf deploy, secret changes, device provisioning, real subscription fetches or production smoke checks during setup.

Record actual tool versions, scoped checks, compiler integrity, test isolation, resource usage and blocked capabilities. Keep all repository CI/review/release gates unchanged. Save for Owner approval and Republish, then verify a fresh task.

### Wayvex adaptation

[Repository

For Wayvex, explicitly select KnowSky404/Wayvex and read its current files. If no rust-toolchain.toml/Cargo.toml exists, install or reuse a reviewed stable Rust toolchain with Cargo, rustfmt and Clippy from official sources; record/pin the exact version in Install Script, verify tool versions only and report project build/tests not yet applicable. Do not run cargo init or invent a workspace/lockfile. Once present, respect repository pin, features, CI and lockfile; run appropriate locked Cargo checks (when a lockfile exists), formatting, Clippy and unprivileged tests. Install linker/build tools or native libraries only when required by actual dependencies. Isolate writable caches/targets, keep other project tools intact, no new credentials, no privileged TUN/routing/firewall or live proxy endpoints. Use synthetic loopback tests; required privileged/platform checks remain on authorized runners/VPS.

```sh
rustc --version
cargo --version
rustfmt --version
cargo clippy --version
```

These are toolchain checks, not proof that Wayvex builds. Once a real Cargo project exists, derive exact commands from its repository contracts.

## general-dev

Follow the baseline and variable guide; use temporary homes for dotfile tests and no actual host synchronization or deployment.

### creator-cli

- Apply on setup and reconciliation only when `KnowSky404/creator-cli` is explicitly selected. Report a missing picker association for the Owner. Preserve existing approved repositories and shared tooling. Do not attach a companion content repository.
- Inspect the actual checkout, AGENTS.md, package.json, bun.lock and CI. Resolve Bun from packageManager in the project scope. In the CLI root run `bun install --frozen-lockfile --ignore-scripts` during setup. Block this CLI on incompatible pins or a failed frozen install. A changed lockfile alone triggers revalidation. The Start Skill checks the tool version and dependency freshness after refresh. No server, port or background process is needed.
- Verify in a disposable checkout with `bun run check` (types, tests, build and smoke), `bun dist/cli.js wechat validate examples/wechat.zh.md` and `bun dist/cli.js wechat preview examples/wechat.zh.md`. Check for HTML output and exclusion of review notes. Repeat in a fresh task after Owner publication. Record repository SHA, Bun version, commands, outcomes and any drift without logging draft contents.
- Use synthetic examples and mocks only. No additional variables, secrets, external API access or SSH access are required. Keep real content, credentials and provider operations outside Cloud setup and validation. Never upload, sync or publish during these checks.

## native-dev-windows

Pinora's Windows native implementation is on main, the active baseline for new tasks and PRs unless the Owner explicitly approves another target. During setup, verify origin/main and its native repository contract. Inventory repository branch selection, Install Script and Start Skill for hardcoded references to the former next/native baseline; replace only obsolete baseline-selection logic with main-aware checks. Do not force-switch or reset an existing task branch: preserve unfinished work via reviewed branches/PRs, and use a clean checkout based on current main for new tasks. Report inaccessible refs or required manual picker actions as blockers. Do not change the remote default, merge or delete the former branch. Do not provision Rust, Tauri, Bun, Xcode or GUI/installer tooling solely for retired Pinora; install Python 3.11+ and PowerShell Core only where the reviewed contracts require them. Never install Windows Desktop Runtime or claim Linux runs WPF. Use separate checkouts and writable build/cache state, locked NuGet restore, and local checkout identification and dependency freshness checks in Start Skill without requiring a specific HEAD; no persistent service or GUI preview by default. Windows Server 2025 CI and supported Windows devices own WPF runtime, capture, clipboard, tray, DPI/multi-monitor, performance and installer acceptance. Verify a fresh Pinora task on the active native branch before removing the retired association from web-dev.

### Pinora Linux verification

Run from the active native checkout only, after checking current repository instructions.

```sh
dotnet --version
dotnet restore apps/windows/Pinora.sln -p:EnableWindowsTargeting=true --locked-mode
dotnet build apps/windows/Pinora.sln -p:EnableWindowsTargeting=true -c Release --no-restore
dotnet test apps/windows/tests/Pinora.Core.Tests -c Release --no-build
python3 -m unittest discover -s scripts -p 'test_*.py'
```

References: [global.json](https://github.com/KnowSky404/Pinora/blob/main/global.json) · [Development](https://github.com/KnowSky404/Pinora/blob/main/docs/development.md) · [AGENTS](https://github.com/KnowSky404/Pinora/blob/main/AGENTS.md) · [CI](https://github.com/KnowSky404/Pinora/blob/main/.github/workflows/ci.yml) · [Roadmap](https://github.com/KnowSky404/Pinora/blob/main/docs/roadmap.md). These are branch references for discovery; record the actual reviewed commit.

### Migration from the former shared native profile

- Rename the existing environment from `native-dev` to `native-dev-windows` where supported. If the UI cannot rename or the prior unpublished snapshot cannot be recovered, create a clean replacement with Owner approval. Do not delete the old environment or task state until work is preserved and the replacement is published and fresh-task verified.
- Keep only Pinora in the repository picker and verify `main` as its active native development baseline. The Owner authorizes removing the FlareMail-Apple association from this environment, not deleting its repository, branches, worktrees, local edits or task history. Preserve unfinished work before detaching; if picker edits or rename require Owner interaction, report exact manual steps.
- Inventory Install Script, Start Skill, installed tools, PATH activation, network rules, secret requests and disposable caches. Remove Apple-only Swift/Swiftly/SwiftPM provisioning, smoke checks, activation and environment-owned paths, and Swift-only download exceptions and credential requests after confirming no remaining consumers. Remove only identified unused environment-owned toolchains/caches; do not uninstall shared base-image components or delete shared credentials, source code, arbitrary home directories or unrelated tools. No Apple runtime or build requirements remain in this profile. Do not migrate FlareMail-Apple to another Cloud profile automatically.
- Reconcile Pinora's exact SDK from its active global.json, install from approved official sources, and verify SDK activation in both setup and a fresh task. Check OS/architecture, disk and permissions, actual .NET SDK download hosts and NuGet package endpoints (including api.nuget.org as needed); request only missing justified hosts. No full internet or proxy/TLS bypass. Preserve shared Git/gh/cf/Node.js and needed Python/PowerShell. Run locked restore, cross-build, portable tests and distribution checks above; no persistent service by default.
- Replay installation, review sanitized settings and save for Owner Publish/Republish, then verify a new Pinora task based on current main and confirm the default PR target is main (without creating a PR during setup). Record removed/retained items, actual versions and commands, resource observations, blockers and manual UI actions. The publication failure reported for the former shared profile is not a diagnosed Swift defect. Apple Cloud support is deferred until separately authorized; its prior setup guidance is retained in Git history, not active policy.

## distribution-dev

Follow the [software distribution standard](SOFTWARE_DISTRIBUTION.md) at the same revision. Install missing Bash/jq, Python/Bun, pwsh, Ruby, archive and SHA-256 tools as needed. Linux Homebrew is optional for static checks; no Windows Scoop, Rust, Tauri or Xcode setup by default. Verify applicable PowerShell syntax/data checks, Ruby syntax/style checks and independent asset hashes using stable published release metadata. No real Windows installer/hooks, font mutation, macOS app installation, signing or write workflow dispatch. Use isolated temporary paths and no persistent service.

### Acceptance boundary

| Repository | Cloud | Native |
| --- | --- | --- |
| scoop-bucket | JSON schema, compatible pwsh checks, checksum and archive inspection | Windows CI (powershell/pwsh), isolated Scoop install/upgrade/uninstall |
| homebrew-tap | Ruby syntax, supported brew static checks, checksum inspection | macOS Cask audit and install/launch/upgrade/uninstall, Gatekeeper |
| Pinora (upstream only) | Read-only Release metadata and asset verification | Existing native build/release workflow and device acceptance |

homebrew-tap currently has only README/LICENSE; do not claim existing Cask tests passed. scoop-bucket has manual-dispatch Windows CI and updater; preserve its rules, and do not run real Windows hooks in Linux. Use current release inputs rather than hardcoded versions. See [software distribution standard](SOFTWARE_DISTRIBUTION.md)
