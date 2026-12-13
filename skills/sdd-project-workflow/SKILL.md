---
name: sdd-project-workflow
description: Use when establishing or maintaining a specification-driven project workflow, defining project documentation, or publishing specifications and generated artifacts.
---

# SDD Project Workflow

Keep intent, repository sources, implementation, verification, and published artifacts aligned with as little process as the project needs.

## Start with the repository

- Read `AGENTS.md` or equivalent project instructions, then inspect current specifications, code, documentation, build and check commands, source-to-artifact mapping, and status or handoff notes.
- Preserve established project conventions. This skill is a portable supplement, not a replacement for local rules or the user's decisions.
- Keep accepted decisions tied to their source and distinguish them from unresolved questions. Do not silently turn uncertainty into requirements. Continue independent work while a necessary answer is pending.
- Research concrete unknowns when facts, standards, existing systems, or user practice could change a decision. Prefer primary sources; record the claim, source, date or version when available, and limits. Evidence informs decisions but does not make them for the owner.

## Make changes traceable

- Follow the project's ID and status scheme. If it has none, keep requirements, acceptance criteria, decisions, and open questions distinguishable without imposing a fixed vocabulary.
- Make acceptance criteria observable and implementation traceable to agreed requirements. Use the project's verification mechanism where one exists.
- Implement a bounded change, run the checks required by project instructions and the user's request, and compare the result with agreed criteria. Reconcile affected specifications, code, documentation, generated output, and artifact mappings. Report only verified results.

## Keep setup proportional

- For an existing repository, preserve a useful layout and add only missing guidance or sources of truth. Do not reorganize files just to match an example.
- For a new repository without useful structure, add only the instructions, overview, specification process, and first bounded specification that have a concrete use. Adapt or omit each source to the project.
- Keep editable sources distinct from generated output. Make builds reproducible and local; keep publishing as a separate explicit action. Add templates, artifact maps, automation, or directories only when actual use needs them.
- Read [SDD and repository structure](references/sdd-and-repository.md) when setting up a repository or changing its documentation workflow, and [project bootstrap](references/project-bootstrap.md) when creating SDD structure.

## Publish deliberately

- Read [artifact publication](references/artifact-publication.md) before publishing or changing remote artifacts.
- Map each published item to its editable source, builder when generated, local output and format, destination, and stable remote ID.
- Publish only when the user has authorized the external change and the destination is unambiguous. Local preparation and builds do not authorize publication.
- For an existing artifact with the same purpose and format, preserve its identity and review history using the platform's current revision mechanism. Create a new artifact for a new document and record its ID in the source mapping.
- If identity, format, destination, or permission is unclear, stop the external action and ask the owner. Never silently duplicate, convert, archive, move, or delete remote material.
- After publication, confirm the resulting ID, type, title, section, and destination; update affected mappings and report exactly what was published and verified.
