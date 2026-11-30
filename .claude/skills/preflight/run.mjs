#!/usr/bin/env node
/**
 * /preflight runner. Runs every local gate, keeps going after a failure, and
 * prints a summary. Never deploys, never edits tracked files.
 *
 * Order: typecheck, build, release:check, every scripts/check-*.mjs,
 * every tests/*.mjs. The globs are read at run time, so new gates are picked up
 * without editing this file.
 */
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const root = process.env.CLAUDE_PROJECT_DIR || process.cwd();
process.chdir(root);

const list = (dir, re) =>
  fs.existsSync(dir)
    ? fs.readdirSync(dir).filter((f) => re.test(f)).sort().map((f) => path.join(dir, f))
    : [];

const steps = [
  ["typecheck", "npm", ["run", "typecheck"]],
  ["build", "npm", ["run", "build"]],
  ["release:check", "npm", ["run", "release:check"]],
  ...list("scripts", /^check-.*\.mjs$/).map((f) => [f, "node", [f]]),
  ...list("tests", /\.mjs$/).map((f) => [f, "node", [f]]),
];

if (!fs.existsSync("node_modules")) {
  console.log("preflight: node_modules missing; typecheck and build need `npm ci` first.");
}

const results = [];
for (const [name, cmd, args] of steps) {
  console.log(`\n=== ${name} ===`);
  const started = Date.now();
  const r = spawnSync(cmd, args, { stdio: "inherit", env: process.env });
  const ok = r.status === 0;
  results.push({ name, ok, code: r.status ?? r.signal, secs: ((Date.now() - started) / 1000).toFixed(1) });
}

console.log("\n=== preflight summary ===");
for (const r of results) {
  console.log(`${r.ok ? "PASS" : "FAIL"}  ${r.name}  (${r.secs}s${r.ok ? "" : `, exit ${r.code}`})`);
}
const failed = results.filter((r) => !r.ok).length;
console.log(`\n${results.length - failed}/${results.length} passed${failed ? `, ${failed} failed` : ""}.`);
process.exit(failed ? 1 : 0);
