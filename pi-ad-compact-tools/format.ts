/**
 * Pure formatting helpers for compact tool rendering.
 * No Pi or TUI imports so tests run under plain `node --test`.
 */

/** First non-empty line of a string, plus whether further non-empty lines follow. */
export function firstLine(text: string): { line: string; more: boolean } {
	const lines = text.split("\n").map((line) => line.trim());
	const index = lines.findIndex((line) => line.length > 0);
	if (index === -1) return { line: "", more: false };
	return { line: lines[index], more: lines.slice(index + 1).some((line) => line.length > 0) };
}

/** Replace the user's home directory prefix with `~`. */
export function shortenPath(path: string, home: string): string {
	return home.length > 0 && path.startsWith(home) ? `~${path.slice(home.length)}` : path;
}

/** Count non-empty lines in tool output (used as match/file/entry counts). */
export function countNonEmptyLines(text: string): number {
	return text.split("\n").filter((line) => line.trim().length > 0).length;
}

/** Collapse whitespace so an argument renders on one visual line. */
export function flatten(text: string): string {
	return text.replace(/\s+/g, " ").trim();
}

/**
 * Drop the trailing bracketed notice paragraph Pi appends to read/grep/find/ls
 * output. Only recognizable notice formats are removed (line-range/continuation
 * and limit-reached notices), so file content that happens to end with a
 * bracketed line survives.
 */
const NOTICE_PATTERN = /^\n\n\[[^\]]*(Showing lines |more lines in file|limit reached)[^\]]*\]\s*$/;

export function stripTrailingNotice(text: string): string {
	const index = text.lastIndexOf("\n\n[");
	if (index !== -1 && NOTICE_PATTERN.test(text.slice(index))) return text.slice(0, index);
	return text;
}

/**
 * Count summary for grep/find/ls results. Recognizes Pi's textual sentinels
 * (`No matches found`, `No files found matching pattern`, `(empty directory)`)
 * and ignores trailing truncation notices before counting.
 */
export function countSummary(text: string, noun: string, empty: string): string {
	const trimmed = text.trim();
	if (trimmed === "" || /^(No matches found|No files found matching pattern|\(empty directory\))$/.test(trimmed)) return empty;
	const count = countNonEmptyLines(stripTrailingNotice(text));
	return count > 0 ? `${count} ${noun}` : empty;
}

/** Number of content lines in a read result, including blank lines but excluding trailing notices. */
export function readLineCount(text: string): number {
	const content = stripTrailingNotice(text);
	if (content === "") return 0;
	const lines = content.split("\n");
	if (lines[lines.length - 1] === "") lines.pop(); // single trailing newline
	return lines.length;
}

/** Count added and removed lines in a unified diff. */
export function diffStats(diff: string): { additions: number; removals: number } {
	let additions = 0;
	let removals = 0;
	for (const line of diff.split("\n")) {
		if (line.startsWith("+") && !line.startsWith("+++")) additions++;
		else if (line.startsWith("-") && !line.startsWith("---")) removals++;
	}
	return { additions, removals };
}

/**
 * Short failure reason from shell output. The shell tools append a trailing
 * status paragraph on failure, so the reason is extracted from its last lines.
 */
export function failureReason(text: string): string {
	const match = text.match(/Command exited with code (\d+)/);
	if (match) return `exit ${match[1]}`;
	const { line } = firstLine(lastParagraph(text));
	if (!line) return "failed";
	return line.length > 40 ? `${line.slice(0, 37)}…` : line;
}

/** Last non-empty paragraph (trailing block) of a string. */
function lastParagraph(text: string): string {
	const blocks = text.split("\n\n").filter((block) => block.trim().length > 0);
	return blocks[blocks.length - 1] ?? "";
}
