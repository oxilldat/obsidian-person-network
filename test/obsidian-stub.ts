// Minimal runtime stand-in for the "obsidian" module under vitest. The tested
// modules use obsidian only for types (erased at build), so these exist purely
// so any incidental runtime import resolves instead of throwing.

export class Component {
	registerEvent<T>(eventRef: T): T {
		return eventRef;
	}
}
export class TFile {}
export class AbstractInputSuggest {}
export function debounce(fn: () => void, delay = 200) {
	let timer: ReturnType<typeof setTimeout> | undefined;
	const cancel = () => {
		clearTimeout(timer);
		timer = undefined;
	};
	return Object.assign(() => {
		cancel();
		timer = setTimeout(() => {
			timer = undefined;
			fn();
		}, delay);
	}, { cancel });
}
export function getAllTags(): string[] | null {
	return null;
}
