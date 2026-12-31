# Project agent instructions

Adapt this template before adoption. Remove this notice and replace all placeholders with verified project facts.

- Adopted Manifest commit: <reviewed SHA and source URL>.
- Active baseline and project scope: <confirmed branch, purpose and protected invariants>.
- Commands: <actual locked install, lint/typecheck, test and build commands; mark non-applicable>.
- Work in an isolated branch/worktree; preserve unrelated work. Define scope, risk and acceptance before changes.
- Assign one lead. Classify complexity separately from risk (C0 single edit, C1 bounded module, C2 multi-component, C3 system change). For separable C2/C3 work, delegate by default when supported and authorized. Record reasons for sequential fallback.
- Before material implementation, share a versioned spec, contracts and acceptance IDs. The lead assigns dependencies, exclusive write scopes and checks. Serialize overlaps and prefer isolated worktrees.
- Verify the integrated revision against each criterion with evidence. Self-review cannot satisfy independent gates. Preserve R3 independent review or an Owner-approved equivalent and report unmet gates.
- Graphical UI only (remove both UI bullets if inapplicable): <local KDS style and rationale per surface (content site or tool application), relevant scenario, palette roles, mixed-flow boundaries, defaults, approved exceptions, guide path and verified preview/test steps>.
- For UI impact, define the affected task, render with synthetic data, check applicable layouts, accessibility, interactions and failure recovery. Record sanitized evidence by revision. Report builds, rendering and physical devices separately. Missing rendering means visual review pending.
- Review the actual local diff and affected context, run applicable checks, and finish each coherent change round with atomic Conventional Commits. No particular review command is required. Apply the project's risk-based independent review and CI gates.
- Record checks, review dispositions, commits and blockers; do not bypass required gates.
- Do not commit credentials, merge, publish, deploy or perform destructive operations without authorization.
- Project-specific defaults, exceptions and release gates: <actual rules, including applicable Bun/cf defaults and risk gates>.
