# Codex Cloud profile details

Companion to the [environment baseline](CODEX_CLOUD_ENVIRONMENTS.md) and [variable guide](CODEX_CLOUD_ENVIRONMENT_VARIABLES.md). This canonical English technical appendix contains project-specific checks and migration safeguards, not prompts. Apply only the relevant profile at the same reviewed Manifest revision. Repository contracts and explicit Owner approvals determine actual commands and versions; sampled versions are observations, not permanent pins.

## web-dev

### Repository migration safeguards

Before removing SingDeck or Pinora from web-dev, confirm its destination environment is published and fresh-task verified, and preserve unfinished work. Remove only the old association and proven obsolete project-specific setup; do not delete repository files, branches, task work or shared tooling. If picker edits are unavailable, report the exact manual step.

### Retired Pinora migration

Apply the following safeguards.

- Before removal, inventory selected repositories, tool consumers, Install Script, Start Skill, variables, network rules and disposable caches; preserve unfinished work via reviewed Git branches/PRs. Confirm native-dev is published and fresh-task verified before removing the old association. The Owner has retired Tauri; do not retain a parallel legacy development profile. If UI edits are unavailable, list exact manual steps.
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

Follow the baseline and variable guide; inspect local runtime bindings and prove fake-only delivery before enabling application tests. Use project-local Wrangler/Miniflare and isolated D1/state, with no real mail or production data.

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

## native-dev

Pinora uses next/native until the Owner changes its active baseline. If the default checkout is legacy main, select or fetch the authorized native branch into a clean isolated checkout; do not change the remote default or overwrite task work. Report inaccessible branches as blockers. Task PRs target the active native baseline. Do not provision Rust, Tauri, Bun, Xcode or GUI/installer tooling solely for retired Pinora; install Python 3.11+ and PowerShell Core only where the reviewed contracts require them. Never install Windows Desktop Runtime or claim Linux runs WPF. Use separate checkouts and writable build/cache state, locked NuGet restore, and branch/SHA and dependency freshness checks in Start Skill; no persistent service or GUI preview by default. Windows Server 2025 CI and supported Windows devices own WPF runtime, capture, clipboard, tray, DPI/multi-monitor, performance and installer acceptance. Verify fresh tasks for both selected active branches before removing the retired association from web-dev.

### Pinora Linux verification

Run from the active native checkout only, after checking current repository instructions.

```sh
dotnet --version
dotnet restore apps/windows/Pinora.sln -p:EnableWindowsTargeting=true --locked-mode
dotnet build apps/windows/Pinora.sln -p:EnableWindowsTargeting=true -c Release --no-restore
dotnet test apps/windows/tests/Pinora.Core.Tests -c Release --no-build
python3 -m unittest discover -s scripts -p 'test_*.py'
```

