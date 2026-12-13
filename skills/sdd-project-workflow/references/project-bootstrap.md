# Starting or adapting an SDD repository

Use this reference when asked to create a project structure or bring an existing repository under specification-driven development.

## Inspect and agree the boundaries

- For an existing repository, read its instructions, README, source tree, build commands, and current specifications before moving or replacing files.
- For a new repository, establish only what is needed to create useful files: project purpose, first bounded product slice, implementation language or toolchain when known, documentation language, and whether deliverables go to an external workspace.
- Do not invent missing product or architecture decisions. Record material unknowns as open questions and continue independent setup work.

## Choose the smallest useful structure

- Preserve a useful existing layout and add only missing guidance or sources of truth.
- For a new repository with no useful structure, a small starting point may include root instructions, a README, a short specification-process guide, and one specification for the first bounded slice. Adapt or omit each file based on actual use.
- Add folders for product or architecture specifications, docs, tools, data, or artifact mappings only when the project needs them. Do not add empty folders, future subsystem specifications, a universal generator, CI, or a scaffold script without a real use.

## Establish operating rules

- Put durable instructions in the repository's existing instruction file. Cover what to read, where requirements and decisions live, how to build and validate, and which external actions need explicit authorization.
- Keep detailed product contracts in specifications. Label generated output and declare its source and build command; do not hand-edit generated files.
- Use an existing specification format when available. Otherwise, a small format can record stable IDs, title and status; requirements; observable acceptance criteria and verification; decisions with provenance; and unresolved questions.
- Choose IDs and statuses with the project owner or follow the established scheme. Do not require every idea or note to become a formal specification.

## Prove the process on one slice

- Create or update one small agreed specification, implement or render only that bounded slice, run the minimum checks required by the repository, and confirm the source-to-output mapping.
- Adjust the process based on observed friction. Add shared automation only after repeated real use shows what should be shared.
- For external artifact setup or publication, read [artifact publication](artifact-publication.md). Do not assume a server, project, section, naming format, or permission to publish.
