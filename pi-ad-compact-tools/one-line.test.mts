import assert from "node:assert/strict";
import test from "node:test";
import { visibleWidth } from "@earendil-works/pi-tui";
import { OneLine } from "./one-line.ts";

test("OneLine renders exactly one line clipped to the viewport width", () => {
	const line = new OneLine("a".repeat(200));
	const rows = line.render(30);
	assert.equal(rows.length, 1);
	assert.ok(visibleWidth(rows[0]) <= 30);
	const wide = line.render(120);
	assert.equal(wide.length, 1);
	assert.ok(visibleWidth(wide[0]) <= 120);
	assert.ok(wide[0].length > 100);
});

test("OneLine clips ANSI-styled text to the viewport width", () => {
	const styled = `\x1b[1m\x1b[32m$\x1b[0m ${"grep -rn pattern /very/long/path/".repeat(4)}`;
	const rows = new OneLine(styled).render(20);
	assert.equal(rows.length, 1);
	assert.ok(visibleWidth(rows[0]) <= 20);
});

test("OneLine keeps short text intact", () => {
	assert.deepEqual(new OneLine("short").render(80), ["short"]);
});

test("OneLine tolerates non-positive widths", () => {
	assert.equal(new OneLine("text").render(0).length, 1);
});