References: [global.json](https://github.com/KnowSky404/Pinora/blob/next/native/global.json) · [Development](https://github.com/KnowSky404/Pinora/blob/next/native/docs/development.md) · [AGENTS](https://github.com/KnowSky404/Pinora/blob/next/native/AGENTS.md) · [CI](https://github.com/KnowSky404/Pinora/blob/next/native/.github/workflows/ci.yml) · [Roadmap](https://github.com/KnowSky404/Pinora/blob/next/native/docs/roadmap.md). These are branch references for discovery; record the actual reviewed commit.

### FlareMail-Apple adaptation

Reviewed sources: [bootstrap commit](https://github.com/KnowSky404/FlareMail-Apple/commit/25018f120c5a998a896f3f2bc98defbc93b5ac518c270538d068e5cb8bfbf831) · [README](https://github.com/KnowSky404/FlareMail-Apple/blob/main/README.md) · [Development](https://github.com/KnowSky404/FlareMail-Apple/blob/main/docs/DEVELOPMENT.md) · [AGENTS](https://github.com/KnowSky404/FlareMail-Apple/blob/main/AGENTS.md). Recheck actual revision before setup.

For FlareMail-Apple, inspect origin/main, AGENTS.md, docs/DEVELOPMENT.md and actual source/test manifests. Current reviewed snapshot is documentation-only: Swift 6 language mode/SwiftUI, iOS first; iOS 18.0 and bundle identifier are proposals, not finalized build settings. Install or reuse a compatible official Linux Swift 6 toolchain and follow the installation and smoke-check requirements below. Do not create an Xcode project, Package.swift, test target or CI during setup. When a Linux-compatible Swift package exists, run its documented SwiftPM build/tests with isolated scratch/cache state; never pretend SwiftUI, WebKit, Keychain or Apple SDK code compiles in Linux. No Xcode, Apple SDK or simulator install in Linux. macOS runner/local Mac owns unsigned simulator builds and tests once targets exist; real-device, signing and release gates are separate. Use synthetic mail and mocked API only; no real mailbox, service endpoint, sending, credentials or attachments. Keep FlareMail server/Web in flaremail-dev; do not auto-associate the server repo.

#### Swift installation and replay

- Inspect /etc/os-release, uname -m, available disk space (including the installation and temporary filesystems), current user, existing Swift binaries and supported distributions before selecting a toolchain. Swift 6 language mode does not pin a particular compiler minor release. Prefer a compatible existing official stable toolchain; otherwise choose an exact supported stable Swift 6.x release from the [official Linux installation instructions](https://www.swift.org/install/linux/). Follow the actual repository pin if one appears. Record release, distro, architecture, artifact URL, integrity verification and dependency packages; do not use floating latest, snapshots, an unrelated distro tarball or an unreviewed installer. Official distro-specific tarballs or Swiftly are acceptable; if using Swiftly, pin its version and the Swift version, select the intended toolchain explicitly, and use its documented noninteractive installation options.
- Use the selected release's official distro-specific dependency instructions (including compiler/linker and runtime libraries). Check permissions before package installation; do not bypass restrictions. Check required download and redirect hosts using the environment's configured proxy before fetching large artifacts. The [Cloud package-manager preset](https://learn.chatgpt.com/docs/environments/cloud-environments#connect-to-services) does not list download.swift.org or api.nuget.org; request only missing, justified exact hosts (including redirect or integrity-metadata hosts where actually required). Never assume that a GitHub repository association allows every GitHub API/raw-content host. If Manifest policy cannot be resolved through authorized access, ask the Owner for the pinned documents. Do not enable full internet or bypass proxy/TLS checks.
- Persist the verified toolchain in an environment-owned location captured by Publish, not a disposable checkout or temporary directory. Keep the installation idempotent; reuse only a matching, healthy installation. Use explicit absolute binary paths or an environment-owned activation script sourced in the Install Script, Start Skill and task verification commands. Do not depend on interactive shell startup, a one-time export, or globally replace HOME/PATH. Resolve Swift and its companion tools from the same installation. Keep one compatible toolchain unless repository requirements prove a second is necessary. Remove only verified disposable archives and temporary files.
- Perform an actual compiler/runtime and SwiftPM smoke check in setup, after install replay and in a fresh task after Publish/Republish. On a docs-only checkout, use a temporary package outside every repository, without remote dependencies. In an explicitly activated Bash shell, run the following example (adapt only to the reviewed toolchain contract):

```bash
(
  set -euo pipefail
  command -v swift
  command -v swiftc
  swift --version
  swiftc --version
  swift package --version
  smoke="$(mktemp -d)"
  trap 'rm -rf -- "$smoke"' EXIT
  printf '%s\n' 'import Foundation' 'print("native-dev Swift smoke")' > "$smoke/main.swift"
  swiftc -swift-version 6 "$smoke/main.swift" -o "$smoke/smoke"
  "$smoke/smoke"
  mkdir "$smoke/package"
  cd "$smoke/package"
  swift package init --type executable --name NativeDevSmoke
  swift build --scratch-path "$smoke/build"
  swift run --scratch-path "$smoke/build" --skip-build NativeDevSmoke
)
```

- Report commands, exit status, compiler version/path and failure stage (network, integrity, OS/runtime libraries, permissions, disk, activation, compile/link/run or SwiftPM). Record FlareMail-Apple's actual checkout SHA, manifest discovery and repository check separately. A docs-only checkout with successful toolchain smoke and fresh-task verification is ready for Linux source work; project tests are not applicable yet and Apple SDK acceptance remains pending. If installation or smoke fails, report FlareMail-Apple as blocked, continue independent Pinora checks when safe, and do not call native-dev fully ready. Do not create dummy source, manifests or CI inside the business repository to make setup pass. No project build/test evidence until a compatible package exists or the Xcode project is validated on an authorized Mac.

## distribution-dev

Follow the [software distribution standard](SOFTWARE_DISTRIBUTION.md) at the same revision. Install missing Bash/jq, Python/Bun, pwsh, Ruby, archive and SHA-256 tools as needed. Linux Homebrew is optional for static checks; no Windows Scoop, Rust, Tauri or Xcode setup by default. Verify applicable PowerShell syntax/data checks, Ruby syntax/style checks and independent asset hashes using stable published release metadata. No real Windows installer/hooks, font mutation, macOS app installation, signing or write workflow dispatch. Use isolated temporary paths and no persistent service.

### Acceptance boundary

| Repository | Cloud | Native |
| --- | --- | --- |
| scoop-bucket | JSON schema, compatible pwsh checks, checksum and archive inspection | Windows CI (powershell/pwsh), isolated Scoop install/upgrade/uninstall |
| homebrew-tap | Ruby syntax, supported brew static checks, checksum inspection | macOS Cask audit and install/launch/upgrade/uninstall, Gatekeeper |
| Pinora (upstream only) | Read-only Release metadata and asset verification | Existing native build/release workflow and device acceptance |

homebrew-tap currently has only README/LICENSE; do not claim existing Cask tests passed. scoop-bucket has manual-dispatch Windows CI and updater; preserve its rules, and do not run real Windows hooks in Linux. Use current release inputs rather than hardcoded versions. See [software distribution standard](SOFTWARE_DISTRIBUTION.md)
