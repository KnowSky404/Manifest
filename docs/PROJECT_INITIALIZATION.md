# Project initialization standard

English | [简体中文](PROJECT_INITIALIZATION.zh-CN.md)

Status: shared baseline · Version: 1.3.0

## 1. Scope and authority

Initialize a new or early-stage repository with the smallest working engineering foundation. For an established project, use [workflow adoption and reconciliation](../prompts/codex/workflow-refactoring.md) rather than overwriting existing contracts. Adopt a single reviewed Manifest commit, read this standard, the [development workflow](AI_NATIVE_DEVELOPMENT_WORKFLOW.md) and [project profiles](PROJECT_PROFILES.md) at that revision, and record provenance locally. The workflow remains authoritative for risk, review, commits and release gates. Preserve explicit Owner decisions; a default is not permission to change an existing stack, license, credentials, repository settings or deployment target.

## 2. Initialization lifecycle

1. Inspect the actual repository, base branch, files, toolchain, CI, unfinished work and Owner brief. Establish purpose, scope/non-goals, stack, license, target platforms, acceptance and risk. Never invent business requirements or choose a license without Owner approval; record unresolved choices and proceed only with independent work.
2. Choose base plus applicable project profiles; choose a compatible Cloud environment separately using the [environment baseline](CODEX_CLOUD_ENVIRONMENTS.md). Record existing exceptions and native-platform acceptance needs.
3. Establish repository metadata, documentation, source/test layout and local self-contained agent rules; use the [template library](../templates/README.md) where appropriate. Do not copy placeholder text into authoritative files without resolving it.
4. Pin compatible tools and dependencies; make clean installation and documented build/test commands reproducible. Apply Bun-first frontend and cf-first Cloudflare defaults from the workflow. Keep Node.js for cf and tools requiring it.
5. Implement executable quality and safety gates before redundant prose. Establish meaningful tests and CI, branch protection/required checks where accessible, and least-privilege credentials. No real external effects or production secrets in ordinary tests.
6. Where release is in scope, implement strict SemVer 2.0.0 checks per [workflow section 6](AI_NATIVE_DEVELOPMENT_WORKFLOW.md), artifact/deployment checks and rollback; follow [software distribution](SOFTWARE_DISTRIBUTION.md) for packages. Do not deploy, provision resources, sign or publish without separate authorization.
7. Review the actual diff, run applicable checks, make atomic Conventional Commits for each completed round, and deliver a PR against the confirmed baseline. Report actual results and remaining Owner actions. Re-running initialization should be a safe reconciliation, with a no-op if already compliant.

## 3. Minimum project contract

| Item | Applicability and expected evidence |
| --- | --- |
| README, license, repository metadata | README explains purpose, setup and verification. License and visibility match Owner decisions. |
| Ignore rules, text handling, formatting | Appropriate .gitignore and, when useful, .gitattributes/.editorconfig; no secrets or generated junk. Preserve existing rules. |
| AGENTS.md | Concise local commands, protected constraints, review/commit gates, authorization boundaries; reference immutable Manifest SHA. No dependence on dynamic remote instructions. |
| Development guide | In README for a small project or docs/DEVELOPMENT.md when warranted; include install, check, build, run, environment and handoff. |
| Spec and ADR | Record objective, constraints, acceptance, and non-goals before implementation. Persist significant architecture decisions and consequences; avoid ceremonial documents for small tasks. |
| Dependency contract | One authoritative version source and lockfile per applicable package scope; reproducible install and update mechanism. |
| Quality gates | Applicable formatting/lint, type checks, tests, build, security checks; demonstrate meaningful positive and negative checks. |
| GitHub collaboration | Focused PR template; CI and actual required gate names when supported; issue templates, dependency automation and security policy when useful. Never weaken stronger existing protection. |
| Environment and secrets | Sanitized examples where needed; isolated fixtures, explicit target/account context; no live secrets in commits. |
| Release and operations | Only applicable: version policy, packaging, checksums, release authorization, migrations/rollback, monitoring and smoke checks. |

Each row must be satisfied, justified not applicable, or reported as blocked. A documentation-only repository need not invent an application or build command. Missing evidence is not a pass.

## 4. Specification and decision management

For material features, record problem, scope/non-goals, constraints, interfaces/data behavior, failure paths, acceptance tests, and risk before coding. Keep durable product specs in the project's own docs, not Manifest. Maintain ADRs for consequential choices: context, decision/status, alternatives, trade-offs, consequences and supersession. PR/issue acceptance can suffice for small changes. Keep machine-verifiable contracts in code, schemas and tests, avoiding duplicate rules.

Adopt the [multi-agent standard](MULTI_AGENT_DEVELOPMENT.md) at the same commit. Keep lead duties, delegation triggers, write boundaries, independent review and fallback rules concise in AGENTS.md. Use the existing development guide or tracker to identify roles, contract ownership and where acceptance evidence lives. Adapt the [task template](../templates/base/spec-task-plan.md) when useful. Report coordination scenarios and distinguish observed capabilities from assumptions.

### 4.1 Adopt KDS for graphical interfaces

1. Inspect deliverables. For web, mobile, desktop or embedded graphical interfaces, adopt [KDS](DESIGN_SYSTEM.md) and [workflow section 5.1](AI_NATIVE_DEVELOPMENT_WORKFLOW.md) by default from the same reviewed commit. For Web surfaces, also adopt the [Web guidelines](WEB_DESIGN.md) at that commit. For native Windows and macOS surfaces, record separate acceptance results using the KDS native workspace rules. Scope mixed repositories to affected surfaces. For pure APIs, non-graphical CLIs, libraries without UI and documentation alone, record the reason for non-applicability.
2. For each surface record the primary task, KDS style (content site or tool application), rationale and applicable rules. When reusing a case, record the scenario, interactions, palette ID and version, semantic roles and local adaptations separately. For mixed flows identify transitions and state to restore on return. Treat a rendered documentation site as a reading surface. In the existing development guide, record the source URL and SHA, surfaces, platforms, frequent tasks, essential visual and interaction rules, verification methods, platform differences and approved exceptions. Map to existing components, themes and tests first. Preserve branding, user settings and stronger accessibility requirements. Adoption alone grants no authority to redesign screens, migrate stacks or add dependencies.
3. Put essential rules, real preview and test entry points and evidence requirements in local AGENTS.md. Adapt spec and PR templates. For existing projects compare the prior revision, preserve decisions, deduplicate and report conflicts. Routine work must function without remote policy loads.
4. Pilot a frequent flow and exercise the missing-render verdict. If no UI runs yet, define criteria for the first UI task and leave visual acceptance pending. Report applicability, exceptions, results and gaps. A repeat adoption with no differences leaves files unchanged.

## 5. Verification and adoption report

Record adopted Manifest commit, active target branch/base, selected profiles and Cloud mapping (if applicable), exceptions, created/changed/retained files, check commands/results and relevant environment, local review findings/dispositions, commit SHAs, PR URL, and manual settings. Verify clean checkout/install, applicable test/build, negative test or gate behavior, and secret-free diff. Verify actual CI on the final head when available; identify native acceptance, required checks or settings that could not be tested. Never claim template presence proves enforcement. No merge, production operation or broadened privilege by default.

Use the [stable initialization prompt](../prompts/codex/project-initialization.md).
