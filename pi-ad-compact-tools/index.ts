/**
 * Compact one-line rendering for the built-in tools.
 *
 * On narrow terminals the default renderers wrap long commands across many
 * lines. This extension replaces call/result rendering only: every tool row
 * is a single line clipped to the terminal width, collapsed results are short
 * summaries, and Ctrl+O expands the full raw output. Execution is untouched.
 */

import type { AgentToolResult, BashToolDetails, EditToolDetails, ExtensionAPI, ReadToolDetails, Theme, ToolRenderers } from "@earendil-works/pi-coding-agent";
import { formatReadLineRange } from "@earendil-works/pi-coding-agent";
import { homedir } from "node:os";
import { countSummary, diffStats, failureReason, firstLine, flatten, readLineCount, shortenPath } from "./format.ts";
import { OneLine } from "./one-line.ts";
import { Text } from "@earendil-works/pi-tui";

type Args = Record<string, unknown>;
type CallRenderer = NonNullable<ToolRenderers["renderCall"]>;
type ResultRenderer = NonNullable<ToolRenderers["renderResult"]>;
type ResultOptions = Parameters<ResultRenderer>[1];
type RenderContext = Parameters<ResultRenderer>[3];

const HOME = homedir();
const RUNNING = "…";

function str(value: unknown): string {
	return typeof value === "string" ? value : "";
}

function resultText(result: AgentToolResult<unknown>): string {
	const item = result.content?.find((part) => part.type === "text");
	return item?.type === "text" ? item.text : "";
}

function displayPath(args: Args): string {
	return shortenPath(flatten(str(args.path)), HOME);
}

/** Full raw output, dimmed, for the expanded view. */
function expanded(result: AgentToolResult<unknown>, theme: Theme): Text {
	const text = resultText(result);
	if (!text) return new Text(theme.fg("muted", "no output"), 0, 0);
	return new Text(text.split("\n").map((line) => theme.fg("toolOutput", line)).join("\n"), 0, 0);
}

function errorLine(result: AgentToolResult<unknown>, theme: Theme): OneLine {
	return new OneLine(theme.fg("error", firstLine(resultText(result)).line || "error"));
}

function shellCall(prompt: string): CallRenderer {
	return (rawArgs, theme) => {
		const args = rawArgs as Args;
		const { line, more } = firstLine(str(args.command));
		return new OneLine(theme.fg("toolTitle", theme.bold(`${prompt} `)) + (more ? `${line} …` : line));
	};
}

function shellResult(result: AgentToolResult<BashToolDetails>, options: ResultOptions, theme: Theme, context: RenderContext) {
	if (options.expanded) return expanded(result, theme);
	if (options.isPartial) return new OneLine(theme.fg("dim", RUNNING));
	if (context.isError) return new OneLine(theme.fg("error", failureReason(resultText(result))));
	return new OneLine(theme.fg("dim", "exit 0"));
}

function readCall(args: Args, theme: Theme) {
	let text = theme.fg("toolTitle", theme.bold("read ")) + theme.fg("accent", displayPath(args));
	const range = formatReadLineRange(
		typeof args.offset === "number" ? args.offset : undefined,
		typeof args.limit === "number" ? args.limit : undefined,
	);
	if (range) text += theme.fg("dim", range);
	return new OneLine(text);
}

function readResult(result: AgentToolResult<ReadToolDetails>, options: ResultOptions, theme: Theme, context: RenderContext) {
	if (options.expanded) return expanded(result, theme);
	if (options.isPartial) return new OneLine(theme.fg("dim", RUNNING));
	if (context.isError) return errorLine(result, theme);
	if (result.content?.some((part) => part.type === "image")) return new OneLine(theme.fg("dim", "image loaded"));
	let text = theme.fg("dim", `${readLineCount(resultText(result))} lines`);
	if (result.details?.truncation?.truncated) text += theme.fg("warning", " [truncated]");
	return new OneLine(text);
}

function editCall(args: Args, theme: Theme) {
	return new OneLine(theme.fg("toolTitle", theme.bold("edit ")) + theme.fg("accent", displayPath(args)));
}

function editResult(result: AgentToolResult<EditToolDetails>, options: ResultOptions, theme: Theme, context: RenderContext) {
	if (options.expanded) {
		const diff = result.details?.diff ?? "";
		if (!diff) return expanded(result, theme);
		const colored = diff.split("\n").map((line) => {
			if (line.startsWith("+") && !line.startsWith("+++")) return theme.fg("success", line);
			if (line.startsWith("-") && !line.startsWith("---")) return theme.fg("error", line);
			return theme.fg("toolOutput", line);
		});
		return new Text(colored.join("\n"), 0, 0);
	}
	if (options.isPartial) return new OneLine(theme.fg("dim", RUNNING));
	if (context.isError) return errorLine(result, theme);
	const { additions, removals } = diffStats(result.details?.diff ?? "");
	if (additions === 0 && removals === 0) return new OneLine(theme.fg("dim", "applied"));
	return new OneLine(theme.fg("success", `+${additions}`) + theme.fg("dim", " ") + theme.fg("error", `-${removals}`));
}

function writeCall(args: Args, theme: Theme) {
	return new OneLine(theme.fg("toolTitle", theme.bold("write ")) + theme.fg("accent", displayPath(args)));
}

function writeResult(result: AgentToolResult<unknown>, options: ResultOptions, theme: Theme, context: RenderContext) {
	if (options.expanded) return expanded(result, theme);
	if (options.isPartial) return new OneLine(theme.fg("dim", RUNNING));
	if (context.isError) return errorLine(result, theme);
	return new Text("", 0, 0);
}

function searchCall(name: string): CallRenderer {
	return (rawArgs, theme) => {
		const args = rawArgs as Args;
		let text = theme.fg("toolTitle", theme.bold(`${name} `)) + theme.fg("accent", flatten(str(args.pattern)));
		const path = displayPath(args);
		if (path) text += theme.fg("dim", ` in ${path}`);
		if (str(args.glob)) text += theme.fg("dim", ` (${flatten(str(args.glob))})`);
		return new OneLine(text);
	};
}

function countResult(noun: string, empty: string): ResultRenderer {
	return (result, options, theme, context) => {
		if (options.expanded) return expanded(result, theme);
		if (options.isPartial) return new OneLine(theme.fg("dim", RUNNING));
		if (context.isError) return errorLine(result, theme);
		return new OneLine(theme.fg("dim", countSummary(resultText(result), noun, empty)));
	};
}

function lsCall(args: Args, theme: Theme) {
	const path = displayPath(args) || ".";
	return new OneLine(theme.fg("toolTitle", theme.bold("ls ")) + theme.fg("accent", path));
}

const RENDERERS: Record<string, ToolRenderers> = {
	bash: { renderCall: shellCall("$"), renderResult: shellResult },
	read: { renderCall: readCall, renderResult: readResult },
	edit: { renderCall: editCall, renderResult: editResult },
	write: { renderCall: writeCall, renderResult: writeResult },
	grep: { renderCall: searchCall("grep"), renderResult: countResult("matches", "no matches") },
	find: { renderCall: searchCall("find"), renderResult: countResult("files", "no files") },
	ls: { renderCall: lsCall, renderResult: countResult("entries", "empty") },
};

export default function (pi: ExtensionAPI): void {
	pi.registerToolRenderer((toolName, next) => RENDERERS[toolName] ?? next());
}
