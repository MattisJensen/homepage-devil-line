import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";

const legalSchema = z.object({
	title: z.string(),
	description: z.string(),
});

const legal = defineCollection({
	loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/legal" }),
	schema: legalSchema,
});

const impressum = defineCollection({
	loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/impressum" }),
	schema: legalSchema,
});

export const collections = { legal, impressum };
