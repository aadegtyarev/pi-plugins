# Feature contract: Pi SDD project workflow skill

**Status:** implemented — verification pending

**Date:** 2026-12-14

## Goal

Add a portable, Pi-native `sdd-project-workflow` skill to the existing
`aadegtyarev/pi-plugins` package. It helps the model follow SDD and minimally
prepare new or existing repositories, while preserving the source workflow's
scope and adapting only its packaging and discovery to Pi. Base the skill on the
installed Codex skill's `SKILL.md` and references, cross-checked against the
user-level `sdd-project-workflow` skill.

## Scenarios

- A user invokes `/skill:sdd-project-workflow`, or Pi selects it by its
  description, for defining or maintaining specifications, keeping accepted
  decisions and open questions distinct, or tracing a bounded implementation
  to observable acceptance and verification.
- For an existing repository, the skill directs the model to inspect local
  instructions, current documentation, layout, and checks first; retain useful
  conventions and add only missing SDD guidance or sources.
- For a new repository without useful structure, the skill helps establish a
  small, context-appropriate starting point instead of imposing a fixed tree.
- When a material fact or owner decision is unknown, the skill directs the
  model to research when evidence could change the choice, keep unresolved
  questions visible, and continue only independent work.
- For artifact publication, the skill directs the model to establish source,
  destination, and identity, and to publish only with explicit user
  authorization. Ambiguity or missing authorization leaves publication
  pending.

## Non-goals

- Expanding or replacing the existing SDD workflow or inventing project/product
  requirements.
- Adding a standalone executable extension, a `/sdd` slash command, or another
  workflow runtime; skill invocation uses Pi's native skill discovery.
- Adding automatic scaffold, build, or publication scripts, or publishing
  artifacts as part of package installation or skill use.
- Reorganizing a repository to match a fixed template when its existing
  structure already serves the work.

## Affected surface

- [Pi plugin package distribution](../surfaces/pi-plugin-distribution.md):
  the package will expose one additional native skill resource. The
  extension-authoring surface governs executable extensions and explicitly
  excludes skill design, so it is not changed by this feature.

## Interfaces and constraints

- Register the skill as a native Pi package resource through the root
  `package.json` `pi.skills` field. Pi discovers it by the skill's name and
  description; supported use is `/skill:sdd-project-workflow` or
  description-based selection.
- Ship one `sdd-project-workflow` skill directory containing `SKILL.md` and
  every referenced Markdown document. Keep reference links relative and
  resolvable within the package.
- Keep the bundle portable: use Pi's native skill format and avoid Codex-only
  runtime APIs or agent metadata. Do not register an extension entry or define
  a separate slash command.
- Preserve the source skill's guidance on repository inspection, proportional
  SDD structure, evidence and decisions, verification, and explicit
  publication. Do not add automation or broaden the workflow.
- Follow repository guidance: write maintained skill content in English and
  preserve existing user/project rules when the skill is applied elsewhere.
- Source material: `/home/adegtyarev/.codex/plugins/cache/created-by-me-remote/sdd-project-workflow/0.1.0/skills/sdd-project-workflow/`
  (`SKILL.md` and `references/`), cross-checked against
  `/home/adegtyarev/.codex/skills/sdd-project-workflow/SKILL.md`.

## Acceptance criteria

- **AC-1 — Pi discovery:** the package manifest lists the skill under
  `pi.skills`, making its name available for `/skill:sdd-project-workflow` and
  its description available for native skill selection.
- **AC-2 — Portable bundle:** the package contains the skill's `SKILL.md` and
  all referenced documents; front matter names it `sdd-project-workflow`, and
  every reference link resolves within the package. The bundle does not depend
  on Codex-only runtime or agent metadata.
- **AC-3 — SDD guidance:** the skill tells the model to inspect local
  instructions and existing sources first, preserve project conventions,
  distinguish decisions from open questions, use evidence when it could
  change a decision, and make acceptance and verification observable.
- **AC-4 — Minimal preparation:** for new or existing repositories, the skill
  adapts to useful structure already present and recommends only contextually
  needed SDD guidance and sources; it does not prescribe a universal scaffold.
- **AC-5 — Publication boundary:** the skill keeps publication separate from
  local preparation and requires explicit user authorization and an
  unambiguous destination before an external publish action.
- **AC-6 — Scope boundary:** the package adds no executable extension entry,
  `/sdd` command, or automatic scaffold/publication script for this skill.

## Validation

Before marking the implementation verified, run from the repository root:

```sh
npm test
npm run typecheck
npm run docs:check
git diff --check
```
