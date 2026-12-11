# Codex Cloud environment variables and secrets

English | [简体中文](CODEX_CLOUD_ENVIRONMENT_VARIABLES.zh-CN.md)

Status: recommended shared configuration · Version: 1.8

Companion to the [environment baseline](CODEX_CLOUD_ENVIRONMENTS.md). These are recommended settings, not native configuration files or a complete inventory of repository requirements. Never paste the entire document into a variable editor. Confirm the current project contracts, workspace restrictions and actual runtime first.

## Configuration scopes

| Scope | Purpose |
| --- | --- |
| Environment variables | Environment-specific non-sensitive settings and explicit personal key requests |
| Personal vault | Preferred source for shared personal defaults; All environments for applicable common preferences and explicitly approved shared CLI tokens; Selected environments for narrower values |
| Project-local configuration | Repository-specific ignored .env/.dev.vars or command-scoped variables, generated from the reviewed example |
| HTTP secrets | Approved test-only HTTPS credentials, with narrowly scoped allowed hosts |
| GitHub Actions / authorized release system | Production credentials and release configuration; not imported to Cloud DEV |

Personal values are injected only when requested by the environment. An environment-specific personal value overrides its general personal default. Avoid defining one key in multiple scopes unless a documented override is intended; verify application-specific dotenv precedence rather than assuming it. Do not use the same key for a direct variable and an HTTP secret.

## Vault-first reconciliation

Personal vault first; Environment declares only applicable keys; Project overrides locally; Release credentials remain isolated. The 13 common preference candidates below are not mandatory entries. Avoid duplicating shared values in environment-owned variables or secrets. Preserve approved local overrides. During migration, inventory key/type/scope and consumers without reading or printing values; request Owner to create approved shared entries, configure explicit environment requests and allowed hosts, validate read-only CLI access and local operation without optional credentials, then remove redundant environment-specific entries only after the shared replacement works. Remove unused account ID requests after verifying consumers and account discovery where applicable; preserve required overrides and other scopes. Do not delete, revoke or rotate Owner vault entries automatically; list exact manual UI actions. Republish and verify a fresh task.

## Common values for all six environments

Prefer Personal vault / All environments for shared defaults, with explicit requests only where applicable. Preserve platform-managed settings. Explicit project/test requirements take precedence.

| Key | Suggested value | Condition |
| --- | --- | --- |
| TZ | Asia/Shanghai | Preferred interactive/log timezone; override for UTC or timezone-sensitive tests |
| LANG | C.UTF-8 | Verify locale support; do not force if unavailable |
| EDITOR | vim | Optional; only if installed |
| VISUAL | vim | Optional; only if installed |
| GIT_PAGER | cat | Optional, non-interactive Git output |
| PIP_DISABLE_PIP_VERSION_CHECK | 1 | Optional when pip is used |
| NO_UPDATE_NOTIFIER | 1 | Optional for compatible CLI tools; not a security-update policy |

Minimum recommended UI entries: TZ and LANG if supported. Optional preferences need not be set everywhere. No global CI=true, NODE_ENV, LC_ALL, PATH, CODEX_HOME, HTTP_PROXY, HTTPS_PROXY, ALL_PROXY or NO_PROXY overrides; scope to individual commands only when justified and do not bypass network controls. Do not set OPENAI_API_KEY merely to run Codex.

## Common CLI variables and authentication (all profiles)

Prefer Personal vault / All environments for these non-sensitive CLI preferences; request only where applicable and preserve approved overrides:

| Key | Value | Purpose |
| --- | --- | --- |
| GH_PROMPT_DISABLED | 1 | Disable gh prompts |
| GH_PAGER | cat | Non-interactive output |
| GH_TELEMETRY | false | Disable gh telemetry |
| CF_SEND_TELEMETRY | false | Disable cf telemetry |
| CF_QUIET | 1 | Suppress animated cf progress, not results |
| WRANGLER_SEND_METRICS | false | Keep Wrangler telemetry disabled |

