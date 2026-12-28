import { afterEach, describe, expect, it, vi } from "vitest";
import { DataStore } from "../src/data/store";
import { DEFAULT_SETTINGS } from "../src/settings/defaults";

describe("DataStore vault refresh events", () => {
	afterEach(() => vi.useRealTimers());

	it("coalesces note changes and cancels pending reindex on unload", () => {
		vi.useFakeTimers();
		const metadataHandlers = new Map<string, () => void>();
		const vaultHandlers = new Map<string, () => void>();
		const app = {
			metadataCache: {
				on: (event: string, handler: () => void) => {
					metadataHandlers.set(event, handler);
					return {};
				},
			},
			vault: {
				on: (event: string, handler: () => void) => {
					vaultHandlers.set(event, handler);
					return {};
				},
				getMarkdownFiles: () => [],
			},
		};
		const store = new DataStore(app as never, () => DEFAULT_SETTINGS);
		const reindex = vi.spyOn(store, "reindex");

		store.onload();
		expect(reindex).toHaveBeenCalledTimes(1);
		expect([...metadataHandlers.keys()]).toEqual(["changed", "resolved"]);
		expect([...vaultHandlers.keys()]).toEqual(["create", "modify", "delete", "rename"]);

		vaultHandlers.get("create")?.();
		vaultHandlers.get("modify")?.();
		vi.advanceTimersByTime(250);
		expect(reindex).toHaveBeenCalledTimes(2);

		vaultHandlers.get("modify")?.();
		store.onunload();
		vi.advanceTimersByTime(250);
		expect(reindex).toHaveBeenCalledTimes(2);
	});
});
