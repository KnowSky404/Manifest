# AI-Native Development Workflow

English | [简体中文](AI_NATIVE_DEVELOPMENT_WORKFLOW.zh-CN.md)

Status: recommended shared baseline · Version: 1.5.0

## 1. Purpose and adoption

This is a technology-neutral engineering standard for small teams and individual maintainers using AI coding agents, including Codex. Reduce feedback latency, repeated testing, review loops, unnecessary deployments and context loss without weakening correctness, security, privacy or release controls.

Use short-lived branches (trunk-based development), continuous integration, risk-based testing, small batches, incremental verification and explicit completion criteria. Deterministic checks belong in automated tests/CI; AI review focuses on semantic risks; the Owner arbitrates scope, risk and authorization. Adopt only the mechanisms that solve actual project needs.

When adopting this standard:
- Resolve this document at an immutable Manifest commit and record the source URL/SHA in the target repository. Read the full document, not just an excerpt. Review updates explicitly rather than silently fetching changing instructions on every run.
- Audit existing AGENTS.md, local instructions, tests, CI, reviews, deployment scripts, permissions and recent PRs. Preserve technology stack, business invariants, secrets boundaries, existing authorized operations and stronger required controls unless the Owner expressly approves changes.
- Implement a focused migration PR, remove conflicting obsolete rules, and provide evidence of validation plus exact manual settings for controls not accessible to the agent. Do not use newly edited instructions to bypass gates applicable to the migration itself.
- Make local policy self-contained (including essential gates in AGENTS.md), reference this baseline for provenance, and document intentional deviations and rationale. Do not rely on network access or remote instructions being loaded automatically by agents.
- No universally mandated language, package manager, CI provider, hosting platform, staging topology or merge method. Apply the defaults below to new or explicitly migrated projects. Do not introduce a staging service, test framework, agent runtime or deployment platform solely to comply. Where a capability is absent, document an appropriate equivalent, or a blocker if a required safeguard cannot be satisfied.

### 1.1 Shared engineering defaults

