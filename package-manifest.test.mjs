import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";

const root = path.dirname(fileURLToPath(import.meta.url));
const pkg = JSON.parse(readFileSync(path.join(root, "package.json"), "utf8"));

const expectedExtensions = [
  "./pi-ad-hooks/index.ts",
  "./pi-ad-goal/index.ts",
  "./pi-ad-compact-tools/index.ts",
  "./node_modules/pi-subagents/bundle/index.js",
];
const expectedSkills = [
  "./pi-ad-goal/skills/*",
  "./skills/sdd-project-workflow",
  "./node_modules/pi-subagents/skills",
];

test("Pi package exposes its extensions, skills, prompts, and bundled pi-subagents", () => {
  assert.deepEqual(pkg.pi?.extensions, expectedExtensions);
  for (const entry of expectedExtensions) assert.equal(existsSync(path.join(root, entry)), true, `${entry} must exist`);
  assert.deepEqual(pkg.pi?.skills, expectedSkills);
  assert.deepEqual(pkg.pi?.prompts, ["./node_modules/pi-subagents/prompts"]);
  for (const entry of [...pkg.pi.skills.slice(1), ...pkg.pi.prompts]) assert.equal(existsSync(path.join(root, entry)), true, `${entry} must exist`);
  assert.equal(existsSync(path.join(root, "pi-ad-goal/skills/goal-workflow/SKILL.md")), true);
});

test("SDD workflow skill has discoverable metadata and package-local inline Markdown links", () => {
  const skillDirectory = path.join(root, "skills/sdd-project-workflow");
  const skillPath = path.join(skillDirectory, "SKILL.md");
  assert.equal(existsSync(skillPath), true);
  const skill = readFileSync(skillPath, "utf8");
  const frontMatter = skill.match(/^---[ \t]*\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)/)?.[1];
  assert.ok(frontMatter !== undefined, "skill must have YAML front matter");
  assert.match(frontMatter, /^name: sdd-project-workflow[ \t]*$/m);
  const descriptionLine = frontMatter.match(/^description:[ \t]*([A-Za-z][^\r\n]*)$/m);
  assert.ok(descriptionLine, "skill front matter must have a top-level plain English description beginning with a letter");
  const description = descriptionLine[1].replace(/[ \t]+$/, "");
  const descriptionScalar = description.replace(/[ \t]+#.*$/, "").replace(/[ \t]+$/, "");
  assert.ok(!/^(?:null|~|true|false|yes|no)$/i.test(descriptionScalar), "skill description must not be a YAML-reserved scalar");

  const markdownFiles = [];
  function collectMarkdown(directory) {
    for (const entry of readdirSync(directory, { withFileTypes: true })) {
      const file = path.join(directory, entry.name);
      if (entry.isDirectory()) collectMarkdown(file);
      else if (entry.isFile() && entry.name.endsWith(".md")) markdownFiles.push(file);
    }
  }
  collectMarkdown(skillDirectory);

  let linkCount = 0;
  for (const file of markdownFiles) {
    const markdown = readFileSync(file, "utf8");
    for (const match of markdown.matchAll(/\[[^\]]+\]\(([^)]+\.md(?:#[^)]+)?)\)/g)) {
      const target = match[1].split("#", 1)[0];
      const resolved = path.resolve(path.dirname(file), target);
      const packageRelative = path.relative(root, resolved);
      assert.equal(packageRelative === ".." || packageRelative.startsWith(`..${path.sep}`), false, `${file} links outside the package: ${target}`);
      assert.equal(existsSync(resolved), true, `${file} links to a missing Markdown file: ${target}`);
      linkCount += 1;
    }
  }
  assert.ok(linkCount >= 3, "the skill and references must link to their companion documents");
});

test("goal workflow skill requires confirmed transitions and goal completion", () => {
  const skill = readFileSync(path.join(root, "pi-ad-goal/skills/goal-workflow/SKILL.md"), "utf8");
  assert.match(skill, /Do not report a state change until the tool confirms it/);
  assert.match(skill, /mark the goal done only when it is complete/);
});

test("pi-subagents is pinned to the exact version whose API the goal extension uses", () => {
  assert.match(pkg.dependencies?.["pi-subagents"] ?? "", /^\d+\.\d+\.\d+$/);
  const installed = JSON.parse(readFileSync(path.join(root, "node_modules/pi-subagents/package.json"), "utf8"));
  assert.equal(installed.version, pkg.dependencies["pi-subagents"]);
});

test("Pi runtime packages are peers and are not runtime dependencies", () => {
  for (const name of ["@earendil-works/pi-ai", "@earendil-works/pi-coding-agent", "typebox"]) {
    assert.equal(pkg.peerDependencies?.[name], "*");
    assert.equal(pkg.dependencies?.[name], undefined);
  }
});
