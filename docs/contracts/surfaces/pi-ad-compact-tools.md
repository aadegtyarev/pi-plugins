# Surface contract: compact tool rendering

## Boundary and ownership

`pi-ad-compact-tools/` is a user-global Pi extension that replaces only the TUI rendering of Pi's built-in tools for narrow terminals. It registers rendering-only overrides through the public `pi.registerToolRenderer()` API of Pi 1.7. Tool execution, tool arguments, tool results, and everything the model receives are the built-in behavior; the extension has no execution path. Maintained documentation is in English.

## Covered tools and rendering

- Covered tools: `bash`, `read`, `edit`, `write`, `grep`, `find`, `ls`. Any other tool name resolves through `next()` and keeps its default rendering, including `powershell`.
- Every call row renders as exactly one visual line: text is clipped to the current viewport width with an ANSI-aware ellipsis (`truncateToWidth` from the host-provided `@earendil-works/pi-tui`), never wrapped. Embedded newlines in displayed path/pattern arguments are flattened to spaces.
- Call rows: `bash` shows the prompt plus the first command line and `…` when further non-empty command lines exist; `read` shows the `~`-shortened path and optional line range; `edit`/`write` show the path; `grep`/`find` show the pattern and path; `ls` shows the path.
- Collapsed results: `bash` shows `exit 0` or the failure reason (parsed exit code, or the trailing status paragraph) in the error color; `read` shows content line count (blank lines included) with `[truncated]` when the result was truncated, or `image loaded` for image results; `edit` shows `+N -M` diff statistics or `applied`; `write` shows nothing on success; `grep`/`find`/`ls` show match/file/entry counts. Tool errors always render a short reason in the error color while collapsed.
- Expanded results (`Ctrl+O`): the full raw tool output, dimmed; for `edit`, the diff from `result.details.diff` with colored `+`/`-` lines.
- Partial/streaming results render a dimmed `…` while running; counts appear only on completion.
- Counting excludes Pi's textual sentinels (`No matches found`, `No files found matching pattern`, `(empty directory)`) and recognized trailing single-line bracketed notice paragraphs (`[Showing lines ...]`, `[N more lines in file ...]`, `[... limit reached ...]`), which Pi appends to `read`/`grep`/`find`/`ls` output; other bracketed content is left intact.

## Interfaces and constraints

- Pure formatting logic lives in `format.ts` with no Pi imports and is covered by `node --test` unit tests built from Pi's real result shapes; the `OneLine` component is covered by width-clipping tests.
- Rendering-only overrides use contextual `ToolRenderers` typing; arguments are read defensively (`Record<string, unknown>` with type checks) because streaming renders may see partial arguments.

## Failure behavior

If a renderer slot fails, Pi falls back to its built-in fallback rendering for that slot (per the `registerToolRenderer` contract). The extension keeps no state and registers nothing beyond the renderer resolver at load time.

## Security and privacy

The extension reads only tool call arguments and results already held in memory by the Pi process, performs no network or filesystem access, and persists nothing.

## Non-goals

No configuration options; no change to execution, model-visible output, `powershell`, message/thinking rendering, or compaction; no multiline collapsed views.

## Related contracts

- [Pi extension authoring](pi-extension-authoring.md)
- [Pi plugin package distribution](pi-plugin-distribution.md)
- [`pi.registerToolRenderer(resolver)`](https://github.com/earendil-works/pi/blob/main/packages/coding-agent/docs/extensions.md#piregistertoolrendererresolver)