- Frontend JavaScript/TypeScript projects prefer Bun for package management and scripts, with a pinned compatible version and committed lockfile. Use frozen installs in CI. Retain existing package managers or Node.js runtimes where required by compatibility, upstream tooling or an approved project decision; do not silently migrate established projects or mix competing lockfiles.
- For Cloudflare work, prefer the official `cf` CLI, pinned to a reviewed compatible stable release. New compatible projects use `cloudflare.config.ts`; existing Wrangler projects retain their working commands until a separate reviewed migration proves equivalent configuration, bindings, build, tests and deployment behavior. Use Wrangler where required by the existing bundler, framework, local test integration or an unsupported operation. Run cf with a supported Node.js runtime, not Bun. See the [Cloud environment baseline](CODEX_CLOUD_ENVIRONMENTS.md) and [official migration guide](https://developers.cloudflare.com/cf/wrangler/).
- Initialize new repositories using the [project initialization standard](PROJECT_INITIALIZATION.md); do not infer authorization to migrate or deploy existing projects.

### 1.2 Agent coordination

Adopt the [multi-agent standard](MULTI_AGENT_DEVELOPMENT.md) at the same pinned commit and retain essential rules locally. Assign one lead and classify complexity separately from risk. Default to delegation for separable C2/C3 work and document sequential fallback. Apply all relevant Section 3 gates and Section 4 review budgets. Report coordination scenario results in the adoption PR.

## 2. Default lifecycle

```mermaid
flowchart TD
  A[Define objective, scope, acceptance, risk] --> B[Task branch / isolated worktree]
  B --> C[Implement and run scoped local checks]
  C --> D[Commit / push / open PR]
  D --> E[CI and required reviews in parallel]
  E --> F{Blocking issues or failed checks?}
  F -->|Yes: batch triage| C
  F -->|No| G[Stable candidate]
  G --> H[PRE acceptance if required]
  H -->|Failed| C
  H -->|Passed or not applicable| I[Verify integration and merge]
  I --> J[Authorized release if applicable]
  J --> K[Production smoke checks / record outcome]
```

A Draft PR may be opened early to preserve work and start CI; mark ready when reviewable. Prefer a separate worktree for agent tasks, especially concurrent ones. Start from a verified target-branch baseline; preserve unrelated edits; complete each coherent implementation or feedback-fix round with one or more atomic Conventional Commits, not one commit per edit. Protect the main branch and use a PR for changes by default.

Before completing each change round, inspect the staged scope, perform the applicable local review and verification, and record one or more atomic [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/) (`type(scope): description`, scope optional; mark breaking changes as specified). Each commit has one coherent purpose, is reviewable and avoids unrelated files, secrets and temporary artifacts. Split independent changes; do not create empty commits for no-op rounds or claim a blocked commit succeeded. Report commit SHAs and any failed or unavailable checks. Do not bypass hooks or rewrite published history without authorization.

Local review means inspecting the actual diff and affected context, identifying and disposing of findings, and recording evidence before the round's commit. Run affected tests and static checks. No specific review command, model or executable (including `codex review`) is mandatory; direct agent review, manual review or a suitable review facility in Codex CLI/Cloud is acceptable. The baseline local review is required for every risk level. R3 additionally requires independent review or an Owner-approved equivalent; self-review alone is not independent. A full independent local AI review is not a precondition for every push or PR creation. Do not duplicate reviews on identical inputs merely because a Git action follows.

Run independent CI, code review and necessary security review concurrently where supported. Wait for required results, collect feedback, then fix a batch rather than push for each comment. Cancel superseded CI safely; never automatically cancel an in-flight production deployment or migration using the same rule.

Formal PRE acceptance, if required, occurs after necessary checks and reviews pass and blockers are resolved. Earlier remote debugging is an explicit exception, not final acceptance. Merge only with current evidence. A merge is not authorization to deploy.

## 3. Risk classification and gates

Classify by behavioral impact, blast radius, trust boundaries, data and dependencies, not line count or extension. Mixed changes take the highest relevant risk; uncertainty raises rather than lowers the level. Reassess if the diff expands. A policy/permissions/CI gate change is not ordinary documentation.

| Gate | R0 non-runtime | R1 low | R2 medium | R3 high |
| --- | --- | --- | --- | --- |
| Examples | ordinary docs, comments | CSS, copy, isolated presentation | feature, API, state, performance | auth, data migration, privacy, payments, credentials, trust boundaries, critical CI/release controls |
| Local review (diff and affected context) | Required | Required | Required | Required |
| Scoped tests/static checks | As applicable | Required | Required | Required |
| Fast CI / applicable checks | Required | Required | Required | Required |
| Full unit/integration suite | Not needed | Impact-based | Required for affected application/suites | Required for affected systems, expand for uncertain impact |
| Independent local review | Not needed | Optional | Optional | Required or approved equivalent independent review |
| Remote code review | Optional | Required | Required | Required |
| Security review | Not needed | If security-relevant | If security-relevant | Required |
| E2E / integration acceptance | Not needed | Impact-based | Relevant critical paths | Critical, negative and failure paths |
| PRE or equivalent | Not needed | Impact-based | Required when applicable | Required or approved equivalent |
| Rollback plan | Not needed | As applicable | Brief | Explicit compatibility, recovery and rollback |
| Production authorization | If applicable | If applicable | If applicable | Explicit risk and release authorization |

“Required” applies to the relevant project and change, not every tool listed. For a library/CLI, package smoke tests or isolated integration environments may replace PRE. For mobile/desktop, signed candidate builds and platform-specific acceptance may be appropriate. If a required reviewer, test or environment is unavailable, report the blocker; never silently treat it as passed. An approved alternative must provide comparable assurance. The Owner can require stricter gates. Existing access controls remain authoritative.

## 4. Review and convergence

### Responsibilities and findings

Code review addresses correctness, regressions, contracts and maintainability when materially relevant. Security review addresses trust boundaries, abuse, secrets, privacy, data integrity and dependencies. Mechanical style, types, lint and known regressions belong in CI. Review only the task's diff and materially affected context; findings need a plausible trigger, impact and actionable evidence. Do not expand the task to fix unrelated historical debt.

| Severity | Meaning | Disposition |
| --- | --- | --- |
| P0 | Critical compromise, data loss or severe outage | Block |
| P1 | Major correctness, security or core regression | Block |
| P2 | Material but limited defect | Block if acceptance, safety or risk demands it; otherwise defer with rationale |
| P3 | Minor issue or local improvement | Normally non-blocking |
| Suggestion | Future improvement | Optional follow-up |

These are internal levels; map provider labels by actual impact, not blindly by name. Valid is not synonymous with blocking. Never downgrade to meet a budget. Record disposition: fixed (with evidence), false positive/not applicable (reason), or deferred (reason and follow-up reference where useful). New or worsened safety, privacy, integrity and acceptance failures must not be deferred merely to ship.

### Review budget

Default full feedback/fix cycles: R0 zero; R1 up to two; R2 up to three; R3 three before Owner arbitration. Count a parallel set of reviews as one cycle; keep the count across sessions and pushes. Local and remote required reviews can be in the same cycle. Budgets are limits on autonomous iteration, not safety exceptions. At the limit, stop if unresolved blockers remain, report root cause, evidence, options and task state; split, pause or continue only on Owner decision. Never merge with unresolved blocking findings or missing required evidence.

After a fix, locally verify the incremental diff, original finding and impacted regression paths. Expand on new contracts, security boundaries, shared dependencies or uncertain impact. Remote services may review the whole PR; don't claim incremental support unless verified. Check required completion for the final head and relevant base; a bot reaction, stale approval, absence of comments or missing status alone is not proof. Do not duplicate an in-progress review. Configure provider settings to match policy where possible; document manual steps otherwise. When a provider runs extra non-required reviews, triage credible findings before merge; do not ignore them or mistake comments for enforced checks.

## 5. CI and verification evidence

- Reuse existing project commands. Pin or derive toolchain versions from a single project source; use lockfiles where available. Provide fast PR checks (aim for minute-scale feedback) and extended suites based on risk, main updates, schedule or release. Do not trade away necessary coverage to meet timing targets.
- Run lint/type checks, unit/integration tests, builds and relevant E2E, dependency/security checks and migration/package validation as appropriate. Ensure test discovery/partitioning does not omit tests. Use isolated runners, synthetic data and fake providers. Never use shared PRE/PRO or real customer data as test fixtures.
- Parallelize only independent tasks; isolate writable build/test state, ports and caches. Cache safe dependencies using appropriate lockfile/toolchain keys. Set timeouts and retain sanitized failure artifacts. Avoid unnecessary reruns and cancel obsolete same-PR CI.
- Use least-privilege credentials; untrusted PR code must not run with deployment secrets, write tokens or privileged trusted runners. Separate privileged release workflows from untrusted CI. Pin or verify external workflow dependencies according to project supply-chain policy.
- Required checks must always emit a reliable final gate. Conditional jobs need explicit applicability and an aggregate gate that fails on missing, cancelled or failed required results; avoid a path-filtered workflow that leaves a required check pending. Do not let skipped jobs or a user-controlled risk label bypass safety checks. Use protected policy or trusted evaluation and conservative fallback for uncertain changes.
- Configure branch protection/rulesets and actual required checks after verifying their names and behavior. Avoid mandatory approvals impossible for a solo maintainer; no admin bypass or auto-merge that ignores required review. If AI review is only a comment, document how the authorized merge actor verifies it; don't claim GitHub enforces it without a real gate.
- Record check name, command, result, head/base or integration SHA, environment/toolchain and relevant inputs. Reuse evidence only when inputs and dependencies are equivalent; run affected checks if changed. Verify the actual integration result, not just an isolated branch. Unavailable or flaky checks are not passes.

### 5.1 UI/UX acceptance

Adopt [KDS](DESIGN_SYSTEM.md) per [initialization section 4.1](PROJECT_INITIALIZATION.md). Assess actual impact, including UI changes caused by data, state, copy or input behavior. When there is no UI impact, briefly explain why and continue other applicable checks. Section 3 risk classification still applies.

1. **Define outcomes.** Identify the task, KDS style and rationale per surface, baseline, platforms, inputs and observable criteria. Use synthetic data. Compare existing screens before and after with matching data, theme, viewport and text size. Evaluate new screens against the spec and actual rendering.
2. **Inspect rendering.** Open the integrated UI. Cover affected narrow and wide windows, supported themes, enlarged text and long content. Check hierarchy, spacing, occlusion, accessible icon names, focus and keyboard or touch alternatives. Check reduced motion for animation changes.
3. **Exercise the task.** Run the normal path and relevant empty, loading, failure, retry, cancel, undo and return paths. For content sites check orientation, sustained reading and return position. For tool applications check action discovery, retained selection and failure recovery. Exercise transitions both ways for mixed flows. As applicable, check chart units and freshness, invalid input and stale output, save retries and agreement between entries and exports. Apply KDS checks for state restoration and destructive actions. Prefer reproducible assertions for stable behavior. Record gesture or motion steps and outcomes with sanitized recordings where useful.
4. **Attach evidence.** Per criterion, record revision, environment, viewport, theme, input, expected and observed results and verdict. Link sanitized captures, recordings or reproducible observation logs. Separate build and automation, rendered inspection, interactions, physical devices and user acceptance. Web simulations cannot establish native behavior.
5. **Decide.** Mark each item pass, fail, pending or N/A with a reason. Without rendering, mark visual review pending and give limitations and minimal retest steps. Build success alone cannot establish UX acceptance. Do not claim merge readiness with failed or pending required criteria. Recheck affected items after fixes. Templates alone create no required GitHub checks.

## 6. Candidate and release management

### Semantic versioning

Each independently released unit must follow [SemVer 2.0.0](https://semver.org/). Declare its public contract (e.g. API, CLI, configuration format or observable user behavior) and one authoritative version source. Assess all changes since the last stable release on the target line. Use the highest impact, treating commit prefixes only as hints.

- From 1.0.0, bump MAJOR for incompatibility, MINOR for compatible functionality or public deprecation, PATCH for compatible fixes alone. Reset lower fields to zero. Release 1.0.0 when first committing to a stable public contract.
- For initial development (0.y.z), Manifest policy bumps MINOR and resets PATCH for breaking changes, features or deprecations, and bumps PATCH for compatible fixes. Document breaks and migration steps.
- Strictly parse MAJOR.MINOR.PATCH with optional prerelease and build metadata. Reject leading zeros in core numbers and numeric prerelease identifiers. Compare by SemVer precedence, e.g. 1.2.0-rc.2 < 1.2.0-rc.10 < 1.2.0. Ignore build metadata for precedence. Treat a v prefix as tag syntax only. Map platform build numbers separately.
- Use a strict parser without coercion in local and available CI release preflight checks. Reconcile the source, tag, changelog and artifacts where applicable. Reject invalid, duplicate or non-increasing candidates on the same release line. Test valid and invalid syntax, precedence and mismatches. Review compatibility and bump rationale manually. Never overwrite or retag published releases. Preserve nonconforming history and report a migration plan.

### Candidate acceptance and release

DEV: frequent iteration, isolated local data and mocks. PRE: stable candidate acceptance using realistic but isolated resources. PRO: real users/data, controlled change, monitored outcomes. Map these concepts to the project's real environment; no forced new environment.

For a shared PRE, serialize deployments/acceptance or reserve a candidate slot, verify the running candidate before and after acceptance and do not deploy each push by default. Record candidate SHA/tree, build inputs, artifact digest if available, environment/config identity (no secrets), deployment ID and acceptance results. Health checks alone do not prove business behavior. Cover event handlers, external integrations or platform limitations separately, with authorization.

Prefer build once/deploy many when environment isolation, signing, configuration and platform capabilities allow. Otherwise verify reproducible source/build-input equivalence and explicitly check environment differences. Do not reuse production bindings or credentials for PRE. Rebase/squash/merge can change SHA; compare integrated code tree, dependencies, build configuration, tags/version and generated inputs. If material changes or new base changes invalidate acceptance, rerun affected checks and PRE as needed. A documentation-only edit can reuse acceptance only with proven runtime/build equivalence.

Release from the verified integrated revision, with existing authorization, preflight, security checks, migrations and rollback readiness. No automatic production deployment unless explicitly authorized and existing controls are satisfied. Separate deployment from destructive operations, real external effects and data migrations; verify the target and scope. Prefer backward-compatible staged migrations; code rollback is not data rollback. Require recovery points and compatible rollback or a forward-fix plan for high-risk changes. After release, run relevant smoke/readiness/behavior checks, record actual deployed version and outcome; stop/escalate on failure. Do not expose private operational data in public records.

## 7. Context and scope

Before implementing, record objective, original requirement, in-scope/non-goals, concrete acceptance criteria, risk, authorization, base SHA and task branch. Keep compact task state in the PR/issue or a per-worktree ignored directory such as .task/task.md and .task/progress.md. The latter is not automatically shared across hosts; put sanitized cross-host handoff state in PR/issue. Do not commit transient progress to main or add needless commits to update it.

At milestones (implementation, test, review batch, candidate, handoff), record current head, stage, completed/remaining work, checks and results, review cycle/dispositions, blockers, candidate evidence and next action. After context compression, session restart or agent handoff, reread task state and local project instructions, reconcile against Git and current checks before acting. Keep original goals stable; request Owner decision before material scope change. Never persist secrets, personal/customer data or private config in public artifacts.

### 7.1 Agent instruction governance and empirical pruning

Treat agent-facing instructions as versioned engineering assets with context and maintenance costs. Prefer executable invariants to repeated natural-language reminders. Audit at workflow adoption, after material repository/model/harness changes, or when repeated failures or instruction bloat justify it; do not run a full evaluation for every ordinary task.

#### Step 1 — Inventory and classify

Inventory applicable root and nested AGENTS.md, skills, Cursor rules, hooks, and agent-facing architecture/specification Markdown and equivalents for other agents. Record each file's path, byte size, scope, loading/discovery behavior, consumers, conflicts and estimated context cost where measurable. Distinguish automatically injected text from on-demand references. Classify individual claims, not merely whole files:

| Class | Disposition |
| --- | --- |
| Restates code, types or existing checks | Remove redundancy after confirming equivalent coverage and no independent documentation purpose |
| Mechanically enforceable | Convert into the simplest suitable architecture, schema, typed API, compiler check, lint, test or trusted CI gate before removing redundant prose |
| Irreducible domain knowledge or judgment | Candidate to retain only when concise, scoped and demonstrably useful |
| Protected governance or contract | Preserve essential discoverable requirements and enforceable gates; exclude from automatic pruning |

Protected requirements include security/privacy, authorization, legal obligations, business invariants not otherwise covered, destructive operations, review/release gates and recovery requirements. Preserve authoritative specifications, ADRs, necessary human documentation and provenance. Do not delete a canonical contract merely because it also serves agents.

#### Step 2 — Enforce before pruning

Reuse existing tooling. Demonstrate that each replacement rejects a representative violation and accepts compliant inputs, including negative/regression tests and a real required CI gate where integration must be blocked. Preserve equivalent or stronger coverage, scope and failure behavior. Record the mapping from retired claims to enforcement. Keep necessary discoverable commands, concise explanations and essential local governance in AGENTS.md; move optional detail to scoped/on-demand references. Do not change product behavior, weaken gates or create a custom framework solely to reduce prose. Turn recurring agent failure modes into tests or lints where feasible, not additional global reminders by default.

#### Step 3 — Blinded ablation evaluation

Before retaining uncertain optional instructions or skills after pruning, evaluate their marginal value when isolated execution and resources are available. Select one or two representative real repository tasks with objective acceptance criteria, automated probes, stress/negative tests and an explicit critical-failure rubric. Pre-register the tasks, rubric, decision rule, model/harness settings, and maximum runs/time/token or monetary budget before any trial. Example decision rule: discard the larger optional text set unless its median score on a defined 10-point rubric exceeds the smaller set by at least 2 points. Choose the threshold for the actual rubric; do not change it after results. Obtain Owner approval for material cost or additional services.

Run three independent fresh replicates per task and condition (9–18 runs for one or two tasks):

| Condition | Optional instruction set |
| --- | --- |
| A | Full current instructions and skills |
| B | Domain-only instructions |
| C | Minimal root instructions only; no optional skills or extra agent-facing documents injected or exposed as instructions |

Keep protected requirements, deterministic enforcement and authoritative task contracts identical in all conditions. Use clean isolated worktrees or equivalent snapshots of the same baseline, with the same task brief, model, harness, tools, permissions, code, tests and resource limits. The only experimental difference is the optional text/skill exposure. No shared session memory, cross-run artifacts, real credentials, deployment or live external effects. Audit available transcripts and harness metadata for what was injected, actually opened or read, and leakage between conditions; distinguish unavailable evidence from confirmed non-use. Mark contaminated or invalid runs and disclose them. A skill that confers additional tools or permissions cannot be treated as a text-only comparison unless these capabilities are held constant.

Grade anonymized diffs and built artifacts using predetermined automated probes and an independent blinded judge model for semantic judgments. Strip variant labels, branch names, SHAs and identifying notes from judge inputs; do not let the implementation agent grade its own output. Keep probe tests independent of the agent's changes. If artifacts, separate judging or isolation are unavailable, report the experiment as incomplete; do not fabricate scores. Smaller exploratory samples may guide a follow-up but cannot substitute for the specified completed evaluation.

#### Step 4 — Report, decide and maintain

Report per-run and per-condition scores, median and dispersion, critical failures, automated probe results, observed time/token/cost, instruction exposure, documents/skills never opened (where observable), invalid runs, and where additional text helped or hurt. Apply the pre-registered prune rule to eligible optional text only: remove or consolidate text that fails it when the smaller condition meets all critical criteria and shows no material protected/domain-critical regression. Retain uncertain material if evidence is inconclusive or a rare high-impact failure cannot be adequately evaluated. A document not opened is not by itself evidence that it is unnecessary. Do not trade safety or authorization for aggregate score or token savings. Record the rationale and rollback path. Convert recurring failures to executable safeguards where feasible and re-evaluate when material changes invalidate the evidence.

In the adoption PR or a linked sanitized project artifact, provide the inventory, claim-to-enforcement mapping, retained/removed/relocated items, validation evidence, evaluation plan and scorecard (or explicit not-run reason, blockers and proposed follow-up). No universal line count, token quota or new evaluation platform is required. Staged adoption is acceptable; a blocked evaluation is not a pass and must not silently justify deleting uncertain text. Risk-classify changes to policy and gates under Section 3 and preserve existing requirements throughout migration.

Source of inspiration: [@poteto's agent-facing text audit and blinded ablation prompt](https://x.com/poteto/status/2128595523787431957). Adapted into a risk-aware engineering standard, not a verbatim instruction to delete all text.

## 8. Completion and operational boundaries

A task is ready to merge when acceptance criteria are met, necessary checks and reviews completed on valid inputs, blockers resolved, deferrals recorded, required PRE/equivalent acceptance and rollback evidence available, and authorized merge conditions met. Stop unnecessary review and unrelated optimization once done.

Report distinct states: implementation complete, ready for merge, merged, ready for release, deployed, production verified; report missing/blocked stages explicitly. Git push/PR/merge, PRE/PRO deploy, migrations and destructive operations are separate authorizations. Do not infer permission from this standard. Preserve unfinished work and evidence; clean up only confirmed merged, authorized and unused task branches/worktrees. Never discard unrelated or unsaved work.

## 9. Adoption checklist and metrics

In the migration PR:
- Audit and consolidate existing rules; implement project-local risk matrix, scoped verification, review guidelines, stop conditions and release workflow. Apply Section 7.1 instruction inventory, enforcement-first pruning and bounded empirical evaluation; report incomplete stages explicitly.
- Add or repair PR CI, required gate behavior, appropriate E2E/security checks, and a compact PR template (objective, scope, risk, acceptance, tests, reviews, blockers/deferrals, PRE, migration/rollback, limitations).
- Verify sample docs, low-risk UI/local change, normal feature, security/migration change, review-budget exhaustion, unavailable checks, candidate invalidation by runtime/base changes, safe evidence reuse and session recovery. Use simulations where real deployment is unnecessary.
- Verify actual CI runs when accessible and provide precise manual configuration steps for settings that cannot be changed. List unverified capabilities and blockers; do not claim simulated or planned work was executed in real environments.
- Track lead time, PR cycle time, CI duration, review rounds, PRE deployments, context recoveries and production change failures/recovery time where applicable. Compare actual before/after results; no separate metrics platform required.

Do not turn this baseline into more bureaucracy. Introduce controls with clear value, keep routine changes lightweight, and protect high-risk changes. A project may stage its adoption; report what remains rather than silently weakening current safeguards.