Use [gh environment reference](https://cli.github.com/manual/gh_help_environment) and [cf environment reference](https://developers.cloudflare.com/cf/environment-variables/). Do not set global CI merely to suppress prompts; use non-interactive command execution and explicit authorized account/zone context. Do not override API endpoints, custom auth headers or enable verbose HTTP debug.

The following two optional CLI authentication keys are candidates for Personal vault / All environments, only after Owner approval of their permissions. Each of the six profiles requests them only when needed:

| Key | Storage / type | Allowed destination / use |
| --- | --- | --- |
| GH_TOKEN | Personal vault / Network secret (HTTP Secrets request) | api.github.com; approved repository-scoped GitHub API operations |
| CLOUDFLARE_API_TOKEN | Personal vault / Network secret (HTTP Secrets request) | api.cloudflare.com; approved test resources or least-privilege read-only access |

Use GH_TOKEN as the canonical gh key (higher precedence than GITHUB_TOKEN); retain existing platform Git auth and do not override it for clone/push. Never configure both aliases with conflicting values. cf and Wrangler can consume the same Cloudflare token/account variables, but their saved login profiles are not interchangeable. Use Selected environments when permissions differ; a shared token must have suitable minimum permissions for every requesting environment. CLOUDFLARE_ACCOUNT_ID is not a default request: prefer CLI account discovery when supported; configure a non-sensitive explicit account identifier only for a demonstrated API/client or multi-account requirement, scoped to the consumer. Do not assume discovery works with every client or token. No actual token or account ID in Manifest. Missing optional values must not prevent local work. No production/deployment token or broad PAT; choose the minimum repository, account, zone and action permissions. Do not infer permission to mutate resources from credentials.

In Personal vault add a matching Key and Type, select the appropriate environments, and save. The environment must request that Key; configure allowed domains on the environment (personal values do not automatically add them). Start with the two API hosts only; add official installation/download hosts separately as needed, and do not broaden secret destinations for downloads. HTTP secret substitution requires a compatible proxied HTTPS request; validate gh and cf separately. Git HTTPS, release uploads, other hosts and clients bypassing the proxy are not guaranteed. Do not bypass TLS/proxy restrictions, log headers, persist auth profiles, or silently switch to raw tokens. If HTTP substitution fails, report the reason; a narrowly scoped direct personal variable is an Owner-approved fallback only, replacing (not duplicating) the HTTP secret request. Never expose the raw value.

Read-only acceptance: check node --version, gh --version, cf --version (or cloudflare alias). If approved credentials are present, use gh api user --jq .login and gh repo view OWNER/REPO --json nameWithOwner for a selected repo, and cf auth whoami plus a narrowly scoped read-only API query appropriate to the granted permission and selected test context. Suppress/sanitize identity and resource output in reports; report success/failure and credential source without values. A successful whoami alone does not prove resource permission. Do not run gh auth token, debug HTTP traces, env dumps, gh auth login/setup-git, cf auth login, deploy or mutation commands as acceptance. Recheck in a fresh task after publish/republish.

## Profile-specific settings

### web-dev

| Key | Suggested value | Scope / purpose |
| --- | --- | --- |
| WRANGLER_SEND_METRICS | false | Request shared preference when using Wrangler |
| PUBLIC_BASE_PATH | / for local dev | today-eat-what only, project-local; use the correct path for a target build |
| TARO_APP_ID | unset in Cloud | Fixed-egress VPS only; Owner supplies authorized AppID |
| WEAPP_DESC | unset in Cloud | VPS release command only |
| WEAPP_PRIVATE_KEY_PATH | unset in Cloud | VPS-only absolute path outside checkout; private key mode 0600 |
| WeChat AppSecret / upload private key / encoded key | not configured in Cloud | No direct variable, Personal vault request, HTTP Secret or snapshot |
| PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD | unset | Follow project browser setup; do not suppress required browser installation |

PureTools and WebTweaks: no extra mandatory Cloud UI values identified in the sampled configuration; inspect actual code before declaring complete. Keep endpoint fixtures local and synthetic. today-eat-what H5 needs no WeChat credentials. Upload private key is read locally for cryptographic operations and is incompatible with HTTP Secret substitution. Keep the actual key and whitelist on the authorized fixed-egress VPS; never disable the whitelist for Cloud. Remove obsolete WeChat requests and environment-owned values from web-dev; if personal vault entries are shared, remove only this environment's access, preserving other authorized scopes. Owner handles credential changes if UI access is required. Do not delete VPS files, revoke keys or output values. See [release checklist](https://github.com/KnowSky404/today-eat-what/blob/main/docs/weapp-release-checklist.md).

Pinora has moved to native-dev. Remove legacy PINORA_DEV_HOST and other Pinora-only variable requests/values from web-dev. Remove CARGO_TARGET_DIR or temporary-directory overrides only when proven exclusive to retired Pinora setup; preserve shared scopes and other projects' values. Do not revoke or print credentials.

### flaremail-dev

Request the shared WRANGLER_SEND_METRICS preference if Wrangler is used. Prefer a Git-ignored, task-local .dev.vars derived from FlareMail's [.dev.vars.example](https://github.com/KnowSky404/FlareMail/blob/main/.dev.vars.example), not a second global copy in Cloud UI. Inspect current runtime config and local auth bootstrap first; no real account or remote bindings.

| Key | Sample local value | Purpose |
| --- | --- | --- |
| APP_ENV | development | DEV |
| ALLOW_FAKE_SERVICES | true | Local fake services |
| OUTBOUND_PROVIDER | demo | Simulated outbound only |
| AUTH_MODE | local | Local authentication |
| TELEGRAM_ENABLED | false | No live bot |
| AUTO_REPLY_ENABLED | true | Repository example; only with fake outbound |
| INBOUND_NOTIFICATION_ENABLED | true | Repository example; only with isolated fake delivery |
| APP_BASE_URL | http://127.0.0.1:8787 | Adjust to actual local service/port |

These are sample values from the repository, not an exhaustive contract. Verify that no real email, notification, external API or production storage is reachable through these settings. Disable auto-replies and notifications if fake delivery cannot be established. Use temporary local data and synthetic identities; run local migrations/bootstrap only when authorized. Protect ignored credential files with mode 0600 where supported. Never bake a real credential or private mailbox into the published filesystem.

### network-dev

| Key | Suggested value | Scope / purpose |
| --- | --- | --- |
| WRANGLER_SEND_METRICS | false | Request shared preference if SubMan or other Wrangler projects are selected |
| GOTOOLCHAIN | project/default | Do not override globally; follow go.mod and CI |
| GOPROXY | default | Do not hardcode a mirror without need |
| SINGBOX_BINARY_114 | actual validated binary path | sing-box-vps scoped test variable, if current test contract requires it |
| SINGBOX_BINARY_113 | actual validated binary path or unset | Optional compatibility testing only if current test contract requires it |

Resolve binary paths and versions from the current repository tests and CI, not from assumed host paths. Version-suffixed keys are observed examples, not permanent API guarantees. No live proxy subscriptions, node credentials, SSH private keys or production Cloudflare bindings. Real privileged networking remains on an authorized test host.

SingDeck (now network-dev only; see [adaptation](CODEX_CLOUD_PROFILE_DETAILS.md#singdeck-adaptation)):

| Key | Suggested value | Scope / purpose |
| --- | --- | --- |
| SINGDECK_E2E_PORT | default 4173, override only to a free port | SingDeck Playwright command only |
| SING_BOX_BINARY | actual validated official fixture path | SingDeck native integration commands only; not the sing-box-vps SINGBOX_BINARY_114 variable |

No production endpoint, API token, live proxy subscription or private configuration. Use explicit mock mode or isolated official-core test fixtures. Keep CLI credentials out of ordinary browser/test processes. No new mandatory Cloud UI variables.

ProxyKit ecosystem (ProxyKit, ProxyKit-Console, ProxyKit-Gateway):

| Key | Suggested value | Scope / purpose |
| --- | --- | --- |
| GH_TOKEN, CLOUDFLARE_API_TOKEN | existing approved values | Reuse shared CLI configuration; no extra personal credential requests or broadened scopes |
| SING_BOX_BIN | validated official compiler path | ProxyKit rule commands only; observed CI uses 1.14.4, distinct from SingDeck's SING_BOX_BINARY (1.14.0) |
| GITHUB_READ_TOKEN, DEVICE_AUTH | synthetic fixture values only when needed | Gateway local test bindings only; no real values in Cloud UI, Personal vault, HTTP Secrets or prepared snapshot |

Console public V1 needs no application secrets. Do not put credentials in VITE_* or bundles. Gateway production runtime Secrets are separate from gh/cf credentials; never alias GH_TOKEN to GITHUB_READ_TOKEN or reuse real DEVICE_AUTH. Keep private repositories, real subscription URLs and private data out of this profile. Generate ignored local test configuration only if required by the reviewed repository, use test-only fixtures and avoid actual upstream private access. See [ecosystem adaptation](CODEX_CLOUD_PROFILE_DETAILS.md#proxykit-ecosystem-adaptation).

Wayvex: no new mandatory environment variables or personal credentials. Keep RUSTUP_TOOLCHAIN, CARGO_HOME and CARGO_TARGET_DIR at project/default or task scope; do not override other projects or share writable build outputs across tasks. Prefer the repository's eventual toolchain pin and lockfile. Do not configure live node credentials, subscription URLs, private keys, privileged networking or production endpoints; use synthetic loopback fixtures and allow only required official Rust/crates.io sources. See [Wayvex adaptation](CODEX_CLOUD_PROFILE_DETAILS.md#wayvex-adaptation).

### general-dev

Use only the common values, as applicable. No mandatory project-specific Cloud UI variables. Use temporary HOME/XDG paths per test when validating dotfiles; never globally replace Cloud-managed HOME or alter real host configuration. No additional profile-specific HTTP secrets.

### native-dev

No mandatory Pinora- or FlareMail-Apple-specific Cloud UI variables or new credentials. Apply common optional gh/cf personal requests without widening scope. Read the active branch's global.json and lockfiles; use task-scoped DOTNET_ROOT/PATH only if needed for a pinned SDK, NUGET_PACKAGES only for isolated dependency caching, and temporary directory overrides only per task. DOTNET_CLI_TELEMETRY_OPTOUT=1 and DOTNET_NOLOGO=1 are optional non-sensitive preferences. Do not globally change HOME, PATH or package sources. Exclude CLI secrets from builds/tests; use synthetic fixtures and no live OCR/upload. Do not import Apple signing certificates/private keys, App Store Connect API keys, notarization credentials or Windows signing material; keep them in authorized platform release systems. No Xcode/Apple SDK claim in Linux. Allow only necessary official SDK/NuGet/Swift and approved package hosts after reviewing actual requirements. Scope Swift toolchain paths and SwiftPM scratch/cache directories to the project/task; do not override shared PATH or HOME. FlareMail-Apple uses synthetic mail and mock endpoints only during setup; no real instance URL, login/session token, Cloudflare Access credential, Resend/APNs/provider key, personal mail or attachments. Do not derive application credentials from shared CLI tokens. Keychain, Apple signing and production integrations remain on authorized platforms.

### distribution-dev

| Key | Suggested value | Scope / purpose |
| --- | --- | --- |
| GH_TOKEN | existing approved value | Reuse shared CLI auth; check access to selected repositories without broadening permissions |
| CLOUDFLARE_API_TOKEN | existing optional value | Shared CLI configuration only; not required for package checks |
| HOMEBREW_NO_AUTO_UPDATE | 1, optional | Scoped reproducible Brew checks; explicitly refresh reviewed inputs when necessary |
| HOMEBREW_NO_ANALYTICS | 1, optional | Brew process preference |
| SCOOP_HOME | actual isolated Scoop core checkout | Only for compatible test subprocesses, following bucket CI; not a Windows installation on Linux |
| PSModulePath | actual isolated test module path plus appropriate existing paths | Test-command scope only; do not globally override |

No additional personal token requests. Public release downloads should be credential-free; allow only required official artifact hosts, not broader secret destinations. Repository-local Actions use their own least-privilege GITHUB_TOKEN for authorized update PRs. Do not import signing keys, notarization credentials, production PATs or installer secrets. No new mandatory environment-wide variables. See [software distribution standard](SOFTWARE_DISTRIBUTION.md) and [Homebrew environment reference](https://docs.brew.sh/Manpage).

## Secrets and network policy

Declare applicable common optional personal CLI secret requests without supplying values automatically. Start with no environment-owned HTTP secret values; other credentials require a documented, separately authorized test requirement. A credential's ability to call an API is not authorization to perform actions.

| Candidate key | Allowed host | Scope / purpose |
| --- | --- | --- |
| CLOUDFLARE_EMAIL_ROUTING_READ_TOKEN | api.cloudflare.com | flaremail-dev; read-only test zone routing |
| RESEND_API_KEY | api.resend.com | flaremail-dev; isolated test account/domain, only with approval for actual sending |
| CLOUDFLARE_API_TOKEN | api.cloudflare.com | Common optional personal CLI request; dedicated test or approved read-only resources, never production/deploy token |
| OPENAI_API_KEY | api.openai.com | Optional application API test, not Codex authentication |
| DEEPSEEK_API_KEY | api.deepseek.com | Optional application API test |
| GH_TOKEN | api.github.com | Common optional personal CLI request; use approved repository-scoped access |

Names are examples of candidate credentials, not a requirement or proof that any client supports HTTP-secret substitution. Confirm actual client key, destination and compatibility. No broad PAT, live Telegram token, webhook/HMAC signing secret or private key in public files. For secrets required in raw form for local signing/cryptography, HTTP substitution is not suitable; prefer mock credentials, otherwise obtain separate authorization and use a tightly scoped direct secret without persisting it. Never print secret values, run full env dumps, include them in logs, screenshots, PRs, images or prepared filesystem snapshots.

For HTTP secrets the program gets a placeholder and compatible HTTPS requests on port 443 are mediated by the proxy. Use distinct keys from direct variables. Environment-owned HTTP secrets also add their allowed domains; Personal vault values and direct variables do not. Recheck the effective network policy. Default: full public internet off, package manager domains on where needed, explicit extra hosts only, private visibility, no VPN/OIDC unless separately justified.

## Setup / update checklist

1. Inspect each selected repository's AGENTS.md, example env files, Wrangler/runtime config, package scripts, CI and actual environment reads; classify every required/optional key and its consumer. Do not assume this list is exhaustive.
2. Compare common recommendations against existing environment settings; preserve intentional Owner values and project-required behavior. Apply safe supported settings through the UI/setup if available, otherwise give exact Key/Value and manual steps. Avoid duplicate definitions or unknown keys.
3. Generate ignored local config from reviewed templates; validate precedence, local-only bindings, dummy credentials and behavior without optional secrets. Do not modify business repositories as a side effect.
4. Report key, non-sensitive example/default (or unset), scope, required/optional, consumer, status, allowed host and minimum privilege if applicable. For secrets report presence/absence only, never values. Identify remaining owner actions and unverified paths.
5. Test representative commands with the effective configuration, prove fake-only external effects where required, review prepared files, then let Owner publish/republish and verify a fresh task. Missing required credentials or tests are blockers, not passes.

References: [official Cloud environment configuration](https://learn.chatgpt.com/docs/environments/cloud-environments), [today-eat-what example](https://github.com/KnowSky404/today-eat-what/blob/main/.env.example), [sing-box-vps CI contract](https://github.com/KnowSky404/sing-box-vps/blob/main/.github/workflows/command-contract.yml), [SubMan deployment workflow](https://github.com/KnowSky404/SubMan/blob/main/.github/workflows/deploy.yml). Project examples were sampled, not exhaustively audited; recheck current reviewed revisions at setup.
