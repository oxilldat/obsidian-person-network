import { debounce as obsidianDebounce } from "obsidian";

/**
 * Thin wrapper over Obsidian's own debounce utility so reindex bursts from
 * rapid vault/metadataCache events collapse into a single pass.
 */
export function debounced(fn: () => void, timeoutMs = 200) {
	return obsidianDebounce(fn, timeoutMs, true);
}
