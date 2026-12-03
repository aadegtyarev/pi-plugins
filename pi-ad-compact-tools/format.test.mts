import assert from "node:assert/strict";
import test from "node:test";
import { countNonEmptyLines, countSummary, diffStats, failureReason, firstLine, flatten, readLineCount, shortenPath, stripTrailingNotice } from "./format.ts";

test("firstLine returns the first non-empty line and whether more follow", () => {
	assert.deepEqual(firstLine("alpha\nbeta\ngamma"), { line: "alpha", more: true });
	assert.deepEqual(firstLine("\n \n\talpha \n beta"), { line: "alpha", more: true });
	assert.deepEqual(firstLine("only"), { line: "only", more: false });
	assert.deepEqual(firstLine("alpha\n   \n\t\n"), { line: "alpha", more: false });
	assert.deepEqual(firstLine(""), { line: "", more: false });
	assert.deepEqual(firstLine("  \n \n"), { line: "", more: false });
});

test("shortenPath replaces the home prefix with ~", () => {
	assert.equal(shortenPath("/home/u/work/file.ts", "/home/u"), "~/work/file.ts");
	assert.equal(shortenPath("/etc/hosts", "/home/u"), "/etc/hosts");
	assert.equal(shortenPath("/home/u", "/home/u"), "~");
	assert.equal(shortenPath("relative/path", ""), "relative/path");
});

test("countNonEmptyLines counts only non-blank lines", () => {
	assert.equal(countNonEmptyLines("a\n\nb\n  \nc"), 3);
	assert.equal(countNonEmptyLines(""), 0);
	assert.equal(countNonEmptyLines("\n\n"), 0);
});

test("diffStats counts additions and removals, skipping headers", () => {
	const diff = ["+++ a.ts", "--- b.ts", "@@ -1 +1 @@", "+added", "-removed", "+also added", " context"].join("\n");
	assert.deepEqual(diffStats(diff), { additions: 2, removals: 1 });
	assert.deepEqual(diffStats(""), { additions: 0, removals: 0 });
});

test("failureReason extracts shell exit codes", () => {
	assert.equal(failureReason("some output\n\nCommand exited with code 3"), "exit 3");
	assert.equal(failureReason("Command exited with code 127"), "exit 127");
});

test("failureReason falls back to the trailing status paragraph", () => {
	assert.equal(failureReason("partial output\n\ntimeout: 5s"), "timeout: 5s");
	assert.equal(failureReason("status\n\nCommand aborted"), "Command aborted");
});

test("failureReason truncates long reasons and handles empty text", () => {
	assert.equal(failureReason("x".repeat(50) + "\n\n" + "y".repeat(60)), `${"y".repeat(37)}…`);
	assert.equal(failureReason(""), "failed");
});

test("flatten collapses whitespace so arguments render on one line", () => {
	assert.equal(flatten("src\nweird\tname.ts"), "src weird name.ts");
	assert.equal(flatten("  /regex\nwith newline/ "), "/regex with newline/");
	assert.equal(flatten("plain.ts"), "plain.ts");
});

test("stripTrailingNotice removes only recognized Pi notices", () => {
	assert.equal(stripTrailingNotice("alpha\nbeta\n\n[Showing lines 1-2 of 120. Use offset=3 to continue.]"), "alpha\nbeta");
	assert.equal(stripTrailingNotice("alpha\n\n[3 more lines in file. Use offset=4 to continue.]"), "alpha");
	assert.equal(stripTrailingNotice("src/a.ts:1:hit\n\n[100 results limit reached. Use limit=200 for more, or refine pattern]"), "src/a.ts:1:hit");
	assert.equal(stripTrailingNotice("log\n\n[256KB limit reached]"), "log");
	// Content that is not a Pi notice stays intact.
	assert.equal(stripTrailingNotice("config\n\n[note]"), "config\n\n[note]");
	assert.equal(stripTrailingNotice("plain\noutput"), "plain\noutput");
	const mid = "x\n\n[Showing lines 1-2 of 9]\n\nlast";
	assert.equal(stripTrailingNotice(mid), mid);
});

test("countSummary recognizes Pi result sentinels and ignores notices", () => {
	assert.equal(countSummary("No matches found", "matches", "no matches"), "no matches");
	assert.equal(countSummary("No files found matching pattern", "files", "no files"), "no files");
	assert.equal(countSummary("(empty directory)", "entries", "empty"), "empty");
	assert.equal(countSummary("", "entries", "empty"), "empty");
	assert.equal(countSummary("a.ts\nb.ts\nc.ts\n\n[256KB limit reached]", "files", "no files"), "3 files");
	assert.equal(countSummary("src/a.ts:1:one\nsrc/b.ts:5:two", "matches", "no matches"), "2 matches");
});

test("readLineCount counts file lines, blanks included, notices excluded", () => {
	assert.equal(readLineCount("one\ntwo\nthree\n\n[3 more lines in file. Use offset=4 to continue.]"), 3);
	assert.equal(readLineCount("one\n\ntwo"), 3);
	assert.equal(readLineCount("one\n"), 1);
	assert.equal(readLineCount(""), 0);
	assert.equal(readLineCount("a\n\n\nb\n\n[Showing lines 1-4 of 6. Use offset=5 to continue.]"), 4);
});
