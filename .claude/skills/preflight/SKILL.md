---
name: preflight
description: Run every local gate before a PR — typecheck, build, release:check, every scripts/check-*.mjs and every tests/*.mjs — and report pass/fail. Never deploys.
disable-model-invocation: true
allowed-tools: Bash(node .claude/skills/preflight/run.mjs*), Bash(node "$CLAUDE_PROJECT_DIR/.claude/skills/preflight/run.mjs"*), Bash(npm ci*)
---

# /preflight

Runs the same gates CI relies on, locally, so a PR is known-good before it is pushed.

## Steps

1. If `node_modules/` is missing, run `npm ci` (lockfile install; it changes nothing tracked).
2. Run the runner from the project root:

   ```bash
   node "$CLAUDE_PROJECT_DIR/.claude/skills/preflight/run.mjs"
   ```

   It runs, in order, continuing past failures:
   - `npm run typecheck`
   - `npm run build`
   - `npm run release:check`
   - every `scripts/check-*.mjs`
   - every `tests/*.mjs`

3. Report the summary table it prints: which steps passed, which failed, and for each failure the relevant error lines from its output.

## Rules

- Report only. Do not fix failures in this skill unless the person asks afterwards.
- Never "fix" a failure by editing a gate (`scripts/check-*.mjs`, `scripts/kill-*.mjs`, `tests/*.mjs`) or loosening what it checks. Those files are protected; a failing gate means the code is wrong until the person says otherwise.
- Never deploy, push, or run `wrangler pages deploy`. Merging to `main` deploys production.
