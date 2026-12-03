import { type Component, truncateToWidth } from "@earendil-works/pi-tui";

/**
 * A component that always renders its text as exactly one visual line,
 * clipped (ANSI-aware) to the current viewport width instead of wrapping.
 */
export class OneLine implements Component {
	private readonly text: string;

	constructor(text: string) {
		this.text = text;
	}

	render(width: number): readonly string[] {
		return [truncateToWidth(this.text, Math.max(width, 1))];
	}

	invalidate(): void {
		// No cached state: text is fixed and truncation happens per render call.
	}
}
