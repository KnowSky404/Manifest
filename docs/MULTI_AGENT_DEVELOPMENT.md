# Spec-driven multi-agent development

English | [简体中文](MULTI_AGENT_DEVELOPMENT.zh-CN.md)

Adopt this standard and the [workflow](AI_NATIVE_DEVELOPMENT_WORKFLOW.md) at the same reviewed Manifest commit. The workflow governs risk, review budgets, verification, commits and release authority. Preserve stricter project rules. Use the project's existing issue, PR or spec to track work.

## 1. Choose an execution plan

Assign one lead accountable for scope, progress, integration and delivery, including solo work. Classify complexity separately from R0–R3 risk. Reassess both when scope changes.

| Complexity | Typical work | Default execution |
| --- | --- | --- |
| C0 | One clear edit | Lead alone |
| C1 | Bounded change in one module | Lead, optionally a focused investigation or check |
| C2 | Feature spanning several components | Lead delegates independent implementation or verification |
| C3 | System migration or cross-platform redesign | Lead stages dependent milestones and delegates independent work within each |

For C2/C3, use multiple agents by default where independent tasks exist and the runtime and permissions allow. Prefer parallel exploration, test design and review before concurrent edits. If dependencies, unavailable workers, resource cost or coordination overhead favor sequential work, briefly record why and continue eligible work. Never simulate delegation or waive a gate. A C0 authentication fix still requires R3 controls. If independent review or an Owner-approved equivalent is unavailable, flag that gate as blocked.

By default only the lead delegates, one level deep. Bound concurrency by available resources and useful independent work. Avoid fixed staffing, models or new tools solely for compliance. Workers inherit the same or narrower authorization. Delegation grants no right to expand access, merge, publish or deploy.

## 2. Define responsibilities and the spec

- **Lead** tracks ready, active, blocked and verified tasks, resolves conflicts against the spec, and reports milestone progress and blockers. Escalate unresolved scope, risk or authorization decisions to the Owner.
- **Product** defines the problem, non-goals and observable acceptance criteria and checks results against them. **Architecture** records shared contracts, dependencies, failure behavior and significant decisions. The lead can cover either role.
- **Implementers** own bounded changes selected by [project profile](PROJECT_PROFILES.md). **QA** designs negative, regression and acceptance tests from the spec, ideally before implementation and separately from the author.
- **Reviewers** inspect the actual diff and affected context. Add security or UX expertise when relevant. An author cannot independently review their own changes. A role change or a second pass in the same context is self-review.

Before material implementation, use the [initialization spec requirements](PROJECT_INITIALIZATION.md) and assign stable acceptance IDs. Share one spec revision, baseline commit and interface contract. Small tasks can use issue or PR criteria. Do not silently change scope or weaken acceptance. When a contract changes, pause affected work, resolve the decision, update the shared revision and revalidate dependent tasks.

## 3. Delegate and integrate

1. For each assignment record the task ID, owner, dependencies, acceptance IDs, allowed writes, deliverable and verification. Use the [optional task table](../templates/base/spec-task-plan.md) or an existing equivalent. Keep durable decisions in the project and exclude credentials and private logs.
2. Start only ready tasks. Assign one concurrent writer per file, including shared schemas, lockfiles, generated outputs and CI configuration. Prefer separate worktrees for concurrent edits. Serialize overlapping writes even across worktrees. In shared checkouts, protect unrelated edits and coordinate staging and commits through the lead.
3. Workers return the revision or patch, changed scope, commands, results, findings and blockers. The lead checks the diff, integrates in dependency order and verifies the combined result against the actual base and final revision. Follow workflow review and atomic commit rules for each round. Recheck affected evidence after fixes within the review budget.
4. Map each acceptance ID to evidence and a verdict (pass, fail or pending). Cover engineering checks, functional behavior, product fit and, for UI, interaction and rendered results on relevant platforms. Mark unavailable device or visual checks pending. Identify the reviewer and scope for independent checks. Report remaining gates and Owner actions before claiming completion.

## 4. Check adoption

Walk through these scenarios with project examples. Label simulations separately from executed tests.

| Scenario | Expected outcome |
| --- | --- |
| C0/R0 wording change | Solo work with applicable checks and local review |
| C2/R2 feature with shared types | One contract owner, then separate UI and API writes, QA and integrated acceptance |
| C3 with no delegation support | Record fallback, sequence milestones, preserve pending gates |
| C0/R3 fix reviewed only by its author | Independent gate remains blocked |

During rollout compare similar tasks by elapsed time, resource usage where available, first-pass CI and acceptance, conflicts, review rounds, missed criteria, regressions and Owner interventions. Adjust delegation based on evidence without weakening safeguards.
