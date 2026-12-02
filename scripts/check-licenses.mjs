#!/usr/bin/env node
/**
 * check-licenses.mjs — BEYACCA Phase 0 license gate
 *
 * Reads license from node_modules/<pkg>/package.json (field: "license").
 * Falls back to LICENSE/LICENCE file when the field is absent.
 * Does NOT read the lockfile for license data.
 *
 * Exit 0 = all clear, Exit 1 = violations found.
 */

import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { execSync } from 'node:child_process';

const ALLOWED = new Set([
  'MIT', 'MIT-0', 'ISC', '0BSD',
  'BSD-2-Clause', 'BSD-3-Clause',
  'Apache-2.0', 'MPL-2.0',
  'CC-BY-4.0', 'CC0-1.0',
  'BlueOak-1.0.0', 'Unlicense', 'Python-2.0',
  'OFL-1.1',
]);

const DEV_HARD_FAIL_PREFIXES = ['AGPL-', 'SSPL-'];

function parseSpdxIdentifiers(expr) {
  if (!expr || typeof expr !== 'string') return [];
  const cleaned = expr.replace(/\s+WITH\s+\S+/gi, '');
  return cleaned
    .replace(/[()]/g, '')
    .split(/\s+(?:AND|OR)\s+/i)
    .map(s => s.trim().replace(/\+$/, ''))
    .filter(Boolean);
}

function isAllowed(license) {
  if (!license) return false;
  const ids = parseSpdxIdentifiers(license);
  if (ids.length === 0) return false;
  return ids.every(id => ALLOWED.has(id));
}

function isDevHardFail(license) {
  if (!license || license === 'UNLICENSED' || license === 'UNKNOWN') return true;
  const ids = parseSpdxIdentifiers(license);
  return ids.some(id => DEV_HARD_FAIL_PREFIXES.some(p => id.startsWith(p)));
}

function detectLicenseFromFile(dir) {
  const candidates = [
    'LICENSE', 'LICENCE', 'LICENSE.md', 'LICENCE.md',
    'LICENSE.txt', 'LICENCE.txt', 'license', 'licence',
  ];
  for (const name of candidates) {
    const fp = join(dir, name);
    if (!existsSync(fp)) continue;
    try {
      const text = readFileSync(fp, 'utf8').slice(0, 2000);
      if (/Apache License.*Version 2\.0/i.test(text)) return 'Apache-2.0';
      if (/MIT License/i.test(text) || /Permission is hereby granted, free of charge/i.test(text)) return 'MIT';
      if (/ISC License/i.test(text)) return 'ISC';
      if (/BSD 2-Clause/i.test(text)) return 'BSD-2-Clause';
      if (/BSD 3-Clause/i.test(text)) return 'BSD-3-Clause';
      if (/Mozilla Public License.*2\.0/i.test(text)) return 'MPL-2.0';
      if (/The Unlicense/i.test(text)) return 'Unlicense';
      if (/Creative Commons.*CC0/i.test(text)) return 'CC0-1.0';
    } catch { /* ignore read errors */ }
  }
  return null;
}

function readPackageLicense(pkgDir) {
  const pjPath = join(pkgDir, 'package.json');
  if (!existsSync(pjPath)) return { license: null, source: 'missing-package-json' };
  try {
    const pj = JSON.parse(readFileSync(pjPath, 'utf8'));
    if (typeof pj.license === 'string' && pj.license.length > 0) {
      if (/^SEE LICENSE/i.test(pj.license)) {
        const fromFile = detectLicenseFromFile(pkgDir);
        if (fromFile) return { license: fromFile, source: 'LICENSE file (redirected)' };
        return { license: null, source: 'license-redirect-unresolved' };
      }
      return { license: pj.license, source: 'package.json' };
    }
    if (typeof pj.license === 'object' && pj.license?.type) {
      return { license: pj.license.type, source: 'package.json (object)' };
    }
    if (Array.isArray(pj.licenses) && pj.licenses.length > 0) {
      const expr = pj.licenses.map(l => (typeof l === 'string' ? l : l.type) || '').filter(Boolean).join(' OR ');
      return { license: `(${expr})`, source: 'package.json (licenses array)' };
    }
    const fromFile = detectLicenseFromFile(pkgDir);
    if (fromFile) return { license: fromFile, source: 'LICENSE file' };
    return { license: null, source: 'no-license-field-no-file' };
  } catch {
    return { license: null, source: 'parse-error' };
  }
}

