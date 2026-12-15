import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");

test("package.json has valid metadata and scripts", () => {
  const pkg = JSON.parse(fs.readFileSync(path.join(root, "package.json"), "utf8"));
  assert.equal(pkg.name, "kevman-vino");
  assert.equal(pkg.type, "module");
  assert.ok(pkg.scripts?.start, "start script should exist");
  assert.ok(pkg.scripts?.check, "check script should exist");
});

test("seed.json parses cleanly and contains wine catalog data", () => {
  const seed = JSON.parse(fs.readFileSync(path.join(root, "seed.json"), "utf8"));
  assert.ok(seed && typeof seed === "object", "seed.json must be a JSON object");
  const keys = Object.keys(seed);
  assert.ok(keys.length > 0, "seed.json should not be empty");
});

test("PWA manifest.json is valid for iPad Home Screen install", () => {
  const manifestPath = path.join(root, "public", "manifest.json");
  const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
  assert.ok(manifest.name, "manifest must have a name");
  assert.ok(manifest.start_url, "manifest must have a start_url");
  assert.ok(Array.isArray(manifest.icons) && manifest.icons.length > 0, "manifest must declare icons");
});

test("core frontend and API files exist", () => {
  for (const rel of [
    "api/index.js",
    "local_server.mjs",
    "db.mjs",
    "public/index.html",
    "public/ipad.html",
    "public/sw.js",
    "vercel.json",
  ]) {
    assert.ok(fs.existsSync(path.join(root, rel)), `Expected ${rel} to exist`);
  }
});
