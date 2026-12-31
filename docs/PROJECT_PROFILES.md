# Project profiles

English | [简体中文](PROJECT_PROFILES.zh-CN.md)

Project profiles compose engineering requirements; they are not Codex Cloud environments. Apply base to every project and select only relevant additional profiles. See the [initialization standard](PROJECT_INITIALIZATION.md), [workflow](AI_NATIVE_DEVELOPMENT_WORKFLOW.md) and [Cloud environment baseline](CODEX_CLOUD_ENVIRONMENTS.md). Existing stronger project controls prevail; record deviations and evidence.

[KDS](DESIGN_SYSTEM.md) applies across profiles according to UI impact. Use [initialization section 4.1](PROJECT_INITIALIZATION.md) to determine scope. For a service with an admin console, cover the console and behavior affecting its experience. One Web project can include a content site (content, such as documentation) and a tool application (tool, such as an admin console). Select design styles per surface without adding project profiles or Cloud environments.

| Profile | Applicable checks and defaults | Typical execution environment |
| --- | --- | --- |
| base | Repository contract, risk-based review, atomic Conventional Commits, least privilege, reproducible checks | Any |
| web | Bun-first frontend tooling, locked install, type/lint/test/build, responsive and browser critical paths | web-dev or compatible local/CI |
| cloudflare-worker | cf-first, supported Node.js, pinned tooling, isolated bindings, mock integration, build and authorized release validation; preserve Wrangler dependencies until verified migration | web-dev, flaremail-dev or network-dev |
| cli | Command help/exit codes, input validation, target-platform smoke tests, distribution if relevant | general-dev or compatible native CI |
| network | Protocol contracts, isolated fixtures, malformed input and failure paths, no unauthorized routing/TUN changes | network-dev and native/authorized network tests |
| native-windows | Pinned SDK, cross-build if supported, Windows runtime/device and installer validation | native-dev-windows for selected projects; Windows CI/device |
| native-apple | Swift/Xcode and platform SDK pins, simulator/device tests, isolated signing, entitlements and distribution authorization | macOS/Xcode and device CI; no automatic Cloud association |
| distribution | Stable upstream assets, hashes, schema checks, native install/upgrade/uninstall and rollback | distribution-dev for static checks plus native CI |
| documentation | Markdown/link/format checks, examples and bilingual consistency where required; no invented runtime | general-dev |

For example, a browser app deployed on Workers uses base + web + cloudflare-worker. Choose actual Cloud associations from the environment standard, not this table. Profile selection does not grant permissions or require a new Cloud environment.

## Assign responsibilities by task

Combine compatible responsibilities under the [coordination standard](MULTI_AGENT_DEVELOPMENT.md). These are optional splits. Preserve required reviewer independence.

| Profiles | Possible responsibilities |
| --- | --- |
| base | Lead, product, architecture, QA, risk-based review |
| web / cloudflare-worker | UX, frontend, backend, bindings and integration checks |
| cli / network | Core implementation, protocols and compatibility, performance, security checks |
| native-windows / native-apple | Native UI, core logic, device and experience acceptance |
| distribution | Packaging, provenance, install and rollback tests |
| documentation | Standards maintenance, bilingual consistency and link checks |
