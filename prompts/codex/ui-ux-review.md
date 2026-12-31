# Codex — UI/UX acceptance review

Run in the target checkout. This is a read-only review of an existing change.

```text
/goal

Review the current change for UI/UX acceptance. Identify the target base, integrated revision or working diff, affected user tasks and project constraints. Read applicable AGENTS.md, local design decisions, approved exceptions, preview instructions and the adopted KnowSky404 Design System (KDS) revision. Use the local copy of workflow section 5.1 or its local equivalent. Never fetch mutable policy for routine review. If adoption is absent, report the gap and use verified project requirements without claiming KDS compliance.

Assess behavior as well as file paths. If no graphical UI is affected, explain why and end this review without changing other gates. Otherwise define observable criteria and use synthetic data in an authorized local or test environment. Preserve user work. Do not modify the project, send real data, publish, deploy or merge.

Where the adopted KDS defines styles, report the style and rationale per surface. For a content site verify text navigation, current location, reading order and return position. For a tool application verify frequent actions, icon names, retained selection and retry. Follow mixed flows across the boundary and back. Respect documented exceptions and flag unresolved choices. Do not apply newer rules retroactively.

For applicable scenarios in the adopted rules, verify chart labels, units, stale data and non-color cues, editor errors and stale copy actions, or localized amounts, budget impact, save retries and export consistency. Check semantic text contrast independently of chart lines. Record observed results against the selected case and local exceptions. Inspect actual rendering. Compare existing views under matched conditions or new screens against the spec. Exercise the affected inputs, accessibility, normal path and applicable recovery paths. For destructive interactions use only safe fixtures and verify dismissal, focus, layout stability and explicit confirmation where applicable. Report unsafe or unavailable checks as pending. Never substitute a successful build for visual evidence.

Return a compact table with criterion, platform and conditions, expected vs. observed behavior, sanitized evidence and verdict (pass, fail, pending or N/A with reason). Separate build and automated results, rendered inspection, interactions, physical devices and user acceptance. Record the tested revision, reproducible steps, findings by severity, blockers and minimal retests. Do not declare readiness with unmet required checks or count self-review as independent review.
```
