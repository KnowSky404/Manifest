# Profile adaptation

Use the [profile matrix](../../docs/PROJECT_PROFILES.md) and project contracts. Start with the base templates, then derive actual project commands and CI from the selected stack.

- Web: use a compatible pinned Bun version and its lockfile; validate actual install, lint/types, tests, build and browser checks.
- Cloudflare: prefer a reviewed stable cf version with supported Node.js; confirm configuration and local test bindings; preserve necessary Wrangler integration.
- CLI, network, native, distribution and documentation: use applicable toolchain-specific tests and target-platform evidence instead of a generic workflow.

No profile directory is an automatic scaffold. Add executable templates only with evidence of compatibility.