function loadExceptions(projectRoot) {
  const fp = join(projectRoot, 'license-exceptions.json');
  if (!existsSync(fp)) return new Map();
  try {
    const arr = JSON.parse(readFileSync(fp, 'utf8'));
    const map = new Map();
    for (const e of arr) map.set(`${e.package}@${e.version}`, e);
    return map;
  } catch {
    return new Map();
  }
}

function getProductionPackages(projectRoot) {
  try {
    const out = execSync('npm ls --omit=dev --all --parseable 2>/dev/null', {
      cwd: projectRoot, encoding: 'utf8', maxBuffer: 50 * 1024 * 1024,
    });
    const names = new Set();
    for (const p of out.trim().split('\n').filter(Boolean)) {
      const nm = '/node_modules/';
      const idx = p.lastIndexOf(nm);
      if (idx >= 0) names.add(p.slice(idx + nm.length));
    }
    return names;
  } catch {
    console.warn('Warning: npm ls --omit=dev failed; treating all packages as production');
    return null;
  }
}

function enumeratePackages(nodeModulesDir) {
  const pkgs = [];
  if (!existsSync(nodeModulesDir)) return pkgs;
  for (const entry of readdirSync(nodeModulesDir)) {
    if (entry.startsWith('.')) continue;
    const full = join(nodeModulesDir, entry);
    if (entry.startsWith('@')) {
      try {
        for (const sub of readdirSync(full)) {
          if (sub.startsWith('.')) continue;
          pkgs.push({ name: `${entry}/${sub}`, dir: join(full, sub) });
        }
      } catch { /* skip */ }
    } else {
      pkgs.push({ name: entry, dir: full });
    }
  }
  return pkgs;
}

const projectRoot = process.cwd();
const nodeModulesDir = join(projectRoot, 'node_modules');

console.log('License gate — scanning node_modules/\n');

const exceptions = loadExceptions(projectRoot);
const prodNames = getProductionPackages(projectRoot);
const allPkgs = enumeratePackages(nodeModulesDir);

const violations = [];
const warnings = [];
let scanned = 0;

for (const { name, dir } of allPkgs) {
  const { license, source } = readPackageLicense(dir);
  let version = 'unknown';
  try {
    version = JSON.parse(readFileSync(join(dir, 'package.json'), 'utf8')).version || 'unknown';
  } catch { /* skip */ }

  const isProd = prodNames === null || prodNames.has(name);
  scanned++;

  if (exceptions.has(`${name}@${version}`)) continue;

  const effective = license || 'UNLICENSED';
  if (isAllowed(effective)) continue;

  if (isProd) {
    violations.push({ name, version, license: effective, source, type: 'production' });
  } else if (isDevHardFail(effective)) {
    violations.push({ name, version, license: effective, source, type: 'devDependency (hard-fail)' });
  } else {
    warnings.push({ name, version, license: effective, source, type: 'devDependency' });
  }
}

console.log(`Scanned ${scanned} packages (${prodNames ? prodNames.size : '?'} production)\n`);

if (warnings.length > 0) {
  console.log(`Warning: ${warnings.length} devDependency licence(s) outside allowlist (non-blocking):`);
  for (const w of warnings) console.log(`  ${w.name}@${w.version}  ${w.license}  [${w.source}]`);
  console.log();
}

if (violations.length > 0) {
  console.error(`FAIL: ${violations.length} licence violation(s):`);
  for (const v of violations) {
    console.error(`  ${v.name}@${v.version}  ${v.license}  [${v.source}]  (${v.type})`);
  }
  console.error('\nTo except a package, add it to license-exceptions.json with justification.');
  process.exit(1);
}

console.log('OK: all licences within allowlist');
