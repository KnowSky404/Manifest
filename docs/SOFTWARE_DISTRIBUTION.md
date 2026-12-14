# Software distribution engineering

English | [简体中文](SOFTWARE_DISTRIBUTION.zh-CN.md)

Status: recommended shared standard · Version: 1.2

## Responsibilities

Application repositories own source, version tags, release artifacts and platform builds. Native CI/device acceptance owns platform execution, signing/notarization, install, upgrade, uninstall and migration evidence. distribution-dev owns package recipes, public release verification, update detection and reviewed distribution PRs. Follow the [engineering workflow](AI_NATIVE_DEVELOPMENT_WORKFLOW.md) and the repository's stronger rules. Setup is not authorization to change packages, dispatch workflows or release.

Initial channels: [scoop-bucket](https://github.com/KnowSky404/scoop-bucket) for Windows; [homebrew-tap](https://github.com/KnowSky404/homebrew-tap) for macOS. Pinora source development belongs to native-dev-windows; retired Tauri releases remain historical and are not republished. Additional channels (WinGet, npm, Cargo) are future explicit extensions, not default dependencies.

## Release input and integrity

- Default stable channel: published, non-draft, non-prerelease version with expected platform/architecture assets. Verify release tag/source association, actual asset name, size and upstream digest or checksum file, independently download and compute SHA-256. Match the exact immutable version URL and all available trusted checksums. Do not use latest/download URLs in fixed manifests, sha256 :no_check, guessed hashes, mixed-release assets or unverified mirrors. A hash proves byte integrity, not publisher signing. Fail closed if assets, checksums or version identity are missing or inconsistent; leave existing manifest unchanged.
- Pre-release channels require a separate explicit policy and names; never silently upgrade stable consumers to preview. Track platform availability independently without inventing assets, downgrading stable versions or silently dropping supported architectures. Document partial releases; wait for required assets when the channel requires a complete set. Do not overwrite a published asset under an existing version.
- Use task-private download/extraction directories with bounded disk use. Inspect archive paths and executable metadata without running untrusted installers. Validate file layout, runtime dependencies, architecture, license and provenance. Preserve user data; package uninstall must remove only owned files, not arbitrary application data or system files.

## Scoop

Use the official [App Manifests](https://github.com/ScoopInstaller/Scoop/wiki/App-Manifests), schema and [autoupdate](https://github.com/ScoopInstaller/Scoop/wiki/App-Manifest-Autoupdate) contract. Prefer a verified upstream portable ZIP for applications where it preserves runtime dependencies, shortcuts, updates and data behavior; do not assume extracting NSIS produces a supported portable app. If installer integration is necessary, verify silent flags, elevation, install path, uninstaller ownership, running process handling, upgrades and rollback on Windows. Review old-uninstaller-before-new-installer semantics. Avoid arbitrary scripts, unsafe registry/system changes and deleting user data. Match architecture and SHA-256; use checkver/autoupdate only after stable selection and hash behavior are verified. Preserve existing font safety tests, manual CI/updater dispatch and reviewed draft PR flow in scoop-bucket. Linux pwsh can do portable syntax/data checks but cannot certify Windows PowerShell or Scoop behavior; use native Windows CI and isolated Windows acceptance. Never run real font/system mutation or restart for setup.

## Homebrew

Use [Cask Cookbook](https://docs.brew.sh/Cask-Cookbook) for desktop .app/DMG distribution, Formula only when the package is appropriately a command-line/buildable software formula. Match version, SHA-256, immutable URL, artifact name, architecture and minimum macOS from actual release inputs. Use architecture-specific stanzas and restrict to supported CPUs; do not invent Intel support. Keep app uninstall and optional zap separate; do not delete user settings automatically. Use Ruby syntax checks and supported brew style/audit on reviewed input; Linux Homebrew is optional and does not establish native Cask acceptance. On an authorized macOS runner/device verify tap, install, launch, upgrade, uninstall and actual signing/Gatekeeper behavior. Do not disable Gatekeeper, strip quarantine or bypass signing as a distribution default. Document unsigned/notarization status; block claims of native readiness until required evidence exists.

## Update automation and delivery

- Each distribution repository may run its own release-detection job with a pinned upstream allowlist, stable-only filtering, verified checksums, idempotency, concurrency and least privilege. Prefer its repository-scoped GITHUB_TOKEN (read by default, contents/PR writes only for explicitly authorized proposal job). Do not add cross-repo PATs to the application repository or turn manual dispatch into scheduled/automatic publication without Owner approval. Create focused reviewed PRs, not direct main pushes or auto-merge. Verify Actions permission to create PRs; do not assume downstream workflows run for GITHUB_TOKEN-created PRs. Keep existing gates.
- Separate manifest preparation, automated validation, native acceptance, PR approval/merge and public availability. Report the source tag/commit, release asset URL/name/architecture, hash and verification evidence, target repo/head, checks, unverified platform behavior and blockers. New package addition is not proven by static validation alone. Preserve stable package on failures; propose reviewed revert or fixed version rather than silently rewriting a published asset. Do not release, merge or deploy merely because a Cloud environment is initialized.

## Initial Pinora adaptation

Reviewed release metadata at planning: stable v0.6.3 published 2026-12-01 with Windows x64 NSIS EXE, macOS ARM64 DMG and SHA256SUMS; v0.6.4-pre.4 is Windows-only preview. Re-query actual stable release at implementation; these are historical observations, not hardcoded pins. No Intel asset in the observed stable release. The historical Tauri release workflow described unsigned installers; verify actual signature/notarization status before public onboarding. Evaluate supported portable ZIP as a separate upstream enhancement if NSIS lifecycle is unsuitable. Target paths bucket/pinora.json and Casks/pinora.rb are proposals, not existing files or installation proof. Do not edit Pinora, its release workflow or either distribution repository during environment initialization.

Native transition: `main` is now the active Windows native development baseline. Windows native release acceptance is independent of macOS assets; follow the reviewed main revision's distribution contract. Do not overwrite legacy Release assets or update Scoop/Homebrew before the corresponding native stable release and platform acceptance are approved. macOS native distribution is a later phase.
