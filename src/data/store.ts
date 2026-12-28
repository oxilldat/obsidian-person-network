import { Component, type App } from "obsidian";
import type { PersonNode, GhostNode, GraphEdge, PluginSettings } from "./types";
import { parsePerson, isExcluded } from "./parser";
import { buildContactLinks } from "./graph-links";
import { debounced } from "../utils/debounce";

export interface GraphSnapshot {
	people: PersonNode[];
	ghosts: GhostNode[];
	edges: GraphEdge[];
	diagnostics: GraphDiagnostics;
}

export interface GraphDiagnostics {
	duplicateNames: string[];
	unknownRoles: string[];
}

type Listener = (snapshot: GraphSnapshot) => void;

const EMPTY_SNAPSHOT: GraphSnapshot = { people: [], ghosts: [], edges: [], diagnostics: { duplicateNames: [], unknownRoles: [] } };

/**
 * Owns the vault scan and keeps a live snapshot of people/ghosts/edges,
 * reindexing (debounced) whenever the vault or its metadata changes.
 * Meant to be added as a child component of the plugin or the view so its
 * event registrations are cleaned up automatically.
 */
export class DataStore extends Component {
	private readonly app: App;
	private readonly getSettings: () => PluginSettings;
	private readonly listeners = new Set<Listener>();
	private readonly requestReindex: ReturnType<typeof debounced>;
	private snapshot: GraphSnapshot = EMPTY_SNAPSHOT;

	constructor(app: App, getSettings: () => PluginSettings) {
		super();
		this.app = app;
		this.getSettings = getSettings;
		this.requestReindex = debounced(() => this.reindex(), 250);
	}

	override onload(): void {
		this.reindex();
		this.registerEvent(this.app.metadataCache.on("changed", () => this.requestReindex()));
		this.registerEvent(this.app.metadataCache.on("resolved", () => this.requestReindex()));
		// Vault events are an important fallback for changes made by external
		// editors or bulk tools: MetadataCache does not always emit a distinct
		// `changed` event for every affected file, while the vault still reports
		// the underlying create/modify operation.
		this.registerEvent(this.app.vault.on("create", () => this.requestReindex()));
		this.registerEvent(this.app.vault.on("modify", () => this.requestReindex()));
		this.registerEvent(this.app.vault.on("delete", () => this.requestReindex()));
		this.registerEvent(this.app.vault.on("rename", () => this.requestReindex()));
	}

	override onunload(): void {
		this.requestReindex.cancel();
		this.listeners.clear();
	}

	subscribe(listener: Listener): () => void {
		this.listeners.add(listener);
		listener(this.snapshot);
		return () => this.listeners.delete(listener);
	}

	getSnapshot(): GraphSnapshot {
		return this.snapshot;
	}

	reindex(): void {
		const settings = this.getSettings();
		const people: PersonNode[] = [];

		for (const file of this.app.vault.getMarkdownFiles()) {
			if (isExcluded(file.path, settings.excludePaths)) continue;
			const cache = this.app.metadataCache.getFileCache(file);
			const person = parsePerson(this.app, file, cache, settings);
			if (person) people.push(person);
		}

		const { edges, ghosts } = buildContactLinks(people);
		const counts = new Map<string, number>();
		for (const person of people) {
			const key = person.displayName.trim().toLowerCase();
			counts.set(key, (counts.get(key) ?? 0) + 1);
		}
		const diagnostics: GraphDiagnostics = {
			duplicateNames: [...counts].filter(([, count]) => count > 1).map(([name]) => name),
			unknownRoles: [...new Set(people.map((person) => person.relationType).filter((role): role is string => !!role && !settings.roles[role]))],
		};

		this.snapshot = { people, ghosts, edges, diagnostics };
		for (const listener of this.listeners) listener(this.snapshot);
	}
}
