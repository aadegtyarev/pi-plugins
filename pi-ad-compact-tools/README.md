# pi-ad-compact-tools

One-line rendering for Pi's built-in tools, made for narrow terminals. Without it, a long shell command wraps across a dozen lines on a phone screen or a small pane. With it, every tool row is a single line clipped to the terminal width.

| View | What you see |
|---|---|
| Tool call | `$ git status`, `read ~/work/app.ts`, `grep /TODO/ in src` — one line, cut with `…` where it does not fit. |
| Collapsed result | `exit 0` for a successful command, `exit 3` in red for a failed one, `12 lines` for a read, `+2 -1` for an edit, match/file/entry counts for `grep`/`find`/`ls`. |
| Expanded (`Ctrl+O`) | The full raw output; for edits, the diff from the tool result, with `+`/`-` lines colored. |

Errors stay visible while collapsed: failed commands and tool errors print a short reason in the error color.

## How it works

The extension replaces only how tool calls and results are drawn (`pi.registerToolRenderer`). Tool execution, arguments, and everything the model receives are exactly the built-in behavior. It covers `bash`, `read`, `edit`, `write`, `grep`, `find`, and `ls`; any other tool keeps its default rendering.

While a command is still running, the collapsed view shows a dimmed `…` instead of flickering counts. Expand (`Ctrl+O`) to watch streaming output. Truncation notices Pi appends to `read`/`grep`/`find`/`ls` output are excluded from the counts.

The extension ships as part of the `pi-plugins` package and needs no configuration.
