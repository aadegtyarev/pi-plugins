# SDD and repository structure

Use this reference when a project is new, its documentation is scattered, or a requested change spans specifications, code, and generated views.

## Establish the source of truth

- Inspect project instructions, current specifications and documentation, source files, checks, and any source-to-artifact mapping before reorganizing.
- Identify editable sources, generated outputs, where accepted decisions and open questions live, how validation and builds run, and which published pages correspond to local files.
- Prefer the smallest structure that makes those relationships clear. Preserve or adapt a useful existing layout; do not move files or create empty directories just to match an example.

## Write specifications for decisions and verification

- State user-visible behavior and constraints, not only proposed implementation details.
- Keep accepted decisions tied to their source and unanswered owner choices visible as questions. Evidence informs options; it does not make an owner decision.
- Make acceptance criteria observable and connect them to the project's verification mechanism where one exists.
- Follow the project's own IDs and statuses. Labels such as `R-*`, `AC-*`, `D-*`, `Q-*` and statuses such as `draft`, `agreed`, `implemented`, `verified` are examples, not required vocabulary.

## Choose proportional structure and automation

- Use only the sources the project needs. Common elements include root instructions, a short contributor guide, specifications, explanatory documentation, project data, and an artifact map when remote pages need to stay mapped to source files.
- Make frequent local checks easy and safe. Give independently useful outputs direct build commands; share a renderer only when inputs follow a stable common format.
- Keep validation, local generation, and external publication distinct. Do not add CI, watchers, generators, or aggregators until they remove repeated work or prevent a real error.

## Close a change

- Update only affected durable specifications, documentation, generated handoff or status output, and mappings.
- Run checks required by project instructions and the user's request. Compare the result with agreed acceptance criteria and report what changed, what was verified, and any decision that still blocks work.
- Do not describe a change as implemented or verified based only on a successful file write.
