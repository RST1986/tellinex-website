#!/usr/bin/env node
/**
 * PreToolUse hook: ask for confirmation before Claude changes a protected file.
 *
 * It never blocks: a match returns permissionDecision "ask", so the person
 * approves or declines each change. Everything else passes through untouched.
 *
 * Covers Edit / Write / MultiEdit / NotebookEdit by file path, and Bash
 * commands that name a protected path and look like they write to it
 * (sed -i, redirection, tee, mv, cp, rm, git checkout/restore, ...).
 */
import fs from "node:fs";
import path from "node:path";

const PROTECTED = [
  { re: /^src\/app\/content\/commercialFacts\.ts$/, label: "src/app/content/commercialFacts.ts" },
  { re: /^public\/_headers$/, label: "public/_headers" },
  { re: /^public\/_redirects$/, label: "public/_redirects" },
  { re: /^\.github\/workflows\/[^/]+$/, label: ".github/workflows/*" },
  { re: /^scripts\/check-[^/]*\.mjs$/, label: "scripts/check-*.mjs" },
  { re: /^scripts\/kill-[^/]*\.mjs$/, label: "scripts/kill-*.mjs" },
];

// Same patterns, unanchored, for finding protected paths inside a shell command.
const PROTECTED_IN_TEXT = [
  /src\/app\/content\/commercialFacts\.ts/,
  /public\/_headers/,
  /public\/_redirects/,
  /\.github\/workflows\//,
  /scripts\/check-[^\s'"/]*\.mjs/,
  /scripts\/kill-[^\s'"/]*\.mjs/,
];

const WRITE_LIKE =
  /(\bsed\b[^|;&]*\s-[a-zA-Z]*i|\bperl\b[^|;&]*\s-[a-zA-Z]*i|>|\btee\b|\bmv\b|\bcp\b|\brm\b|\btruncate\b|\bdd\b|\bln\b|\bchmod\b|\bgit\s+(checkout|restore|rm|mv|apply)\b|\bpatch\b|writeFile|\bopen\([^)]*['"][wa])/;

const ask = (reason) => {
  process.stdout.write(
    JSON.stringify({
      hookSpecificOutput: {
        hookEventName: "PreToolUse",
        permissionDecision: "ask",
        permissionDecisionReason: reason,
      },
    }),
  );
  process.exit(0);
};

// Resolve symlinks on the longest existing ancestor, so new files still resolve.
const realish = (p) => {
  let current = path.resolve(p);
  const tail = [];
  while (!fs.existsSync(current)) {
    const parent = path.dirname(current);
    if (parent === current) break;
    tail.unshift(path.basename(current));
    current = parent;
  }
  try {
    current = fs.realpathSync(current);
  } catch {
    /* keep as is */
  }
  return path.join(current, ...tail);
};

let input;
try {
  input = JSON.parse(fs.readFileSync(0, "utf8"));
} catch {
  process.exit(0); // Unreadable input: do not interfere.
}

const projectDir = realish(process.env.CLAUDE_PROJECT_DIR || input.cwd || process.cwd());
const toolInput = input.tool_input || {};

const matchFile = (filePath) => {
  if (!filePath) return null;
  const abs = realish(path.isAbsolute(filePath) ? filePath : path.join(input.cwd || projectDir, filePath));
  const rel = path.relative(projectDir, abs).split(path.sep).join("/");
  if (rel.startsWith("..") || path.isAbsolute(rel)) return null;
  // macOS volumes are usually case-insensitive: compare without case.
  const lower = rel.toLowerCase();
  return PROTECTED.find((p) => new RegExp(p.re.source, "i").test(lower)) ? rel : null;
};

if (input.tool_name === "Bash") {
  const command = String(toolInput.command || "");
  const hit = PROTECTED_IN_TEXT.map((re) => command.match(new RegExp(re.source, "i"))).find(Boolean);
  if (hit && WRITE_LIKE.test(command)) {
    ask(`This shell command may change a protected file (${hit[0]}). Approve only if this change is intended.`);
  }
  process.exit(0);
}

const rel = matchFile(toolInput.file_path || toolInput.notebook_path);
if (rel) {
  ask(`${rel} is a protected file (commercial facts, edge headers/redirects, CI, or a release gate). Approve only if this change is intended.`);
}
process.exit(0);
