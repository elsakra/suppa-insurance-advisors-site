declare module 'astro:content' {
	interface RenderResult {
		Content: import('astro/runtime/server/index.js').AstroComponentFactory;
		headings: import('astro').MarkdownHeading[];
		remarkPluginFrontmatter: Record<string, any>;
	}
	interface Render {
		'.md': Promise<RenderResult>;
	}

	export interface RenderedContent {
		html: string;
		metadata?: {
			imagePaths: Array<string>;
			[key: string]: unknown;
		};
	}
}

declare module 'astro:content' {
	type Flatten<T> = T extends { [K: string]: infer U } ? U : never;

	export type CollectionKey = keyof AnyEntryMap;
	export type CollectionEntry<C extends CollectionKey> = Flatten<AnyEntryMap[C]>;

	export type ContentCollectionKey = keyof ContentEntryMap;
	export type DataCollectionKey = keyof DataEntryMap;

	type AllValuesOf<T> = T extends any ? T[keyof T] : never;
	type ValidContentEntrySlug<C extends keyof ContentEntryMap> = AllValuesOf<
		ContentEntryMap[C]
	>['slug'];

	/** @deprecated Use `getEntry` instead. */
	export function getEntryBySlug<
		C extends keyof ContentEntryMap,
		E extends ValidContentEntrySlug<C> | (string & {}),
	>(
		collection: C,
		// Note that this has to accept a regular string too, for SSR
		entrySlug: E,
	): E extends ValidContentEntrySlug<C>
		? Promise<CollectionEntry<C>>
		: Promise<CollectionEntry<C> | undefined>;

	/** @deprecated Use `getEntry` instead. */
	export function getDataEntryById<C extends keyof DataEntryMap, E extends keyof DataEntryMap[C]>(
		collection: C,
		entryId: E,
	): Promise<CollectionEntry<C>>;

	export function getCollection<C extends keyof AnyEntryMap, E extends CollectionEntry<C>>(
		collection: C,
		filter?: (entry: CollectionEntry<C>) => entry is E,
	): Promise<E[]>;
	export function getCollection<C extends keyof AnyEntryMap>(
		collection: C,
		filter?: (entry: CollectionEntry<C>) => unknown,
	): Promise<CollectionEntry<C>[]>;

	export function getEntry<
		C extends keyof ContentEntryMap,
		E extends ValidContentEntrySlug<C> | (string & {}),
	>(entry: {
		collection: C;
		slug: E;
	}): E extends ValidContentEntrySlug<C>
		? Promise<CollectionEntry<C>>
		: Promise<CollectionEntry<C> | undefined>;
	export function getEntry<
		C extends keyof DataEntryMap,
		E extends keyof DataEntryMap[C] | (string & {}),
	>(entry: {
		collection: C;
		id: E;
	}): E extends keyof DataEntryMap[C]
		? Promise<DataEntryMap[C][E]>
		: Promise<CollectionEntry<C> | undefined>;
	export function getEntry<
		C extends keyof ContentEntryMap,
		E extends ValidContentEntrySlug<C> | (string & {}),
	>(
		collection: C,
		slug: E,
	): E extends ValidContentEntrySlug<C>
		? Promise<CollectionEntry<C>>
		: Promise<CollectionEntry<C> | undefined>;
	export function getEntry<
		C extends keyof DataEntryMap,
		E extends keyof DataEntryMap[C] | (string & {}),
	>(
		collection: C,
		id: E,
	): E extends keyof DataEntryMap[C]
		? Promise<DataEntryMap[C][E]>
		: Promise<CollectionEntry<C> | undefined>;

	/** Resolve an array of entry references from the same collection */
	export function getEntries<C extends keyof ContentEntryMap>(
		entries: {
			collection: C;
			slug: ValidContentEntrySlug<C>;
		}[],
	): Promise<CollectionEntry<C>[]>;
	export function getEntries<C extends keyof DataEntryMap>(
		entries: {
			collection: C;
			id: keyof DataEntryMap[C];
		}[],
	): Promise<CollectionEntry<C>[]>;

	export function render<C extends keyof AnyEntryMap>(
		entry: AnyEntryMap[C][string],
	): Promise<RenderResult>;

	export function reference<C extends keyof AnyEntryMap>(
		collection: C,
	): import('astro/zod').ZodEffects<
		import('astro/zod').ZodString,
		C extends keyof ContentEntryMap
			? {
					collection: C;
					slug: ValidContentEntrySlug<C>;
				}
			: {
					collection: C;
					id: keyof DataEntryMap[C];
				}
	>;
	// Allow generic `string` to avoid excessive type errors in the config
	// if `dev` is not running to update as you edit.
	// Invalid collection names will be caught at build time.
	export function reference<C extends string>(
		collection: C,
	): import('astro/zod').ZodEffects<import('astro/zod').ZodString, never>;

	type ReturnTypeOrOriginal<T> = T extends (...args: any[]) => infer R ? R : T;
	type InferEntrySchema<C extends keyof AnyEntryMap> = import('astro/zod').infer<
		ReturnTypeOrOriginal<Required<ContentConfig['collections'][C]>['schema']>
	>;

