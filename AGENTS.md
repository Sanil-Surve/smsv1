<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Package Manager

- Use **Bun** as the default package manager (e.g., `bun install`, `bun add`, `bun run`, `bunx`).
- Other package managers (`npm`, `pnpm`, `yarn`) may be used only as an exception (when Bun cannot handle the task or is explicitly required).

## Project Specification

- Read [docs/SPEC.md](docs/SPEC.md) for product scope, requirements (`FR-001`–`FR-040`, `NFR-001`–`NFR-010`, `AC-01`–`AC-15`), domain rules, database blueprint, API domains, and release roadmap (distilled from [SMS_Master_Project_Document_v1.0.pdf](SMS_Master_Project_Document_v1.0.pdf)).
- Enforce key baseline invariants: strict `society_id` tenant isolation, separation of person/ownership/membership/occupancy, double-entry accounting (`debits == credits`, reversal-only edits), and configurable society/legal rules (no hard-coded rates or 2014 model bye-laws).

Read [docs/Society_Management_System_Color_Typography.md](docs/Society_Management_System_Color_Typography.md) and implement the color and typography as specified in the document.

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
