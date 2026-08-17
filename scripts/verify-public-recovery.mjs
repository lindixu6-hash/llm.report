#!/usr/bin/env node

import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
const packageJson = JSON.parse(read("package.json"));
const workflow = read(".github/workflows/recovery-ci.yml");

assert.equal(packageJson.packageManager, "yarn@1.22.22");
assert.deepEqual(packageJson.engines, { node: ">=18.17 <21" });
assert.equal(read(".nvmrc").trim(), "18.20.8");
assert.match(workflow, /^permissions:\n  contents: read$/m);
assert.match(workflow, /yarn install --frozen-lockfile --non-interactive/);
assert.match(workflow, /yarn lint/);
assert.match(workflow, /yarn build/);
assert.doesNotMatch(workflow, /\byarn (?:publish|deploy|db:seed|db:reset:prod)\b/);

const actionUses = [...workflow.matchAll(/^\s*uses:\s*(\S+)/gm)].map(
  (match) => match[1]
);
assert.ok(actionUses.length > 0, "Recovery CI must use pinned actions");
for (const action of actionUses) {
  assert.match(
    action,
    /^[^@\s]+@[0-9a-f]{40}$/,
    `Action is not pinned to a full commit SHA: ${action}`
  );
}

console.log("Public recovery contract verified");
