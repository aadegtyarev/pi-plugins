# Publishing specifications and artifacts

Use this reference when a project publishes specifications, mockups, catalogs, reports, or other deliverables to an external artifact workspace.

## Map source to destination

Before changing a remote artifact, identify the exact project or workspace and the publishing interface specified by the repository or available connector. For each item, map its editable source, builder when generated, local output and format, remote artifact ID, section or group, and title. Keep this mapping in one maintained manifest where practical. Do not copy credentials, API keys, or session data into project files.

## Prepare before publishing

1. Update the source file, not generated output.
2. Run required local specification checks and the relevant builder. Inspect the result in the formats and sizes required by the project.
3. Use a dry run or inspect the proposed title, section, format, destination, and target ID when the publishing tool supports it.
4. Publish only after the user has authorized the external change and the destination is unambiguous. Ordinary local builds do not publish.

## Preserve artifact identity

- For an existing page with the same purpose and format, replace its content on the same ID using the platform's latest revision mechanism. Preserve its URL and comment history; update title or section separately when required.
- For a genuinely new document, create an artifact, capture the ID returned by the service, and immediately update the local manifest and any generated handoff that lists artifacts.
- Publish specifications in the agreed source format. Publish a visual render as HTML or another format only when that output is part of the deliverable.
- If a platform refuses a format change, do not retry blindly, convert the old page, or create a duplicate without the owner's direction. Explain the failure and ask whether to defer the migration, keep both, or archive the old page and create a new ID.
- Move, archive, or delete remote artifacts only when explicitly authorized by the user or a project rule that clearly applies. Preserve old IDs and comment threads when the platform supports it; leave review closure to the owner when that is the local convention.

## Keep publication bounded

- Follow the repository's review ownership and comment policy. Do not enable a watcher or reply to artifact comments unless asked.
- Review the concrete local output before publication when review is required. Do not start an unbounded review cycle after publishing.
- After publishing, confirm the returned ID, type, title, section, and destination; update the manifest and regenerate any handoff that lists artifacts.
- Report exactly what was published or what failed. If the returned ID or resulting type is unclear, stop and verify before retrying to avoid duplicate pages.
