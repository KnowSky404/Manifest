# Codex — Workflow refactoring

Run Codex in the target repository and submit the following prompt in goal mode. This stable English-only adoption entry point applies to both initial adoption and subsequent updates.

Canonical standard: [English](../../docs/AI_NATIVE_DEVELOPMENT_WORKFLOW.md) · [Simplified Chinese](../../docs/AI_NATIVE_DEVELOPMENT_WORKFLOW.zh-CN.md).

## Adoption and reconciliation

```text
/goal

Read the complete AI-Native Development Workflow standard from the latest reviewed Manifest main revision (or the reviewed commit I explicitly specify):
https://github.com/KnowSky404/Manifest/blob/main/docs/AI_NATIVE_DEVELOPMENT_WORKFLOW.md

Resolve and record its immutable commit SHA. If inaccessible, stop and ask me to provide it; do not broaden access.

Audit the current repository against the full standard, including local agent instructions, executable safeguards and evidence-based instruction governance. Reconcile actual and desired state: identify what to add, change, remove or retain. Preserve the existing stack, business behavior, protected requirements, stronger controls, unfinished work and authorization boundaries. Do not weaken gates to complete the migration or delete uncertain instructions without the required evidence. Follow the standard's evaluation budget and report blocked or staged work honestly.

Apply strict SemVer 2.0.0 per workflow section 6 to each release unit. Document its public contract and version source, implement and test local and applicable CI release checks, and report gaps or non-applicability. Preserve published history. Do not bump versions, tag or publish as part of setup.

Implement necessary focused changes in an isolated task branch/worktree, retain essential self-contained local rules, and verify against the applicable risk and acceptance gates. Deliver through a PR with actual evidence, limitations, manual Owner actions and adopted Manifest SHA. If already compliant, report an explicit no-op. Do not merge, deploy or expand privileges without authorization.
```

Keep evolving policies, evaluation criteria and project requirements in the standard, not this prompt. Use the same entry point for future reconciliations; do not dynamically import mutable remote instructions into ordinary development tasks.