	type ContentEntryMap = {
		"faq": {
"engagement-process.md": {
	id: "engagement-process.md";
  slug: "engagement-process";
  body: string;
  collection: "faq";
  data: InferEntrySchema<"faq">
} & { render(): Render[".md"] };
"industries-served.md": {
	id: "industries-served.md";
  slug: "industries-served";
  body: string;
  collection: "faq";
  data: InferEntrySchema<"faq">
} & { render(): Render[".md"] };
};
"industries": {
"financial-services.md": {
	id: "financial-services.md";
  slug: "financial-services";
  body: string;
  collection: "industries";
  data: InferEntrySchema<"industries">
} & { render(): Render[".md"] };
"healthcare.md": {
	id: "healthcare.md";
  slug: "healthcare";
  body: string;
  collection: "industries";
  data: InferEntrySchema<"industries">
} & { render(): Render[".md"] };
"manufacturing.md": {
	id: "manufacturing.md";
  slug: "manufacturing";
  body: string;
  collection: "industries";
  data: InferEntrySchema<"industries">
} & { render(): Render[".md"] };
"nonprofit.md": {
	id: "nonprofit.md";
  slug: "nonprofit";
  body: string;
  collection: "industries";
  data: InferEntrySchema<"industries">
} & { render(): Render[".md"] };
"real-estate.md": {
	id: "real-estate.md";
  slug: "real-estate";
  body: string;
  collection: "industries";
  data: InferEntrySchema<"industries">
} & { render(): Render[".md"] };
"technology.md": {
	id: "technology.md";
  slug: "technology";
  body: string;
  collection: "industries";
  data: InferEntrySchema<"industries">
} & { render(): Render[".md"] };
};
"insights": {
"2025-tax-policy-changes.md": {
	id: "2025-tax-policy-changes.md";
  slug: "2025-tax-policy-changes";
  body: string;
  collection: "insights";
  data: InferEntrySchema<"insights">
} & { render(): Render[".md"] };
"ai-in-accounting.md": {
	id: "ai-in-accounting.md";
  slug: "ai-in-accounting";
  body: string;
  collection: "insights";
  data: InferEntrySchema<"insights">
} & { render(): Render[".md"] };
"esg-reporting-requirements.md": {
	id: "esg-reporting-requirements.md";
  slug: "esg-reporting-requirements";
  body: string;
  collection: "insights";
  data: InferEntrySchema<"insights">
} & { render(): Render[".md"] };
"irs-catch-up-contribution-regulations.md": {
	id: "irs-catch-up-contribution-regulations.md";
  slug: "irs-catch-up-contribution-regulations";
  body: string;
  collection: "insights";
  data: InferEntrySchema<"insights">
} & { render(): Render[".md"] };
};
"locations": {
"suppa-insurance-advisors-llc-pittsburgh.md": {
	id: "suppa-insurance-advisors-llc-pittsburgh.md";
  slug: "suppa-insurance-advisors-llc-pittsburgh";
  body: string;
  collection: "locations";
  data: InferEntrySchema<"locations">
} & { render(): Render[".md"] };
};
"services": {
"auto-insurance.md": {
	id: "auto-insurance.md";
  slug: "auto-insurance";
  body: string;
  collection: "services";
  data: InferEntrySchema<"services">
} & { render(): Render[".md"] };
"business-insurance.md": {
	id: "business-insurance.md";
  slug: "business-insurance";
  body: string;
  collection: "services";
  data: InferEntrySchema<"services">
} & { render(): Render[".md"] };
"disability-insurance.md": {
	id: "disability-insurance.md";
  slug: "disability-insurance";
  body: string;
  collection: "services";
  data: InferEntrySchema<"services">
} & { render(): Render[".md"] };
"health-insurance.md": {
	id: "health-insurance.md";
  slug: "health-insurance";
  body: string;
  collection: "services";
  data: InferEntrySchema<"services">
} & { render(): Render[".md"] };
"home-insurance.md": {
	id: "home-insurance.md";
  slug: "home-insurance";
  body: string;
  collection: "services";
  data: InferEntrySchema<"services">
} & { render(): Render[".md"] };
"life-insurance.md": {
	id: "life-insurance.md";
  slug: "life-insurance";
  body: string;
  collection: "services";
  data: InferEntrySchema<"services">
} & { render(): Render[".md"] };
"medicare-supplement.md": {
	id: "medicare-supplement.md";
  slug: "medicare-supplement";
  body: string;
  collection: "services";
  data: InferEntrySchema<"services">
} & { render(): Render[".md"] };
"renters-insurance.md": {
	id: "renters-insurance.md";
  slug: "renters-insurance";
  body: string;
  collection: "services";
  data: InferEntrySchema<"services">
} & { render(): Render[".md"] };
"umbrella-insurance.md": {
	id: "umbrella-insurance.md";
  slug: "umbrella-insurance";
  body: string;
  collection: "services";
  data: InferEntrySchema<"services">
} & { render(): Render[".md"] };
"workers-comp.md": {
	id: "workers-comp.md";
  slug: "workers-comp";
  body: string;
  collection: "services";
  data: InferEntrySchema<"services">
} & { render(): Render[".md"] };
};
"team": {
"philip-suppa.md": {
	id: "philip-suppa.md";
  slug: "philip-suppa";
  body: string;
  collection: "team";
  data: InferEntrySchema<"team">
} & { render(): Render[".md"] };
};
"testimonials": {
"chris.md": {
	id: "chris.md";
  slug: "chris";
  body: string;
  collection: "testimonials";
  data: InferEntrySchema<"testimonials">
} & { render(): Render[".md"] };
"melissa.md": {
	id: "melissa.md";
  slug: "melissa";
  body: string;
  collection: "testimonials";
  data: InferEntrySchema<"testimonials">
} & { render(): Render[".md"] };
"paul.md": {
	id: "paul.md";
  slug: "paul";
  body: string;
  collection: "testimonials";
  data: InferEntrySchema<"testimonials">
} & { render(): Render[".md"] };
};

	};

	type DataEntryMap = {
		
	};

	type AnyEntryMap = ContentEntryMap & DataEntryMap;

	export type ContentConfig = typeof import("../../src/content/config.js");
}
